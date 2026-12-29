import { peekPendingQuestion, takePendingQuestion } from "@/lib/sol-pending";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Check, Menu, MessageCircle, MoreHorizontal, Pencil, Plus, Search, Sun, Trash2, X } from "lucide-react";
import type { UIMessage, ChatStatus } from "ai";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputSubmit,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { LicenseeContactDialog, isWhatsAppLink } from "@/components/licensee-contact";
import { readSolStream } from "@/lib/sol-stream";
import {
  solConversationResponseSchema,
  solErrorSchema,
  solSessionSchema,
  type SolConversation,
} from "@/lib/sol-contract";
import { suggestionsFor } from "@/lib/sol-suggestions";

const createResponseSchema = z.object({ conversationId: z.uuid() });
type Attempt = { text: string; messageId: string; assistantId: string };

function toUIMessage(message: {
  id: string;
  role: "user" | "assistant";
  content: string;
}): UIMessage {
  return { id: message.id, role: message.role, parts: [{ type: "text", text: message.content }] };
}

function conversationDate(value: string | null) {
  if (!value) return "Sem mensagens";
  const date = new Date(value);
  const today = new Date();
  const sameDay = date.toDateString() === today.toDateString();
  return sameDay
    ? `Hoje · ${new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" }).format(date)}`
    : new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short" }).format(date);
}

export function SolChat({ conversationId }: { conversationId?: string }) {
  const navigate = useNavigate();
  const [historyOpen, setHistoryOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  // links do WhatsApp nas respostas da Sol abrem a telinha "Falar com a equipe iGreen"
  const responseComponents = useMemo(
    () => ({
      a: ({ href, children }: { href?: string; children?: ReactNode }) =>
        isWhatsAppLink(href) ? (
          <button type="button" className="sol-contact-link" onClick={() => setContactOpen(true)}>
            {children}
          </button>
        ) : (
          <a href={href} target="_blank" rel="noreferrer">
            {children}
          </a>
        ),
    }),
    [],
  );
  const [messages, setMessages] = useState<UIMessage[]>([]);
  const [conversations, setConversations] = useState<SolConversation[]>([]);
  const [sessionActive, setSessionActive] = useState(false);
  const [loadingSession, setLoadingSession] = useState(true);
  const [loadingConversation, setLoadingConversation] = useState(Boolean(conversationId));
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<ChatStatus>("ready");
  const [error, setError] = useState("");
  const [errorCode, setErrorCode] = useState("");
  const [text, setText] = useState("");
  const [search, setSearch] = useState("");
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameText, setRenameText] = useState("");
  const [slow, setSlow] = useState(false);
  const [online, setOnline] = useState(true);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const abort = useRef<AbortController | null>(null);
  const activeGeneration = useRef<string | null>(null);
  const lastAttempt = useRef<Attempt | null>(null);
  const slowTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const current = conversations.find((conversation) => conversation.id === conversationId);
  const busy = status === "submitted" || status === "streaming";
  const filteredConversations = conversations.filter((conversation) =>
    conversation.title
      .toLocaleLowerCase("pt-BR")
      .includes(search.trim().toLocaleLowerCase("pt-BR")),
  );

  const clearSlowTimer = useCallback(() => {
    if (slowTimer.current) clearTimeout(slowTimer.current);
    slowTimer.current = null;
  }, []);

  const loadSession = useCallback(async (showLoading = false) => {
    if (showLoading) setLoadingSession(true);
    try {
      const response = await fetch("/api/public/sol/session");
      const body = await response.json();
      if (!response.ok) {
        const parsed = solErrorSchema.safeParse(body);
        throw new Error(
          parsed.success ? parsed.data.error : "Não foi possível carregar suas conversas.",
        );
      }
      const session = solSessionSchema.parse(body);
      setSessionActive(session.active);
      setConversations(session.conversations);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "A conexão falhou ao carregar o histórico. Tente novamente.",
      );
      setErrorCode("LOAD_FAILED");
    } finally {
      if (showLoading) setLoadingSession(false);
    }
  }, []);

  const loadConversation = useCallback(async (id: string, showLoading = true) => {
    if (showLoading) setLoadingConversation(true);
    try {
      const response = await fetch(`/api/public/sol/conversations/${id}`);
      const body = await response.json();
      if (!response.ok) {
        const parsed = solErrorSchema.safeParse(body);
        const message = parsed.success ? parsed.data.error : "Não foi possível abrir a conversa.";
        const code = parsed.success ? parsed.data.code : "LOAD_FAILED";
        setError(message);
        setErrorCode(code ?? "LOAD_FAILED");
        return;
      }
      const result = solConversationResponseSchema.parse(body);
      setMessages(result.messages.map(toUIMessage));
      let lastUserIndex = -1;
      result.messages.forEach((message, index) => {
        if (message.role === "user") lastUserIndex = index;
      });
      const lastUser = lastUserIndex >= 0 ? result.messages[lastUserIndex] : undefined;
      const hasCompletedAnswer = result.messages
        .slice(lastUserIndex + 1)
        .some((message) => message.role === "assistant");
      lastAttempt.current =
        lastUser?.clientMessageId && !hasCompletedAnswer
          ? {
              text: lastUser.content,
              messageId: lastUser.clientMessageId,
              assistantId: crypto.randomUUID(),
            }
          : null;
      setConversations((items) =>
        items.some((item) => item.id === result.conversation.id)
          ? items.map((item) => (item.id === result.conversation.id ? result.conversation : item))
          : [...items, result.conversation],
      );
      if (result.conversation.busy) {
        setError(
          "Há uma resposta em andamento nesta conversa. Você pode liberá-la e recuperar o atendimento.",
        );
        setErrorCode("BUSY");
      }
    } catch (cause) {
      setError(
        cause instanceof TypeError
          ? "A conexão caiu ao abrir a conversa. Verifique sua internet e tente novamente."
          : cause instanceof Error
            ? cause.message
            : "Não foi possível abrir a conversa.",
      );
      setErrorCode("LOAD_FAILED");
    } finally {
      if (showLoading) setLoadingConversation(false);
    }
  }, []);

  useEffect(() => {
    void loadSession(true);
    const onOnline = () => setOnline(true);
    const onOffline = () => setOnline(false);
    setOnline(navigator.onLine);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
      abort.current?.abort();
      clearSlowTimer();
    };
  }, [clearSlowTimer, loadSession]);

  useEffect(() => {
    if (conversationId) void loadConversation(conversationId);
  }, [conversationId, loadConversation]);

  useEffect(() => {
    if (sessionActive && conversationId && !loadingConversation) textarea.current?.focus();
  }, [conversationId, loadingConversation, sessionActive]);

  async function startNewConversation() {
    setError("");
    setErrorCode("");
    setLoadingSession(true);
    try {
      const response = await fetch("/api/public/sol/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ consent: true }),
      });
      const body = await response.json();
      if (!response.ok) {
        const parsed = solErrorSchema.safeParse(body);
        throw new Error(parsed.success ? parsed.data.error : "Não foi possível iniciar.");
      }
      const { conversationId: id } = createResponseSchema.parse(body);
      await navigate({ to: "/sol/$conversationId", params: { conversationId: id } });
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Não foi possível iniciar. Tente novamente ou fale no WhatsApp.",
      );
      setErrorCode("CREATE_FAILED");
    } finally {
      setLoadingSession(false);
    }
  }

  const armSlowWarning = useCallback(() => {
    clearSlowTimer();
    slowTimer.current = setTimeout(() => setSlow(true), 12000);
  }, [clearSlowTimer]);

  async function sendAttempt(attempt: Attempt, generationId: string, isRetry: boolean) {
    if (!conversationId || busy || current?.busy) return;
    clearSlowTimer();
    setSlow(false);
    setError("");
    setErrorCode("");
    setStatus("submitted");
    setText("");
    if (!isRetry) {
      setMessages((items) => [
        ...items,
        {
          id: attempt.messageId,
          role: "user",
          parts: [{ type: "text", text: attempt.text }],
        },
      ]);
    }
    textarea.current?.focus();
    const controller = new AbortController();
    abort.current = controller;
    activeGeneration.current = generationId;
    armSlowWarning();
    let answer = "";
    let added = false;
    try {
      const response = await fetch("/api/public/sol/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          conversationId,
          text: attempt.text,
          messageId: attempt.messageId,
          generationId,
        }),
        signal: controller.signal,
      });
      if (!response.ok) {
        const parsed = solErrorSchema.safeParse(await response.json());
        const failure = new Error(
          parsed.success ? parsed.data.error : "Não foi possível enviar sua pergunta.",
        );
        if (parsed.success) {
          setErrorCode(parsed.data.code ?? "SEND_FAILED");
          if (parsed.data.code === "SESSION_EXPIRED") {
            setSessionActive(false);
            setConversations([]);
          }
        }
        throw failure;
      }
      if (!response.body) throw new Error("A resposta chegou em um formato indisponível.");
      await readSolStream(
        response.body,
        (delta) => {
          answer += delta;
          setSlow(false);
          armSlowWarning();
          setStatus("streaming");
          const assistant: UIMessage = {
            id: attempt.assistantId,
            role: "assistant",
            parts: [{ type: "text", text: answer }],
          };
          if (!added) {
            added = true;
            setMessages((items) => [...items, assistant]);
          } else {
            setMessages((items) =>
              items.map((message) => (message.id === attempt.assistantId ? assistant : message)),
            );
          }
        },
        () => {},
      );
      lastAttempt.current = null;
      setStatus("ready");
      setError("");
      setErrorCode("");
      await loadSession();
    } catch (cause) {
      if (controller.signal.aborted) {
        setError(
          "Resposta interrompida. O trecho exibido não foi salvo como concluído; você pode tentar novamente.",
        );
        setErrorCode("CANCELED");
      } else {
        setError(
          cause instanceof TypeError
            ? "A conexão caiu durante a resposta. Quando a internet voltar, tente novamente sem repetir a pergunta."
            : cause instanceof Error
              ? cause.message
              : "A Sol está indisponível agora. Tente novamente.",
        );
        if (!errorCode) setErrorCode((code) => code || "SEND_FAILED");
      }
      setStatus("error");
    } finally {
      clearSlowTimer();
      setSlow(false);
      abort.current = null;
      activeGeneration.current = null;
      await loadSession();
      textarea.current?.focus();
    }
  }

  async function send(value: string) {
    const question = value.trim();
    if (!question || busy || current?.busy) return;
    const attempt = {
      text: question,
      messageId: crypto.randomUUID(),
      assistantId: crypto.randomUUID(),
    };
    lastAttempt.current = attempt;
    await sendAttempt(attempt, crypto.randomUUID(), false);
  }

  // veio de um botão com pergunta pronta: cria a conversa e envia
  const autoStarted = useRef(false);
  useEffect(() => {
    if (loadingSession || !sessionActive || !peekPendingQuestion()) return;
    if (!conversationId) {
      if (autoStarted.current) return;
      autoStarted.current = true;
      void startNewConversation();
      return;
    }
    if (loadingConversation || !current || current.busy || busy || messages.length > 0) return;
    const question = takePendingQuestion();
    if (question) void send(question);
  });

  async function retry() {
    const attempt = lastAttempt.current;
    if (!attempt || busy) return;
    setMessages((items) => items.filter((message) => message.id !== attempt.assistantId));
    await sendAttempt(attempt, crypto.randomUUID(), true);
  }

  async function cancelResponse(generationId?: string) {
    if (!conversationId) return;
    abort.current?.abort();
    setError("");
    try {
      const response = await fetch(`/api/public/sol/conversations/${conversationId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "cancel",
          ...(generationId ? { generationId } : {}),
        }),
      });
      const body = await response.json();
      if (!response.ok) {
        const parsed = solErrorSchema.safeParse(body);
        throw new Error(
          parsed.success ? parsed.data.error : "Não foi possível liberar a conversa.",
        );
      }
      setStatus(lastAttempt.current ? "error" : "ready");
      setError(
        "A conversa está livre. Você pode tentar a última pergunta novamente ou enviar outra.",
      );
      setErrorCode("CANCELED");
      await Promise.all([loadConversation(conversationId, false), loadSession()]);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "A resposta parou nesta tela, mas a conversa ainda precisa ser liberada.",
      );
      setErrorCode("CANCEL_FAILED");
      setStatus("error");
    } finally {
      setSlow(false);
      clearSlowTimer();
    }
  }

  async function removeConversation(id: string) {
    if (!window.confirm("Excluir esta conversa e todas as suas mensagens?")) return;
    if (id === conversationId) abort.current?.abort();
    try {
      const response = await fetch(`/api/public/sol/conversations/${id}`, { method: "DELETE" });
      if (!response.ok) {
        const parsed = solErrorSchema.safeParse(await response.json());
        throw new Error(parsed.success ? parsed.data.error : "Não foi possível excluir.");
      }
      setConversations((items) => items.filter((item) => item.id !== id));
      if (id === conversationId) {
        lastAttempt.current = null;
        await navigate({ to: "/sol" });
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Não foi possível excluir a conversa.");
      setErrorCode("DELETE_FAILED");
    }
  }

  async function removeAll() {
    if (!window.confirm("Excluir todo o histórico e todas as mensagens da Sol neste navegador?"))
      return;
    abort.current?.abort();
    try {
      const response = await fetch("/api/public/sol/session", { method: "DELETE" });
      if (!response.ok) throw new Error("Não foi possível excluir todo o histórico.");
      lastAttempt.current = null;
      setMessages([]);
      setConversations([]);
      setSessionActive(false);
      setConsent(false);
      setError("");
      await navigate({ to: "/sol" });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Não foi possível excluir o histórico.");
      setErrorCode("DELETE_FAILED");
    }
  }

  async function rename(id: string) {
    const title = renameText.trim();
    if (!title) return;
    try {
      const response = await fetch(`/api/public/sol/conversations/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });
      const body = await response.json();
      if (!response.ok) {
        const parsed = solErrorSchema.safeParse(body);
        throw new Error(parsed.success ? parsed.data.error : "Não foi possível renomear.");
      }
      setConversations((items) =>
        items.map((item) => (item.id === id ? { ...item, title } : item)),
      );
      setRenamingId(null);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Não foi possível renomear.");
      setErrorCode("RENAME_FAILED");
    }
  }

  const suggestions = suggestionsFor(messages.at(-1));

  return (
    <div className={sessionActive ? "sol-shell" : "sol-shell single"}>
      {(
        <>
        {historyOpen && (
          <div className="sol-history-backdrop" onClick={() => setHistoryOpen(false)} aria-hidden="true" />
        )}
        <aside className={`sol-history ${historyOpen ? "open" : ""}`} aria-label="Conversas com a Sol">
          <div className="sol-history-heading">
            <div>
              <h2>Conversas com a Sol</h2>
              <p>Salvas só neste navegador.</p>
            </div>
            <Button
              size="icon-sm"
              variant="ghost"
              className="sol-history-close"
              onClick={() => setHistoryOpen(false)}
              aria-label="Fechar histórico"
            >
              <X />
            </Button>
          </div>
          {sessionActive && (
            <Button
              className="sol-newchat"
              onClick={() => {
                setHistoryOpen(false);
                void startNewConversation();
              }}
              disabled={loadingSession}
            >
              <Plus /> Nova conversa
            </Button>
          )}
          <label className="sol-search">
            <Search aria-hidden="true" />
            <span className="sr-only">Pesquisar conversas</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Pesquisar conversas"
            />
          </label>
          <div className="sol-thread-list">
            {filteredConversations.map((conversation) => (
              <div
                className={`sol-thread ${conversation.id === conversationId ? "selected" : ""}`}
                key={conversation.id}
              >
                {renamingId === conversation.id ? (
                  <form
                    className="sol-rename"
                    onSubmit={(event) => {
                      event.preventDefault();
                      void rename(conversation.id);
                    }}
                  >
                    <label>
                      <span className="sr-only">Novo nome da conversa</span>
                      <input
                        autoFocus
                        value={renameText}
                        onChange={(event) => setRenameText(event.target.value)}
                        maxLength={80}
                      />
                    </label>
                    <Button type="submit" size="icon-sm" variant="ghost" aria-label="Salvar nome">
                      <Check />
                    </Button>
                    <Button
                      type="button"
                      size="icon-sm"
                      variant="ghost"
                      onClick={() => setRenamingId(null)}
                      aria-label="Cancelar renomeação"
                    >
                      <X />
                    </Button>
                  </form>
                ) : (
                  <>
                    <Link
                      to="/sol/$conversationId"
                      params={{ conversationId: conversation.id }}
                      className="sol-thread-link"
                      onClick={() => setHistoryOpen(false)}
                    >
                      <strong>{conversation.title}</strong>
                      <span>
                        {conversationDate(conversation.lastMessageAt ?? conversation.updatedAt)}
                        {conversation.busy ? " · Respondendo" : ""}
                      </span>
                    </Link>
                    <div className="sol-thread-actions">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            aria-label={`Opções de ${conversation.title}`}
                          >
                            <MoreHorizontal />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onSelect={() => {
                              setRenamingId(conversation.id);
                              setRenameText(conversation.title);
                            }}
                          >
                            <Pencil /> Renomear
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onSelect={() => removeConversation(conversation.id)}
                          >
                            <Trash2 /> Excluir
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </>
                )}
              </div>
            ))}
            {filteredConversations.length === 0 && (
              <p className="sol-history-empty">
                {search ? "Nenhuma conversa encontrada." : "Suas conversas aparecerão aqui."}
              </p>
            )}
          </div>
          {conversations.length > 0 && (
            <Button variant="link" className="sol-delete-all" onClick={removeAll}>
              <Trash2 /> Excluir todo o histórico
            </Button>
          )}
        </aside>
        </>
      )}

      <section className="sol-workspace" aria-label="Atendimento da Sol">
        <div className="sol-chat-header">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              className="sol-hdr-btn sol-history-toggle"
              aria-label="Abrir histórico de conversas"
              title="Histórico de conversas"
              onClick={() => setHistoryOpen(true)}
            >
              <Menu size={22} />
            </button>
            <div className="min-w-0">
              <strong>{current?.title ?? "Nova conversa"}</strong>
              <p>{online ? "Sol · Atendimento iGreen" : "Você está sem conexão"}</p>
            </div>
          </div>
          <div className="sol-hdr-actions">
            {sessionActive && (
              <button
                type="button"
                className="sol-hdr-btn"
                aria-label="Nova conversa"
                title="Nova conversa"
                onClick={() => void startNewConversation()}
                disabled={loadingSession}
              >
                <Plus size={20} />
              </button>
            )}
          </div>
        </div>

        {loadingSession ? (
          <div className="p-8">
            <Shimmer>Abrindo seu atendimento…</Shimmer>
          </div>
        ) : !sessionActive ? (
          <div className="sol-welcome">
            <div className="sol-avatar large">
              <Sun />
            </div>
            <h2>Oi, eu sou a Sol.</h2>
            <p>Vamos conversar sobre as Conexões ou sobre o que você quiser entender?</p>
            {peekPendingQuestion() && <p>Sua pergunta: “{peekPendingQuestion()}”</p>}
            <label className="consent-label">
              <input
                type="checkbox"
                checked={consent}
                onChange={(event) => setConsent(event.target.checked)}
              />
              <span>
                Concordo em salvar minhas conversas na plataforma para continuar meu atendimento.
                Não enviarei CPF, documentos ou dados bancários.
              </span>
            </label>
            <Button onClick={startNewConversation} disabled={!consent || loadingSession}>
              Começar conversa
            </Button>
          </div>
        ) : !conversationId ? (
          <div className="sol-welcome">
            <div className="sol-avatar large">
              <Sun />
            </div>
            <h2>{conversations.length ? "Continue no seu ritmo." : "Vamos começar?"}</h2>
            <p>
              {conversations.length
                ? "Escolha uma conversa no histórico ou comece um novo assunto."
                : "Crie uma conversa para perguntar, comparar e entender cada possibilidade."}
            </p>
            <Button onClick={startNewConversation} disabled={loadingSession}>
              <Plus /> Nova conversa
            </Button>
          </div>
        ) : loadingConversation ? (
          <div className="p-8">
            <Shimmer>Recuperando esta conversa…</Shimmer>
          </div>
        ) : !current ? (
          <div className="sol-welcome">
            <h2>Conversa indisponível</h2>
            <p>Ela pode ter sido excluída ou a sessão deste navegador pode ter mudado.</p>
            <Button onClick={() => navigate({ to: "/sol" })}>Voltar ao histórico</Button>
          </div>
        ) : (
          <>
            <Conversation>
              <ConversationContent>
                {messages.length === 0 && (
                  <Message from="assistant">
                    <MessageContent>
                      <MessageResponse>
                        {
                          "Olá! Sou a **Sol**. Podemos conversar com calma. O que você gostaria de entender?"
                        }
                      </MessageResponse>
                    </MessageContent>
                  </Message>
                )}
                {messages.map((message) => (
                  <Message key={message.id} from={message.role}>
                    <MessageContent>
                      {message.parts.map((part, index) =>
                        part.type === "text" ? (
                          <MessageResponse key={index} components={responseComponents}>
                            {part.text}
                          </MessageResponse>
                        ) : null,
                      )}
                    </MessageContent>
                  </Message>
                ))}
                {status === "submitted" && <Shimmer>A Sol está preparando sua resposta…</Shimmer>}
              </ConversationContent>
              <ConversationScrollButton />
            </Conversation>

            {slow && busy && (
              <div className="sol-slow" role="status">
                <span>
                  Está demorando um pouco, mas a Sol ainda está respondendo. Se preferir, fale com uma pessoa.
                </span>
                <Button size="sm" onClick={() => setContactOpen(true)}>
                  Falar no WhatsApp
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => cancelResponse(activeGeneration.current ?? undefined)}
                >
                  Parar e liberar
                </Button>
              </div>
            )}

            {messages.length <= 1 && !busy && (
              <div className="sol-suggestions" aria-label="Sugestões de perguntas">
                {suggestions.map((question) => (
                  <Button
                    key={question}
                    variant="outline"
                    size="sm"
                    onClick={() => send(question)}
                    disabled={current.busy}
                  >
                    {question}
                  </Button>
                ))}
              </div>
            )}

            <div className="sol-composer">
              <PromptInput onSubmit={({ text: value }) => send(value)}>
                <PromptInputTextarea
                  ref={textarea}
                  value={text}
                  onChange={(event) => setText(event.target.value)}
                  placeholder={
                    current.busy ? "Libere a resposta anterior para continuar…" : "Pergunte à Sol…"
                  }
                  maxLength={4000}
                  aria-label="Sua pergunta para a Sol"
                  disabled={current.busy}
                />
                <PromptInputFooter className="justify-end">
                  <PromptInputSubmit
                    status={status}
                    onStop={() => cancelResponse(activeGeneration.current ?? undefined)}
                    aria-label={busy ? "Parar resposta" : "Enviar pergunta"}
                    disabled={!text.trim() && !busy}
                  />
                </PromptInputFooter>
              </PromptInput>
            </div>
          </>
        )}

        {(error || !online) && (
          <div className="sol-error" role="alert">
            <p>{!online ? "Você está sem internet. Reconecte-se para continuar." : error}</p>
            <div className="sol-error-actions">
              {lastAttempt.current && !busy && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={retry}
                  disabled={!online || current?.busy}
                >
                  Tentar novamente
                </Button>
              )}
              {(errorCode === "BUSY" || errorCode === "CANCEL_FAILED" || current?.busy) && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => cancelResponse(current?.generationId ?? undefined)}
                >
                  Liberar conversa
                </Button>
              )}
              {(errorCode === "LOAD_FAILED" || errorCode === "CREATE_FAILED") && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    conversationId
                      ? Promise.all([loadSession(), loadConversation(conversationId)])
                      : loadSession(true)
                  }
                >
                  Recarregar
                </Button>
              )}
            </div>
          </div>
        )}

        <div className="sol-bottom">
          <span>Respostas informativas. A proposta e o contrato prevalecem.</span>
          <Button variant="link" onClick={() => setContactOpen(true)}>
            <MessageCircle />
            Falar com uma pessoa
          </Button>
        </div>
      </section>
      <LicenseeContactDialog open={contactOpen} onOpenChange={setContactOpen} />
    </div>
  );
}

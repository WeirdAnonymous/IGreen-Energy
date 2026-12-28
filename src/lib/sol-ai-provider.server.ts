/**
 * Provider-neutral adapter for any server-side endpoint compatible with
 * OpenAI Chat Completions streaming. No provider is selected by default.
 */
export class SolAIError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly code: string,
  ) {
    super(message);
    this.name = "SolAIError";
  }
}

export function getSolAIConfig() {
  const baseUrl = process.env["SOL_AI_BASE_URL"]?.trim().replace(/\/+$/, "");
  const apiKey = process.env["SOL_AI_API_KEY"]?.trim();
  const model = process.env["SOL_AI_MODEL"]?.trim();
  return { configured: Boolean(baseUrl && apiKey && model), baseUrl, apiKey, model };
}

type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

export async function* streamSolCompletion(args: {
  instructions: string;
  messages: ChatMessage[];
  signal: AbortSignal;
}): AsyncGenerator<string> {
  const config = getSolAIConfig();
  if (!config.configured || !config.baseUrl || !config.apiKey || !config.model) {
    throw new SolAIError("A inteligência da Sol ainda não foi configurada no servidor.", 503, "AI_NOT_CONFIGURED");
  }

  let endpoint: URL;
  try {
    endpoint = new URL(`${config.baseUrl}/chat/completions`);
    if (!["https:", "http:"].includes(endpoint.protocol)) throw new Error("Invalid protocol");
  } catch {
    throw new SolAIError("O endereço do provedor de IA está inválido.", 500, "AI_CONFIG_INVALID");
  }

  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
        Accept: "text/event-stream",
      },
      body: JSON.stringify({
        model: config.model,
        stream: true,
        temperature: 0.4,
        // modelos que "pensam" gastam parte deste limite antes de escrever
        max_tokens: 6000,
        messages: [
          { role: "system", content: args.instructions },
          ...args.messages,
        ],
      }),
      signal: args.signal,
    });
  } catch (error) {
    if (args.signal.aborted) throw error;
    throw new SolAIError("Não foi possível conectar ao provedor de IA.", 502, "AI_CONNECTION_FAILED");
  }

  if (!response.ok) {
    const status = response.status;
    await response.body?.cancel().catch(() => undefined);
    throw new SolAIError(
      status === 429
        ? "O provedor de IA está recebendo muitas solicitações."
        : status === 402
          ? "O provedor de IA informou que a conta precisa de atenção."
          : "O provedor de IA não conseguiu processar a solicitação.",
      status,
      status === 429 ? "AI_RATE_LIMIT" : status === 402 ? "AI_BILLING" : "AI_PROVIDER_ERROR",
    );
  }
  if (!response.body) throw new SolAIError("O provedor não retornou uma transmissão de resposta.", 502, "AI_EMPTY_STREAM");

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let receivedDone = false;
  try {
    while (true) {
      const { value, done } = await reader.read();
      buffer += decoder.decode(value, { stream: !done }).replace(/\r\n/g, "\n");
      const blocks = buffer.split("\n\n");
      buffer = blocks.pop() ?? "";
      for (const block of blocks) {
        for (const line of block.split("\n")) {
          if (!line.startsWith("data:")) continue;
          const payload = line.slice(5).trim();
          if (payload === "[DONE]") {
            receivedDone = true;
            return;
          }
          if (!payload) continue;
          let parsed: unknown;
          try {
            parsed = JSON.parse(payload);
          } catch {
            continue;
          }
          if (!parsed || typeof parsed !== "object") continue;
          if ("error" in parsed && parsed.error) {
            throw new SolAIError("O provedor retornou um erro durante a resposta.", 502, "AI_STREAM_ERROR");
          }
          const choices = "choices" in parsed
            ? (parsed as { choices?: Array<{ delta?: { content?: unknown }; finish_reason?: string | null }> }).choices
            : undefined;
          const content = choices?.[0]?.delta?.content;
          if (typeof content === "string" && content) yield content;
          else if (Array.isArray(content)) {
            for (const part of content) {
              if (part && typeof part === "object" && "text" in part && typeof part.text === "string") {
                yield part.text;
              }
            }
          }
          if (choices?.[0]?.finish_reason === "length") {
            yield "\n\n_A resposta ficou longa e foi cortada. Escreva \"continua\" para ver o resto._";
          }
        }
      }
      if (done) {
        if (buffer.trim()) {
          for (const line of buffer.split("\n")) {
            if (!line.startsWith("data:")) continue;
            const payload = line.slice(5).trim();
            if (payload === "[DONE]") receivedDone = true;
            else if (payload) {
              try {
                const parsed: unknown = JSON.parse(payload);
                if (parsed && typeof parsed === "object" && "choices" in parsed) {
                  const choices = (parsed as { choices?: Array<{ delta?: { content?: unknown } }> }).choices;
                  const content = choices?.[0]?.delta?.content;
                  if (typeof content === "string" && content) yield content;
                }
              } catch { /* Ignore non-JSON provider metadata. */ }
            }
          }
        }
        break;
      }
    }
  } finally {
    reader.releaseLock();
  }
  if (!receivedDone) throw new SolAIError("A transmissão do provedor foi encerrada antes da conclusão.", 502, "AI_STREAM_INCOMPLETE");
}

// Pergunta pronta que vai junto quando a pessoa clica para falar com a Sol.
const KEY = "sol-pergunta";
const VALID_MS = 2 * 60 * 1000;

export function savePendingQuestion(text: string) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ text, at: Date.now() }));
  } catch {
    /* sem armazenamento: a Sol só abre normalmente */
  }
}

export function peekPendingQuestion(): string | null {
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
    return saved && Date.now() - saved.at < VALID_MS ? String(saved.text) : null;
  } catch {
    return null;
  }
}

export function takePendingQuestion() {
  const text = peekPendingQuestion();
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
  return text;
}

// Assunto da tela aberta, usado pelos botões flutuantes (WhatsApp e Sol).
export type PageContext = { question: string; message: string };
let pageContext: PageContext | null = null;

export function setPageContext(context: PageContext | null) {
  pageContext = context;
}

export function getPageContext() {
  return pageContext;
}

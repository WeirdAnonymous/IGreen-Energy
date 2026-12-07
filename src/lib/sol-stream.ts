import { z } from "zod";

const streamEvent = z.discriminatedUnion("type", [
  z.object({ type: z.literal("progress") }),
  z.object({ type: z.literal("delta"), text: z.string() }),
  z.object({ type: z.literal("done"), saved: z.literal(true) }),
  z.object({ type: z.literal("error"), message: z.string() }),
]);

// A terminal event completes the answer; transport cleanup must not hold the UI open.
export async function readSolStream(
  body: ReadableStream<Uint8Array>,
  onDelta: (text: string) => void,
  onProgress: () => void = () => {},
) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  const consume = (line: string) => {
    if (!line.trim()) return false;
    const event = streamEvent.parse(JSON.parse(line));
    if (event.type === "error") throw new Error(event.message);
    if (event.type === "delta") onDelta(event.text);
    if (event.type === "progress") onProgress();
    return event.type === "done";
  };
  try {
    while (true) {
      const chunk = await reader.read();
      buffer += decoder.decode(chunk.value, { stream: !chunk.done });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";
      for (const line of lines) if (consume(line)) return;
      if (chunk.done) {
        if (buffer && consume(buffer)) return;
        throw new Error(
          "A resposta foi interrompida. Tente uma nova pergunta ou fale no WhatsApp.",
        );
      }
    }
  } finally {
    reader.releaseLock();
  }
}

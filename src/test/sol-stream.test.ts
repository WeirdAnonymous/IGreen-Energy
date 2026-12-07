import { describe, expect, it, vi } from "vitest";
import { readSolStream } from "../lib/sol-stream";

const encode = (text: string) => new TextEncoder().encode(text);

describe("Sol response lifecycle", () => {
  it("finishes on done even when the connection stays open for server cleanup", async () => {
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(encode('{"type":"delta","text":"Olá"}\n{"type":"done","saved":true}\n'));
      },
    });
    const parts: string[] = [];
    await readSolStream(body, (part) => parts.push(part));
    expect(parts).toEqual(["Olá"]);
  });

  it("reads split UTF-8 chunks and a final event without a newline", async () => {
    const data = encode(
      '{"type":"progress"}\n{"type":"delta","text":"Conexão"}\n{"type":"done","saved":true}',
    );
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        for (const byte of data) controller.enqueue(new Uint8Array([byte]));
        controller.close();
      },
    });
    const parts: string[] = [];
    const progress = vi.fn();
    await readSolStream(body, (part) => parts.push(part), progress);
    expect(parts.join("")).toBe("Conexão");
    expect(progress).toHaveBeenCalledTimes(1);
  });

  it("surfaces terminal errors instead of leaving a pending answer", async () => {
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(encode('{"type":"error","message":"Resposta indisponível"}\n'));
      },
    });
    await expect(readSolStream(body, () => {})).rejects.toThrow("Resposta indisponível");
  });

  it("rejects a disconnected answer without a completion event", async () => {
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.close();
      },
    });
    await expect(readSolStream(body, () => {})).rejects.toThrow("A resposta foi interrompida");
  });

  it("rejects an unsaved completion event instead of treating a partial answer as saved", async () => {
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(encode('{"type":"done"}\n'));
        controller.close();
      },
    });
    await expect(readSolStream(body, () => {})).rejects.toThrow();
  });
});

import { afterEach, describe, expect, it, vi } from "vitest";
import { getSolAIConfig, SolAIError, streamSolCompletion } from "../lib/sol-ai-provider.server";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("Sol provider adapter", () => {
  it("does not select or assume a provider when configuration is missing", () => {
    vi.stubEnv("SOL_AI_BASE_URL", "");
    vi.stubEnv("SOL_AI_API_KEY", "");
    vi.stubEnv("SOL_AI_MODEL", "");
    expect(getSolAIConfig().configured).toBe(false);
  });

  it("streams text from a compatible SSE endpoint", async () => {
    vi.stubEnv("SOL_AI_BASE_URL", "https://ai.example/v1");
    vi.stubEnv("SOL_AI_API_KEY", "test-secret");
    vi.stubEnv("SOL_AI_MODEL", "example-model");
    const encoder = new TextEncoder();
    vi.stubGlobal("fetch", vi.fn(async () => new Response(
      new ReadableStream({
        start(controller) {
          controller.enqueue(encoder.encode('data: {"choices":[{"delta":{"content":"Olá"}}]}\n\n'));
          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        },
      }),
      { headers: { "Content-Type": "text/event-stream" } },
    )));

    const chunks: string[] = [];
    for await (const chunk of streamSolCompletion({
      instructions: "Seja clara.",
      messages: [{ role: "user", content: "Oi" }],
      signal: new AbortController().signal,
    })) chunks.push(chunk);
    expect(chunks.join("")).toBe("Olá");
  });

  it("returns a clear configuration error when no provider is set", async () => {
    vi.stubEnv("SOL_AI_BASE_URL", "");
    vi.stubEnv("SOL_AI_API_KEY", "");
    vi.stubEnv("SOL_AI_MODEL", "");
    const iterator = streamSolCompletion({
      instructions: "",
      messages: [],
      signal: new AbortController().signal,
    });
    await expect(iterator.next()).rejects.toBeInstanceOf(SolAIError);
  });
});

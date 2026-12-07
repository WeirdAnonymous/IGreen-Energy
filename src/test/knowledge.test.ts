import { describe, expect, it } from "vitest";
import { searchKnowledge } from "../lib/knowledge";

describe("Central de conhecimento", () => {
  it("encontra conteúdo mesmo sem acentos e considerando todas as palavras", () => {
    const results = searchKnowledge("ativacao seguro");
    expect(results.length).toBeGreaterThan(0);
    expect(results.some((entry) => entry.connection === "seguros")).toBe(true);
  });

  it("não apresenta resultados quando falta uma palavra da busca", () => {
    expect(searchKnowledge("green palavrainexistente")).toEqual([]);
  });
});

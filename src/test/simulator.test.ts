import { describe, expect, it } from "vitest";
import { allowedDiscounts, simulateGreen } from "../lib/simulator";

describe("Simulador ilustrativo Green", () => {
  it("desconta apenas o consumo acima do custo mínimo monofásico", () => {
    const result = simulateGreen({
      consumptionKwh: 500,
      tariffPerKwh: 1,
      discountPercent: 10,
      connectionType: "monofasica",
    });
    expect(result.eligibleKwh).toBe(470);
    expect(result.discountValue).toBe(47);
    expect(result.minimumValue).toBe(30);
    expect(result.illustrativeTotal).toBe(453);
  });

  it("usa o mínimo de 100 kWh em uma ligação trifásica", () => {
    const result = simulateGreen({
      consumptionKwh: 1200,
      tariffPerKwh: 0.8,
      discountPercent: 14,
      connectionType: "trifasica",
    });
    expect(result.minimumKwh).toBe(100);
    expect(result.eligibleKwh).toBe(1100);
    expect(result.discountValue).toBeCloseTo(123.2);
  });

  it("oferece somente os percentuais de referência indicados no guia", () => {
    expect(allowedDiscounts(999)).toEqual([8, 10]);
    expect(allowedDiscounts(1000)).toEqual([8, 10, 12, 14]);
    expect(allowedDiscounts(99)).toEqual([]);
  });

  it("não aceita um percentual fora da referência para o consumo", () => {
    expect(() =>
      simulateGreen({
        consumptionKwh: 900,
        tariffPerKwh: 1,
        discountPercent: 14,
        connectionType: "monofasica",
      }),
    ).toThrow("percentual");
  });
});

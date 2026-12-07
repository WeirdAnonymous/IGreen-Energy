export type ConnectionType = "monofasica" | "bifasica" | "trifasica";

export type SimulationInput = {
  consumptionKwh: number;
  tariffPerKwh: number;
  discountPercent: number;
  connectionType: ConnectionType;
};

export const minimumKwh: Record<ConnectionType, number> = {
  monofasica: 30,
  bifasica: 50,
  trifasica: 100,
};

export function allowedDiscounts(consumptionKwh: number) {
  if (consumptionKwh < 100) return [];
  if (consumptionKwh <= 999) return [8, 10];
  return [8, 10, 12, 14];
}

export function simulateGreen(input: SimulationInput) {
  const { consumptionKwh, tariffPerKwh, discountPercent, connectionType } = input;
  if (!Number.isFinite(consumptionKwh) || consumptionKwh < 100 || consumptionKwh > 100000)
    throw new Error("Informe um consumo entre 100 e 100.000 kWh.");
  if (!Number.isFinite(tariffPerKwh) || tariffPerKwh <= 0 || tariffPerKwh > 20)
    throw new Error("Informe uma tarifa maior que zero e de até R$ 20 por kWh.");
  if (!allowedDiscounts(consumptionKwh).includes(discountPercent))
    throw new Error("Escolha um percentual de referência compatível com o consumo informado.");

  const minimum = minimumKwh[connectionType];
  const eligibleKwh = Math.max(0, consumptionKwh - minimum);
  const minimumKwhCharged = Math.min(consumptionKwh, minimum);
  const creditValue = eligibleKwh * tariffPerKwh;
  const discountValue = creditValue * (discountPercent / 100);
  const minimumValue = minimumKwhCharged * tariffPerKwh;
  return {
    minimumKwh: minimumKwhCharged,
    eligibleKwh,
    originalReference: consumptionKwh * tariffPerKwh,
    creditValue,
    discountValue,
    minimumValue,
    discountedCreditValue: creditValue - discountValue,
    illustrativeTotal: minimumValue + creditValue - discountValue,
  };
}

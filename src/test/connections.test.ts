import { describe, expect, it } from "vitest";
import { recommend, greenRegistrationUrl, connections } from "@/lib/connections";
import { eventSchema } from "@/lib/metrics.functions";
import guideContent from "@/lib/guide-content.json";
import { licenseeWhatsApp, whatsappUrl } from "@/lib/contact";
describe("Connection selection and official registration", () => {
  it("uses the exact WhatsApp number given by the user", () => {
    expect(licenseeWhatsApp).toBe("5551984394480");
    expect(new URL(whatsappUrl()).pathname).toBe("/5551984394480");
  });
  it("uses the exact licensee referral destination", () => {
    expect(greenRegistrationUrl).toBe(
      "https://green.igreenenergy.com.br/autoconexao/?id=106969&desc=max",
    );
  });
  it("offers Green for savings without installation", () => {
    expect(recommend("save")).toEqual(["green"]);
  });
  it("offers Solar and Placas for own generation", () => {
    expect(recommend("own")).toEqual(["solar", "placas"]);
  });
  it("offers Livre for medium and high voltage businesses", () => {
    expect(recommend("business")).toEqual(["livre"]);
  });
  it("presents the eight connections and the iGreen Club app", () => {
    expect(connections.map((c) => c.id).sort()).toEqual([
      "aqua",
      "club",
      "green",
      "livre",
      "mob",
      "placas",
      "seguros",
      "solar",
      "telecom",
    ]);
  });
  it("offers Aqua for water savings", () => {
    expect(recommend("water")).toEqual(["aqua"]);
  });
  it("offers iGreen Club for benefits and Telemedicine", () => {
    expect(recommend("benefits")).toEqual(["club"]);
  });
  it("keeps the public Mob guide focused on drivers, not licensee operations", () => {
    const mobText = JSON.stringify(guideContent.mob).toLocaleLowerCase("pt-BR");
    expect(mobText).toContain("motorista");
    expect(mobText).toContain("preço por kwh");
    expect(mobText).not.toContain("investidor");
    expect(mobText).not.toContain("licença mob");
    expect(mobText).not.toContain("faturamento bruto");
  });
  it("keeps the confirmed Aqua price and customer warranty visible", () => {
    const aquaText = JSON.stringify(guideContent.aqua).toLocaleLowerCase("pt-BR");
    expect(aquaText).toContain("R$ 150,00");
    expect(aquaText).toContain("1 ano contra defeitos de fabricação");
    expect(aquaText).toContain("vida útil estimada de 5 anos");
  });
  it("includes iGreen Club and Telemedicina in the customer guide", () => {
    const clubText = JSON.stringify(guideContent.club);
    expect(clubText).toContain("Telemedicina");
    expect(clubText).toContain("R$ 19,90");
    expect(clubText).toContain("R$ 29,90");
    expect(clubText).toContain("R$ 49,90");
  });
  it("rejects unsupported metric types", () => {
    expect(
      eventSchema.safeParse({
        event_type: "registered_client",
        connection: "green",
        source: "direct",
      }).success,
    ).toBe(false);
  });
});

import { describe, expect, it } from "vitest";
import { recommend, greenRegistrationUrl, connections } from "@/lib/connections";
import { eventSchema } from "@/lib/metrics.functions";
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
  it("presents all eight connections", () => {
    expect(connections.map((c) => c.id).sort()).toEqual([
      "aqua",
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

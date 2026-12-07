import { describe, expect, it } from "vitest";
import { sameOrigin } from "../lib/request-origin";

describe("Sol same-origin protection behind the preview proxy", () => {
  it("accepts the user's same-origin preview request despite an internal host rewrite", () => {
    const request = new Request("http://localhost:8080/api/public/sol/session", {
      headers: {
        origin: "https://preview.igreen.example",
        "sec-fetch-site": "same-origin",
        "x-forwarded-host": "internal-preview:8080",
      },
    });
    expect(sameOrigin(request)).toBe(true);
  });
  it.each(["cross-site", "same-site", "none"])(
    "rejects %s browser requests even with a matching host",
    (site) => {
      const request = new Request("https://example.com/api/public/sol/session", {
        headers: { origin: "https://example.com", "sec-fetch-site": site },
      });
      expect(sameOrigin(request)).toBe(false);
    },
  );
  it("rejects missing, null and malformed origins", () => {
    for (const origin of ["", "null", "invalid", "https://example.com/path", "ftp://example.com"]) {
      expect(
        sameOrigin(
          new Request("https://example.com", {
            headers: { origin, "sec-fetch-site": "same-origin" },
          }),
        ),
      ).toBe(false);
    }
  });
  it("requires an exact origin without browser Fetch Metadata", () => {
    expect(
      sameOrigin(
        new Request("https://example.com", { headers: { origin: "https://example.com" } }),
      ),
    ).toBe(true);
    expect(
      sameOrigin(
        new Request("https://example.com", { headers: { origin: "https://other.example.com" } }),
      ),
    ).toBe(false);
    expect(
      sameOrigin(new Request("https://example.com", { headers: { origin: "http://example.com" } })),
    ).toBe(false);
  });
});

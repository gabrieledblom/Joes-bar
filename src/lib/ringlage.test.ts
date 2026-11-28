import { describe, expect, it, vi } from "vitest";

// Ringläge: sajten visar menyn och gästen ringer in. Servern får aldrig ta
// emot eller ta betalt för en order, hur den än skickas in.
vi.mock("@/data/restaurang", async (importOriginal) => {
  const verklig = await importOriginal<typeof import("@/data/restaurang")>();
  return {
    ...verklig,
    bestallning: { ...verklig.bestallning, aktiv: false },
  };
});

const { kundordersSchema, OrderFel, valideraOchRaknaOm } = await import(
  "./order-validering"
);
const { POST } = await import("@/app/api/order/route");

const giltigOrder = {
  namn: "Elin Sandberg",
  telefon: "070-412 88 31",
  epost: "",
  typ: "avhamtning",
  bordsnummer: null,
  notering: "",
  rader: [{ rattId: "pizza-the-classic", antal: 1 }],
};

describe("ringläge", () => {
  it("avvisar en fullt giltig order i valideringen", () => {
    expect(() =>
      valideraOchRaknaOm(kundordersSchema.parse(giltigOrder)),
    ).toThrow(OrderFel);
  });

  it("svarar 503 på ett orderanrop och skapar ingen betalning", async () => {
    const svar = await POST(
      new Request("http://localhost/api/order", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(giltigOrder),
      }),
    );
    expect(svar.status).toBe(503);
    const kropp = (await svar.json()) as { fel: string };
    expect(kropp.fel).toMatch(/stängd/i);
  });
});

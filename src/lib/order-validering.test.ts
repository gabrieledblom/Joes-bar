import { describe, expect, it, vi } from "vitest";
import { z } from "zod";
import {
  kravKontaktvag,
  kundordersSchema,
  normaliseraTelefon,
  OrderFel,
  valideraOchRaknaOm,
} from "./order-validering";
import { hittaRatt } from "@/data/menu-data";

// Hela den riktiga menyn är fullt prissatt, så testet för "rätt utan pris"
// kan inte peka på en riktig rätt. Burgare och sides ligger inte heller på
// menyn just nu, men koden för side-val ska fungera den dag de kommer
// tillbaka. Därför läggs påhittade rätter in vid sidan av den riktiga menyn.
vi.mock("@/data/menu-data", async (importOriginal) => {
  const verklig = await importOriginal<typeof import("@/data/menu-data")>();
  const testRattUtanPris = {
    id: "test-utan-pris",
    kategori: "sides" as const,
    namn: "Test utan pris",
    beskrivning: "Bara för test",
    pris: null,
    tillganglig: true,
  };
  const testBurgare = {
    id: "test-burgare",
    kategori: "smash-burgare" as const,
    namn: "Testburgare",
    beskrivning: "Bara för test",
    pris: 147,
    tillganglig: true,
  };
  const testSide = {
    id: "test-side",
    kategori: "sides" as const,
    namn: "Testpommes",
    beskrivning: "Bara för test",
    pris: 47,
    tillganglig: true,
  };
  const extra = [testRattUtanPris, testBurgare, testSide];
  return {
    ...verklig,
    hittaRatt: (id: string) =>
      extra.find((r) => r.id === id) ?? verklig.hittaRatt(id),
  };
});

// Sajten kan stå i ringläge (bestallning.aktiv = false), där servern vägrar
// alla ordrar - det testas i ringlage.test.ts. Här testas prisberäkningen och
// valideringen som gäller den dag onlinebeställningen slås på igen.
vi.mock("@/data/restaurang", async (importOriginal) => {
  const verklig = await importOriginal<typeof import("@/data/restaurang")>();
  return {
    ...verklig,
    bestallning: { ...verklig.bestallning, aktiv: true },
  };
});

type Inmatning = Partial<z.input<typeof kundordersSchema>>;

function order(over: Inmatning = {}) {
  return kundordersSchema.parse({
    namn: "Elin Sandberg",
    telefon: "070-412 88 31",
    epost: "",
    typ: "avhamtning",
    bordsnummer: null,
    notering: "",
    rader: [{ rattId: "pizza-margaritha", antal: 2 }],
    ...over,
  });
}

describe("prisberäkning på servern", () => {
  it("räknar om priset från menyn, inte från klienten", () => {
    const { summaOren, rader } = valideraOchRaknaOm(order());
    // Margaritha (klass 1) kostar 60 kr, två stycken.
    expect(summaOren).toBe(12000);
    expect(rader[0].styckprisOren).toBe(6000);
  });

  it("fryser rättens namn och pris på ordern", () => {
    const { rader } = valideraOchRaknaOm(order());
    expect(rader[0].namn).toBe(hittaRatt("pizza-margaritha")!.namn);
  });

  it("summerar flera rader", () => {
    const { summaOren } = valideraOchRaknaOm(
      order({
        rader: [
          { rattId: "pizza-margaritha", antal: 1 },
          { rattId: "ovrigt-pommestallrik", antal: 3 },
        ],
      }),
    );
    // Margaritha 60 kr + tre Pommestallrikar à 30 kr.
    expect(summaOren).toBe(6000 + 3 * 3000);
  });
});

describe("side till smash-burgare", () => {
  it("lägger på sidens pris på burgarens styckpris", () => {
    const { rader, summaOren } = valideraOchRaknaOm(
      order({
        rader: [
          { rattId: "test-burgare", antal: 1, sideId: "test-side" },
        ],
      }),
    );
    // Testburgaren kostar 147 kr, testsiden 47 kr.
    expect(rader[0].styckprisOren).toBe(19400);
    expect(rader[0].sideNamn).toBe("Testpommes");
    expect(summaOren).toBe(19400);
  });

  it("går bra utan side ('bara burgare')", () => {
    const { rader } = valideraOchRaknaOm(
      order({ rader: [{ rattId: "test-burgare", antal: 1 }] }),
    );
    expect(rader[0].styckprisOren).toBe(14700);
    expect(rader[0].sideNamn).toBeUndefined();
  });

  it("avvisar en side till en rätt som inte har sideval", () => {
    expect(() =>
      valideraOchRaknaOm(
        order({
          rader: [
            { rattId: "pizza-margaritha", antal: 1, sideId: "test-side" },
          ],
        }),
      ),
    ).toThrow(/side/);
  });

  it("avvisar en side som inte finns", () => {
    expect(() =>
      valideraOchRaknaOm(
        order({
          rader: [
            { rattId: "test-burgare", antal: 1, sideId: "hittepa" },
          ],
        }),
      ),
    ).toThrow(OrderFel);
  });
});

describe("fria tillval på pizza", () => {
  it("lägger på tillvalens pris utan att kräva något val", () => {
    const { rader } = valideraOchRaknaOm(
      order({ rader: [{ rattId: "pizza-margaritha", antal: 1 }] }),
    );
    expect(rader[0].styckprisOren).toBe(6000);
    expect(rader[0].tillvalNamn).toBeUndefined();
  });

  it("lägger på glutenfri botten och veganost på pizzans styckpris", () => {
    const { rader, summaOren } = valideraOchRaknaOm(
      order({
        rader: [
          {
            rattId: "pizza-margaritha",
            antal: 1,
            tillval: ["pizza-glutenfri-botten", "pizza-veganost"],
          },
        ],
      }),
    );
    // Margaritha 60 kr + glutenfri botten 40 kr + veganost 30 kr.
    expect(rader[0].styckprisOren).toBe(13000);
    expect(rader[0].tillvalNamn).toEqual(["Glutenfri botten", "Veganost"]);
    expect(summaOren).toBe(13000);
  });

  it("avvisar ett tillval som inte finns på rätten", () => {
    expect(() =>
      valideraOchRaknaOm(
        order({
          rader: [
            {
              rattId: "test-burgare",
              antal: 1,
              tillval: ["pizza-glutenfri-botten"],
            },
          ],
        }),
      ),
    ).toThrow(OrderFel);
  });
});

describe("ris eller pommes till Tallrik", () => {
  it("kräver ett val av tillbehör", () => {
    expect(() =>
      valideraOchRaknaOm(
        order({
          rader: [{ rattId: "kebab-tallrik", antal: 1, protein: "Kebab" }],
        }),
      ),
    ).toThrow(/ris eller pommes/i);
  });

  it("släpper igenom med protein och tillbehör valda", () => {
    const { rader } = valideraOchRaknaOm(
      order({
        rader: [
          {
            rattId: "kebab-tallrik",
            antal: 1,
            protein: "Gyros",
            tillbehor: "Ris",
          },
        ],
      }),
    );
    expect(rader[0].tillbehor).toBe("Ris");
  });
});

describe("val som inte hör till rätten", () => {
  it("tar inte med protein eller ris/pommes till köket där de inte hör hemma", () => {
    const { rader } = valideraOchRaknaOm(
      order({
        rader: [
          {
            rattId: "pizza-margaritha",
            antal: 1,
            protein: "Kebab",
            tillbehor: "Ris",
          },
        ],
      }),
    );
    expect(rader[0].protein).toBeUndefined();
    expect(rader[0].tillbehor).toBeUndefined();
  });

  it("tar inte betalt två gånger för samma tillval", () => {
    expect(() =>
      valideraOchRaknaOm(
        order({
          rader: [
            {
              rattId: "pizza-margaritha",
              antal: 1,
              tillval: ["pizza-veganost", "pizza-veganost"],
            },
          ],
        }),
      ),
    ).toThrow(/två gånger/);
  });
});

describe("rätter som köket markerat slut", () => {
  it("avvisar en slutsåld rätt", () => {
    expect(() =>
      valideraOchRaknaOm(order(), new Set(["pizza-margaritha"])),
    ).toThrow(/slut för i dag/);
  });

  it("avvisar en slutsåld side till en burgare", () => {
    expect(() =>
      valideraOchRaknaOm(
        order({
          rader: [
            { rattId: "test-burgare", antal: 1, sideId: "test-side" },
          ],
        }),
        new Set(["test-side"]),
      ),
    ).toThrow(/Testpommes är tyvärr slut/);
  });

  it("släpper igenom allt annat", () => {
    expect(() =>
      valideraOchRaknaOm(order(), new Set(["pizza-capri"])),
    ).not.toThrow();
  });
});

describe("rätter som inte går att beställa", () => {
  it("avvisar en rätt utan pris", () => {
    expect(() =>
      valideraOchRaknaOm(
        order({ rader: [{ rattId: "test-utan-pris", antal: 1 }] }),
      ),
    ).toThrow(OrderFel);
  });

  it("avvisar en rätt som inte finns", () => {
    expect(() =>
      valideraOchRaknaOm(order({ rader: [{ rattId: "hittepa", antal: 1 }] })),
    ).toThrow(OrderFel);
  });

  it("kräver protein till kebabrätter", () => {
    expect(() =>
      valideraOchRaknaOm(order({ rader: [{ rattId: "kebab-rulle", antal: 1 }] })),
    ).toThrow(/Välj protein/);
  });

  it("släpper igenom kebab med valt protein", () => {
    const { rader } = valideraOchRaknaOm(
      order({
        rader: [{ rattId: "kebab-rulle", antal: 1, protein: "Falafel" }],
      }),
    );
    expect(rader[0].protein).toBe("Falafel");
  });
});

describe("tak för en onlinebeställning", () => {
  it("avvisar en beställning över 10 000 kr", () => {
    // 99 st Hamburgartallrik à 110 kr = 10 890 kr.
    expect(() =>
      valideraOchRaknaOm(
        order({ rader: [{ rattId: "ovrigt-hamburgartallrik", antal: 99 }] }),
      ),
    ).toThrow(/för stor/);
  });

  it("släpper igenom ett stort men rimligt sällskap", () => {
    expect(() =>
      valideraOchRaknaOm(
        order({ rader: [{ rattId: "ovrigt-hamburgartallrik", antal: 20 }] }),
      ),
    ).not.toThrow();
  });
});

describe("bordsbeställning", () => {
  it("kräver bordsnummer", () => {
    expect(() =>
      valideraOchRaknaOm(order({ typ: "bord", bordsnummer: null })),
    ).toThrow(/bordsnummer/i);
  });

  it("accepterar ett giltigt bordsnummer", () => {
    expect(() =>
      valideraOchRaknaOm(order({ typ: "bord", bordsnummer: 7 })),
    ).not.toThrow();
  });
});

describe("telefonnummer", () => {
  it.each([
    ["070-412 88 31", "+46704128831"],
    ["0704128831", "+46704128831"],
    ["+46 70 412 88 31", "+46704128831"],
    ["0046704128831", "+46704128831"],
  ])("normaliserar %s", (inmatning, forvantat) => {
    expect(normaliseraTelefon(inmatning)).toBe(forvantat);
  });

  it("avvisar skräp", () => {
    expect(normaliseraTelefon("hej")).toBeNull();
  });
});

describe("kontaktväg för kvittot", () => {
  it("kräver telefon eller e-post", () => {
    expect(() => kravKontaktvag(order({ telefon: "", epost: "" }))).toThrow(
      OrderFel,
    );
  });

  it("godtar bara e-post", () => {
    const { epost, telefon } = kravKontaktvag(
      order({ telefon: "", epost: "Elin@Example.SE" }),
    );
    expect(epost).toBe("elin@example.se");
    expect(telefon).toBeNull();
  });

  it("avvisar ett ifyllt men trasigt nummer", () => {
    expect(() =>
      kravKontaktvag(order({ telefon: "12", epost: "elin@example.se" })),
    ).toThrow(/Mobilnumret/);
  });
});

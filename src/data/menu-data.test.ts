import { describe, expect, it } from "vitest";
import {
  garAttBestalla,
  kategorier,
  menyn,
  ratterIKategori,
  type MenuItem,
} from "./menu-data";

describe("menyns data", () => {
  it("har unika id:n", () => {
    const idn = menyn.map((r) => r.id);
    expect(new Set(idn).size).toBe(idn.length);
  });

  it("har bara kategorier som finns i listan", () => {
    const kanda = new Set(kategorier.map((k) => k.id));
    for (const ratt of menyn) {
      expect(kanda.has(ratt.kategori)).toBe(true);
    }
  });

  it("har namn på varje rätt, och beskrivning där menyn har en", () => {
    for (const ratt of menyn) {
      expect(ratt.namn.length).toBeGreaterThan(0);
      expect(typeof ratt.beskrivning).toBe("string");
    }
  });

  it("har bara positiva heltalspriser eller null", () => {
    for (const ratt of menyn) {
      if (ratt.pris === null) continue;
      expect(Number.isInteger(ratt.pris)).toBe(true);
      expect(ratt.pris).toBeGreaterThan(0);
    }
  });

  it("har rätter i varje kategori", () => {
    for (const kategori of kategorier) {
      expect(ratterIKategori(kategori.id).length).toBeGreaterThan(0);
    }
  });
});

describe("garAttBestalla", () => {
  it("stoppar rätter utan pris", () => {
    // Byggd på ett påhittat exempel, inte menyn: hela menyn är just nu
    // fullt prissatt, men den här spärren måste ändå fungera nästa gång
    // en rätt läggs in innan priset är klart.
    const utanPris: MenuItem = {
      id: "test-utan-pris",
      kategori: "sides",
      namn: "Test",
      beskrivning: "Test",
      pris: null,
      tillganglig: true,
    };
    expect(garAttBestalla(utanPris)).toBe(false);
  });

  it("släpper igenom prissatta rätter i lager", () => {
    const medPris = menyn.find((r) => r.pris !== null && r.tillganglig)!;
    expect(garAttBestalla(medPris)).toBe(true);
  });
});

describe("den tryckta menyn", () => {
  const pizzor = menyn.filter((r) => r.kategori.startsWith("pizza-klass-"));

  it("har 26 pizzor med de tryckta numren 1 till 26", () => {
    const nummer = pizzor.map((p) => p.nummer).sort((a, b) => a! - b!);
    expect(nummer).toEqual(Array.from({ length: 26 }, (_, i) => i + 1));
  });

  it("har klasspriserna 60, 80 och 100 kr på rätt nummer", () => {
    for (const p of pizzor) {
      const forvantat = p.nummer! <= 10 ? 60 : p.nummer! <= 20 ? 80 : 100;
      expect(p.pris, `${p.nummer} ${p.namn}`).toBe(forvantat);
    }
  });

  it("har kebabrätterna och övrigt till menyns priser", () => {
    const pris = (id: string) => menyn.find((r) => r.id === id)?.pris;
    expect(pris("kebab-pitabrod")).toBe(60);
    expect(pris("kebab-rulle")).toBe(80);
    expect(pris("kebab-tallrik")).toBe(110);
    expect(pris("kebab-salladsbowl")).toBe(110);
    expect(pris("ovrigt-hamburgartallrik")).toBe(110);
    expect(pris("ovrigt-fish-chips")).toBe(110);
    expect(pris("ovrigt-flasknoisette")).toBe(110);
    expect(pris("ovrigt-schnitzel")).toBe(110);
    expect(pris("ovrigt-pommestallrik")).toBe(30);
  });

  it("har bara nummer på pizzorna", () => {
    for (const r of menyn.filter((r) => !r.kategori.startsWith("pizza-klass-"))) {
      expect(r.nummer).toBeUndefined();
    }
  });
});

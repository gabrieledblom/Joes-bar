/* ============================================================================
 * MENYN - ENDA STÄLLET DÄR RÄTTER OCH PRISER ÄNDRAS
 * ============================================================================
 *
 * Vill du ändra ett pris, lägga till en rätt eller ta bort något ur menyn?
 * Gör det HÄR. Ingen annan fil behöver röras. Priserna slår igenom överallt:
 * menyn, varukorgen, betalningen, kvittot och köksskärmen.
 *
 * ATT ÄNDRA ETT PRIS
 *   pris: 113   ->   pris: 119
 *
 * ATT SÄTTA PRIS PÅ EN RÄTT SOM SAKNAR DET
 *   pris: null  ->   pris: 129
 *   Så länge priset är null visas "Pris kommer snart" och rätten går inte
 *   att lägga i varukorgen. Ingen gäst kan beställa något utan pris.
 *
 * ATT TILLFÄLLIGT TA BORT EN RÄTT (slut i köket)
 *   tillganglig: true  ->  tillganglig: false
 *
 * Alla priser anges i hela kronor.
 * ==========================================================================*/

export type Kategori =
  | "pizza-klass-1"
  | "pizza-klass-2"
  | "pizza-klass-3"
  | "kebab-gyros"
  | "ovrigt"
  // Finns kvar för att side-valet till burgare ska fungera den dag burgare
  // och sides läggs tillbaka på menyn. Inga rätter hör hit just nu.
  | "smash-burgare"
  | "sides";

export interface MenuItem {
  id: string;
  kategori: Kategori;
  /** Numret på den tryckta menyn. Det man säger i telefonen: "nummer 14". */
  nummer?: number;
  namn: string;
  /** Kan vara tom när rätten inte har någon beskrivning på menyn. */
  beskrivning: string;
  /** Hela kronor. null = priset är inte satt än; rätten går inte att beställa. */
  pris: number | null;
  bildUrl?: string;
  tillganglig: boolean;
}

export interface KategoriInfo {
  id: Kategori;
  namn: string;
  underrubrik: string;
  /** Styr kategorins identitetsfärg. Se src/app/globals.css. */
  farg: "rosa" | "gul" | "cyan" | "orange";
}

/* -------------------------------------------------------------------------
 * Kategorierna, i den ordning de visas. Samma indelning som den tryckta menyn.
 * ---------------------------------------------------------------------- */
export const kategorier: KategoriInfo[] = [
  {
    id: "pizza-klass-1",
    namn: "Pizza klass 1",
    underrubrik: "Alla 60 kr · serveras med ost & tomatsås",
    farg: "rosa",
  },
  {
    id: "pizza-klass-2",
    namn: "Pizza klass 2",
    underrubrik: "Alla 80 kr · serveras med ost & tomatsås",
    farg: "gul",
  },
  {
    id: "pizza-klass-3",
    namn: "Pizza klass 3",
    underrubrik: "Alla 100 kr · serveras med ost & tomatsås",
    farg: "cyan",
  },
  {
    id: "kebab-gyros",
    namn: "Kebabrätter",
    underrubrik: "Välj mellan Kebab · Gyros · Kyckling · Falafel",
    farg: "orange",
  },
  {
    id: "ovrigt",
    namn: "Övrigt",
    underrubrik: "Tallrikar",
    farg: "rosa",
  },
];

/* -------------------------------------------------------------------------
 * RÄTTERNA
 * ---------------------------------------------------------------------- */
export const menyn: MenuItem[] = [
  /* ---- PIZZA KLASS 1 · 60 KR ---------------------------------- */
  {
    id: "pizza-margaritha",
    kategori: "pizza-klass-1",
    nummer: 1,
    namn: "Margaritha",
    beskrivning: "Ost & tomatsås",
    pris: 60,
    tillganglig: true,
  },
  {
    id: "pizza-funghi",
    kategori: "pizza-klass-1",
    nummer: 2,
    namn: "Funghi",
    beskrivning: "Champinjoner",
    pris: 60,
    tillganglig: true,
  },
  {
    id: "pizza-vesuvio",
    kategori: "pizza-klass-1",
    nummer: 3,
    namn: "Vesuvio",
    beskrivning: "Skinka",
    pris: 60,
    tillganglig: true,
  },
  {
    id: "pizza-calzone",
    kategori: "pizza-klass-1",
    nummer: 4,
    namn: "Calzone",
    beskrivning: "Inbakad skinka",
    pris: 60,
    tillganglig: true,
  },
  {
    id: "pizza-capricciosa",
    kategori: "pizza-klass-1",
    nummer: 5,
    namn: "Capricciosa",
    beskrivning: "Skinka, champinjon",
    pris: 60,
    tillganglig: true,
  },
  {
    id: "pizza-hawaii",
    kategori: "pizza-klass-1",
    nummer: 6,
    namn: "Hawaii",
    beskrivning: "Skinka, ananas",
    pris: 60,
    tillganglig: true,
  },
  {
    id: "pizza-al-tonno",
    kategori: "pizza-klass-1",
    nummer: 7,
    namn: "Al Tonno",
    beskrivning: "Tonfisk, lök",
    pris: 60,
    tillganglig: true,
  },
  {
    id: "pizza-bolognese",
    kategori: "pizza-klass-1",
    nummer: 8,
    namn: "Bolognese",
    beskrivning: "Köttfärs, lök",
    pris: 60,
    tillganglig: true,
  },
  {
    id: "pizza-pompei",
    kategori: "pizza-klass-1",
    nummer: 9,
    namn: "Pompei",
    beskrivning: "Ägg, bacon & lök",
    pris: 60,
    tillganglig: true,
  },
  {
    id: "pizza-vegetariana",
    kategori: "pizza-klass-1",
    nummer: 10,
    namn: "Vegetariana",
    beskrivning: "Champinjon, oliver, paprika, lök & kronärtskocka",
    pris: 60,
    tillganglig: true,
  },
  /* ---- PIZZA KLASS 2 · 80 KR ---------------------------------- */
  {
    id: "pizza-bussola",
    kategori: "pizza-klass-2",
    nummer: 11,
    namn: "Bussola",
    beskrivning: "Skinka, räkor",
    pris: 80,
    tillganglig: true,
  },
  {
    id: "pizza-calzone-special",
    kategori: "pizza-klass-2",
    nummer: 12,
    namn: "Calzone Special",
    beskrivning: "Inbakad skinka, räkor & champinjoner",
    pris: 80,
    tillganglig: true,
  },
  {
    id: "pizza-azteka",
    kategori: "pizza-klass-2",
    nummer: 13,
    namn: "Azteka",
    beskrivning: "Skinka, jalapeño & tacosås",
    pris: 80,
    tillganglig: true,
  },
  {
    id: "pizza-mexicana",
    kategori: "pizza-klass-2",
    nummer: 14,
    namn: "Mexicana",
    beskrivning: "Köttfärs, jalapeño, lök & tacosås",
    pris: 80,
    tillganglig: true,
  },
  {
    id: "pizza-quattro-stagioni",
    kategori: "pizza-klass-2",
    nummer: 15,
    namn: "Quattro Stagioni",
    beskrivning: "Champinjon, skinka, räkor, musslor & kronärtskocka",
    pris: 80,
    tillganglig: true,
  },
  {
    id: "pizza-italiana",
    kategori: "pizza-klass-2",
    nummer: 16,
    namn: "Italiana",
    beskrivning: "Räkor, skinka & champinjon",
    pris: 80,
    tillganglig: true,
  },
  {
    id: "pizza-pepperoni",
    kategori: "pizza-klass-2",
    nummer: 17,
    namn: "Pepperoni",
    beskrivning: "Lök, paprika & pepperoni",
    pris: 80,
    tillganglig: true,
  },
  {
    id: "pizza-athena",
    kategori: "pizza-klass-2",
    nummer: 18,
    namn: "Athena",
    beskrivning: "Fetaost, oliver & tomat",
    pris: 80,
    tillganglig: true,
  },
  {
    id: "pizza-marinara",
    kategori: "pizza-klass-2",
    nummer: 19,
    namn: "Marinara",
    beskrivning: "Räkor & musslor",
    pris: 80,
    tillganglig: true,
  },
  {
    id: "pizza-tropicana",
    kategori: "pizza-klass-2",
    nummer: 20,
    namn: "Tropicana",
    beskrivning: "Banan, skinka, ananas & curry",
    pris: 80,
    tillganglig: true,
  },
  /* ---- PIZZA KLASS 3 · 100 KR ---------------------------------- */
  {
    id: "pizza-kebabpizza",
    kategori: "pizza-klass-3",
    nummer: 21,
    namn: "Kebabpizza",
    beskrivning: "Kebabkött, sallad, lök, tomat, fefferoni & sås",
    pris: 100,
    tillganglig: true,
  },
  {
    id: "pizza-gyrospizza",
    kategori: "pizza-klass-3",
    nummer: 22,
    namn: "Gyrospizza",
    beskrivning: "Gyroskött, sallad, lök, tomat, fefferoni & sås",
    pris: 100,
    tillganglig: true,
  },
  {
    id: "pizza-delmundo",
    kategori: "pizza-klass-3",
    nummer: 23,
    namn: "Delmundo",
    beskrivning: "Kyckling, champinjon, lök, paprika & oliver",
    pris: 100,
    tillganglig: true,
  },
  {
    id: "pizza-alpollo",
    kategori: "pizza-klass-3",
    nummer: 24,
    namn: "Alpollo",
    beskrivning: "Kyckling, ananas & curry",
    pris: 100,
    tillganglig: true,
  },
  {
    id: "pizza-oxfilepizza",
    kategori: "pizza-klass-3",
    nummer: 25,
    namn: "Oxfilépizza",
    beskrivning: "Oxfilé, lök, tomat & bearnaise",
    pris: 100,
    tillganglig: true,
  },
  {
    id: "pizza-acapulco",
    kategori: "pizza-klass-3",
    nummer: 26,
    namn: "Acapulco",
    beskrivning: "Oxfilé, lök, tacosås & jalapeño",
    pris: 100,
    tillganglig: true,
  },
  /* ---- KEBABRÄTTER ---------------------------------------------------- */
  {
    id: "kebab-pitabrod",
    kategori: "kebab-gyros",
    namn: "Pitabröd",
    beskrivning: "Sallad, tomat, lök, fefferoni & sås",
    pris: 60,
    tillganglig: true,
  },
  {
    id: "kebab-rulle",
    kategori: "kebab-gyros",
    namn: "Rulle",
    beskrivning: "Sallad, tomat, lök, fefferoni & sås",
    pris: 80,
    tillganglig: true,
  },
  {
    id: "kebab-tallrik",
    kategori: "kebab-gyros",
    namn: "Tallrik",
    beskrivning: "Sallad, tomat, lök, fefferoni & sås",
    pris: 110,
    tillganglig: true,
  },
  {
    id: "kebab-salladsbowl",
    kategori: "kebab-gyros",
    namn: "Salladsbowl",
    beskrivning: "Sallad, tomat, lök, gurka, fefferoni & sås",
    pris: 110,
    tillganglig: true,
  },
  /* ---- ÖVRIGT --------------------------------------------------------- */
  {
    id: "ovrigt-hamburgartallrik",
    kategori: "ovrigt",
    namn: "Hamburgartallrik",
    beskrivning: "150 g, serveras med pommes",
    pris: 110,
    tillganglig: true,
  },
  {
    id: "ovrigt-fish-chips",
    kategori: "ovrigt",
    namn: "Fish & Chips",
    beskrivning: "",
    pris: 110,
    tillganglig: true,
  },
  {
    id: "ovrigt-flasknoisette",
    kategori: "ovrigt",
    namn: "Fläsknoisette",
    beskrivning: "",
    pris: 110,
    tillganglig: true,
  },
  {
    id: "ovrigt-schnitzel",
    kategori: "ovrigt",
    namn: "Schnitzel",
    beskrivning: "",
    pris: 110,
    tillganglig: true,
  },
  {
    id: "ovrigt-pommestallrik",
    kategori: "ovrigt",
    namn: "Pommestallrik",
    beskrivning: "",
    pris: 30,
    tillganglig: true,
  },
];

/* -------------------------------------------------------------------------
 * TILLVAL: protein till Kebab & Gyros.
 * Gästen måste välja ett. Kostar inget extra, men köket behöver veta.
 * ---------------------------------------------------------------------- */
export const proteinval = [
  "Kebab",
  "Gyros",
  "Kyckling",
  "Falafel",
] as const;

export type Protein = (typeof proteinval)[number];

/** Rätter i den här kategorin kräver att gästen väljer protein. */
export const kategoriKraverProtein: Kategori[] = ["kebab-gyros"];

/**
 * Rätter i den här kategorin kommer utan side. Gästen väljer i dialogen
 * mellan "Bara burgare" eller "Med sides" - och i så fall exakt en side
 * från sides-menyn, som läggs på priset.
 */
export const kategoriHarSideval: Kategori[] = ["smash-burgare"];

/** Tillbehör som ingår i priset - gästen väljer bara vilket, inte om. */
export const tillbehorval = ["Ris", "Pommes"] as const;

export type Tillbehor = (typeof tillbehorval)[number];

/** Rätter (per id) där gästen måste välja ris eller pommes. Ingen prisskillnad. */
export const rattKraverTillbehor: string[] = ["kebab-tallrik"];

export interface Tillval {
  id: string;
  namn: string;
  /** Extra kronor utöver rättens grundpris. */
  prisTillagg: number;
}

/**
 * Fria tillval per kategori - till skillnad från sideval/tillbehör är de
 * här inte ett antingen-eller: gästen kan bocka för valfritt antal, även
 * inget alls. Just nu bara pizza (alla tre klasser): glutenfri botten och veganost.
 */
const pizzaTillval: Tillval[] = [
  { id: "pizza-glutenfri-botten", namn: "Glutenfri botten", prisTillagg: 40 },
  { id: "pizza-veganost", namn: "Veganost", prisTillagg: 30 },
];

export const kategoriTillval: Partial<Record<Kategori, Tillval[]>> = {
  "pizza-klass-1": pizzaTillval,
  "pizza-klass-2": pizzaTillval,
  "pizza-klass-3": pizzaTillval,
};

export function tillvalIKategori(kategori: Kategori): Tillval[] {
  return kategoriTillval[kategori] ?? [];
}

export function hittaTillval(id: string): Tillval | undefined {
  for (const lista of Object.values(kategoriTillval)) {
    const funnet = lista.find((t) => t.id === id);
    if (funnet) return funnet;
  }
  return undefined;
}

/* -------------------------------------------------------------------------
 * Uppslag som resten av appen använder. Rör inte.
 * ---------------------------------------------------------------------- */
const menyIndex = new Map(menyn.map((r) => [r.id, r]));

export function hittaRatt(id: string): MenuItem | undefined {
  return menyIndex.get(id);
}

/** En rätt går att beställa bara om den har ett pris och inte är slut. */
export function garAttBestalla(ratt: MenuItem): boolean {
  return ratt.tillganglig && ratt.pris !== null;
}

export function ratterIKategori(kategori: Kategori): MenuItem[] {
  return menyn.filter((r) => r.kategori === kategori);
}

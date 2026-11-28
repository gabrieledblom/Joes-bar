/* ============================================================================
 * UPPGIFTER OM RESTAURANGEN
 * ============================================================================
 * Adress, telefon, öppettider och beställningsregler. Ändra här, aldrig i
 * komponenterna. Fälten märkta TODO måste fyllas i innan sajten går live -
 * Stripes Swish-villkor kräver att kontaktuppgifter och villkor syns för
 * gästen (se /villkor).
 * ==========================================================================*/

export const restaurang = {
  namn: "Joe's Bar",
  tagline: "Mat & Bar",
  ort: "Järna",
  land: "Sweden",

  adress: {
    gata: "Turingevägen 5",
    postnummer: "153 36",
    postort: "Järna",
  },
  /** Visningsformat, t.ex. "08-551 700 00" */
  telefon: "08-88 09 96",
  /** Uppringningsbart, t.ex. "+46855170000" */
  telefonE164: "+468880996",
  /** Visas på sajten och används som svarsadress på kvittomejl. */
  epost: "joesbarkok@gmail.com",
  orgnr: "559514-5219",

  /** Visas längst ned på sajten. */
  byggare: "G.E",

  /** Driver Stripe-redirects och länkar i kvitton. Sätt NEXT_PUBLIC_SITE_URL i Vercel. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export const harKontaktuppgifter =
  restaurang.telefon.length > 0 && restaurang.adress.gata.length > 0;

/* -------------------------------------------------------------------------
 * ÖPPETTIDER
 * Stängt = null. Stängning efter midnatt skrivs som mer än 24:
 * fredagens "25:00" betyder 01:00 natten till lördag.
 * ---------------------------------------------------------------------- */
export type Veckodag = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

export interface Oppettid {
  open: string;
  close: string;
}

export const oppettider: Record<Veckodag, Oppettid | null> = {
  mon: { open: "11:00", close: "21:00" },
  tue: { open: "11:00", close: "21:00" },
  wed: { open: "11:00", close: "21:00" },
  thu: { open: "11:00", close: "21:00" },
  fri: { open: "11:00", close: "25:00" },
  sat: { open: "12:00", close: "25:00" },
  sun: { open: "12:00", close: "21:00" },
};

export const dagOrdning: Veckodag[] = [
  "mon",
  "tue",
  "wed",
  "thu",
  "fri",
  "sat",
  "sun",
];

export const dagNamn: Record<Veckodag, string> = {
  mon: "Måndag",
  tue: "Tisdag",
  wed: "Onsdag",
  thu: "Torsdag",
  fri: "Fredag",
  sat: "Lördag",
  sun: "Söndag",
};

/* -------------------------------------------------------------------------
 * BESTÄLLNING
 * ---------------------------------------------------------------------- */
export const bestallning = {
  /**
   * false = RINGLÄGE: gästen ser menyn och ringer in sin beställning. Inget går
   * att lägga i varukorgen eller betala på sajten, och servern tar inte emot
   * ordrar. true = onlinebeställning med betalning via Stripe. Allt är kvar i
   * koden, så att byta tillbaka är en ändring på just den här raden.
   */
  aktiv: false,
  /** Ungefärlig tid från betald order till avhämtning. Visas för gästen. */
  tillagningsminuter: 30,
  /** Onlinebeställningen stängs så här många minuter före stängningstid. */
  sistaOrderMinuterForeStangning: 15,
  /** Går att beställa i lokalen till ett bord? */
  bordsservering: true,
  /** Högsta bordsnummer som går att välja. */
  antalBord: 20,
  valuta: "sek",
} as const;

/** Beskrivningen som sökmotorer och delade länkar visar. Följer ringläget. */
export const sokbeskrivning = bestallning.aktiv
  ? "Pizza, smash burgare, kebab och sides i Järna. Beställ och betala online, hämta när det är klart."
  : `Pizza, smash burgare, kebab och sides i Järna. Ring ${restaurang.telefon} och beställ, hämta när det är klart.`;

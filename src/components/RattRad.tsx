"use client";

import { useEffect, useRef, useState } from "react";
import { MinusIcon, PlusIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import {
  garAttBestalla,
  hittaRatt,
  kategoriHarSideval,
  kategoriKraverProtein,
  proteinval,
  ratterIKategori,
  rattKraverTillbehor,
  tillbehorval,
  tillvalIKategori,
  type MenuItem,
  type Protein,
  type Tillbehor,
} from "@/data/menu-data";
import { useCart } from "@/lib/cart";
import { useButik } from "@/lib/butik-klient";
import { formateraPris } from "@/lib/pengar";
import { bestallning } from "@/data/restaurang";

const tillbehorEmoji: Record<Tillbehor, string> = { Ris: "🍚", Pommes: "🍟" };

export function RattRad({ ratt }: { ratt: MenuItem }) {
  const [oppen, setOppen] = useState(false);
  const { slut } = useButik();
  const arSlut = slut.has(ratt.id);
  const bestallbar = garAttBestalla(ratt) && !arSlut;

  // Ringläge: en rätt är bara en rad på menyn. Inget att trycka på, ingen
  // varukorg - gästen ringer in.
  if (!bestallning.aktiv) {
    return (
      <li className="flex items-baseline gap-3 border-b border-jb-linje-svag py-4 last:border-b-0">
        <span className="min-w-0 flex-1">
          <span className="jb-display block text-lg text-jb-text">
            {ratt.nummer ? (
              <span className="mr-2.5 tabular-nums text-jb-rosa">
                {ratt.nummer}
              </span>
            ) : null}{ratt.namn}
          </span>
          {ratt.beskrivning ? (
            <span className="mt-0.5 block text-sm text-jb-dampad">
              {ratt.beskrivning}
            </span>
          ) : null}
        </span>
        <span aria-hidden className="jb-ledare hidden h-px flex-1 sm:block" />
        <span className="shrink-0 text-right">
          {arSlut ? (
            <span className="text-xs font-semibold uppercase tracking-wide text-jb-orange">
              Slut för i dag
            </span>
          ) : ratt.pris !== null ? (
            <span className="text-base tabular-nums text-jb-text">
              {formateraPris(ratt.pris)}
            </span>
          ) : (
            <span className="text-xs text-jb-dampad">Pris kommer snart</span>
          )}
        </span>
      </li>
    );
  }

  return (
    <li className="border-b border-jb-linje-svag last:border-b-0">
      <button
        type="button"
        onClick={() => setOppen(true)}
        disabled={!bestallbar}
        className="group flex w-full items-baseline gap-3 py-4 text-left transition-opacity disabled:cursor-not-allowed disabled:opacity-55"
      >
        <span className="min-w-0 flex-1">
          <span className="jb-display block text-lg text-jb-text group-enabled:group-hover:text-jb-rosa">
            {ratt.nummer ? (
              <span className="mr-2.5 tabular-nums text-jb-rosa">
                {ratt.nummer}
              </span>
            ) : null}{ratt.namn}
          </span>
          {ratt.beskrivning ? (
            <span className="mt-0.5 block text-sm text-jb-dampad">
              {ratt.beskrivning}
            </span>
          ) : null}
        </span>

        <span aria-hidden className="jb-ledare hidden h-px flex-1 sm:block" />

        <span className="flex shrink-0 items-center gap-3">
          <span className="text-right">
            {arSlut ? (
              <span className="text-xs font-semibold uppercase tracking-wide text-jb-orange">
                Slut för i dag
              </span>
            ) : ratt.pris !== null ? (
              <span className="text-base tabular-nums text-jb-text">
                {formateraPris(ratt.pris)}
              </span>
            ) : (
              <span className="text-xs text-jb-dampad">Pris kommer snart</span>
            )}
          </span>

          {/*
            Rent visuell "lägg till"-markör. Raden är redan hela knappen,
            så det här får inte bli en egen klickbar knapp inuti en knapp -
            det både är ogiltig HTML och gör att skärmläsare läser upp
            rätten två gånger. aria-hidden håller den utanför trädet; hela
            raden har redan rättens namn som sin tillgängliga text.
          */}
          {bestallbar ? (
            <span
              aria-hidden
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-jb-rosa text-jb-motsatt transition-transform group-hover:scale-110"
            >
              <PlusIcon size={16} weight="bold" />
            </span>
          ) : null}
        </span>
      </button>

      {oppen ? (
        <BestallDialog ratt={ratt} stang={() => setOppen(false)} />
      ) : null}
    </li>
  );
}

function BestallDialog({
  ratt,
  stang,
}: {
  ratt: MenuItem;
  stang: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { laggTill } = useCart();
  const { slut } = useButik();
  const [antal, setAntal] = useState(1);
  const [notering, setNotering] = useState("");
  const [protein, setProtein] = useState<Protein | "">("");
  const [sideval, setSideval] = useState<"" | "bara" | "med-sides">("");
  const [sideId, setSideId] = useState("");
  const [tillbehor, setTillbehor] = useState<Tillbehor | "">("");
  const [valdaTillval, setValdaTillval] = useState<string[]>([]);
  const [fel, setFel] = useState("");

  const kraverProtein = kategoriKraverProtein.includes(ratt.kategori);
  const kraverTillbehor = rattKraverTillbehor.includes(ratt.id);
  const harSideval = kategoriHarSideval.includes(ratt.kategori);
  const sides = harSideval
    ? ratterIKategori("sides").filter((s) => garAttBestalla(s) && !slut.has(s.id))
    : [];
  const valdSida = sideId ? hittaRatt(sideId) : undefined;
  const tillval = tillvalIKategori(ratt.kategori);
  const tillvalPris = valdaTillval.reduce((n, id) => {
    const t = tillval.find((t) => t.id === id);
    return n + (t?.prisTillagg ?? 0);
  }, 0);
  const radPris =
    (ratt.pris ?? 0) +
    (sideval === "med-sides" ? (valdSida?.pris ?? 0) : 0) +
    tillvalPris;

  function vaxlaTillval(id: string) {
    setValdaTillval((lista) =>
      lista.includes(id) ? lista.filter((v) => v !== id) : [...lista, id],
    );
  }

  // <dialog showModal()> ger fokusfälla, Esc och inert bakgrund från
  // webbläsaren. Att bygga det för hand blir alltid sämre.
  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  function skicka(e: React.FormEvent) {
    e.preventDefault();
    if (kraverProtein && !protein) {
      setFel("Välj protein innan du lägger till.");
      return;
    }
    if (kraverTillbehor && !tillbehor) {
      setFel("Välj ris eller pommes innan du lägger till.");
      return;
    }
    if (harSideval && !sideval) {
      setFel("Välj 'Bara burgare' eller 'Med sides' innan du lägger till.");
      return;
    }
    if (harSideval && sideval === "med-sides" && !sideId) {
      setFel("Välj en side innan du lägger till.");
      return;
    }
    laggTill({
      rattId: ratt.id,
      antal,
      notering: notering.trim(),
      protein: protein || undefined,
      sideId: sideval === "med-sides" ? sideId : undefined,
      tillbehor: tillbehor || undefined,
      tillval: valdaTillval.length > 0 ? valdaTillval : undefined,
    });
    stang();
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={stang}
      onClick={(e) => {
        // Klick utanför panelen stänger. Target är dialogen själv bara när
        // klicket landat på backdropen.
        if (e.target === dialogRef.current) stang();
      }}
      className="m-auto w-[min(30rem,calc(100vw-2rem))] rounded-jb border border-jb-linje bg-jb-yta p-0 text-jb-text backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      aria-labelledby="bestall-rubrik"
    >
      <form onSubmit={skicka} className="p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <div className="min-w-0 flex-1">
            <h2 id="bestall-rubrik" className="jb-display text-2xl">
              {ratt.namn}
            </h2>
            {ratt.beskrivning ? (
              <p className="mt-1 text-sm text-jb-dampad">{ratt.beskrivning}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={stang}
            aria-label="Stäng"
            className="-mr-1 -mt-1 rounded-jb p-2 text-jb-dampad hover:text-jb-text"
          >
            <XIcon size={20} weight="bold" aria-hidden />
          </button>
        </div>

        {kraverProtein ? (
          <fieldset className="mt-6">
            <legend className="text-sm font-medium text-jb-text">
              Välj protein
            </legend>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {proteinval.map((val) => (
                <label
                  key={val}
                  className={`cursor-pointer rounded-jb border px-3.5 py-2.5 text-sm transition-colors has-[:checked]:border-jb-rosa has-[:checked]:bg-jb-rosa has-[:checked]:text-jb-motsatt ${
                    protein === val
                      ? "border-jb-rosa"
                      : "border-jb-linje text-jb-dampad hover:border-jb-dampad"
                  }`}
                >
                  <input
                    type="radio"
                    name="protein"
                    value={val}
                    checked={protein === val}
                    onChange={() => {
                      setProtein(val);
                      setFel("");
                    }}
                    className="sr-only"
                  />
                  {val}
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        {kraverTillbehor ? (
          <fieldset className="mt-6">
            <legend className="text-sm font-medium text-jb-text">
              Ris eller pommes?
            </legend>
            <div className="mt-2.5 grid grid-cols-2 gap-3">
              {tillbehorval.map((val) => (
                <label
                  key={val}
                  className={`flex cursor-pointer flex-col items-center gap-1 rounded-jb border-2 px-3.5 py-4 text-center transition-all duration-150 has-[:checked]:border-jb-rosa has-[:checked]:bg-jb-rosa has-[:checked]:text-jb-motsatt has-[:checked]:shadow-[0_0_20px_-4px_var(--color-jb-rosa)] has-[:checked]:scale-[1.04] ${
                    tillbehor === val
                      ? ""
                      : "border-jb-linje text-jb-text hover:-translate-y-0.5 hover:border-jb-rosa"
                  }`}
                >
                  <input
                    type="radio"
                    name="tillbehor"
                    value={val}
                    checked={tillbehor === val}
                    onChange={() => {
                      setTillbehor(val);
                      setFel("");
                    }}
                    className="sr-only"
                  />
                  <span aria-hidden className="text-2xl leading-none">
                    {tillbehorEmoji[val]}
                  </span>
                  <span className="text-sm font-semibold">{val}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        {harSideval ? (
          <fieldset className="mt-6">
            <legend className="text-sm font-medium text-jb-text">
              Vill du ha en side?
            </legend>
            <div className="mt-2.5 grid grid-cols-2 gap-3">
              {(
                [
                  ["bara", "Bara burgare", "🍔"],
                  ["med-sides", "Med sides", "🍟"],
                ] as const
              ).map(([val, etikett, emoji]) => (
                <label
                  key={val}
                  className={`flex cursor-pointer flex-col items-center gap-1 rounded-jb border-2 px-3.5 py-4 text-center transition-all duration-150 has-[:checked]:border-jb-rosa has-[:checked]:bg-jb-rosa has-[:checked]:text-jb-motsatt has-[:checked]:shadow-[0_0_20px_-4px_var(--color-jb-rosa)] has-[:checked]:scale-[1.04] ${
                    sideval === val
                      ? ""
                      : "border-jb-linje text-jb-text hover:-translate-y-0.5 hover:border-jb-rosa"
                  }`}
                >
                  <input
                    type="radio"
                    name="sideval"
                    value={val}
                    checked={sideval === val}
                    onChange={() => {
                      setSideval(val);
                      if (val === "bara") setSideId("");
                      setFel("");
                    }}
                    className="sr-only"
                  />
                  <span aria-hidden className="text-2xl leading-none">
                    {emoji}
                  </span>
                  <span className="text-sm font-semibold">{etikett}</span>
                </label>
              ))}
            </div>

            {sideval === "med-sides" ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {sides.map((side) => (
                  <label
                    key={side.id}
                    className={`cursor-pointer rounded-jb border px-3.5 py-2.5 text-sm transition-colors has-[:checked]:border-jb-rosa has-[:checked]:bg-jb-rosa has-[:checked]:text-jb-motsatt ${
                      sideId === side.id
                        ? "border-jb-rosa"
                        : "border-jb-linje text-jb-dampad hover:border-jb-dampad"
                    }`}
                  >
                    <input
                      type="radio"
                      name="side"
                      value={side.id}
                      checked={sideId === side.id}
                      onChange={() => {
                        setSideId(side.id);
                        setFel("");
                      }}
                      className="sr-only"
                    />
                    {side.namn} · {formateraPris(side.pris ?? 0)}
                  </label>
                ))}
              </div>
            ) : null}
          </fieldset>
        ) : null}

        {tillval.length > 0 ? (
          <fieldset className="mt-6">
            <legend className="text-sm font-medium text-jb-text">
              Vill du lägga till något?
            </legend>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {tillval.map((t) => (
                <label
                  key={t.id}
                  className={`cursor-pointer rounded-jb border px-3.5 py-2.5 text-sm transition-colors has-[:checked]:border-jb-rosa has-[:checked]:bg-jb-rosa has-[:checked]:text-jb-motsatt ${
                    valdaTillval.includes(t.id)
                      ? "border-jb-rosa"
                      : "border-jb-linje text-jb-dampad hover:border-jb-dampad"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={valdaTillval.includes(t.id)}
                    onChange={() => vaxlaTillval(t.id)}
                    className="sr-only"
                  />
                  {t.namn} · +{formateraPris(t.prisTillagg)}
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        <div className="mt-6">
          <label
            htmlFor="notering"
            className="block text-sm font-medium text-jb-text"
          >
            Notering till köket
          </label>
          <input
            id="notering"
            type="text"
            value={notering}
            onChange={(e) => setNotering(e.target.value)}
            maxLength={200}
            placeholder="Utan lök"
            className="mt-2 w-full rounded-jb border border-jb-linje bg-jb-botten px-3.5 py-3 text-base text-jb-text placeholder:text-jb-dampad/70 focus:border-jb-rosa focus:outline-none"
          />
          <p className="mt-1.5 text-xs text-jb-dampad">
            Frivilligt. Allergier tar vi säkrast per telefon.
          </p>
        </div>

        {fel ? (
          <p role="alert" className="mt-4 text-sm text-jb-orange">
            {fel}
          </p>
        ) : null}

        <div className="mt-6 flex items-center gap-3">
          <div className="flex items-center rounded-jb border border-jb-linje">
            <button
              type="button"
              onClick={() => setAntal((n) => Math.max(1, n - 1))}
              aria-label="Minska antal"
              className="p-3.5 text-jb-dampad hover:text-jb-text"
            >
              <MinusIcon size={16} weight="bold" aria-hidden />
            </button>
            <span
              className="w-8 text-center tabular-nums"
              aria-live="polite"
              aria-label={`Antal: ${antal}`}
            >
              {antal}
            </span>
            <button
              type="button"
              onClick={() => setAntal((n) => Math.min(99, n + 1))}
              aria-label="Öka antal"
              className="p-3.5 text-jb-dampad hover:text-jb-text"
            >
              <PlusIcon size={16} weight="bold" aria-hidden />
            </button>
          </div>

          <button
            type="submit"
            className="flex-1 rounded-jb bg-jb-rosa px-4 py-3.5 text-base font-semibold text-jb-motsatt transition-colors hover:bg-jb-rosa-mork active:scale-[0.99]"
          >
            Lägg till {formateraPris(radPris * antal)}
          </button>
        </div>
      </form>
    </dialog>
  );
}

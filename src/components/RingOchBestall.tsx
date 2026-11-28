"use client";

import { useEffect, useRef, useState } from "react";
import { PhoneIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import { bestallning, restaurang } from "@/data/restaurang";
import { OppetSkylt } from "./OppetSkylt";

/**
 * "Beställ nu" i ringläget: knappen öppnar en ruta med numret stort och en
 * ringknapp. På en mobil räcker ett tryck på numret för att ringa. På en
 * dator visas numret, så att gästen kan slå det på telefonen.
 */
export function RingOchBestall({
  etikett = "Beställ nu",
  klass = "",
}: {
  etikett?: string;
  klass?: string;
}) {
  const [oppen, setOppen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOppen(true)}
        className={
          klass ||
          "inline-flex items-center gap-2 rounded-jb bg-jb-rosa px-6 py-3.5 text-base font-semibold text-jb-motsatt transition-colors hover:bg-jb-rosa-mork active:scale-[0.98]"
        }
      >
        <PhoneIcon size={18} weight="bold" aria-hidden />
        {etikett}
      </button>
      {oppen ? <NummerRuta stang={() => setOppen(false)} /> : null}
    </>
  );
}

function NummerRuta({ stang }: { stang: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // <dialog showModal()> ger fokusfälla, Esc och inert bakgrund av sig självt.
  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onClose={stang}
      onClick={(e) => {
        if (e.target === dialogRef.current) stang();
      }}
      aria-labelledby="ring-rubrik"
      className="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-jb border border-jb-linje bg-jb-yta p-0 text-jb-text backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <div className="p-6">
        <div className="flex items-start gap-4">
          <h2 id="ring-rubrik" className="jb-display text-2xl">
            Ring så tar vi din beställning
          </h2>
          <button
            type="button"
            onClick={stang}
            aria-label="Stäng"
            className="ml-auto shrink-0 rounded-jb p-2 text-jb-dampad hover:text-jb-text"
          >
            <XIcon size={22} weight="bold" aria-hidden />
          </button>
        </div>

        <a
          href={`tel:${restaurang.telefonE164}`}
          className="mt-6 flex items-center justify-center gap-3 rounded-jb bg-jb-rosa px-5 py-5 text-jb-motsatt transition-colors hover:bg-jb-rosa-mork active:scale-[0.99]"
        >
          <PhoneIcon size={26} weight="fill" aria-hidden />
          <span className="jb-display text-3xl tabular-nums">
            {restaurang.telefon}
          </span>
        </a>

        <p className="mt-5 text-sm text-jb-dampad">
          Berätta vad du vill ha, så säger vi när det är klart. Maten är
          normalt klar efter cirka {bestallning.tillagningsminuter} minuter.
        </p>

        <div className="mt-4 border-t border-jb-linje pt-4">
          <OppetSkylt />
        </div>
      </div>
    </dialog>
  );
}

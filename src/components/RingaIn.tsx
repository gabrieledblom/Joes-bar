import Link from "next/link";
import { ArrowRightIcon, PhoneIcon } from "@phosphor-icons/react/dist/ssr";
import { bestallning, restaurang } from "@/data/restaurang";
import { OppetSkylt } from "./OppetSkylt";

/**
 * Det gästen möter på /kassa i ringläget, till exempel via en gammal länk
 * eller ett bokmärke: ingen kassa, utan numret att ringa.
 */
export function RingaIn() {
  return (
    <div>
      <h1 className="jb-display text-4xl text-jb-text sm:text-5xl">
        Ring och beställ
      </h1>
      <p className="mt-3 max-w-[50ch] text-base text-jb-dampad">
        Vi tar emot beställningar per telefon. Berätta vad du vill ha, så säger
        vi när maten är klar. Det tar normalt cirka{" "}
        {bestallning.tillagningsminuter} minuter.
      </p>

      <a
        href={`tel:${restaurang.telefonE164}`}
        className="mt-8 inline-flex items-center gap-3 rounded-jb bg-jb-rosa px-7 py-5 text-jb-motsatt transition-colors hover:bg-jb-rosa-mork active:scale-[0.99]"
      >
        <PhoneIcon size={26} weight="fill" aria-hidden />
        <span className="jb-display text-3xl tabular-nums">
          {restaurang.telefon}
        </span>
      </a>

      <div className="mt-6">
        <OppetSkylt />
      </div>

      <Link
        href="/meny"
        className="mt-8 inline-flex items-center gap-2 rounded-jb border border-jb-linje px-6 py-3.5 text-base text-jb-text transition-colors hover:border-jb-rosa"
      >
        Se menyn
        <ArrowRightIcon size={18} weight="bold" aria-hidden />
      </Link>
    </div>
  );
}

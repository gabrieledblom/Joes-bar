import type { Metadata } from "next";
import { PhoneIcon } from "@phosphor-icons/react/dist/ssr";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RattRad } from "@/components/RattRad";
import { KorgFot } from "@/components/KorgFot";
import { KategoriNav } from "@/components/KategoriNav";
import { PausNotis } from "@/components/PausNotis";
import { kategorier, ratterIKategori, tillvalIKategori } from "@/data/menu-data";
import { bestallning, restaurang } from "@/data/restaurang";
import { formateraPris } from "@/lib/pengar";

export const metadata: Metadata = {
  title: "Meny – pizza, kebab & grill",
  description: bestallning.aktiv
    ? "Pizza, kebabrätter, hamburgartallrik, schnitzel och fish & chips. Beställ online och hämta i Järna."
    : `Pizza, kebabrätter, hamburgartallrik, schnitzel och fish & chips. Ring ${restaurang.telefon} och beställ, hämta i Järna.`,
  alternates: { canonical: "/meny" },
};

const rubrikfarg: Record<string, string> = {
  rosa: "bg-jb-rosa",
  gul: "bg-jb-gul",
  cyan: "bg-jb-cyan",
  orange: "bg-jb-orange",
};

export default function Menysida() {
  return (
    <>
      <Header />
      <KategoriNav />

      <main className="mx-auto w-full max-w-3xl px-4 pb-40 pt-10 sm:px-6">
        <h1 className="jb-display text-4xl text-jb-text sm:text-5xl">Menyn</h1>
        {bestallning.aktiv ? (
          <>
            <p className="mt-3 max-w-[54ch] text-sm text-jb-dampad">
              Tryck på en rätt för att lägga den i varukorgen. Maten är normalt
              klar för avhämtning efter cirka {bestallning.tillagningsminuter}{" "}
              minuter.
            </p>
            <PausNotis />
          </>
        ) : (
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
            <p className="max-w-[44ch] text-sm text-jb-dampad">
              Ring och berätta vad du vill ha. Maten är normalt klar för
              avhämtning efter cirka {bestallning.tillagningsminuter} minuter.
            </p>
            <a
              href={`tel:${restaurang.telefonE164}`}
              className="inline-flex items-center gap-2 rounded-jb bg-jb-rosa px-5 py-3 text-base font-semibold text-jb-motsatt transition-colors hover:bg-jb-rosa-mork active:scale-[0.98]"
            >
              <PhoneIcon size={18} weight="bold" aria-hidden />
              <span className="tabular-nums">Ring {restaurang.telefon}</span>
            </a>
          </div>
        )}

        {kategorier.map((kategori) => {
          const ratter = ratterIKategori(kategori.id);
          if (ratter.length === 0) return null;

          return (
            <section
              key={kategori.id}
              id={kategori.id}
              // Rubriken ska inte hamna under den klistrade navigeringen
              // när man hoppar hit via ankarlänk.
              className="scroll-mt-32 pt-12"
            >
              <div
                className={`${rubrikfarg[kategori.farg]} rounded-t-jb px-5 py-4`}
              >
                <h2 className="jb-display text-2xl text-jb-motsatt sm:text-3xl">
                  {kategori.namn}
                </h2>
                <p className="mt-0.5 text-xs text-jb-motsatt/85">
                  {kategori.underrubrik}
                </p>
              </div>

              {/* Tillvalen ligger annars i beställningsrutan, som inte finns i
                  ringläget. Gästen ska veta vad som går att be om. */}
              {!bestallning.aktiv && tillvalIKategori(kategori.id).length > 0 ? (
                <p className="border-x border-jb-linje px-5 pt-3 text-xs text-jb-dampad">
                  Tillval:{" "}
                  {tillvalIKategori(kategori.id)
                    .map((t) => `${t.namn} +${formateraPris(t.prisTillagg)}`)
                    .join(" · ")}
                </p>
              ) : null}

              <ul className="rounded-b-jb border border-t-0 border-jb-linje px-5">
                {ratter.map((ratt) => (
                  <RattRad key={ratt.id} ratt={ratt} />
                ))}
              </ul>
            </section>
          );
        })}
      </main>

      <KorgFot />
      <Footer />
    </>
  );
}

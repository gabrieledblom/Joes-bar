import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  bestallning,
  dagNamn,
  dagOrdning,
  oppettider,
  restaurang,
} from "@/data/restaurang";
import { kategorier, ratterIKategori } from "@/data/menu-data";
import { formateraPris } from "@/lib/pengar";

export const metadata: Metadata = {
  title: "Kontakt och villkor",
  description:
    "Kontaktuppgifter, betalning, avhämtningstider och köpvillkor för Joe's Bar i Järna.",
  alternates: { canonical: "/villkor" },
};

/**
 * Sidan som Stripes Swish-villkor kräver: vem säljaren är, hur gästen når
 * oss, vad varorna kostar, när maten hämtas och vilka villkor som gäller.
 */
export default function Villkorssida() {
  return (
    <>
      <Header />

      <main className="mx-auto w-full max-w-2xl px-4 py-12 sm:px-6">
        <h1 className="jb-display text-4xl text-jb-text sm:text-5xl">
          Kontakt och villkor
        </h1>

        <Avsnitt rubrik="Säljare">
          <p>
            {restaurang.namn}, {restaurang.tagline} i {restaurang.ort},{" "}
            {restaurang.land}.
          </p>
          {restaurang.adress.gata ? (
            <p className="mt-2">
              {restaurang.adress.gata}
              <br />
              {restaurang.adress.postnummer} {restaurang.adress.postort}
            </p>
          ) : (
            <p className="mt-2 text-jb-orange">
              Gatuadress fylls i innan sajten publiceras.
            </p>
          )}
          {restaurang.orgnr ? (
            <p className="mt-2">Organisationsnummer {restaurang.orgnr}</p>
          ) : null}
        </Avsnitt>

        <Avsnitt rubrik="Kontakt">
          {restaurang.telefonE164 ? (
            <p>
              Telefon{" "}
              <a
                href={`tel:${restaurang.telefonE164}`}
                className="text-jb-rosa underline underline-offset-2"
              >
                {restaurang.telefon}
              </a>
            </p>
          ) : (
            <p className="text-jb-orange">
              Telefonnummer fylls i innan sajten publiceras.
            </p>
          )}
          {restaurang.epost ? (
            <p className="mt-2">
              E-post{" "}
              <a
                href={`mailto:${restaurang.epost}`}
                className="text-jb-rosa underline underline-offset-2"
              >
                {restaurang.epost}
              </a>
            </p>
          ) : null}
        </Avsnitt>

        <Avsnitt rubrik="Öppettider">
          <dl className="space-y-1">
            {dagOrdning.map((dag) => {
              const tid = oppettider[dag];
              return (
                <div key={dag} className="flex justify-between gap-6">
                  <dt>{dagNamn[dag]}</dt>
                  <dd className="tabular-nums text-jb-text">
                    {tid
                      ? `${tid.open} - ${stangning(tid.close)}`
                      : "Stängt"}
                  </dd>
                </div>
              );
            })}
          </dl>
        </Avsnitt>

        <Avsnitt rubrik="Vad vi säljer och vad det kostar">
          <p>
            Vi lagar och säljer mat för avhämtning och servering i lokalen.
            Priserna nedan är i svenska kronor och inkluderar moms. Hela
            sortimentet med beskrivningar finns på{" "}
            <Link href="/meny" className="text-jb-rosa underline underline-offset-2">
              menyn
            </Link>
            .
          </p>
          <ul className="mt-4 space-y-2">
            {kategorier.map((kategori) => {
              const priser = ratterIKategori(kategori.id)
                .map((r) => r.pris)
                .filter((p): p is number => p !== null);
              const lagst = priser.length ? Math.min(...priser) : null;
              const hogst = priser.length ? Math.max(...priser) : null;
              return (
                <li key={kategori.id} className="flex justify-between gap-6">
                  <span>{kategori.namn}</span>
                  <span className="tabular-nums text-jb-text">
                    {lagst === null
                      ? "Pris kommer snart"
                      : lagst === hogst
                        ? // Alla rätter i kategorin kostar lika mycket (t.ex.
                          // Smash Burgare) - "147 kr - 147 kr" är förvirrande.
                          formateraPris(lagst)
                        : `${formateraPris(lagst)} - ${formateraPris(hogst as number)}`}
                  </span>
                </li>
              );
            })}
          </ul>
        </Avsnitt>

        {bestallning.aktiv ? (
          <Avsnitt rubrik="Betalning">
            <p>
              Betalning sker i förskott via Stripe med kort eller Swish. Beloppet
              dras när du bekräftar betalningen. Din order registreras hos oss
              först när betalningen är genomförd; avbryter du betalningen skapas
              ingen beställning och inga pengar dras.
            </p>
            <p className="mt-3">
              Vi hanterar aldrig dina kortuppgifter. De går direkt till Stripe,
              som är certifierad betaltjänstleverantör.
            </p>
          </Avsnitt>
        ) : (
          <Avsnitt rubrik="Beställning och betalning">
            <p>
              Du beställer genom att ringa oss
              {restaurang.telefon ? ` på ${restaurang.telefon}` : ""} under
              öppettiderna ovan. Det går inte att beställa eller betala på
              webbplatsen. Du betalar i restaurangen när du hämtar din mat.
            </p>
          </Avsnitt>
        )}

        <Avsnitt rubrik="Avhämtning och leverans">
          <p>
            {bestallning.aktiv
              ? "Maten lagas när betalningen gått igenom"
              : "Maten lagas när du har beställt"}{" "}
            och är normalt klar efter cirka {bestallning.tillagningsminuter}{" "}
            minuter. Du hämtar den i restaurangen under öppettiderna ovan.
            {bestallning.aktiv
              ? " Väljer du servering till bordet kommer vi ut med maten till det bordsnummer du angav."
              : ""}
          </p>
          <p className="mt-3">Vi kör inte ut mat.</p>
        </Avsnitt>

        <Avsnitt rubrik="Ångerrätt och återbetalning">
          <p>
            Färdiglagad mat är undantagen från ångerrätten enligt lagen om
            distansavtal, eftersom den tillverkas på beställning och snabbt blir
            förstörd.
          </p>
          <p className="mt-3">
            Blir något fel med din beställning, hör av dig till oss så snart du
            märker det, helst samma dag
            {restaurang.telefon ? ` på ${restaurang.telefon}` : ""}. Vi lagar om
            eller betalar tillbaka.
            {bestallning.aktiv
              ? " Återbetalning görs till samma betalsätt som du använde och tar normalt några bankdagar."
              : ""}
          </p>
        </Avsnitt>

        <Avsnitt rubrik="Dina uppgifter">
          {bestallning.aktiv ? (
            <p>
              Vi sparar namn, mobilnummer eller e-post och din beställning för
              att kunna laga maten, skicka kvitto och sköta bokföringen.
              Uppgifterna delas bara med Stripe för betalningen och med vår sms-
              och e-postleverantör för kvittot. Vi säljer dem aldrig vidare.
            </p>
          ) : (
            <p>
              Webbplatsen tar inte emot beställningar och samlar inte in några
              personuppgifter om dig. Det du berättar när du ringer, till
              exempel ditt namn, använder vi för att laga och lämna ut din
              beställning. Vi säljer inga uppgifter vidare.
            </p>
          )}
          <p className="mt-3">
            Vill du att vi tar bort dina uppgifter
            {restaurang.epost ? `, mejla ${restaurang.epost}` : ", hör av dig"}.
            Bokföringsunderlag måste vi enligt lag spara i sju år.
          </p>
          <p className="mt-3">
            Fullständig information om vilka uppgifter vi samlar in, varför
            och vilka rättigheter du har finns i vår{" "}
            <Link
              href="/integritetspolicy"
              className="text-jb-rosa underline underline-offset-2"
            >
              integritetspolicy
            </Link>
            .
          </p>
        </Avsnitt>

        <Avsnitt rubrik="Allergier">
          <p>
            {bestallning.aktiv
              ? "Noteringsfältet i beställningen går till köket, men vi kan inte garantera en helt allergenfri tillagning. Har du en allergi som spelar roll, ring oss innan du beställer."
              : "Vi kan inte garantera en helt allergenfri tillagning. Har du en allergi som spelar roll, säg det när du ringer och beställer."}
          </p>
        </Avsnitt>
      </main>

      <Footer />
    </>
  );
}

function Avsnitt({
  rubrik,
  children,
}: {
  rubrik: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10 border-t border-jb-linje pt-8">
      <h2 className="jb-display text-xl text-jb-text">{rubrik}</h2>
      <div className="mt-3 text-sm leading-relaxed text-jb-dampad">
        {children}
      </div>
    </section>
  );
}

function stangning(close: string): string {
  const [timme, minut] = close.split(":").map(Number);
  if (timme < 24) return close;
  return `${String(timme - 24).padStart(2, "0")}:${String(minut).padStart(2, "0")}`;
}

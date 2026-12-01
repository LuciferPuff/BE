import Link from "next/link";
import type { Metadata } from "next";

import { ContentBreadcrumb } from "@/components/layout/ContentBreadcrumb";
import { ContentPageShell } from "@/components/layout/ContentPageShell";
import { getSiteUrl } from "@/lib/site";

const base = getSiteUrl();
const canonical = `${base}/integritetspolicy`;

export const metadata: Metadata = {
  title: "Integritetspolicy",
  description:
    "Så hanterar Byggello dina personuppgifter enligt GDPR – vad vi samlar in, varför, hur länge och dina rättigheter.",
  alternates: { canonical },
  openGraph: {
    type: "article",
    url: canonical,
    title: "Integritetspolicy | Byggello",
    description:
      "Så hanterar Byggello dina personuppgifter enligt GDPR – vad vi samlar in, varför, hur länge och dina rättigheter.",
    locale: "sv_SE",
    siteName: "Byggello",
  },
  robots: { index: true, follow: true },
};

export default function IntegritetspolicyPage() {
  return (
    <ContentPageShell
      kindLabel="Policy"
      breadcrumb={
        <ContentBreadcrumb
          items={[
            { label: "Startsida", href: "/" },
            { label: "Integritetspolicy" },
          ]}
        />
      }
    >
      <div className="content-article-column">
        <article className="article-card content-article-card">
          <div className="content-article-head">
            <h1 className="article-title">Integritetspolicy</h1>
            <p className="article-meta">Senast uppdaterad: oktober 2026</p>
          </div>
          <div className="article-body">
            <p>
              Byggello värnar om din integritet. Den här policyn förklarar
              vilken information vi samlar in, varför vi gör det och hur den
              hanteras.
            </p>

            <h2>Vem är ansvarig för dina uppgifter</h2>
            <p>
              Byggello är personuppgiftsansvarig för
              de uppgifter som samlas in via byggello.se. Kontakt:{" "}
              <a href="mailto:hej@byggello.se">hej@byggello.se</a>
            </p>

            <h2>Vad vi samlar in och varför</h2>
            <p>Vi samlar in följande information:</p>
            <ul>
              <li>
                <strong>E-postadress</strong> – om du prenumererar på vårt
                nyhetsbrev. Används enbart för att skicka relevanta
                uppdateringar. Du kan avregistrera dig när som helst.
              </li>
              <li>
                <strong>Annonstext och fastighetsdata</strong> – information du
                klistrar in i vår analysator. Används för att generera din
                analys och sparas i anonymiserad form för att förbättra
                tjänsten.
              </li>
              <li>
                <strong>IP-adress</strong> – används för att begränsa
                analyser utan konto till tre per anslutning, begränsa
                e-postutskick, logga analysanrop och förhindra missbruk.
              </li>
            </ul>

            <h2>Freemium och premium</h2>
            <p>
              Byggello erbjuder en kostnadsfri nivå där anonymiserad
              fastighetsdata kan användas för aggregerade insikter och
              produktutveckling. På premiumnivå äger du din data – den används
              inte för något annat ändamål.
            </p>

            <h2>Hur länge sparar vi dina uppgifter</h2>
            <ul>
              <li>E-postadresser sparas tills du avregistrerar dig</li>
              <li>Analysdata sparas i upp till 12 månader</li>
              <li>
                IP-adresser i analysloggen sparas för att begränsa analyser
                utan konto. Tillfälliga spärrar för e-post raderas löpande
              </li>
            </ul>

            <h2>Dina rättigheter</h2>
            <p>Enligt GDPR har du rätt att:</p>
            <ul>
              <li>Begära ett utdrag av de uppgifter vi har om dig</li>
              <li>Begära att vi raderar dina uppgifter</li>
              <li>Invända mot behandling av dina uppgifter</li>
            </ul>
            <p>
              Kontakta oss på{" "}
              <a href="mailto:hej@byggello.se">hej@byggello.se</a> för att utöva
              dina rättigheter.
            </p>

            <h2>Cookies</h2>
            <p>
              Vi använder tekniska cookies som krävs för att sajten ska fungera
              (till exempel inloggning och säkerhet).
            </p>
            <p>
              För statistik (Google Analytics 4) och annonsmätning (Meta Pixel)
              använder vi cookies endast om du godkänner det i cookiebannern.
              Scripten laddas inte innan du har godkänt. Du kan när som helst
              ändra ditt val via &quot;Cookieinställningar&quot; i sidfoten. Om
              du nekar efter att ha godkänt raderas mät- och annonscookies på
              byggello.se (bland annat <code>_ga</code>, <code>_ga_*</code>,{" "}
              <code>_fbp</code> och <code>_fbc</code>) och sidan laddas om så
              att spårningsscripten stoppas. Cookies på andras domäner (till
              exempel google.com eller facebook.com) kan vi inte radera.
            </p>
            <p>
              När du fokuserar adressfältet på{" "}
              <Link href="/analys">/analys</Link> laddar vi Google Maps
              Platform – Google kan då sätta egna cookies för
              autocomplete-sessionen. Mer information finns under
              Tredjepartsleverantörer nedan.
            </p>
            <p>
              Vercel Analytics (första parts) används för aggregerade
              sidvisningar hos vår hostingleverantör och styrs inte av
              cookiebannern.
            </p>

            <h2>Tredjepartsleverantörer</h2>
            <p>Vi använder följande leverantörer för att driva tjänsten:</p>
            <ul>
              <li>
                <strong>Supabase</strong> – databaslagring (EU West)
              </li>
              <li>
                <strong>Vercel</strong> – hosting och Vercel Analytics
              </li>
              <li>
                <strong>Resend</strong> – e-postutskick
              </li>
              <li>
                <strong>Anthropic</strong> – AI-analys (data skickas för
                bearbetning men sparas inte av Anthropic enligt deras
                databehandlingsavtal)
              </li>
              <li>
                <strong>Google Analytics 4</strong> – statistik över hur
                sajten används, endast efter ditt godkännande i
                cookiebannern
              </li>
              <li>
                <strong>Meta (Facebook) Pixel</strong> – annonsmätning och
                konverteringsspårning, endast efter ditt godkännande i
                cookiebannern
              </li>
              <li>
                <strong>Google Maps Platform</strong> – adressförslag i
                analysformuläret. Scriptet laddas först när du fokuserar
                adressfältet, och dina tangenttryckningar skickas då till
                Google för att generera förslag. Google kan sätta cookies för
                att hantera sessionen. Se{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Googles integritetspolicy
                </a>
                .
              </li>
            </ul>

            <h2>Kontakt</h2>
            <p>
              Har du frågor om hur vi hanterar dina uppgifter? Kontakta oss på{" "}
              <a href="mailto:hej@byggello.se">hej@byggello.se</a>
            </p>

            <p>
              <Link href="/">Tillbaka till startsidan</Link>
            </p>
          </div>
        </article>
      </div>
    </ContentPageShell>
  );
}

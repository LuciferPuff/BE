import Link from "next/link";

import { AnalyseForm } from "@/components/analyse/AnalyseForm";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { ANON_ANALYSES_LIMIT, anonQuotaNotice } from "@/lib/analyses/limits";
import { getSiteUrl } from "@/lib/site";
import { parseUtmFromSearchParams } from "@/lib/utm";
import type { Metadata } from "next";

const base = getSiteUrl();

export const metadata: Metadata = {
  title: "Analysera din bostad",
  description:
    "Fyll i uppgifter om bostaden du tittar på – strukturerad analys under beta.",
  alternates: { canonical: `${base}/analys` },
  openGraph: {
    url: `${base}/analys`,
    title: "Analysera din bostad | Byggello",
    description:
      "Fyll i uppgifter om bostaden du tittar på – strukturerad analys under beta.",
  },
};

export default async function AnalysPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const utm = parseUtmFromSearchParams(params);

  return (
    <main className="home analyse-landing">
      <SiteHeader />
      <div className="home-container analyse-landing-inner">
        <h1 className="analyse-landing-title">Analysera din bostad</h1>
        <p className="analyse-landing-intro">
          Fyll i uppgifterna nedan så analyserar vi bostaden åt dig. De{" "}
          {ANON_ANALYSES_LIMIT} första analyserna kan du göra utan konto.
          Därefter{" "}
          <Link href="/logga-in?intent=skapa&next=/analys">
            skapar du en profil
          </Link>{" "}
          eller <Link href="/logga-in?next=/analys">loggar in</Link>. Med konto
          är analyserna obegränsade.
        </p>
        <AnalyseForm utm={utm} quotaNote={anonQuotaNotice()} />
      </div>
      <SiteFooter />
    </main>
  );
}

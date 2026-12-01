import Link from "next/link";

import { MagicLinkForm } from "@/components/auth/MagicLinkForm";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { getSessionUser } from "@/lib/auth/get-session-user";
import { safeNextPath } from "@/lib/auth/safe-next-path";
import { getSiteUrl } from "@/lib/site";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

const base = getSiteUrl();

type AuthMode = "skapa" | "logga-in";

function firstParam(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function authPath(mode: AuthMode, nextPath: string): string {
  const params = new URLSearchParams();
  if (mode === "skapa") params.set("intent", "skapa");
  if (nextPath !== "/profil") params.set("next", nextPath);
  const query = params.toString();
  return query === "" ? "/logga-in" : `/logga-in?${query}`;
}

interface Props {
  searchParams: Promise<{
    error?: string | string[];
    next?: string | string[];
    intent?: string | string[];
  }>;
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { intent } = await searchParams;
  const skapa = firstParam(intent) === "skapa";
  const title = skapa ? "Skapa profil" : "Logga in";
  const description = skapa
    ? "Skapa din Byggello-profil med en säker länk till e-posten. Inget lösenord behövs."
    : "Logga in på Byggello med en magisk länk skickad till din e-post – inget lösenord behövs.";
  return {
    title,
    description,
    alternates: { canonical: `${base}/logga-in` },
    openGraph: {
      url: `${base}/logga-in`,
      title: `${title} | Byggello`,
      description,
    },
    robots: { index: false, follow: true },
  };
}

export default async function LoggaInPage({ searchParams }: Props) {
  const { error, next, intent } = await searchParams;
  const authError = firstParam(error) === "auth";
  const nextPath = safeNextPath(firstParam(next));
  const mode: AuthMode = firstParam(intent) === "skapa" ? "skapa" : "logga-in";

  const user = await getSessionUser();
  if (user && !authError) {
    redirect(nextPath);
  }

  return (
    <main className="home auth-landing">
      <SiteHeader />
      <section className="auth-hero" aria-labelledby="auth-hero-heading">
        <div className="home-container auth-hero-inner">
          <h1 id="auth-hero-heading" className="auth-hero-title">
            {mode === "skapa" ? "Skapa profil" : "Logga in"}
          </h1>
          <p className="auth-hero-lead">
            {mode === "skapa"
              ? "Ange din e-post så skickar vi en säker länk. Den skapar kontot nu och loggar in dig nästa gång."
              : "Vi skickar en säker länk till din e-post så att du kan öppna din fastighetsprofil och komma tillbaka till dina analyser."}
          </p>
        </div>
      </section>
      <section className="auth-form-panel" aria-label="Kontoformulär">
        <div className="home-container auth-form-panel-inner">
          <nav className="auth-mode" aria-label="Skapa profil eller logga in">
            <Link
              href={authPath("skapa", nextPath)}
              className={
                mode === "skapa" ? "auth-mode-tab is-active" : "auth-mode-tab"
              }
              aria-current={mode === "skapa" ? "page" : undefined}
            >
              Skapa profil
            </Link>
            <Link
              href={authPath("logga-in", nextPath)}
              className={
                mode === "logga-in" ? "auth-mode-tab is-active" : "auth-mode-tab"
              }
              aria-current={mode === "logga-in" ? "page" : undefined}
            >
              Logga in
            </Link>
          </nav>
          <MagicLinkForm
            authError={authError}
            nextPath={nextPath}
            mode={mode}
          />
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}

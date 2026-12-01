import "server-only";

/** HttpOnly cookie that ties anonymous analyses to a browser. */
export const ANON_ANALYSIS_COOKIE = "byggello_anon_sid";

export const ANON_ANALYSIS_COOKIE_MAX_AGE = 60 * 60 * 24 * 180; // 180 days

/** Analyser utan konto, räknat per IP. Nollställs inte. */
export const ANON_ANALYSES_LIMIT = 3;

export function anonQuotaNotice(): string {
  return `De ${ANON_ANALYSES_LIMIT} första analyserna kan du göra utan konto. Därefter skapar du en profil eller loggar in. Med konto är analyserna obegränsade.`;
}

export function anonAnalysesLimitMessage(): string {
  return `Du har gjort dina ${ANON_ANALYSES_LIMIT} analyser utan konto från den här anslutningen. Skapa ett konto för att fortsätta. Med konto är analyserna obegränsade.`;
}

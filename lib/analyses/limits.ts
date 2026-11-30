import "server-only";

/** HttpOnly cookie that ties anonymous analyses to a browser. */
export const ANON_ANALYSIS_COOKIE = "byggello_anon_sid";

export const ANON_ANALYSIS_COOKIE_MAX_AGE = 60 * 60 * 24 * 180; // 180 days

/** Analyser utan konto, räknat på webbläsarens cookie. Nollställs inte. */
export const ANON_ANALYSES_LIMIT = 3;

/** Gratisanalyser per kalendervecka för inloggade. Veckan börjar måndag 00:00 svensk tid. */
export const LOGGED_IN_ANALYSES_PER_WEEK = 5;

export function anonAnalysesLimitMessage(): string {
  return `Du har använt dina ${ANON_ANALYSES_LIMIT} analyser utan konto. Skapa en inloggning för att fortsätta. Med konto kan du göra ${LOGGED_IN_ANALYSES_PER_WEEK} analyser i veckan.`;
}

export function weeklyAnalysesLimitMessage(): string {
  return `Du har använt dina ${LOGGED_IN_ANALYSES_PER_WEEK} gratisanalyser den här veckan. Räknaren nollställs på måndag klockan 00:00.`;
}

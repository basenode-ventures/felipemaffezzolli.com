/** Where the visitor came from, attached to an Aplicação. Browser only. */

const ORIGEM_KEY = "origem";

/** First-touch UTM and referrer for this visit, kept across client navigations. */
export function rememberOrigem() {
  try {
    if (sessionStorage.getItem(ORIGEM_KEY) !== null) return;
    const utm = [...new URLSearchParams(location.search)].filter(([k]) => k.startsWith("utm_"));
    const parts = utm.map(([k, v]) => `${k}=${v}`);
    if (document.referrer && !document.referrer.startsWith(location.origin)) parts.push(`ref=${document.referrer}`);
    sessionStorage.setItem(ORIGEM_KEY, parts.join(" "));
  } catch {
    // Storage blocked: the Aplicação just goes without origin.
  }
}

export function readOrigem(): string {
  try {
    return sessionStorage.getItem(ORIGEM_KEY) ?? "";
  } catch {
    return "";
  }
}

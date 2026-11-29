// Public content reads still come from the existing WOT API while the old admin
// is retired. Audience submissions and booking actions go to BizBrain only.
const rawBase = (import.meta.env.VITE_API_BASE_URL ?? "/api").trim();
export const API_BASE_URL = rawBase.replace(/\/$/, "");

const rawBizBrainBase = (
  import.meta.env.VITE_BIZBRAIN_API_BASE_URL ?? "https://bizbrain.okiru.app/api"
).trim();
export const BIZBRAIN_API_BASE_URL = rawBizBrainBase.replace(/\/$/, "");

function join(base: string, path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  // If callers pass "/api/..." and the base already ends in "/api", avoid doubling it.
  if (normalized.startsWith("/api/") && /\/api$/.test(base)) {
    return `${base.slice(0, -4)}${normalized}`;
  }
  if (normalized.startsWith("/api/") && base === "") return normalized;
  return `${base}${normalized}`;
}

export function apiUrl(path: string): string {
  return join(API_BASE_URL, path);
}

/** Audience forms, questionnaires and booking actions. Never writes to the legacy API. */
export function bizbrainApiUrl(path: string): string {
  return join(BIZBRAIN_API_BASE_URL, path);
}

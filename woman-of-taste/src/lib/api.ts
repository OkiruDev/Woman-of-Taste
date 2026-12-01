const rawBizBrainBase = (
  import.meta.env.VITE_BIZBRAIN_API_BASE_URL ?? "https://bizbrain.okiru.app/api"
).trim();
export const BIZBRAIN_API_BASE_URL = rawBizBrainBase.replace(/\/$/, "");
export const PUBLIC_BIZBRAIN_CUTOVER = import.meta.env.MODE === "public-cutover";
export const API_BASE_URL = PUBLIC_BIZBRAIN_CUTOVER
  ? BIZBRAIN_API_BASE_URL
  : (import.meta.env.VITE_API_BASE_URL ?? "/api").trim().replace(/\/$/, "");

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

/** Public website API, hosted by the Woman of Taste workspace in BizBrain. */
export function bizbrainApiUrl(path: string): string {
  return join(BIZBRAIN_API_BASE_URL, path);
}

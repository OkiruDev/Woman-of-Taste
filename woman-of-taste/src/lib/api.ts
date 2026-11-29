// Production forms and public data live in BizBrain. The old WOT API is read-only
// legacy infrastructure and must not receive new audience submissions.
const rawBase = (import.meta.env.VITE_API_BASE_URL ?? "https://bizbrain.okiru.app/api").trim();
export const API_BASE_URL = rawBase.replace(/\/$/, "");

export function apiUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  // If caller passes "/api/..." and base already is "/api" or ends with "/api", avoid double prefix.
  if (normalized.startsWith("/api/") && /\/api$/.test(API_BASE_URL)) {
    return `${API_BASE_URL.slice(0, -4)}${normalized}`;
  }
  if (normalized.startsWith("/api/") && API_BASE_URL === "") {
    return normalized;
  }
  return `${API_BASE_URL}${normalized}`;
}

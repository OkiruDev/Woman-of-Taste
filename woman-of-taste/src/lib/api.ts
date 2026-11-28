const rawBase = (import.meta.env.VITE_API_BASE_URL ?? "/api").trim();
export const API_BASE_URL = rawBase.replace(/\/$/, "");
const siteApiBase = (import.meta.env.VITE_SITE_API_BASE_URL ?? "").trim().replace(/\/$/, "");

export function apiUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const resource = normalized.replace(/^\/api(?=\/)/, "");
  const resourcePath = resource.split("?")[0];
  if (siteApiBase && (/^\/(blog|places)(\/[^/]+)?$/.test(resourcePath) ||
    /^\/events\/[^/]+\/seats$/.test(resourcePath))) {
    return `${siteApiBase}${resource}`;
  }
  // If caller passes "/api/..." and base already is "/api" or ends with "/api", avoid double prefix.
  if (normalized.startsWith("/api/") && /\/api$/.test(API_BASE_URL)) {
    return `${API_BASE_URL.slice(0, -4)}${normalized}`;
  }
  if (normalized.startsWith("/api/") && API_BASE_URL === "") {
    return normalized;
  }
  return `${API_BASE_URL}${normalized}`;
}

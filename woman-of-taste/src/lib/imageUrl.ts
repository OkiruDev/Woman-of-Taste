/**
 * Shared image URL rules for the public site.
 *
 * Static public assets are stored as WebP. Older database rows, editor HTML and
 * absolute social preview URLs can still point at the original JPEG or PNG
 * files, so they are normalized here before they reach an `<img>` tag, JSON-LD
 * or an Open Graph tag. External venue images are left untouched because their
 * hosts control their own formats.
 */

const SITE_ORIGIN = "https://www.womanoftaste.co.za";

function localAssetPath(input: string): string | null {
  try {
    const parsed = new URL(input, SITE_ORIGIN);
    if (parsed.origin !== SITE_ORIGIN && !input.startsWith("/")) return null;
    if (parsed.pathname.startsWith("/api/")) return null;
    return parsed.pathname;
  } catch {
    return null;
  }
}

function isSiteAssetPath(pathname: string): boolean {
  if (pathname.startsWith("/images/") || pathname.startsWith("/img/")) return true;
  return !pathname.slice(1).includes("/") && /\.(jpe?g|png)$/i.test(pathname);
}

/** Convert a known local site asset URL to its WebP sibling. */
export function webpUrl(src?: string | null): string | null {
  if (!src) return null;
  if (/^(data:|blob:)/i.test(src)) return src;
  const pathname = localAssetPath(src);
  if (!pathname || !isSiteAssetPath(pathname)) return src;
  return src.replace(/\.(jpe?g|png)(?=[?#]|$)/i, ".webp");
}

/** Make a possibly relative image URL absolute without changing its format rules. */
export function absoluteImageUrl(src?: string | null): string | null {
  const normalized = webpUrl(src);
  if (!normalized) return null;
  if (/^https?:\/\//i.test(normalized)) return normalized;
  return `${SITE_ORIGIN}${normalized.startsWith("/") ? "" : "/"}${normalized}`;
}

/** Normalize image sources inside article HTML from the editor or database. */
export function normalizeHtmlImages(html?: string | null): string {
  if (!html) return "";
  return html.replace(/(<img\b[^>]*\bsrc\s*=\s*)(["'])(.*?)\2/gi, (_match, prefix: string, quote: string, src: string) => {
    const normalized = webpUrl(src);
    return `${prefix}${quote}${normalized ?? src}${quote}`;
  });
}

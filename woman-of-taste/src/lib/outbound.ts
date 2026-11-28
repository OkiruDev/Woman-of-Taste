/**
 * Outbound links from place pages. Websites and hospitality-platform pages get UTM parameters, so the venue
 * can see the visit in its own analytics. Every outbound click (including social links) also sends an event
 * to Google Analytics, so the traffic we send is visible on our side as well.
 */
const UTM = { utm_source: "womanoftaste", utm_medium: "referral", utm_campaign: "place-profile" };

export type OutboundKind = "website" | "instagram" | "facebook" | "tiktok" | "x" | "dinexp" | "other" | "photo";

export function withUtm(url: string, slug: string, kind: OutboundKind, campaign?: string): string {
  try {
    const u = new URL(url);
    if (!u.searchParams.has("utm_source")) {
      Object.entries(UTM).forEach(([k, v]) => u.searchParams.set(k, v));
      if (campaign) u.searchParams.set("utm_campaign", campaign);
      u.searchParams.set("utm_content", `${slug}-${kind}`);
    }
    return u.toString();
  } catch {
    return url;
  }
}

type Tracker = { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] };

export function trackOutbound(slug: string, kind: OutboundKind, href: string) {
  try {
    const w = window as unknown as Tracker;
    const params = { place: slug, link_type: kind, link_url: href };
    if (typeof w.gtag === "function") w.gtag("event", "place_outbound_click", params);
    else if (Array.isArray(w.dataLayer)) w.dataLayer.push({ event: "place_outbound_click", ...params });
  } catch {
    /* tracking must never block the click */
  }
}

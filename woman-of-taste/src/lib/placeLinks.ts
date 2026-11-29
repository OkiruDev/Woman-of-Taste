import links from "@/data/placeLinks.json";
import { webpUrl } from "@/lib/imageUrl";
import { standInFor } from "@/lib/standIn";

export type PlaceLinks = {
  website?: string;
  instagram?: string; // handle without @
  facebook?: string;
  tiktok?: string; // the venue's own TikTok handle, without @
  x?: string;
  dinexp?: string; // the venue's page on the hospitality platform
  image?: string; // a picture from the venue's own website
  imageFrom?: string; // the page that picture is from
  other?: { label: string; url: string }[];
  /**
   * Tracked URLs generated in BizBrain, per link kind ("website", "dinexp", "other-0", ...). When present they are
   * used exactly as written and nothing is added to them. Until BizBrain supplies them, the defaults in
   * outbound.ts are used so traffic is still attributable.
   */
  tracked?: Record<string, string>;
};

export function getPlaceLinks(slug: string): PlaceLinks {
  return (links as Record<string, PlaceLinks>)[slug] ?? {};
}

export type PlacePhoto = { src: string; standIn: boolean };

/**
 * The photo to show for a place. A real photo is one from the venue's own website (placeLinks) or a non-stock
 * cover set in the admin. Anything else, including a stock photo stored in the database, is replaced by a
 * stand-in picked by type, and flagged so it is shown with a "Stand-in photo" tag.
 */
export function resolvePhoto(place: { slug: string; name?: string | null; category?: string | null; cuisine?: string | null; coverImage?: string | null }): PlacePhoto {
  const real = webpUrl(getPlaceLinks(place.slug).image);
  if (real) return { src: real, standIn: false };
  const stored = place.coverImage || "";
  if (stored && !/images\.unsplash\.com/.test(stored)) return { src: webpUrl(stored) || stored, standIn: false };
  return { src: standInFor(place), standIn: true };
}

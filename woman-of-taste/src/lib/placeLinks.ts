import links from "@/data/placeLinks.json";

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

/** Verified links win over whatever is stored in the database. */
export function resolveCover(place: { slug: string; coverImage?: string | null }): string {
  return getPlaceLinks(place.slug).image || place.coverImage || "";
}

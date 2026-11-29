export interface TikTokVideo {
  id: string;
  venue: string;
  placeSlug?: string;
}

// Videos from @pashieb_the_wot. `venue` is taken from each video's own TikTok caption.
// `placeSlug` is set where the venue already has a Woman of Taste post; name matching in
// videosForPlace() also covers venues whose page is added later.
export const TIKTOK_VIDEOS: TikTokVideo[] = [
  { id: "7321420350280011013", venue: "Marble", placeSlug: "marble-rosebank-johannesburg" },
  { id: "7561888819230887176", venue: "Farmhouse 58", placeSlug: "farmhouse-58-muldersdrift" },
  { id: "7322181524617448709", venue: "Egrek Cinema", placeSlug: "egrek-cinema-parkhurst" },
  { id: "7671000969483767047", venue: "Luna Lusa", placeSlug: "luna-lusa-kyalami" },
  { id: "7642393540269542664", venue: "Whispering Pines", placeSlug: "whispering-pines-magaliesburg" },
  { id: "7640167301525835016", venue: "Taste of China", placeSlug: "taste-of-china-rivonia" },
  { id: "7320645225003715846", venue: "Gaucho", placeSlug: "gaucho-linden" },
  { id: "7709949915832667400", venue: "Ristorante La Trinita" },
  { id: "7686570143966596359", venue: "Fortune Kitchen" },
  { id: "7669121574653431047", venue: "Hugh’s Jazz Club" },
  { id: "7649460577726631176", venue: "Almost Orange" },
  { id: "7320338955851795717", venue: "The Fat Butcher" },
  { id: "7682340065699253522", venue: "Hyatt House" },
  { id: "7052409043092131074", venue: "Sandton restaurant review" },
  { id: "7629450989711609096", venue: "The Devil Wears Prada 2 screening" },
];

const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/** Videos that belong on a place's post page, matched by slug or by the venue named in the caption. */
export function videosForPlace(place: { slug?: string; name?: string }): TikTokVideo[] {
  const slug = place.slug ? normalize(place.slug) : "";
  const name = place.name ? normalize(place.name) : "";
  return TIKTOK_VIDEOS.filter((video) => {
    if (video.placeSlug && slug === normalize(video.placeSlug)) return true;
    if (!name) return false;
    const venue = normalize(video.venue);
    return venue.length > 2 && (name.includes(venue) || venue.includes(name));
  });
}

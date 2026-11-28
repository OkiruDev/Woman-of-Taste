/**
 * Search intents: the phrases people type into Google and into our own search box.
 * The labels double as on-page text, so keep them natural and specific.
 */
import type { FilterChip } from "@/components/SearchFilterBar";

export const matchesQuery = (haystack: string, query: string) => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const h = haystack.toLowerCase();
  return words.every((w) => h.includes(w));
};

/* ---------- Places (Explore) ---------- */
type PlaceIntent = FilterChip & { terms?: string[]; test?: (p: any) => boolean };

export const placeIntents: PlaceIntent[] = [
  { id: "all", label: "All" },
  { id: "date", label: "Date night ideas", terms: ["date night", "date", "romantic", "intimate", "candle"] },
  { id: "girls", label: "Girls' night out", terms: ["girls", "ladies", "girlfriend", "catch-up", "catch up"] },
  { id: "birthday", label: "Birthday dinner ideas", terms: ["birthday", "celebration", "celebrat", "special occasion"] },
  { id: "brunch", label: "Brunch and coffee spots", terms: ["brunch", "breakfast", "coffee", "bakery", "cafe", "café"] },
  { id: "family", label: "Family friendly", terms: ["family", "kids", "children"] },
  { id: "budget", label: "Budget friendly", test: (p) => p.priceRange === "R" || p.priceRange === "RR" },
  { id: "views", label: "Sunset and views", terms: ["sunset", "view", "rooftop", "deck", "dam"] },
  { id: "drinks", label: "Drinks and cocktails", terms: ["cocktail", "bar ", "drinks", "wine", "gin"] },
  { id: "getaway", label: "Weekend getaways", test: (p) => p.category === "Stay" },
];

export const placeHaystack = (p: any) =>
  [p.name, p.category, p.cuisine, p.neighborhood, p.city, p.tagline, p.excerpt, p.vibe, ...(p.tags || []), ...(p.seoKeywords || []), ...(p.perfectFor || [])]
    .filter(Boolean)
    .join(" ");

export const placeMatchesIntent = (p: any, id: string) => {
  if (id === "all") return true;
  const it = placeIntents.find((i) => i.id === id);
  if (!it) return true;
  if (it.test) return it.test(p);
  const h = (placeHaystack(p) + " " + (p.description || "")).toLowerCase();
  return (it.terms || []).some((t) => h.includes(t));
};

/* ---------- Experiences ---------- */
export const experienceIntents: FilterChip[] = [
  { id: "all", label: "All" },
  { id: "date night", label: "Date night ideas" },
  { id: "girls' night out", label: "Girls' night out" },
  { id: "birthday ideas", label: "Birthday ideas" },
  { id: "team building", label: "Team building activities" },
  { id: "corporate events", label: "Corporate events" },
  { id: "creative workshops", label: "Creative workshops" },
  { id: "bridal and baby showers", label: "Bridal and baby showers" },
  { id: "weekend getaways", label: "Weekend getaways" },
  { id: "things to do in johannesburg", label: "Things to do in Johannesburg" },
];

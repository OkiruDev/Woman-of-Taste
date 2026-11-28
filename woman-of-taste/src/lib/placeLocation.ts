/** "Neighbourhood, City", leaving out blanks and repeats (some places have no neighbourhood yet). */
export function placeLocation(p: { neighborhood?: string | null; city?: string | null }): string {
  return Array.from(new Set([p.neighborhood, p.city].filter((v): v is string => !!v))).join(", ");
}

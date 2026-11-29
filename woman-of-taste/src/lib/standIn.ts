/**
 * Stand-in photos for places that have no real photo yet. They are stock pictures of food, drinks or a room,
 * chosen by type, and are always shown with a "Stand-in photo" tag so nobody mistakes them for the venue.
 * The same place always gets the same stand-in.
 */
const u = (id: string) => `https://images.unsplash.com/${id}?w=1200&q=80&fm=webp`;

const FOOD = [
  "photo-1414235077428-338989a2e8c0", // plated dish and wine glasses
  "photo-1424847651672-bf20a4b0982b", // brunch table from above
  "photo-1504674900247-0877df9cc836", // plates from above
  "photo-1476224203421-9ac39bcb3327", // grilled bread and platter
  "photo-1569050467447-ce54b3bbc37d", // crumbed dish
  "photo-1565299585323-38d6b0865b47", // tacos
  "photo-1547592180-85f173990554", // bowl
  "photo-1519690889869-e705e59f72e1", // table setting
  "photo-1559329007-40df8a9345d8", // dining room from above
  "photo-1517248135467-4c7edcad34c4", // restaurant interior
].map(u);

const CAFE = [
  "photo-1509440159596-0249088772ff", // bread
  "photo-1495474472287-4d71bcdd2085", // lattes
  "photo-1521017432531-fbd92d768814", // cafe interior
  "photo-1544148103-0773bf10d330", // cafe interior
  "photo-1555396273-367ea4eb4db5", // cafe interior
  "photo-1554118811-1e0d58224f24", // cafe interior
].map(u);

const BAR = [
  "photo-1514362545857-3bc16c4c7d1b",
  "photo-1551024709-8f23befc6f87",
  "photo-1536935338788-846bb9981813",
  "photo-1470337458703-46ad1756a187",
].map(u);

const EXPERIENCE = ["photo-1492684223066-81342ee5ff30"].map(u); // lights and confetti
const STAY = ["photo-1445019980597-93fa8acb246c", "photo-1571896349842-33c89424de2d"].map(u);

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

export function standInFor(p: { slug: string; name?: string | null; category?: string | null; cuisine?: string | null }): string {
  const text = `${p.name || ""} ${p.cuisine || ""}`.toLowerCase();
  let pool = FOOD;
  if (p.category === "Stay") pool = STAY;
  else if (/cocktail|\bbar\b/.test(text)) pool = BAR;
  else if (p.category === "Experience") pool = EXPERIENCE;
  else if (/bakery|patisserie|cafe|café|coffee|bootlegger|pastry/.test(text)) pool = CAFE;
  return pool[hash(p.slug) % pool.length];
}

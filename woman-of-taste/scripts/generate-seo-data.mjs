/**
 * Generate the sitemap and the shared route metadata file.
 *
 * One source of truth keeps GSC submissions, crawler HTML and client metadata
 * aligned. Private invitation-only events and tokenized routes are excluded.
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const BASE = "https://www.womanoftaste.co.za";
const CONTENT_API = (process.argv.includes("--bizbrain") ? process.env.VITE_BIZBRAIN_API_BASE_URL || "https://bizbrain.okiru.app/api" : BASE + "/api").replace(/\/$/, "");
const DEFAULT_IMAGE = `${BASE}/opengraph.webp`;

const read = (file) => fs.readFileSync(path.join(root, file), "utf8").replace(/\r\n/g, "\n");
const write = (file, value) => fs.writeFileSync(path.join(root, file), value, "utf8");
const decode = (value = "") =>
  value
    .replace(/\\n/g, "\n")
    .replace(/\\"/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .trim();

function webp(src) {
  if (!src) return DEFAULT_IMAGE;
  if (/^data:|^blob:/i.test(src)) return src;
  if (/images\.unsplash\.com/.test(src)) {
    const [base, query = ""] = src.split("?");
    const params = new URLSearchParams(query);
    if (!params.has("fm")) params.set("fm", "webp");
    return `${base}?${params.toString()}`;
  }
  if (/^https?:\/\//i.test(src)) return src;
  return src.replace(/\.(jpe?g|png)(?=[?#]|$)/i, ".webp");
}

function blocks(source, marker) {
  const start = source.indexOf(marker);
  if (start < 0) return [];
  return source
    .slice(start + marker.length)
    .split(/\n  \{\n/)
    .slice(1)
    .map((block) => `{\n${block}`);
}

function field(block, key) {
  const match = block.match(
    new RegExp(`\\b${key}\\s*:\\s*(?:"([\\s\\S]*?)"|'([\\s\\S]*?)'|\`([\\s\\S]*?)\`)`, "m")
  );
  if (!match) return null;
  return decode(match[1] ?? match[2] ?? match[3] ?? "");
}

const routes = new Map();
function add(route, meta) {
  routes.set(route, {
    path: route,
    title: meta.title,
    description: meta.description,
    image: webp(meta.image || DEFAULT_IMAGE),
    type: meta.type || "website",
    priority: meta.priority ?? "0.7",
    changefreq: meta.changefreq ?? "monthly",
    lastmod: meta.lastmod ?? "2026-11-29",
    schemaType: meta.schemaType ?? "WebPage",
  });
}

const core = [
  ["/", "Women's Events &amp; Experiences in South Africa | Woman of Taste", "South Africa's premium women's events: private screenings, high tea, dining and Women's Month celebrations in Johannesburg. Curated by Woman of Taste.", "1.0", "weekly", "2026-11-29"],
  ["/about", "About Patience Bwanya | Woman of Taste", "Meet Patience Bwanya, founder of Woman of Taste, and see how a love of food, culture and feminine elegance became a Johannesburg lifestyle brand.", "0.8", "monthly", "2026-11-29"],
  ["/journal", "The Journal | Woman of Taste", "Essays, reflections and culture dispatches from Woman of Taste on dining, elegance, presence and curated Johannesburg lifestyle.", "0.9", "weekly", "2026-11-29"],
  ["/whats-on", "What's On | Woman of Taste", "A look back at Woman of Taste events, gatherings and moments worth remembering.", "0.9", "weekly", "2026-11-29"],
  ["/events", "Past Events &amp; Gallery | Woman of Taste", "Past Woman of Taste events, private screenings, food festivals and gatherings, with photos from each occasion.", "0.95", "weekly", "2026-11-29"],
  ["/explore", "Explore Restaurants &amp; Places | Woman of Taste", "Restaurants, bars, stays and experiences featured by PashieB on Woman of Taste.", "0.9", "weekly", "2026-11-28"],
  ["/restaurants", "Restaurants, Experiences &amp; Stays | Woman of Taste", "PashieB's curated guide to restaurants, experiences and stays in South Africa, with direct links to book.", "0.92", "weekly", "2026-11-28"],
  ["/experiences", "Curated Experiences for Women | Woman of Taste", "Private dining, wine tasting, movie screenings, high tea, boutique hotels and getaways for women in South Africa.", "0.8", "monthly", "2026-11-28"],
  ["/services", "Brand, Event &amp; Social Media Services | Woman of Taste", "Brand management, event partnership and social media management for women-led businesses in South Africa.", "0.9", "monthly", "2026-11-29"],
  ["/partnerships", "Partnerships | Woman of Taste", "Brand and venue partnerships with Woman of Taste, built around thoughtful experiences and an engaged Johannesburg audience.", "0.7", "monthly", "2026-11-29"],
  ["/contact", "Contact Woman of Taste", "Get in touch with Woman of Taste for event enquiries, restaurant partnerships, press or a simple hello.", "0.6", "monthly", "2026-04-07"],
];
for (const [route, title, description, priority, changefreq, lastmod] of core) {
  add(route, { title, description, priority, changefreq, lastmod });
}
add("/", { title: core[0][1], description: core[0][2], image: `${BASE}/opengraph.webp`, priority: "1.0", changefreq: "weekly" });
add("/services", { title: core[8][1], description: core[8][2], image: `${BASE}/images/service-brand-camera.webp`, priority: "0.9", changefreq: "monthly" });

for (const [route, title, description] of [
  ["/events/johannesburg", "Past Events in Johannesburg | Woman of Taste", "A look back at Woman of Taste gatherings, screenings and dining moments in Johannesburg."],
  ["/events/cape-town", "Past Events in Cape Town | Woman of Taste", "A look back at Woman of Taste food, wine and community moments in Cape Town."],
  ["/events/pretoria", "Past Events in Pretoria | Woman of Taste", "A look back at Woman of Taste dining and lifestyle gatherings in Pretoria."],
]) add(route, { title, description, priority: route.includes("johannesburg") ? "0.92" : "0.85", changefreq: "monthly", lastmod: "2026-04-07" });

const events = blocks(read("src/data/events.ts"), "export const events: Event[] = [");
const publicEvents = [];
for (const block of events) {
  const id = field(block, "id");
  const type = field(block, "type");
  if (!id || type === "private") continue;
  const title = field(block, "title") || id;
  const subtitle = field(block, "subtitle") || "Woman of Taste event";
  publicEvents.push({
    id,
    title,
    subtitle,
    date: field(block, "date") || "",
    time: field(block, "time") || "",
    location: field(block, "location") || "",
    locationDetail: field(block, "locationDetail") || "",
    description: field(block, "description") || "",
    story: field(block, "story") || "",
    storyAct2: field(block, "storyAct2") || "",
    heroBackgroundImage: webp(field(block, "heroBackgroundImage") || DEFAULT_IMAGE),
    cardTagline: field(block, "cardTagline") || "",
  });
  add(`/events/${id}`, {
    title: `${title} - ${subtitle} | Woman of Taste`,
    description: field(block, "description") || "A past Woman of Taste event.",
    image: field(block, "heroBackgroundImage") || DEFAULT_IMAGE,
    type: "article",
    schemaType: "Event",
    priority: "0.85",
  });
}

write("src/data/publicEvents.json", `${JSON.stringify(publicEvents, null, 2)}\n`);

const categorySource = read("src/data/experiences.ts");
for (const block of blocks(categorySource, "export const experienceCategories: ExperienceCategory[] = [")) {
  const slug = field(block, "slug");
  if (!slug) continue;
  add(`/experiences/${slug}`, {
    title: field(block, "seoTitle") || `${field(block, "title") || slug} | Woman of Taste`,
    description: field(block, "seoDescription") || field(block, "intro") || "",
    image: field(block, "image") || DEFAULT_IMAGE,
    priority: "0.7",
  });
}

for (const [slug, file] of [
  ["private-dining", "ExperiencePrivateDining.tsx"],
  ["wine-tasting", "ExperienceWineTasting.tsx"],
  ["networking", "ExperienceNetworking.tsx"],
  ["lifestyle", "ExperienceLifestyle.tsx"],
]) {
  const source = read(`src/pages/${file}`);
  const title = (source.match(/<title>([^<]+)<\/title>/) || [])[1]?.replace(/&amp;/g, "&") || `${slug} | Woman of Taste`;
  const description = (source.match(/<meta name="description" content="([^"]+)"/) || [])[1]?.replace(/&amp;/g, "&") || "Curated experiences for women in South Africa.";
  const image = (source.match(/<meta property="og:image" content="([^"]+)"/) || [])[1] || DEFAULT_IMAGE;
  add(`/experiences/${slug}`, { title, description, image, priority: "0.7" });
}

const providers = blocks(read("src/data/experienceProviders.ts"), "export const experienceProviders: ExperienceProvider[] = [");
for (const block of providers) {
  const slug = field(block, "slug");
  const catsMatch = block.match(/\bcategories\s*:\s*\[([\s\S]*?)\]/);
  const category = catsMatch ? (catsMatch[1].match(/"([^"]+)"/) || [])[1] : null;
  if (!slug || !category) continue;
  add(`/experiences/${category}/${slug}`, {
    title: field(block, "seoTitle") || `${field(block, "name") || slug} | Woman of Taste`,
    description: field(block, "seoDescription") || field(block, "summary") || "",
    image: field(block, "image") || DEFAULT_IMAGE,
    type: "article",
    schemaType: "LocalBusiness",
    priority: "0.6",
  });
}

const placeLinks = JSON.parse(read("src/data/placeLinks.json"));

async function publicData(route, key) {
  try {
    const response = await fetch(`${CONTENT_API}/${route}?limit=200`, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (Array.isArray(data[key])) return data[key].filter((item) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(item?.slug));
  } catch (error) {
    console.warn(`[seo] BizBrain ${key} unavailable. Using the checked-in snapshot.`);
  }
  return [];
}

const [livePlaces, livePosts] = await Promise.all([publicData("places", "places"), publicData("blog", "posts")]);
const publicPlaces = livePlaces.length ? livePlaces : JSON.parse(read("src/data/publicPlaces.json"));
const localPlaceKeys = [
  "slug", "name", "tagline", "category", "cuisine", "neighborhood", "city", "address",
  "priceRange", "excerpt", "description", "coverImage", "vibe", "website",
];
const localPlaces = blocks(read("src/data/restaurants.ts"), "export const places: Place[] = [").map((block) =>
  Object.fromEntries(localPlaceKeys.map((key) => [key, field(block, key)]))
);
const localBySlug = Object.fromEntries(localPlaces.filter((p) => p.slug).map((p) => [p.slug, p]));
const publicSlugs = new Set(publicPlaces.map((p) => p.slug));
const places = [
  ...publicPlaces.map((place) => {
    const local = localBySlug[place.slug] || {};
    const filled = Object.fromEntries(Object.entries(place).filter(([, value]) => value));
    return { ...local, ...filled };
  }),
  ...localPlaces.filter((place) => place.slug && !publicSlugs.has(place.slug)),
];
write(
  "src/data/publicPlaces.json",
  `${JSON.stringify(
    places.map((place) => ({
      slug: place.slug,
      name: place.name,
      city: place.city,
      category: place.category,
      neighborhood: place.neighborhood || "",
      price_range: place.price_range || place.priceRange || "",
      excerpt: place.excerpt || "",
      description: place.description || "",
      tagline: place.tagline || "",
      coverImage: place.coverImage || null,
    })),
    null,
    2
  )}\n`
);

const seenPlaces = new Set();
for (const place of places) {
  if (!place.slug || seenPlaces.has(place.slug)) continue;
  seenPlaces.add(place.slug);
  const name = place.name || place.slug;
  const city = place.city || "South Africa";
  const category = place.category || "Place";
  add(`/restaurants/${place.slug}`, {
    title: `${name} - ${city} ${category} | Woman of Taste`,
    description: place.excerpt || `Discover ${name} on Woman of Taste.`,
    image: placeLinks[place.slug]?.image || place.coverImage || DEFAULT_IMAGE,
    type: "article",
    schemaType: category === "Restaurant" ? "Restaurant" : "LocalBusiness",
    priority: "0.7",
  });
}

const covers = JSON.parse(read("src/data/blogCovers.json"));
const postsBySlug = new Map(JSON.parse(read("src/data/publicPosts.json")).map((post) => [post.slug, post]));
for (const block of blocks(read("src/data/blog.ts"), "export const blogPosts: BlogPost[] = [")) {
  const slug = field(block, "slug");
  if (!slug) continue;
  const title = field(block, "title") || slug;
  const excerpt = field(block, "excerpt") || `Read "${title}" on the Woman of Taste Journal.`;
  const coverImage = field(block, "coverImageUrl") || covers[slug] || DEFAULT_IMAGE;
  postsBySlug.set(slug, {
    slug,
    title,
    excerpt,
    category: field(block, "category") || "Editorial",
    date: field(block, "date") || "",
    readTime: field(block, "readTime") || "5 min read",
    coverImageUrl: webp(coverImage),
    content: field(block, "content") || "",
  });
}
for (const post of livePosts) {
  const previous = postsBySlug.get(post.slug) || {};
  const date = post.publishedAt && Date.parse(post.publishedAt);
  postsBySlug.set(post.slug, {
    ...previous,
    slug: post.slug,
    title: post.title || previous.title || post.slug,
    excerpt: post.excerpt || previous.excerpt || "",
    category: post.category || previous.category || "Editorial",
    date: date ? new Intl.DateTimeFormat("en-ZA", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Johannesburg" }).format(date) : previous.date || "",
    readTime: post.readTime || previous.readTime || "5 min read",
    coverImageUrl: webp(post.coverImageUrl || previous.coverImageUrl || covers[post.slug] || DEFAULT_IMAGE),
    content: previous.content || "",
  });
}
const publicPosts = [...postsBySlug.values()];
for (const { slug, title, excerpt, coverImageUrl } of publicPosts) {
  add(`/journal/${slug}`, {
    title: `${title} | Woman of Taste`,
    description: excerpt,
    image: coverImageUrl,
    type: "article",
    schemaType: "BlogPosting",
    priority: "0.75",
  });
}
write("src/data/publicPosts.json", `${JSON.stringify(publicPosts, null, 2)}\n`);

const servicePages = JSON.parse(read("src/data/servicePages.json")).pages;
for (const page of Object.values(servicePages)) {
  add(`/services/${page.slug}`, { title: page.metaTitle, description: page.metaDescription, priority: "0.8", lastmod: "2026-11-28" });
  add(`/services/${page.slug}/enquire`, {
    title: `Enquire: ${page.name} | Woman of Taste`,
    description: `Ask Woman of Taste about ${page.name.toLowerCase()}. Share a few details and we will be in touch.`,
    priority: "0.6",
  });
}

const oldSitemap = read("public/sitemap.xml");
const oldDates = new Map();
for (const block of oldSitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
  const loc = (block[1].match(/<loc>([^<]+)<\/loc>/) || [])[1];
  const lastmod = (block[1].match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1];
  if (loc && lastmod) oldDates.set(loc.replace(/\/$/, ""), lastmod);
}

const escapeXml = (value) =>
  String(value).replace(/&(?!(amp|quot|lt|gt|#\d+);)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const xmlRoutes = [...routes.values()].sort((a, b) => a.path.localeCompare(b.path));
const sitemapLines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
  '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
];
for (const route of xmlRoutes) {
  const url = `${BASE}${route.path}`;
  const lastmod = oldDates.get(url) || route.lastmod;
  sitemapLines.push(
    "  <url>",
    `    <loc>${escapeXml(url)}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>${route.changefreq}</changefreq>`,
    `    <priority>${route.priority}</priority>`
  );
  if (route.image) {
    sitemapLines.push(
      "    <image:image>",
      `      <image:loc>${escapeXml(route.image.startsWith("/") ? `${BASE}${route.image}` : route.image)}</image:loc>`,
      `      <image:title>${escapeXml(route.title)}</image:title>`,
      "    </image:image>"
    );
  }
  sitemapLines.push("  </url>");
}
sitemapLines.push("</urlset>", "");
write("public/sitemap.xml", sitemapLines.join("\n"));

const metadata = {
  baseUrl: BASE,
  defaultImage: DEFAULT_IMAGE,
  routes: Object.fromEntries(xmlRoutes.map((route) => [route.path, route])),
};
write("src/data/seoRoutes.json", `${JSON.stringify(metadata, null, 2)}\n`);
console.log(`Generated sitemap with ${xmlRoutes.length} canonical URLs and shared metadata.`);

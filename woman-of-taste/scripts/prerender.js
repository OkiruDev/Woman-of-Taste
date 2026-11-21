/**
 * Post-build prerender script.
 *
 * Generates a per-route HTML file for every known public route so that AI
 * crawlers, social bots, and search engines receive real page content,
 * correct metadata, and the right canonical URL in the initial HTML response
 *  -  without a full SSR framework migration.
 *
 * Why this works without React hydration errors:
 *   main.tsx uses createRoot().render(), NOT hydrateRoot(). React therefore
 *   completely replaces the #root contents on client mount, so injecting
 *   static body HTML for crawlers causes zero hydration mismatches.
 *
 * Coverage:
 *   - Static public pages  (13 routes)   -  inline content + metadata
 *   - Event detail pages   (7  routes)   -  from static events data
 *   - Blog post pages      (n  routes)   -  queried from PostgreSQL at build time
 *   - Restaurant pages     (n  routes)   -  queried from PostgreSQL at build time
 *   - /blog/* aliases for /journal/*
 *
 * Run via: vite build && node scripts/prerender.js
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createRequire } from "module";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, "../dist/public");
const SHELL_PATH = path.join(DIST_DIR, "index.html");

const BASE_URL = "https://womanoftaste.co.za";
const DEFAULT_OG_IMAGE = `${BASE_URL}/opengraph.jpg`;

// ---------------------------------------------------------------------------
// Utilities
// ---------------------------------------------------------------------------

function esc(str) {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Minimal shared nav/footer wrapper for every prerendered page */
function wrapBody(content) {
  return `<div id="root">
  <header role="banner" style="padding:1rem 1.5rem;background:#1c2a52;display:flex;align-items:center;justify-content:space-between">
    <a href="/" style="color:#f5efe0;font-family:serif;font-size:1.25rem;text-decoration:none">Woman of Taste</a>
    <nav aria-label="Primary" style="display:flex;gap:1.5rem;font-family:sans-serif;font-size:0.8rem">
      <a href="/events" style="color:#c9a84c;text-decoration:none">Events</a>
      <a href="/journal" style="color:#c9a84c;text-decoration:none">Journal</a>
      <a href="/restaurants" style="color:#c9a84c;text-decoration:none">Restaurants</a>
      <a href="/about" style="color:#c9a84c;text-decoration:none">About</a>
    </nav>
  </header>
  <main role="main" style="max-width:56rem;margin:0 auto;padding:3rem 1.5rem">
    ${content}
  </main>
  <footer role="contentinfo" style="padding:2rem 1.5rem;background:#1c2a52;color:#c9a84c;font-family:sans-serif;font-size:0.8rem;text-align:center">
    <p>&copy; 2026 Woman of Taste &mdash; Savory &amp; Soulful &mdash; Johannesburg, South Africa</p>
    <nav aria-label="Footer" style="display:flex;gap:1rem;justify-content:center;margin-top:0.5rem;flex-wrap:wrap">
      <a href="/about" style="color:#c9a84c;text-decoration:none">About</a>
      <a href="/events" style="color:#c9a84c;text-decoration:none">Events</a>
      <a href="/journal" style="color:#c9a84c;text-decoration:none">Journal</a>
      <a href="/restaurants" style="color:#c9a84c;text-decoration:none">Restaurants</a>
      <a href="/partnerships" style="color:#c9a84c;text-decoration:none">Partnerships</a>
      <a href="/contact" style="color:#c9a84c;text-decoration:none">Contact</a>
    </nav>
  </footer>
</div>`;
}

// ---------------------------------------------------------------------------
// Per-page body content generators
// ---------------------------------------------------------------------------

const PAGE_BODIES = {
  "/": () => wrapBody(`
    <h1>Women&rsquo;s Events &amp; Experiences in South Africa | Woman of Taste</h1>
    <p>South Africa&rsquo;s premium curated events and lifestyle experiences for women &mdash; private screenings, high tea, dining &amp; Women&rsquo;s Month celebrations in Johannesburg. Curated by Woman of Taste.</p>
    <p>From intimate private screenings to seasonal gatherings and Women&rsquo;s Month celebrations, Woman of Taste creates premium experiences for women who choose how they live.</p>
    <section aria-labelledby="events-heading">
      <h2 id="events-heading">Upcoming Events</h2>
      <p>Discover our curated calendar of events in Johannesburg, Cape Town, and Pretoria. <a href="/events">View all events</a>.</p>
    </section>
    <section aria-labelledby="journal-heading">
      <h2 id="journal-heading">The WOT Journal</h2>
      <p>Essays on dining culture, feminine elegance, and the art of intentional living. <a href="/journal">Read the Journal</a>.</p>
    </section>`),

  "/about": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; About</nav>
    <h1>About Patience Bwanya | Woman of Taste</h1>
    <p>Meet Patience Bwanya (PashieB), founder of Woman of Taste &mdash; Johannesburg&rsquo;s lifestyle brand for savory dining, feminine elegance &amp; the art of presence.</p>
    <section aria-labelledby="story-heading">
      <h2 id="story-heading">Our Story</h2>
      <p>Woman of Taste is a premium lifestyle and hospitality storytelling platform built on the belief that dining, culture, and intentional living deserve to be celebrated with elegance and depth. Founded by Patience Bwanya (PashieB) in Johannesburg, South Africa.</p>
    </section>
    <section aria-labelledby="values-heading">
      <h2 id="values-heading">Our Values</h2>
      <ul>
        <li><strong>Elegance</strong> &mdash; Elegance is not a dress size or a price tag. It is a posture, a perspective, a quiet confidence that cannot be bought or performed.</li>
        <li><strong>Presence</strong> &mdash; To be fully present is a radical act in a distracted world. We celebrate the woman who inhabits her life completely.</li>
        <li><strong>Culture</strong> &mdash; Food is culture. The table is where stories are passed down, identities affirmed, and communities nourished.</li>
        <li><strong>Intentionality</strong> &mdash; Every choice &mdash; where you eat, how you host, what you consume &mdash; is an act of intention.</li>
        <li><strong>Transformation</strong> &mdash; Like the butterfly, the Woman of Taste philosophy represents the slow, beautiful process of becoming who you are meant to be.</li>
      </ul>
    </section>`),

  "/journal": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; The Journal</nav>
    <h1>The Journal | Woman of Taste</h1>
    <p>Essays, reflections &amp; culture dispatches from Woman of Taste &mdash; dining culture, feminine elegance, the art of presence &amp; curated Johannesburg lifestyle.</p>
    <p>The WOT Journal is where food becomes a story, where dining becomes a philosophy, and where lifestyle becomes a discipline of intention. Read essays and reflections from founder Patience Bwanya (PashieB) and the Woman of Taste editorial voice.</p>`),

  "/blog": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; The Journal</nav>
    <h1>The Journal | Woman of Taste</h1>
    <p>Essays, reflections &amp; culture dispatches from Woman of Taste &mdash; dining culture, feminine elegance, the art of presence &amp; curated Johannesburg lifestyle.</p>
    <p>The WOT Journal is where food becomes a story, where dining becomes a philosophy, and where lifestyle becomes a discipline of intention. Read essays and reflections from founder Patience Bwanya (PashieB) and the Woman of Taste editorial voice.</p>`),

  "/events": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; Events</nav>
    <h1>Events | Woman of Taste &mdash; Johannesburg</h1>
    <p>Curated events in Johannesburg &mdash; private screenings, high tea, Women&rsquo;s Month dinners, spring soir&eacute;es &amp; more. Book your seat at a Woman of Taste experience.</p>
    <p>Woman of Taste hosts premium, intimate events for women in South Africa. Each event is thoughtfully designed to bring women together around extraordinary food, culture, and conversation.</p>
    <ul>
      <li><a href="/events/johannesburg">Events in Johannesburg</a></li>
      <li><a href="/events/cape-town">Events in Cape Town</a></li>
      <li><a href="/events/pretoria">Events in Pretoria</a></li>
    </ul>`),

  "/events/johannesburg": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/events">Events</a> &rsaquo; Johannesburg</nav>
    <h1>Women&rsquo;s Events in Johannesburg | Woman of Taste</h1>
    <p>Premium women&rsquo;s events in Johannesburg &mdash; private screenings, intimate dining &amp; seasonal celebrations curated by Woman of Taste.</p>
    <p>Discover curated women&rsquo;s events hosted across Johannesburg&rsquo;s finest venues. From private cinema screenings to high tea at beloved Gauteng destinations, Woman of Taste brings premium experiences to the city. <a href="/events">View all upcoming events</a>.</p>`),

  "/events/cape-town": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/events">Events</a> &rsaquo; Cape Town</nav>
    <h1>Women&rsquo;s Events in Cape Town | Woman of Taste</h1>
    <p>Premium women&rsquo;s events in Cape Town &mdash; private screenings, intimate dining &amp; seasonal celebrations curated by Woman of Taste.</p>
    <p>Woman of Taste brings its curated experience philosophy to Cape Town. Intimate events for women who appreciate premium hospitality, meaningful connection, and the art of the well-lived moment. <a href="/events">View all upcoming events</a>.</p>`),

  "/events/pretoria": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/events">Events</a> &rsaquo; Pretoria</nav>
    <h1>Women&rsquo;s Events in Pretoria | Woman of Taste</h1>
    <p>Premium women&rsquo;s events in Pretoria &mdash; private screenings, intimate dining &amp; seasonal celebrations curated by Woman of Taste.</p>
    <p>Woman of Taste hosts intimate, premium events for women in Pretoria and Tshwane. <a href="/events">View all upcoming events</a>.</p>`),

  "/restaurants": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; Restaurants &amp; Experiences</nav>
    <h1>Restaurants, Experiences &amp; Stays | Woman of Taste</h1>
    <p>PashieB&rsquo;s curated guide to restaurants, experiences &amp; stays in Johannesburg &mdash; only places featured on @pashieb_the_wot TikTok. Real places, real insight.</p>
    <p>Every restaurant, experience, and stay in this guide has been personally visited and reviewed by Patience Bwanya (PashieB). This is not a sponsored directory &mdash; it is a curated collection of the places that genuinely deliver on taste, atmosphere, and hospitality.</p>`),

  "/experiences/private-dining": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; Experiences &rsaquo; Private Dining</nav>
    <h1>Private Dining Experiences South Africa | Woman of Taste</h1>
    <p>Exclusive private dining experiences in South Africa &mdash; chef-led evenings &amp; intimate dining journeys in Johannesburg, curated by Woman of Taste.</p>
    <p>Private dining is at the heart of what Woman of Taste does. These exclusive, intimate evenings bring a select group of women together around exceptional food, masterful service, and the kind of conversation that only happens when the setting is right. <a href="/events">Book an upcoming experience</a>.</p>`),

  "/experiences/wine-tasting": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; Experiences &rsaquo; Wine Tasting</nav>
    <h1>Wine Tasting Events South Africa | Woman of Taste</h1>
    <p>Curated wine tasting events for women in South Africa &mdash; intimate evenings, expert-guided tastings &amp; food pairings at premium Johannesburg venues.</p>
    <p>Woman of Taste wine tasting experiences are designed for women who want to understand wine as a language &mdash; not just taste it. Expert-guided evenings at premium venues, with thoughtful pairings and genuine learning in a social, elegant atmosphere. <a href="/events">View upcoming wine events</a>.</p>`),

  "/experiences/networking": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; Experiences &rsaquo; Networking</nav>
    <h1>Women&rsquo;s Networking Events South Africa | Woman of Taste</h1>
    <p>Premium women&rsquo;s networking events in South Africa &mdash; intimate gatherings, keynote speakers &amp; community evenings for women who lead, build &amp; inspire.</p>
    <p>Woman of Taste networking events are not your typical professional mixers. These are carefully curated evenings that bring together women from across industries &mdash; founders, executives, creatives, and community builders &mdash; in settings designed for genuine connection. <a href="/events">View upcoming networking events</a>.</p>`),

  "/experiences/lifestyle": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; Experiences &rsaquo; Lifestyle</nav>
    <h1>Lifestyle Experiences South Africa | Woman of Taste</h1>
    <p>Curated lifestyle experiences for women in South Africa &mdash; private dining, wine evenings, seasonal celebrations &amp; community gatherings in Johannesburg.</p>
    <p>Lifestyle experiences at Woman of Taste cover the full range of the well-lived life &mdash; seasonal celebrations that mark the turning of the year, gathering events that honour community, and special evenings that combine food, beauty, and the joy of being fully present. <a href="/events">Explore upcoming lifestyle events</a>.</p>`),

  "/partnerships": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; Partnerships</nav>
    <h1>Curated Experience Partnerships | Woman of Taste</h1>
    <p>Partner with Woman of Taste to market your restaurant, stay or event to women who spend intentionally. SEO, social strategy &amp; customer analytics.</p>
    <section aria-labelledby="partner-heading">
      <h2 id="partner-heading">The Savory &amp; Soulful Strategy</h2>
      <p>Woman of Taste partners with restaurants, hospitality venues, and lifestyle brands that want to connect authentically with South Africa&rsquo;s premium women&rsquo;s market. Our audience is curated, engaged, and makes deliberate spending decisions.</p>
      <p>Partnership offerings include digital storytelling, restaurant visibility campaigns, guest experience consulting, and branded event hosting through DineXP and Okiru.</p>
    </section>
    <section aria-labelledby="dinexp-heading">
      <h2 id="dinexp-heading">Woman of Taste &times; DineXP</h2>
      <p>In partnership with DineXP, Woman of Taste offers restaurants a complete growth toolkit: digital reach and storytelling, hospitality standards training, and the DineXP platform for reservations and analytics.</p>
    </section>`),

  "/contact": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; Contact</nav>
    <h1>Contact | Woman of Taste</h1>
    <p>Get in touch with Woman of Taste &mdash; for event enquiries, restaurant partnership opportunities, press, or a simple hello. Based in Johannesburg, South Africa.</p>
    <section aria-labelledby="contact-info-heading">
      <h2 id="contact-info-heading">Get in Touch</h2>
      <address>
        <p>Email: <a href="mailto:info@womanoftaste.co.za">info@womanoftaste.co.za</a></p>
        <p>Location: Johannesburg, Gauteng, South Africa</p>
      </address>
      <p>Follow us on <a href="https://www.instagram.com/pashieb_the_wot" rel="noopener noreferrer">Instagram</a> and <a href="https://www.tiktok.com/@pashieb_the_wot" rel="noopener noreferrer">TikTok</a> @pashieb_the_wot.</p>
    </section>`),
};

function eventBody(ev) {
  return wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/events">Events</a> &rsaquo; ${esc(ev.title)}</nav>
    <h1>${esc(ev.title)} &mdash; ${esc(ev.subtitle)} | Woman of Taste</h1>
    <p>${esc(ev.description)}</p>
    ${ev.date ? `<p><strong>Date:</strong> ${esc(ev.date)}${ev.time ? " &middot; " + esc(ev.time) : ""}</p>` : ""}
    ${ev.location ? `<p><strong>Location:</strong> ${esc(ev.location)}${ev.locationDetail ? " &mdash; " + esc(ev.locationDetail) : ""}</p>` : ""}
    ${ev.price ? `<p><strong>Ticket Price:</strong> R${ev.price} per person</p>` : ""}
    ${ev.dressCode ? `<p><strong>Dress Code:</strong> ${esc(ev.dressCode)}</p>` : ""}
    <section aria-labelledby="event-story-heading">
      <h2 id="event-story-heading">About This Event</h2>
      ${ev.story ? ev.story.split("\n\n").map(p => `<p>${esc(p.replace(/\\n/g, " "))}</p>`).join("\n      ") : ""}
      ${ev.storyAct2 ? ev.storyAct2.split("\n\n").map(p => `<p>${esc(p.replace(/\\n/g, " "))}</p>`).join("\n      ") : ""}
    </section>
    <p><a href="/events">Back to all events</a> | <a href="/contact">Enquire about this event</a></p>`);
}

function journalBody(post) {
  const contentText = post.content
    ? post.content.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 2000)
    : "";
  return wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/journal">The Journal</a> &rsaquo; ${esc(post.title)}</nav>
    <article>
      <header>
        <h1>${esc(post.title)}</h1>
        ${post.category ? `<p><em>${esc(post.category)}</em></p>` : ""}
        ${post.date ? `<time>${esc(post.date)}</time>` : ""}
      </header>
      <p>${esc(post.excerpt || "")}</p>
      ${contentText ? `<section>${esc(contentText)}</section>` : ""}
      <p><a href="/journal">Back to The Journal</a></p>
    </article>`);
}

function restaurantBody(place) {
  return wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/restaurants">Restaurants &amp; Experiences</a> &rsaquo; ${esc(place.name)}</nav>
    <article>
      <header>
        <h1>${esc(place.name)} &mdash; ${esc(place.city)} ${esc(place.category)} | Woman of Taste</h1>
        ${place.tagline ? `<p><em>${esc(place.tagline)}</em></p>` : ""}
        <p>${esc(place.neighborhood || place.city)}, South Africa${place.price_range ? " &middot; " + esc(place.price_range) : ""}</p>
      </header>
      <p>${esc(place.excerpt || "")}</p>
      ${place.description ? `<section><p>${esc(place.description)}</p></section>` : ""}
      <p><a href="/restaurants">Back to Restaurants &amp; Experiences</a></p>
    </article>`);
}

// ---------------------------------------------------------------------------
// Static public routes with metadata
// ---------------------------------------------------------------------------

const STATIC_ROUTES = [
  { path: "/", title: "Women's Events & Experiences in South Africa | Woman of Taste", description: "South Africa's premium women's events  -  private screenings, high tea, dining & Women's Month celebrations in Johannesburg. Curated by Woman of Taste.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/about", title: "About Patience Bwanya | Woman of Taste", description: "Meet Patience Bwanya (PashieB), founder of Woman of Taste  -  Johannesburg's lifestyle brand for savory dining, feminine elegance & the art of presence.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/journal", title: "The Journal | Woman of Taste", description: "Essays, reflections & culture dispatches from Woman of Taste  -  dining culture, feminine elegance, the art of presence & curated Johannesburg lifestyle.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/blog", title: "The Journal | Woman of Taste", description: "Essays, reflections & culture dispatches from Woman of Taste  -  dining culture, feminine elegance, the art of presence & curated Johannesburg lifestyle.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/events", title: "Events | Woman of Taste  -  Johannesburg", description: "Curated events in Johannesburg  -  private screenings, high tea, elegant soirées, spring celebrations & more. Book your seat at a Woman of Taste experience.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/events/johannesburg", title: "Women's Events in Johannesburg | Woman of Taste", description: "Premium women's events in Johannesburg  -  private screenings, intimate dining & seasonal celebrations curated by Woman of Taste.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/events/cape-town", title: "Women's Events in Cape Town | Woman of Taste", description: "Premium women's events in Cape Town  -  private screenings, intimate dining & seasonal celebrations curated by Woman of Taste.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/events/pretoria", title: "Women's Events in Pretoria | Woman of Taste", description: "Premium women's events in Pretoria  -  private screenings, intimate dining & seasonal celebrations curated by Woman of Taste.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/restaurants", title: "Restaurants, Experiences & Stays | Woman of Taste", description: "PashieB's curated guide to restaurants, experiences & stays in Johannesburg  -  only places featured on @pashieb_the_wot TikTok. Real places, real insight.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/experiences/private-dining", title: "Private Dining Experiences South Africa | Woman of Taste", description: "Exclusive private dining experiences in South Africa  -  chef-led evenings & intimate dining journeys in Johannesburg, curated by Woman of Taste.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/experiences/wine-tasting", title: "Wine Tasting Events South Africa | Woman of Taste", description: "Curated wine tasting events for women in South Africa  -  intimate evenings, expert-guided tastings & food pairings at premium Johannesburg venues.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/experiences/networking", title: "Women's Networking Events South Africa | Woman of Taste", description: "Premium women's networking events in South Africa  -  intimate gatherings, keynote speakers & community evenings for women who lead, build & inspire.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/experiences/lifestyle", title: "Lifestyle Experiences South Africa | Woman of Taste", description: "Curated lifestyle experiences for women in South Africa  -  private dining, wine evenings, seasonal celebrations & community gatherings in Johannesburg.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/partnerships", title: "Curated Experience Partnerships | Woman of Taste", description: "Partner with Woman of Taste to market your restaurant, stay or event to women who spend intentionally. SEO, social strategy & customer analytics.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/contact", title: "Contact | Woman of Taste", description: "Get in touch with Woman of Taste  -  for event enquiries, restaurant partnership opportunities, press, or a simple hello. Based in Johannesburg, South Africa.", ogImage: DEFAULT_OG_IMAGE },
];

// ---------------------------------------------------------------------------
// Event data (mirrored from src/data/events.ts  -  keep in sync)
// ---------------------------------------------------------------------------

const EVENTS = [
  { id: "taste-of-cape-town-2026", title: "Taste of Cape Town", subtitle: "A Food Festival Weekend", date: "28 November 2026", time: "Sat 11:00 - Sun 21:00", location: "Green Point Cricket Club, Cape Town", description: "Taste of Cape Town brings the city's most exciting restaurants, chefs and food lovers together for a two-day festival of flavour at Green Point Cricket Club.", story: "Cape Town knows how to set a table.\n\nTaste of Cape Town is a weekend for people who plan their days around good bites, beautiful settings and the pleasure of discovering something new." },
  { id: "once-upon-a-time-in-joburg-2026", title: "Once Upon A Time in Joburg", subtitle: "Lucky Daye, Smino & Baby Rose", date: "5 December 2026", time: "Daytime festival", location: "Johannesburg Botanical Gardens, Emmarentia", description: "A daytime R&B, soul and hip-hop festival in Emmarentia with Lucky Daye, Smino and Baby Rose.", story: "Some concerts are loud. This one feels like a mood.\n\nOnce Upon A Time in Joburg brings Lucky Daye, Smino and Baby Rose to the Johannesburg Botanical Gardens." },
  { id: "december-braai-farmhouse58-dec-2026", title: "The December Braai", subtitle: "A Summer Gathering at Farmhouse 58", date: "6 December 2026", time: "17:00  -  Sundown", location: "Farmhouse 58, Johannesburg", locationDetail: "Farmhouse 58, Johannesburg", price: 850, dressCode: "Summer ease  -  linen, colour, and comfortable shoes", description: "An elevated end-of-year braai at the beautiful Farmhouse 58  -  think wood smoke, warm Johannesburg sunshine, long tables, and a community of women celebrating everything the year has held.", story: "There is no better way to close a year than around a fire.\n\nDecember in Johannesburg is something specific  -  the air thick with heat and the smell of rain just done, the light golden and forgiving, the city finally exhaling." },
  { id: "j-cole-the-fall-off-tour-jhb-2026", title: "J. Cole  -  The Fall-Off Tour", subtitle: "FNB Stadium, Johannesburg", date: "12 December 2026", time: "Evening", location: "FNB Stadium, Johannesburg", description: "J. Cole brings The Fall-Off Tour to FNB Stadium for one of Johannesburg's biggest December nights.", story: "Big stadium nights have their own electricity.\n\nJ. Cole's Fall-Off Tour lands at FNB Stadium for a December show that's set to be one of the city's major live music moments." },
  { id: "kehlani-pretoria-2026", title: "Kehlani  -  Crash World Tour", subtitle: "SunBet Arena, Pretoria", date: "15 December 2026", time: "Evening", location: "SunBet Arena, Time Square, Pretoria", description: "Kehlani's Crash World Tour comes to Pretoria for an intimate-arena R&B night with serious style.", story: "Kehlani live is equal parts softness, power and presence.\n\nThe Crash World Tour stops at SunBet Arena in Pretoria." },
  { id: "kaytranada-johannesburg-2026", title: "KAYTRANADA  -  Back to Nada", subtitle: "Johannesburg Day Party", date: "20 December 2026", time: "Day party", location: "Marks Park, Emmarentia, Johannesburg", description: "KAYTRANADA's Back to Nada lands in Joburg for a summer day-party with global dance energy.", story: "Some events are for sitting beautifully. This one is for moving.\n\nKAYTRANADA brings Back to Nada to Marks Park for a Johannesburg day-party." },
  { id: "padkos-festival-2027", title: "PADKOS Festival", subtitle: "A Self-Drive Food Journey", date: "26 March 2027", time: "26 - 29 March 2027", location: "Overstrand & Greater Overberg, Western Cape", description: "A four-day self-drive food and tourism experience across the Overstrand and Greater Overberg.", story: "The best road trips start with something delicious in the passenger seat.\n\nPADKOS Festival is a relaxed, self-drive food journey across seven routes in the Overstrand and Greater Overberg." },
  { id: "gastrobeats-cape-town-2027", title: "GastroBeats Cape Town", subtitle: "Food, Music & Community", date: "9 April 2027", time: "9 - 11 April 2027", location: "Green Point Cricket Club, Cape Town", description: "GastroBeats brings its food, music and community festival format to Cape Town for a three-day celebration.", story: "Food tastes better when there's a soundtrack.\n\nGastroBeats is planning its Cape Town edition at Green Point Cricket Club." },
  { id: "absa-delicious-festival-2027", title: "Absa Delicious Festival", subtitle: "Food, Music & Culture", date: "10 April 2027", time: "10 - 11 April 2027", location: "Kyalami Grand Prix Circuit, Johannesburg", description: "The Absa Delicious Festival returns to Kyalami with a weekend of food, music, culture and style.", story: "Delicious is more than a food festival. It's a full-sensory Joburg weekend.\n\nReturning to Kyalami Grand Prix Circuit, the Absa Delicious Festival brings together world-class entertainment and culinary experiences." },
  { id: "knysna-oyster-festival-2027", title: "Knysna Oyster Festival", subtitle: "A Coastal Feast of Family Fun", date: "2 July 2027", time: "2 - 11 July 2027", location: "Knysna, Western Cape", description: "Ten days of oysters, food, sport and winter-coast fun in Knysna.", story: "Knysna in winter has its own kind of charm  -  crisp air, coastal views, and the promise of something warm and briny on your plate." },
  { id: "standard-bank-winex-jhb-2027", title: "Standard Bank WineX", subtitle: "Sandton's Premier Wine Festival", date: "27 October 2027", time: "27 - 29 October 2027, 17:00 - 21:00", location: "Sandton Convention Centre, Johannesburg", description: "Three nights of wine discovery at Sandton Convention Centre.", story: "WineX is for the curious palate.\n\nHeld at the Sandton Convention Centre, Standard Bank WineX brings together wineries, stories and tastings." },
  { id: "restaurant-immersion-experience", title: "Restaurant Immersion Experience", subtitle: "A Private Dining Journey", date: "By Invitation Only", location: "Partner Restaurant  -  Johannesburg", description: "A private dining experience hosted in collaboration with one of our curated restaurant partners. Guests receive a behind-the-scenes perspective on hospitality excellence.", story: "An exclusive look behind the pass at one of Johannesburg's finest establishments." },
  { id: "wot-x-dinexp-sip-and-connect", title: "WOT × DineXP: Sip & Connect", subtitle: "A Community Gathering", date: "By Invitation Only", location: "Rotating Venues  -  Johannesburg & Cape Town", description: "A quarterly gathering of restaurant owners, hospitality professionals, and the Woman of Taste community around what it means to deliver truly exceptional dining experiences.", story: "An invitation-only evening of conversation and strategy for the hospitality community." },
];

// ---------------------------------------------------------------------------
// Static blog fallback (used when DB is unavailable)
// ---------------------------------------------------------------------------

const STATIC_BLOG_POSTS = [
  {
    slug: "december-done-properly-concerts-tables-festivals-joburg-cape-town-durban",
    title: "December, Done Properly: Concerts, Tables and Festivals in Joburg, Cape Town and Durban",
    excerpt: "December 2026 brings J. Cole and Limp Bizkit to FNB Stadium, Sean Paul to all three cities' arenas, and a Durban chef to Cape Town for the summer.",
    category: "Events",
    date: "22 November 2026",
    cover_image_url: null,
    content: `<p>December 2026 brings J. Cole and Limp Bizkit to FNB Stadium, Sean Paul to all three cities' arenas, and a Durban chef to Cape Town for the summer. The month is busy, but it rewards a plan: choose your city, book the ticket, then build the table around it.</p>
<h2>Johannesburg: the stadium weekend</h2>
<p>Joburg takes the loudest December of the three. The weekend of 12 and 13 December is the one to plan around: J. Cole plays FNB Stadium on Saturday 12 December, his only South African date, with doors at 16:00 and the show from 18:00. Limp Bizkit follow on Sunday 13 December at the same stadium, their first South African stadium show, on the same 16:00 doors and 18:00 start. Tickets for both go through Ticketmaster and Big Concerts, and J. Cole tickets started at R715. Check availability before you commit, and avoid resale sites.</p>
<p>The same Saturday has a gentler option. Fatboy Slim plays James &amp; Ethel Gray Park in Melrose from midday to 22:00, with general tickets listed at R500 to R700, VIP standing at R850 to R1,500 and tables at R2,000 to R2,500 on Howler. It is the better choice if a stadium sounds like a lot.</p>
<p>A few more dates worth a diary entry:</p>
<ul><li><strong>3 December:</strong> The Mzansi Philharmonic at the Linder Auditorium, 19:30, for something formal before the festive rush.</li><li><strong>5 December:</strong> Afrotrax at The Canvas, the day after its Cape Town debut.</li><li><strong>11 December:</strong> French Montana at The Old Park Station in Newtown, 17:00 to 23:00.</li><li><strong>20 December:</strong> KAYTRANADA at the Expo Centre Nasrec, 17:00 (listed by third-party sellers, so confirm with the promoter).</li></ul>
<p>Pretoria is a short drive away and has its own run: Sean Paul at SunBet Arena on 4 December and Kehlani there on 15 December.</p>
<h2>Cape Town: sunsets, beaches and a botanical garden</h2>
<p>The Mother City does December outdoors, and the calendar rewards early planning.</p>
<p><strong>The arena nights.</strong> Sean Paul opens his three-city tour at the Grand Arena, GrandWest, on Thursday 3 December, with Scorpion Kings supporting. Doors are at 18:00, he is on at 21:00, and tickets started at R750. Kehlani follows at the same venue on Thursday 17 December, with tickets from R915.</p>
<p><strong>The beach party.</strong> Fatboy Slim plays Cabo Beach at the V&amp;A Waterfront on 15 December, which sold out, and a second show on 16 December was added. Tickets start at R600, and it is strictly 18 and over.</p>
<p><strong>The garden concerts.</strong> Live play Kirstenbosch National Botanical Garden on 8 December (one listing gives the 9th, so confirm before you go). Cape Open Air returns to Muizenberg Park on Saturday 12 December with Jeremy Loops, a local act on home ground.</p>
<p><strong>The summer series.</strong> GoodLuck's Get Lucky Summer runs on Saturdays: 5 December at the German International School, 12 December at Table View Primary with Prime Circle, and 19 December at Claremont Cricket Club in Constantia. It moves to Hermanus on 23 December with The Parlotones.</p>
<p>Also on:</p>
<ul><li><strong>4 December:</strong> Afrotrax makes its Cape Town debut at The Ostrich Farm, with French Montana headlining.</li><li><strong>6 December:</strong> The Mzansi Philharmonic at the City Hall, 18:00.</li><li><strong>8 to 11 December:</strong> O Holy Night at St George's Cathedral, 18:00.</li><li><strong>19 December:</strong> Unity on the Square, a free-feeling evening of live music at Greenmarket Square, now in its sixth edition.</li><li><strong>Until 11 December:</strong> Madame JoJo's cabaret run at 72 Barrack Street, Thursdays.</li></ul>
<p>Tyla's Cape Town show at Green Point falls on 4 January 2027, so it just misses the month.</p>
<h2>Durban: fewer headliners, more atmosphere</h2>
<p>Durban is often left off the big tour posters, so the headline here is Sean Paul closing his South African run at the Durban ICC on Sunday 6 December, with DJ Tira reported on the bill. The promoter lists Sean Paul on stage at 21:00.</p>
<ul><li><strong>4 to 6 December:</strong> A Noel weekend of performances, including a talent showcase and Noel Concert on the 5th and a Noel Gala on the 6th.</li><li><strong>28 November to 5 December:</strong> Rage Festival in Ballito, with passports on Howler.</li><li><strong>5 December:</strong> A day-long event at the Moses Mabhida Stadium precinct, gates at 10:00 until midnight, tickets via Ticketpro.</li><li><strong>16 December:</strong> Bucie in Faithful With Bucie at the Olive Convention Centre, North Beach. Doors 17:00, show 19:00 to 23:30.</li><li><strong>19 and 20 December:</strong> Anywhere in Your City festival, 12:00 to midnight, tickets from R250 on Webtickets.</li><li><strong>From 9 December:</strong> The Durban Botanic Gardens Trail of Lights, running to 2 January 2027 in timed entry slots.</li><li><strong>11 to 28 December:</strong> A Christmas light event at Chris Saunders Park in Umhlanga (not 25 December), 18:00 to 22:00, with a Hillcrest run at Camp Orchards to 22 December.</li><li><strong>4 to 20 December:</strong> The Playhouse Drama Theatre season, for a cooler evening when the city wants performance over volume.</li></ul>
<h2>Make it a table, not just a ticket</h2>
<p>The best December plans leave room for the before and after. In Joburg, book dinner in Rosebank, Parkhurst or Melrose before a stadium night, or make the next morning a slow brunch. In Cape Town, pair a Kirstenbosch afternoon with a Constantia lunch, or turn a GrandWest show into a V&amp;A Waterfront weekend. In Durban, let the beach set the pace, then dress up for the ICC, the Olive Convention Centre, or a lights walk with something cold in hand.</p>
<p>December is loud enough on its own. The Woman of Taste way is to choose the moment, secure the ticket, and give it the setting it deserves.</p>`,
  },
];

// ---------------------------------------------------------------------------
// Database helpers
// ---------------------------------------------------------------------------

async function loadPg() {
  const libDbPath = path.resolve(__dirname, "../../lib/db/node_modules/pg");
  try {
    const require = createRequire(import.meta.url);
    const pg = require(libDbPath);
    return pg.default ?? pg;
  } catch {
    return null;
  }
}

async function fetchBlogPosts(pg) {
  const dbUrl = process.env.DATABASE_URL;
  if (!dbUrl) { console.warn("[prerender] DATABASE_URL not set  -  skipping blog routes"); return []; }
  const pool = new pg.Pool({ connectionString: dbUrl });
  try {
    const { rows } = await pool.query(
      `SELECT slug, title, excerpt, content, category, read_time, cover_image_url,
              to_char(published_at, 'DD Month YYYY') AS date
         FROM blog_posts
        WHERE status = 'published' AND slug IS NOT NULL
        ORDER BY published_at DESC`
    );
    return rows;
  } catch (err) {
    console.warn("[prerender] Could not query blog_posts:", err.message);
    return [];
  } finally {
    await pool.end();
  }
}

async function fetchPlaces(pg) {
  const dbUrl = process.env.DATABASE_URL;
  if (!dbUrl) { console.warn("[prerender] DATABASE_URL not set  -  skipping restaurant routes"); return []; }
  const pool = new pg.Pool({ connectionString: dbUrl });
  try {
    const { rows } = await pool.query(
      `SELECT slug, name, city, category, excerpt, description, tagline, neighborhood,
              price_range, cover_image
         FROM places
        WHERE status = 'published' AND slug IS NOT NULL`
    );
    return rows;
  } catch (err) {
    console.warn("[prerender] Could not query places:", err.message);
    return [];
  } finally {
    await pool.end();
  }
}

// ---------------------------------------------------------------------------
// HTML injection
// ---------------------------------------------------------------------------

/**
 * Replace the existing shell metadata AND inject crawlable body content into
 * the #root div so that non-JS crawlers receive real page content.
 *
 * Because main.tsx uses createRoot().render() (not hydrateRoot), React will
 * fully replace the #root innerHTML on client mount  -  no hydration errors.
 */
function buildHtml(shell, { title, description, canonical, ogImage, bodyHtml }) {
  const t = esc(title);
  const d = esc(description);
  const c = esc(canonical);
  const img = esc(ogImage || DEFAULT_OG_IMAGE);

  let html = shell;

  html = html.replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`);
  html = html.replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${d}" />`);
  html = html.replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${c}" />`);
  html = html.replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${t}" />`);
  html = html.replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${d}" />`);
  html = html.replace(/<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${img}" />`);
  html = html.replace(/<meta property="og:image:alt" content="[^"]*"\s*\/>/, `<meta property="og:image:alt" content="${esc("Woman of Taste  -  curated experiences for women in South Africa")}" />`);
  html = html.replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${t}" />`);
  html = html.replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${d}" />`);
  html = html.replace(/<meta name="twitter:image" content="[^"]*"\s*\/>/, `<meta name="twitter:image" content="${img}" />`);
  html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${c}" />`);

  // Inject body content into #root (React replaces this on client mount)
  html = html.replace(/<div id="root"><\/div>/, bodyHtml);

  return html;
}

function writeRoute(shell, routePath, title, description, ogImage, bodyHtml) {
  const canonical = `${BASE_URL}${routePath}`;
  const dir = path.join(DIST_DIR, routePath);
  fs.mkdirSync(dir, { recursive: true });
  const out = path.join(dir, "index.html");
  fs.writeFileSync(out, buildHtml(shell, { title, description, canonical, ogImage, bodyHtml }), "utf-8");
  console.log(`[prerender] ✓ ${routePath}`);
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function run() {
  if (!fs.existsSync(SHELL_PATH)) {
    console.error(`[prerender] Shell not found at ${SHELL_PATH}. Run 'vite build' first.`);
    process.exit(1);
  }

  const shell = fs.readFileSync(SHELL_PATH, "utf-8");
  let total = 0;

  // Static routes
  for (const r of STATIC_ROUTES) {
    const bodyFn = PAGE_BODIES[r.path];
    const body = bodyFn ? bodyFn() : wrapBody(`<h1>${esc(r.title)}</h1><p>${esc(r.description)}</p>`);
    writeRoute(shell, r.path, r.title, r.description, r.ogImage, body);
    total++;
  }

  // Event routes (static data)
  for (const ev of EVENTS) {
    const routePath = `/events/${ev.id}`;
    const title = `${ev.title}  -  ${ev.subtitle} | Woman of Taste`;
    const description = ev.description;
    writeRoute(shell, routePath, title, description, DEFAULT_OG_IMAGE, eventBody(ev));
    total++;
  }

  // Dynamic routes via DB, with static blog fallback
  const pg = await loadPg();
  let posts = [...STATIC_BLOG_POSTS];
  let places = [];
  if (pg) {
    try {
      const [dbPosts, dbPlaces] = await Promise.all([fetchBlogPosts(pg), fetchPlaces(pg)]);
      if (dbPosts.length) posts = dbPosts;
      places = dbPlaces;
    } catch (err) {
      console.warn("[prerender] DB fetch failed, using static blog fallback:", err.message);
    }
  } else {
    console.warn("[prerender] pg not found  -  using static blog fallback, restaurant routes skipped.");
  }

  for (const post of posts) {
    const title = `${post.title} | Woman of Taste`;
    const description = post.excerpt || `Read "${post.title}" on the Woman of Taste Journal.`;
    const ogImage = post.cover_image_url || post.coverImageUrl || DEFAULT_OG_IMAGE;
    writeRoute(shell, `/journal/${post.slug}`, title, description, ogImage, journalBody(post));
    writeRoute(shell, `/blog/${post.slug}`, title, description, ogImage, journalBody(post));
    total += 2;
  }

  for (const place of places) {
    const title = `${place.name}  -  ${place.city} ${place.category} | Woman of Taste`;
    const description = place.excerpt || `Discover ${place.name} on Woman of Taste.`;
    const ogImage = place.cover_image || DEFAULT_OG_IMAGE;
    writeRoute(shell, `/restaurants/${place.slug}`, title, description, ogImage, restaurantBody(place));
    total++;
  }

  console.log(`[prerender] Generated ${total} route HTML files (${posts.length} blog posts, ${places.length} restaurants).`);
}

run().catch((err) => {
  console.error("[prerender] Fatal error:", err);
  process.exit(1);
});

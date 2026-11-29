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
 *   - Every canonical route in the generated sitemap and shared SEO data
 *   - Static public pages with inline content
 *   - Event, journal and restaurant routes from PostgreSQL when available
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

const BASE_URL = "https://www.womanoftaste.co.za";
const DEFAULT_OG_IMAGE = `${BASE_URL}/opengraph.webp`;

// ---------------------------------------------------------------------------
// Utilities
// ---------------------------------------------------------------------------

/** Convert known local site assets to WebP. External venue images stay untouched. */
function webpAsset(src) {
  if (!src || /^(data:|blob:)/i.test(src)) return src;
  const relative = src.startsWith("/") && !src.startsWith("//");
  let parsed;
  try {
    parsed = new URL(src, BASE_URL);
  } catch {
    return src;
  }
  if (!relative && parsed.origin !== BASE_URL) return src;
  const pathname = parsed.pathname;
  if (pathname.startsWith("/api/")) return src;
  const isSiteAsset =
    pathname.startsWith("/images/") ||
    pathname.startsWith("/img/") ||
    (!pathname.slice(1).includes("/") && /\.(jpe?g|png)$/i.test(pathname));
  if (!isSiteAsset) return src;
  return src.replace(/\.(jpe?g|png)(?=[?#]|$)/i, ".webp");
}

function siteImageUrl(src) {
  const normalized = webpAsset(src);
  if (!normalized) return null;
  if (/^https?:\/\//i.test(normalized)) return normalized;
  return `${BASE_URL}${normalized.startsWith("/") ? "" : "/"}${normalized}`;
}

function normalizeHtmlImages(html) {
  if (!html) return "";
  return html.replace(
    /(<img\b[^>]*\bsrc\s*=\s*)(["'])(.*?)\2/gi,
    (_match, prefix, quote, src) => `${prefix}${quote}${webpAsset(src) || src}${quote}`
  );
}

function plain(str = "") {
  return String(str)
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&rsquo;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function esc(str) {
  if (!str) return "";
  return plain(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Minimal shared nav/footer wrapper for every prerendered page */
function wrapBody(content) {
  return `<div id="root" data-prerender="true">
  <header role="banner" style="padding:1rem 1.5rem;background:#1c2a52;display:flex;align-items:center;justify-content:space-between">
    <a href="/" style="color:#f5efe0;font-family:serif;font-size:1.25rem;text-decoration:none">Woman of Taste</a>
    <nav aria-label="Primary" style="display:flex;gap:1.5rem;font-family:sans-serif;font-size:0.8rem">
      <a href="/events" style="color:#c9a84c;text-decoration:none">Events</a>
      <a href="/journal" style="color:#c9a84c;text-decoration:none">Journal</a>
      <a href="/restaurants" style="color:#c9a84c;text-decoration:none">Restaurants</a>
      <a href="/about" style="color:#c9a84c;text-decoration:none">About</a>
      <a href="/services" style="color:#c9a84c;text-decoration:none">Services</a>
      <a href="/contact" style="color:#c9a84c;text-decoration:none">Contact</a>
    </nav>
  </header>
  <main role="main" style="max-width:56rem;margin:0 auto;padding:3rem 1.5rem">
    ${content}
  </main>
  <footer role="contentinfo" style="padding:2rem 1.5rem;background:#1c2a52;color:#c9a84c;font-family:sans-serif;font-size:0.8rem;text-align:center">
    <p>&copy; 2026 Woman of Taste  -  Savory &amp; Soulful  -  Johannesburg, South Africa</p>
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


// ---------------------------------------------------------------------------
// Services pages (content shared with the React app via src/data/servicePages.json)
// ---------------------------------------------------------------------------

const SERVICE_DATA = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, "../src/data/servicePages.json"), "utf-8")
);

/** [label](/path) -> <a>, everything else escaped */
function richHtml(text) {
  return esc(text).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label, href) => `<a href="${href}">${label}</a>`);
}
function stripRichText(text) {
  return text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1");
}
function faqHtml(faqs) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: stripRichText(f.a) } })),
  };
  return `<section aria-labelledby="faq-heading">
      <h2 id="faq-heading">Frequently asked questions</h2>
      ${faqs.map((f) => `<h3>${esc(f.q)}</h3>\n      <p>${richHtml(f.a)}</p>`).join("\n      ")}
      <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
    </section>`;
}
function serviceDetailBody(page) {
  return wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/services">Services</a> &rsaquo; ${esc(page.name)}</nav>
    <h1>${esc(page.h1Lead)} ${esc(page.h1Em)}</h1>
    <p>${esc(page.intro)}</p>
    <section aria-labelledby="for-heading"><h2 id="for-heading">Who it is for</h2><ul>${page.audience.map((a) => `<li>${esc(a)}</li>`).join("")}</ul></section>
    <section aria-labelledby="includes-heading"><h2 id="includes-heading">What goes into it</h2><ul>${page.includes.map((i) => `<li><strong>${esc(i.t)}</strong>: ${richHtml(i.d)}</li>`).join("")}</ul></section>
    <section aria-labelledby="process-heading"><h2 id="process-heading">Our staged approach</h2>
      <ol>${page.stages.map((st) => `<li><h3>${esc(st.t)}</h3><p>${richHtml(st.what)}</p><p><strong>What we need from you:</strong> ${esc(st.you)}</p><p><strong>What you get:</strong> ${esc(st.get)}</p></li>`).join("")}</ol>
    </section>
    <section aria-labelledby="gain-heading"><h2 id="gain-heading">What you gain</h2><ul>${page.gains.map((g) => `<li>${esc(g)}</li>`).join("")}</ul></section>
    <section aria-labelledby="price-heading"><h2 id="price-heading">${esc(page.pricing.label)}</h2>
      <p>${page.pricing.amount ? `<strong>${esc(page.pricing.amount)}</strong> ${esc(page.pricing.per)}. ` : ""}${richHtml(page.pricing.note)}</p>
      <h3>Scope and terms</h3><ul>${page.terms.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    </section>
    ${faqHtml(page.faqs)}
    <p><a href="/services/${esc(page.slug)}/enquire">Book a consultation</a> | <a href="/services">All services</a></p>`);
}
function serviceEnquiryBody(page) {
  return wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/services">Services</a> &rsaquo; <a href="/services/${esc(page.slug)}">${esc(page.name)}</a> &rsaquo; Enquire</nav>
    <h1>${esc(page.name)} Enquiry | Woman of Taste</h1>
    <p>Start with your name and email address. An optional questionnaire asks about your goals, budget, current activity and the look and feel you want. You can leave it blank and still set up a meeting.</p>
    <section aria-labelledby="next-heading"><h2 id="next-heading">What happens next</h2>
      <ol><li>Send the short form.</li><li>We reply to confirm a meeting time.</li><li>We agree scope, timing and a separate quote if work is needed.</li></ol>
    </section>
    <p>${esc(SERVICE_DATA.termsLine)}</p>`);
}
function servicesIndexBody() {
  const pages = Object.values(SERVICE_DATA.pages);
  return wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; Services</nav>
    <h1>Brand, Events and Social Media Services in South Africa | Woman of Taste</h1>
    <p>We partner with restaurants, stays, venues and brands. Three services, each with a clear staged process that starts with a consultation.</p>
    <ul>${pages.map((pg) => `<li><a href="/services/${pg.slug}"><strong>${esc(pg.name)}</strong></a>: ${esc(pg.tagline)}. ${esc(pg.intro)}</li>`).join("")}</ul>
    <section aria-labelledby="plan-heading"><h2 id="plan-heading">Monthly plan</h2>
      <p>R999 per month covers SEO optimisation, access to BizBrain, domain registration and business email. Website building is a separate charge, price on application. Social media management is added separately and is done through Hey Teammate, from R699 per month. ${esc(SERVICE_DATA.termsLine)}</p>
    </section>
    ${faqHtml(SERVICE_DATA.servicesFaq)}`);
}

const PAGE_BODIES = {
  "/": () => wrapBody(`
    <h1>Women&rsquo;s Events &amp; Experiences in South Africa | Woman of Taste</h1>
    <p>South Africa&rsquo;s premium curated events and lifestyle experiences for women  -  private screenings, high tea, dining &amp; Women&rsquo;s Month celebrations in Johannesburg. Curated by Woman of Taste.</p>
    <p>From intimate private screenings to seasonal gatherings and Women&rsquo;s Month celebrations, Woman of Taste creates premium experiences for women who choose how they live.</p>
    <section aria-labelledby="events-heading">
      <h2 id="events-heading">Look Back on Our Events</h2>
      <p>Look back at Woman of Taste events in Johannesburg, Cape Town, and Pretoria. <a href="/events">View past events</a>.</p>
    </section>
    <section aria-labelledby="journal-heading">
      <h2 id="journal-heading">The WOT Journal</h2>
      <p>Essays on dining culture, feminine elegance, and the art of intentional living. <a href="/journal">Read the Journal</a>.</p>
    </section>`),

  "/about": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; About</nav>
    <h1>About Patience Bwanya | Woman of Taste</h1>
    <p>Meet Patience Bwanya (PashieB), founder of Woman of Taste  -  Johannesburg&rsquo;s lifestyle brand for savory dining, feminine elegance &amp; the art of presence.</p>
    <section aria-labelledby="story-heading">
      <h2 id="story-heading">Our Story</h2>
      <p>Woman of Taste is a premium lifestyle and hospitality storytelling platform built on the belief that dining, culture, and intentional living deserve to be celebrated with elegance and depth. Founded by Patience Bwanya (PashieB) in Johannesburg, South Africa.</p>
    </section>
    <section aria-labelledby="values-heading">
      <h2 id="values-heading">Our Values</h2>
      <ul>
        <li><strong>Elegance</strong>  -  Elegance is not a dress size or a price tag. It is a posture, a perspective, a quiet confidence that cannot be bought or performed.</li>
        <li><strong>Presence</strong>  -  To be fully present is a radical act in a distracted world. We celebrate the woman who inhabits her life completely.</li>
        <li><strong>Culture</strong>  -  Food is culture. The table is where stories are passed down, identities affirmed, and communities nourished.</li>
        <li><strong>Intentionality</strong>  -  Every choice  -  where you eat, how you host, what you consume  -  is an act of intention.</li>
        <li><strong>Transformation</strong>  -  Like the butterfly, the Woman of Taste philosophy represents the slow, beautiful process of becoming who you are meant to be.</li>
      </ul>
    </section>`),

  "/journal": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; The Journal</nav>
    <h1>The Journal | Woman of Taste</h1>
    <p>Essays, reflections &amp; culture dispatches from Woman of Taste  -  dining culture, feminine elegance, the art of presence &amp; curated Johannesburg lifestyle.</p>
    <p>The WOT Journal is where food becomes a story, where dining becomes a philosophy, and where lifestyle becomes a discipline of intention. Read essays and reflections from founder Patience Bwanya (PashieB) and the Woman of Taste editorial voice.</p>`),

  "/blog": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; The Journal</nav>
    <h1>The Journal | Woman of Taste</h1>
    <p>Essays, reflections &amp; culture dispatches from Woman of Taste  -  dining culture, feminine elegance, the art of presence &amp; curated Johannesburg lifestyle.</p>
    <p>The WOT Journal is where food becomes a story, where dining becomes a philosophy, and where lifestyle becomes a discipline of intention. Read essays and reflections from founder Patience Bwanya (PashieB) and the Woman of Taste editorial voice.</p>`),

  "/events": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; Events</nav>
    <h1>Events | Woman of Taste  -  Johannesburg</h1>
    <p>A look back at past Woman of Taste events in Johannesburg  -  private screenings, high tea, Women&rsquo;s Month dinners, spring soir&eacute;es &amp; more, with gallery moments from each gathering.</p>
    <p>Woman of Taste hosts premium, intimate events for women in South Africa. Each event is thoughtfully designed to bring women together around extraordinary food, culture, and conversation.</p>
    <ul>
      <li><a href="/events/johannesburg">Events in Johannesburg</a></li>
      <li><a href="/events/cape-town">Events in Cape Town</a></li>
      <li><a href="/events/pretoria">Events in Pretoria</a></li>
    </ul>`),

  "/events/johannesburg": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/events">Events</a> &rsaquo; Johannesburg</nav>
    <h1>Women&rsquo;s Events in Johannesburg | Woman of Taste</h1>
    <p>Premium women&rsquo;s events in Johannesburg  -  private screenings, intimate dining &amp; seasonal celebrations curated by Woman of Taste.</p>
    <p>Discover curated women&rsquo;s events hosted across Johannesburg&rsquo;s finest venues. From private cinema screenings to high tea at beloved Gauteng destinations, Woman of Taste brings premium experiences to the city. <a href="/events">Look back at past events</a>.</p>`),

  "/events/cape-town": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/events">Events</a> &rsaquo; Cape Town</nav>
    <h1>Women&rsquo;s Events in Cape Town | Woman of Taste</h1>
    <p>Premium women&rsquo;s events in Cape Town  -  private screenings, intimate dining &amp; seasonal celebrations curated by Woman of Taste.</p>
    <p>Woman of Taste brings its curated experience philosophy to Cape Town. Intimate events for women who appreciate premium hospitality, meaningful connection, and the art of the well-lived moment. <a href="/events">Look back at past events</a>.</p>`),

  "/events/pretoria": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/events">Events</a> &rsaquo; Pretoria</nav>
    <h1>Women&rsquo;s Events in Pretoria | Woman of Taste</h1>
    <p>Premium women&rsquo;s events in Pretoria  -  private screenings, intimate dining &amp; seasonal celebrations curated by Woman of Taste.</p>
    <p>Woman of Taste hosts intimate, premium events for women in Pretoria and Tshwane. <a href="/events">Look back at past events</a>.</p>`),

  "/restaurants": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; Restaurants &amp; Experiences</nav>
    <h1>Restaurants, Experiences &amp; Stays | Woman of Taste</h1>
    <p>PashieB&rsquo;s curated guide to restaurants, experiences &amp; stays in Johannesburg  -  only places featured on @pashieb_the_wot TikTok. Real places, real insight.</p>
    <p>Every restaurant, experience, and stay in this guide has been personally visited and reviewed by Patience Bwanya (PashieB). This is not a sponsored directory  -  it is a curated collection of the places that genuinely deliver on taste, atmosphere, and hospitality.</p>`),

  "/experiences/private-dining": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; Experiences &rsaquo; Private Dining</nav>
    <h1>Private Dining Experiences South Africa | Woman of Taste</h1>
    <p>Exclusive private dining experiences in South Africa  -  chef-led evenings &amp; intimate dining journeys in Johannesburg, curated by Woman of Taste.</p>
    <p>Private dining is at the heart of what Woman of Taste does. These exclusive, intimate evenings bring a select group of women together around exceptional food, masterful service, and the kind of conversation that only happens when the setting is right. <a href="/events">Look back at past experiences</a>.</p>`),

  "/experiences/wine-tasting": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; Experiences &rsaquo; Wine Tasting</nav>
    <h1>Wine Tasting Events South Africa | Woman of Taste</h1>
    <p>Curated wine tasting events for women in South Africa  -  intimate evenings, expert-guided tastings &amp; food pairings at premium Johannesburg venues.</p>
    <p>Woman of Taste wine tasting experiences are designed for women who want to understand wine as a language  -  not just taste it. Expert-guided evenings at premium venues, with thoughtful pairings and genuine learning in a social, elegant atmosphere. <a href="/events">Look back at past wine events</a>.</p>`),

  "/experiences/networking": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; Experiences &rsaquo; Networking</nav>
    <h1>Women&rsquo;s Networking Events South Africa | Woman of Taste</h1>
    <p>Premium women&rsquo;s networking events in South Africa  -  intimate gatherings, keynote speakers &amp; community evenings for women who lead, build &amp; inspire.</p>
    <p>Woman of Taste networking events are not your typical professional mixers. These are carefully curated evenings that bring together women from across industries  -  founders, executives, creatives, and community builders  -  in settings designed for genuine connection. <a href="/events">Look back at past networking events</a>.</p>`),

  "/experiences": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; Experiences</nav>
    <h1>Things to Do in Johannesburg: Date Nights, Girls&rsquo; Nights and Team Building | Woman of Taste</h1>
    <p>Date night ideas, girls&rsquo; night out, birthday ideas, sip and paint, team building activities, corporate events, creative workshops, bridal and baby showers, weekend getaways and more in Johannesburg and across South Africa, picked by Woman of Taste.</p>
    <ul>
      <li><a href="/experiences/movie-screenings">Movie Screenings</a></li>
      <li><a href="/experiences/sip-and-paint">Sip and Paint</a></li>
      <li><a href="/experiences/team-building">Team Building</a></li>
      <li><a href="/experiences/picnics">Picnics</a></li>
      <li><a href="/experiences/high-tea-dining">High Tea &amp; Dining</a></li>
      <li><a href="/experiences/boutique-hotels">Boutique Hotels</a></li>
      <li><a href="/experiences/getaways">Getaways</a></li>
      <li><a href="/experiences/wine-tasting">Wine Tasting</a></li>
    </ul>
    <p>Suggested place to book: <a href="/experiences/sip-and-paint/the-creatory">The Creatory</a>, a creative studio in Linden, Johannesburg.</p>
  `),
  "/experiences/team-building": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/experiences">Experiences</a> &rsaquo; Team Building</nav>
    <h1>Team Building Ideas in Johannesburg | Woman of Taste</h1>
    <p>Creative, relaxed team-building ideas in Johannesburg, suggested by Woman of Taste. We list studios and venues that host groups, and you book directly with them.</p>
    <p><a href="/experiences/team-building/the-creatory">The Creatory</a>, a creative studio in Linden, Johannesburg, offers private paint and sip sessions and corporate team-building events.</p>
  `),
  "/experiences/sip-and-paint/the-creatory": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/experiences">Experiences</a> &rsaquo; <a href="/experiences/sip-and-paint">Sip and Paint</a> &rsaquo; The Creatory</nav>
    <h1>The Creatory: Sip and Paint and Team Building in Johannesburg</h1>
    <p>The Creatory is a creative studio in Linden, Johannesburg. Pick a creative experience such as ceramic painting, acrylic canvas, watercolour or candle painting, and take home something you made yourself. It also hosts private paint and sip sessions and team-building events.</p>
    <p>Woman of Taste does not run this experience. It is a suggestion from our team, and you book directly with The Creatory.</p>
  `),
  "/experiences/lifestyle": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; Experiences &rsaquo; Lifestyle</nav>
    <h1>Lifestyle Experiences South Africa | Woman of Taste</h1>
    <p>Curated lifestyle experiences for women in South Africa  -  private dining, wine evenings, seasonal celebrations &amp; community gatherings in Johannesburg.</p>
    <p>Lifestyle experiences at Woman of Taste cover the full range of the well-lived life  -  seasonal celebrations that mark the turning of the year, gathering events that honour community, and special evenings that combine food, beauty, and the joy of being fully present. <a href="/events">Look back at past lifestyle events</a>.</p>`),

  "/partnerships": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; Partnerships</nav>
    <h1>Curated Experience Partnerships | Woman of Taste</h1>
    <p>Partner with Woman of Taste to market your restaurant, stay or event to people who spend intentionally. SEO, social strategy &amp; customer analytics.</p>
    <section aria-labelledby="partner-heading">
      <h2 id="partner-heading">The Savory &amp; Soulful Strategy</h2>
      <p>Woman of Taste partners with restaurants, hospitality venues, and lifestyle brands that want to connect authentically with South Africa&rsquo;s premium lifestyle audience. Our audience is curated, engaged, and makes deliberate spending decisions.</p>
      <p>Partnership offerings include digital storytelling, restaurant visibility campaigns, guest experience consulting, and branded event hosting through DineXP and Okiru.</p>
    </section>
    <section aria-labelledby="dinexp-heading">
      <h2 id="dinexp-heading">Woman of Taste &times; DineXP</h2>
      <p>In partnership with DineXP, Woman of Taste offers restaurants a complete growth toolkit: digital reach and storytelling, hospitality standards training, and the DineXP platform for reservations and analytics.</p>
      <p>Woman of Taste leads the restaurant relationship  -  from pitching and onboarding to account management and billing. DineXP provisions the platform, handles technical delivery and supports the team behind the scenes. Woman of Taste sets its own retail price and margin, and the first 10 accounts are treated as a structured learning phase before a longer-term model is co-designed.</p>
    </section>`),

  "/contact": () => wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; Contact</nav>
    <h1>Contact | Woman of Taste</h1>
    <p>Get in touch with Woman of Taste  -  for event enquiries, restaurant partnership opportunities, press, or a simple hello. Based in Johannesburg, South Africa.</p>
    <section aria-labelledby="contact-info-heading">
      <h2 id="contact-info-heading">Get in Touch</h2>
      <address>
        <p>Email: <a href="mailto:info@womanoftaste.co.za">info@womanoftaste.co.za</a></p>
        <p>Location: Johannesburg, Gauteng, South Africa</p>
      </address>
      <p>Follow us on <a href="https://www.instagram.com/pashieb_the_wot" rel="noopener noreferrer">Instagram</a> and <a href="https://www.tiktok.com/@pashieb_the_wot" rel="noopener noreferrer">TikTok</a> @pashieb_the_wot.</p>
    </section>`),
};

PAGE_BODIES["/services"] = servicesIndexBody;
for (const pg of Object.values(SERVICE_DATA.pages)) {
  PAGE_BODIES[`/services/${pg.slug}`] = () => serviceDetailBody(pg);
  PAGE_BODIES[`/services/${pg.slug}/enquire`] = () => serviceEnquiryBody(pg);
}

function eventBody(ev) {
  return wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/events">Events</a> &rsaquo; ${esc(ev.title)}</nav>
    <h1>${esc(ev.title)}  -  ${esc(ev.subtitle)} | Woman of Taste</h1>
    <p>${esc(ev.description)}</p>
    ${ev.date ? `<p><strong>Date:</strong> ${esc(ev.date)}${ev.time ? " &middot; " + esc(ev.time) : ""}</p>` : ""}
    ${ev.location ? `<p><strong>Location:</strong> ${esc(ev.location)}${ev.locationDetail ? "  -  " + esc(ev.locationDetail) : ""}</p>` : ""}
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
        <h1>${esc(place.name)}  -  ${esc(place.city)} ${esc(place.category)} | Woman of Taste</h1>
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
  { path: "/events", title: "Past Events & Gallery | Woman of Taste", description: "A look back at past Woman of Taste events  -  private screenings, gatherings and elegant soirées curated for women in South Africa, with a gallery of moments from the community.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/events/johannesburg", title: "Women's Events in Johannesburg | Woman of Taste", description: "Premium women's events in Johannesburg  -  private screenings, intimate dining & seasonal celebrations curated by Woman of Taste.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/events/cape-town", title: "Women's Events in Cape Town | Woman of Taste", description: "Premium women's events in Cape Town  -  private screenings, intimate dining & seasonal celebrations curated by Woman of Taste.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/events/pretoria", title: "Women's Events in Pretoria | Woman of Taste", description: "Premium women's events in Pretoria  -  private screenings, intimate dining & seasonal celebrations curated by Woman of Taste.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/restaurants", title: "Restaurants, Experiences & Stays | Woman of Taste", description: "PashieB's curated guide to restaurants, experiences & stays in Johannesburg  -  only places featured on @pashieb_the_wot TikTok. Real places, real insight.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/experiences", title: "Things to Do in Johannesburg: Date Nights, Girls' Nights and Team Building | Woman of Taste", description: "Date night ideas, girls' night out, birthday ideas, sip and paint, team building, picnics, high tea and weekend getaways in Johannesburg and South Africa, picked by Woman of Taste.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/experiences/team-building", title: "Team Building Ideas in Johannesburg | Woman of Taste", description: "Creative team-building ideas and studios in Johannesburg, suggested by Woman of Taste. Paint and sip, pottery and more for groups.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/experiences/sip-and-paint/the-creatory", title: "The Creatory: Sip and Paint and Team Building in Johannesburg | Woman of Taste", description: "The Creatory is a creative studio in Linden, Johannesburg for paint and sip, pottery and team-building days. What to expect, what it costs and how to book.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/experiences/private-dining", title: "Private Dining Experiences South Africa | Woman of Taste", description: "Exclusive private dining experiences in South Africa  -  chef-led evenings & intimate dining journeys in Johannesburg, curated by Woman of Taste.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/experiences/wine-tasting", title: "Wine Tasting Events South Africa | Woman of Taste", description: "Curated wine tasting events for women in South Africa  -  intimate evenings, expert-guided tastings & food pairings at premium Johannesburg venues.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/experiences/networking", title: "Women's Networking Events South Africa | Woman of Taste", description: "Premium women's networking events in South Africa  -  intimate gatherings, keynote speakers & community evenings for women who lead, build & inspire.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/experiences/lifestyle", title: "Lifestyle Experiences South Africa | Woman of Taste", description: "Curated lifestyle experiences for women in South Africa  -  private dining, wine evenings, seasonal celebrations & community gatherings in Johannesburg.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/partnerships", title: "Curated Experience Partnerships | Woman of Taste", description: "Partner with Woman of Taste to market your restaurant, stay or event to people who spend intentionally. SEO, social strategy & customer analytics.", ogImage: DEFAULT_OG_IMAGE },
  { path: "/contact", title: "Contact | Woman of Taste", description: "Get in touch with Woman of Taste  -  for event enquiries, restaurant partnership opportunities, press, or a simple hello. Based in Johannesburg, South Africa.", ogImage: DEFAULT_OG_IMAGE },
];

// ---------------------------------------------------------------------------
// Event data (mirrored from src/data/events.ts  -  keep in sync)
// ---------------------------------------------------------------------------

STATIC_ROUTES.push({
  path: "/services",
  title: "Brand, Events & Social Media Services South Africa | Woman of Taste",
  description: "Brand management, event partnership and social media management for restaurants, stays, venues and small businesses. A staged process that starts with a consultation.",
  ogImage: DEFAULT_OG_IMAGE,
});
for (const pg of Object.values(SERVICE_DATA.pages)) {
  STATIC_ROUTES.push({ path: `/services/${pg.slug}`, title: pg.metaTitle, description: pg.metaDescription, ogImage: DEFAULT_OG_IMAGE });
  STATIC_ROUTES.push({
    path: `/services/${pg.slug}/enquire`,
    title: `${pg.name} Enquiry | Woman of Taste`,
    description: `Enquire about ${pg.name.toLowerCase()} with Woman of Taste. Share as much or as little as you like; a short answer is enough to set up a meeting.`,
    ogImage: DEFAULT_OG_IMAGE,
  });
}

const EVENTS = [
  { id: "taste-of-cape-town-2026", title: "Taste of Cape Town", subtitle: "A Food Festival Weekend", date: "28 November 2026", time: "Sat 11:00 - Sun 21:00", location: "Green Point Cricket Club, Cape Town", description: "Taste of Cape Town brings the city's most exciting restaurants, chefs and food lovers together for a two-day festival of flavour at Green Point Cricket Club.", story: "Cape Town knows how to set a table.\n\nTaste of Cape Town is a weekend for people who plan their days around good bites, beautiful settings and the pleasure of discovering something new." },
  { id: "december-braai-farmhouse58-dec-2026", title: "The December Braai", subtitle: "A Summer Gathering at Farmhouse 58", date: "6 December 2026", time: "17:00  -  Sundown", location: "Farmhouse 58, Johannesburg", locationDetail: "Farmhouse 58, Johannesburg", price: 850, dressCode: "Summer ease  -  linen, colour, and comfortable shoes", description: "An elevated end-of-year braai at the beautiful Farmhouse 58  -  think wood smoke, warm Johannesburg sunshine, long tables, and a community of women celebrating everything the year has held.", story: "There is no better way to close a year than around a fire.\n\nDecember in Johannesburg is something specific  -  the air thick with heat and the smell of rain just done, the light golden and forgiving, the city finally exhaling." },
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
    slug: "celebrating-a-landmark-year",
    title: "Celebrating a Landmark Year: Growth, Visionary Partnerships, and National Recognition",
    category: "Editorial",
    date: "29 November 2026",
    read_time: "3 min read",
    excerpt: "A year of extraordinary growth for Woman of Taste  -  made possible by dedicated people, bold partnerships and brilliant minds. We celebrate Okiru, Chengetai, DineXP and Tich, and DineXP's win at the South African AI Awards 2026.",
    content: `This year has been nothing short of extraordinary for the Woman of Taste community. Watching our network expand, evolve, and reach new heights has been deeply inspiring and none of it happens in isolation.

Behind every milestone are the dedicated people, bold partnerships, and brilliant minds that elevate our collective vision every single day.

First, a heartfelt shoutout to Okiru (https://www.okiru.co.za) and founder Chengetai Myezwa (https://www.linkedin.com/in/chengetai-myezwa-07089a67).

Thank you both, sincerely, for consistently pouring your energy, care, and excellence into elevating the Woman of Taste platforms. Your unwavering support and behind-the-scenes dedication ensure that everything we put out into the world reflects the highest standard of quality and heart. I am endlessly grateful to have you both in my corner, helping bring this vision to life.

We are also shining a massive spotlight on our other key partners: DineXP (https://dinexp.club), founded by Tich Kausiyo (https://www.linkedin.com/in/tich-kausiyo) and powered by our exceptional team.

To Tich, thank you for being the visionary and futurist that you are. Your forward-thinking leadership continues to push boundaries, proving what is possible when innovation meets purpose. Building alongside a team that operates with such passion and precision has been a masterclass in excellence.

That dedication recently culminated in a monumental achievement: DineXP’s massive win at the South African AI Awards 2026, recognising the work behind Hey Teammate (by DineXP) (https://www.linkedin.com/company/heyteammate). South African Tourism (https://www.linkedin.com/company/south-african-tourism/) presented the Best AI Innovation in Tourism & Hospitality award and shared the recognition here (https://www.linkedin.com/posts/south-african-tourism_southafricaawaits-saaiawards2026-activity-7528436716660092929-ziky). Following this incredible triumph, our work and partnership were proudly featured in Brand South Africa, a milestone moment that underscores the real-world impact of homegrown innovation on a national stage.

Serving as the Chief Content Strategist for DineXP has been one of the greatest privileges of this year. At Woman of Taste, we believe in aligning with excellence, and we are truly honored to partner with the kind of brilliance that fuels our brand beyond measure.

Here is to the visionaries, the builders, and the community that makes this journey worthwhile. The momentum is undeniable, and we are just getting started.`,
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

// Shared public data generated by scripts/generate-seo-data.mjs. The sitemap,
// crawler HTML and client pages all read from the same route table.
const SEO_DATA = JSON.parse(fs.readFileSync(path.join(__dirname, "../src/data/seoRoutes.json"), "utf-8"));
const SEO_ROUTES = SEO_DATA.routes;
const PUBLIC_EVENTS = JSON.parse(fs.readFileSync(path.join(__dirname, "../src/data/publicEvents.json"), "utf-8"));
const PUBLIC_POSTS = JSON.parse(fs.readFileSync(path.join(__dirname, "../src/data/publicPosts.json"), "utf-8"));
const PUBLIC_PLACES = JSON.parse(fs.readFileSync(path.join(__dirname, "../src/data/publicPlaces.json"), "utf-8"));

// Cover picture for journal posts that have none of their own (shared with the site via src/data/blogCovers.json)
const BLOG_COVERS = JSON.parse(fs.readFileSync(path.join(__dirname, "../src/data/blogCovers.json"), "utf-8"));
// Posts taken off the public site (keep in step with api-server/src/routes/blog-admin.ts)
const RETIRED_POST_SLUGS = ["la-femme-by-luna-lusa-womens-soiree-johannesburg"];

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
          AND slug <> ALL($1::text[])
        ORDER BY published_at DESC`,
      [RETIRED_POST_SLUGS]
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
// Page-level structured data
// ---------------------------------------------------------------------------

function breadcrumbSchema(routePath) {
  const parts = routePath.split("/").filter(Boolean);
  const items = [{ "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` }];
  let href = "";
  for (const part of parts) {
    href += `/${part}`;
    items.push({
      "@type": "ListItem",
      position: items.length + 1,
      name: part.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
      item: `${BASE_URL}${href}`,
    });
  }
  return { "@type": "BreadcrumbList", itemListElement: items };
}

function routeSchema(meta, canonical, routePath) {
  const page = {
    "@type": "WebPage",
    "@id": `${canonical}#webpage`,
    url: canonical,
    name: plain(meta.title),
    description: plain(meta.description),
    isPartOf: { "@type": "WebSite", name: "Woman of Taste", url: `${BASE_URL}/` },
    breadcrumb: breadcrumbSchema(routePath),
  };

  let entity = null;
  if (meta.schemaType === "BlogPosting") {
    const post = PUBLIC_POSTS.find((p) => `/journal/${p.slug}` === routePath);
    entity = {
      "@type": "BlogPosting",
      headline: post?.title || plain(meta.title),
      description: plain(meta.description),
      image: siteImageUrl(meta.image) || DEFAULT_OG_IMAGE,
      datePublished: post?.date || undefined,
      dateModified: post?.date || undefined,
      author: { "@type": "Organization", name: "Woman of Taste", url: `${BASE_URL}/about` },
      publisher: { "@type": "Organization", name: "Woman of Taste", url: `${BASE_URL}/` },
      mainEntityOfPage: canonical,
    };
  } else if (meta.schemaType === "Event") {
    const ev = PUBLIC_EVENTS.find((e) => `/events/${e.id}` === routePath);
    entity = {
      "@type": "Event",
      name: ev?.title || plain(meta.title),
      description: plain(meta.description),
      startDate: ev?.startDateIso || ev?.date || undefined,
      image: siteImageUrl(meta.image) || undefined,
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      location: ev?.location ? { "@type": "Place", name: ev.location, address: ev.locationDetail || ev.location } : undefined,
      organizer: { "@type": "Organization", name: "Woman of Taste", url: `${BASE_URL}/` },
      url: canonical,
    };
  } else if (["Restaurant", "LocalBusiness", "LodgingBusiness", "TouristAttraction"].includes(meta.schemaType)) {
    const place = PUBLIC_PLACES.find((p) => `/restaurants/${p.slug}` === routePath) || {};
    entity = {
      "@type": meta.schemaType,
      name: place.name || plain(meta.title).split("  -  ")[0],
      description: plain(meta.description),
      image: siteImageUrl(meta.image) || undefined,
      url: canonical,
      address: {
        "@type": "PostalAddress",
        streetAddress: place.address || undefined,
        addressLocality: place.city || undefined,
        addressCountry: "ZA",
      },
      priceRange: place.price_range || undefined,
    };
  } else if (meta.schemaType === "FAQPage") {
    entity = { "@type": "FAQPage", url: canonical };
  }

  const graph = [page, ...(entity ? [entity] : [])].map((item) =>
    Object.fromEntries(Object.entries(item).filter(([, value]) => value !== undefined && value !== null && value !== ""))
  );
  return { "@context": "https://schema.org", "@graph": graph };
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
function buildHtml(shell, { title, description, canonical, ogImage, bodyHtml, ogType = "website", robots = "index, follow", schema = null }) {
  const t = esc(title);
  const d = esc(description);
  const c = esc(canonical);
  const img = esc(siteImageUrl(ogImage) || DEFAULT_OG_IMAGE);

  let html = shell;

  html = html.replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`);
  html = html.replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${d}" />`);
  html = html.replace(/<meta name="robots" content="[^"]*"\s*\/>/, `<meta name="robots" content="${esc(robots)}" />`);
  html = html.replace(/<meta property="og:type" content="[^"]*"\s*\/>/, `<meta property="og:type" content="${esc(ogType)}" />`);
  html = html.replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${c}" />`);
  html = html.replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${t}" />`);
  html = html.replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${d}" />`);
  html = html.replace(/<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${img}" />`);
  html = html.replace(/<meta property="og:image:alt" content="[^"]*"\s*\/>/, `<meta property="og:image:alt" content="${esc(`${plain(title)} preview image`)}" />`);
  html = html.replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${t}" />`);
  html = html.replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${d}" />`);
  html = html.replace(/<meta name="twitter:url" content="[^"]*"\s*\/>/, `<meta name="twitter:url" content="${c}" />`);
  html = html.replace(/<meta name="twitter:image" content="[^"]*"\s*\/>/, `<meta name="twitter:image" content="${img}" />`);
  html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${c}" />`);

  if (schema) {
    const safeJson = JSON.stringify(schema).replace(/</g, "\\u003c");
    html = html.replace("</head>", `  <script type="application/ld+json">${safeJson}</script>\n  </head>`);
  }

  // Inject body content into #root (React replaces this on client mount)
  html = html.replace(/<div id="root"><\/div>/, normalizeHtmlImages(bodyHtml));

  return html;
}

function writeRoute(shell, routePath, meta, bodyHtml, canonicalPath = routePath) {
  const canonical = `${BASE_URL}${canonicalPath}`;
  const dir = path.join(DIST_DIR, routePath);
  fs.mkdirSync(dir, { recursive: true });
  const out = path.join(dir, "index.html");
  fs.writeFileSync(out, buildHtml(shell, {
    title: meta.title,
    description: meta.description,
    ogImage: meta.image,
    ogType: meta.type || "website",
    robots: meta.robots || "index, follow",
    canonical,
    bodyHtml,
    schema: meta.schema || routeSchema({ ...meta, schemaType: meta.schemaType || "WebPage" }, canonical, canonicalPath),
  }), "utf-8");
  console.log(`[prerender] ✓ ${routePath}`);
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

function fallbackBody(meta, routePath) {
  const heading = plain(meta.title).replace(/\s+\|\s+Woman of Taste$/, "");
  const isProvider = routePath.startsWith("/experiences/") && routePath.split("/").length > 3;
  return wrapBody(`
    <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; ${esc(heading)}</nav>
    <h1>${esc(heading)}</h1>
    <p>${esc(plain(meta.description))}</p>
    ${isProvider ? "<p>Woman of Taste lists this as a suggestion. Guests book directly with the provider.</p>" : ""}
    <p><a href="/contact">Ask Woman of Taste about this</a></p>`);
}

function bodyForRoute(meta, routePath) {
  if (PAGE_BODIES[routePath]) return PAGE_BODIES[routePath]();
  if (routePath.startsWith("/events/")) {
    const ev = PUBLIC_EVENTS.find((e) => `/events/${e.id}` === routePath);
    return ev ? eventBody(ev) : fallbackBody(meta, routePath);
  }
  if (routePath.startsWith("/journal/")) {
    const post = PUBLIC_POSTS.find((p) => `/journal/${p.slug}` === routePath);
    return post ? journalBody(post) : fallbackBody(meta, routePath);
  }
  if (routePath.startsWith("/restaurants/")) {
    const place = PUBLIC_PLACES.find((p) => `/restaurants/${p.slug}` === routePath);
    return place ? restaurantBody(place) : fallbackBody(meta, routePath);
  }
  return fallbackBody(meta, routePath);
}

async function run() {
  if (!fs.existsSync(SHELL_PATH)) {
    console.error(`[prerender] Shell not found at ${SHELL_PATH}. Run 'vite build' first.`);
    process.exit(1);
  }

  const shell = fs.readFileSync(SHELL_PATH, "utf-8");
  let total = 0;

  // One HTML file for every canonical URL in the submitted sitemap.
  for (const meta of Object.values(SEO_ROUTES)) {
    writeRoute(shell, meta.path, meta, bodyForRoute(meta, meta.path));
    total++;
  }

  // Legacy and duplicate paths stay reachable, but never compete with the
  // canonical URL in search or in a social preview.
  const journalMeta = SEO_ROUTES["/journal"];
  if (journalMeta && PAGE_BODIES["/blog"]) {
    writeRoute(shell, "/blog", { ...journalMeta, robots: "noindex, follow" }, PAGE_BODIES["/blog"](), "/journal");
    total++;
  }

  for (const post of PUBLIC_POSTS) {
    const canonicalPath = `/journal/${post.slug}`;
    const meta = SEO_ROUTES[canonicalPath];
    if (!meta) continue;
    writeRoute(shell, `/blog/${post.slug}`, { ...meta, robots: "noindex, follow" }, journalBody(post), canonicalPath);
    total++;
  }

  for (const place of PUBLIC_PLACES) {
    const canonicalPath = `/restaurants/${place.slug}`;
    const meta = SEO_ROUTES[canonicalPath];
    if (!meta) continue;
    writeRoute(shell, `/explore/${place.slug}`, { ...meta, robots: "noindex, follow" }, restaurantBody(place), canonicalPath);
    total++;
  }

  const providerCanonical = Object.keys(SEO_ROUTES).find((p) => p.endsWith("/the-creatory"));
  if (providerCanonical) {
    const aliasPath = "/experiences/team-building/the-creatory";
    const aliasMeta = { ...SEO_ROUTES[providerCanonical], robots: "noindex, follow" };
    writeRoute(
      shell,
      aliasPath,
      aliasMeta,
      wrapBody(`
        <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/experiences">Experiences</a> &rsaquo; <a href="/experiences/team-building">Team Building</a> &rsaquo; The Creatory</nav>
        <h1>The Creatory: Team Building and Creative Workshops in Johannesburg</h1>
        <p>The Creatory is a creative studio in Linden, Johannesburg. It hosts private paint and sip sessions and team-building events. Woman of Taste lists it as a suggestion, and guests book directly with the studio.</p>`),
      providerCanonical
    );
    total++;
  }

  // Invitation-only events are deliberately kept out of the sitemap and out
  // of the index, while remaining directly accessible to invited guests.
  for (const ev of EVENTS.filter((e) => !PUBLIC_EVENTS.some((p) => p.id === e.id))) {
    const meta = {
      title: `${ev.title} - ${ev.subtitle} | Woman of Taste`,
      description: ev.description || "A private Woman of Taste gathering.",
      image: DEFAULT_OG_IMAGE,
      type: "article",
      schemaType: "Event",
      robots: "noindex, nofollow",
    };
    writeRoute(shell, `/events/${ev.id}`, meta, eventBody(ev));
    total++;
  }

  console.log(`[prerender] Generated ${total} route HTML files from ${Object.keys(SEO_ROUTES).length} canonical sitemap URLs.`);
}

run().catch((err) => {
  console.error("[prerender] Fatal error:", err);
  process.exit(1);
});

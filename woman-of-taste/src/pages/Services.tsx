import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Camera, Check, Globe, Megaphone, MessageCircle, Sparkles } from "lucide-react";
import MobileCTA from "@/components/MobileCTA";
import Layout from "@/components/Layout";
import HeroButterflyFlight from "@/components/HeroButterflyFlight";
import FAQ from "@/components/FAQ";
import { faqsByPage } from "@/data/faqData";
import { HeyTeammateLink, linkifyHeyTeammate } from "@/lib/heyTeammate";
import servicePages from "@/data/servicePages.json";

type Item = { k: string; w: string };
/* Decorative CC0 stand-ins for the service tiles:
   camera: https://stocksnap.io/photo/camera-photography-KLYLIW8AZY
   event: https://commons.wikimedia.org/w/index.php?curid=140282632
   social: https://stocksnap.io/photo/instagram-socialmedia-3M1WKORDOL
*/
const pillars: {
  icon: typeof Camera; id: string; no: string; title: string; subtitle: string; intro: string; items: Item[];
  outcome: string; cta: string; href: string; note?: string;
  photo: { src: string; position: string };
}[] = [
  {
    icon: Camera,
    photo: { src: "/images/service-brand-camera.webp", position: "center 52%" },
    id: "brand-management",
    no: "01",
    title: "Brand management",
    subtitle: "Your brand, looked after",
    intro: "We shape how your business **looks and sounds**, so the right people want to book.",
    items: [
      { k: "Positioning and tone of voice", w: "so every post and page sounds like you" },
      { k: "Photography and video direction", w: "so you have content ready to use" },
      { k: "Website design and SEO", w: "so people find you when they search (website building is quoted separately)" },
      { k: "Coaching and camera preparedness", w: "for interviews, podcasts and TV, so you come across confident" },
      { k: "Guest experience review", w: "so what you promise matches what guests feel" },
    ],
    outcome: "A brand that **looks as good as the experience feels**.",
    cta: "Build your brand",
    href: "/services/brand-management/enquire",
  },
  {
    icon: Sparkles,
    photo: { src: "/images/service-event-business-women.webp", position: "center 36%" },
    id: "event-partnership",
    no: "02",
    title: "Event partnership",
    subtitle: "Partners who fill the room",
    intro: "You bring the venue or the brand. We bring a **network** of service providers, content creators and attendees.",
    items: [
      { k: "Concept and programme", w: "so you do not start from a blank page" },
      { k: "Service providers", w: "from our network, so the day is covered" },
      { k: "Content creators", w: "from our network, so your event is seen and shared" },
      { k: "Ticketing and guest list", w: "from our attendee community, so the room fills with the right guests" },
      { k: "Photo and video", w: "so you keep content to use afterwards" },
      { k: "A labelled feature", w: "on our channels, marked clearly as a partnership" },
    ],
    outcome: "A **full room** of the right guests.",
    cta: "Partner with us",
    href: "/services/event-partnership/enquire",
  },
  {
    icon: Megaphone,
    photo: { src: "/images/service-social-phone.webp", position: "center 58%" },
    id: "social-media-management",
    no: "03",
    title: "Social media management",
    subtitle: "Your social, handled",
    intro: "Our team manages your social media using **Hey Teammate**, an AI teammate for social media, reviews and admin.",
    items: [
      { k: "Content calendar", w: "for TikTok and Instagram, so you always know what goes out next" },
      { k: "Posts drafted and published", w: "so you stay consistent without the daily effort" },
      { k: "Replies", w: "to comments, messages and reviews, so people hear back" },
      { k: "Strategy and campaigns", w: "so your posts work towards a goal" },
    ],
    outcome: "**More bookings** from people who spend with intention.",
    note: "Priced in the monthly plan below.",
    cta: "See pricing",
    href: "/services/social-media-management/enquire",
  },
];

/* Hand-written, highlighted links in the hero. "#id" scrolls to a tile on this page, anything else is a page. */
const heroLinks: { label: string; to: string; tilt: number }[] = [
  { label: "Service providers", to: "#event-partnership", tilt: -1.5 },
  { label: "Content creators", to: "/partnerships", tilt: 1 },
  { label: "Attendees", to: "/whats-on", tilt: -0.8 },
  { label: "Camera coaching", to: "#brand-management", tilt: 1.4 },
];

const HAND_FONT = "'Caveat', 'Segoe Script', 'Bradley Hand', cursive";

function ServicePhoto({ photo, tone }: {
  photo: { src: string; position: string };
  tone: "dark" | "light";
}) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
      <img
        src={photo.src}
        alt=""
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.03] ${tone === "dark" ? "opacity-[0.38]" : "opacity-[0.16]"}`}
        style={{ objectPosition: photo.position }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: tone === "dark"
            ? "linear-gradient(to top, hsl(225 52% 20% / 0.94), hsl(225 52% 20% / 0.68) 58%, hsl(225 52% 20% / 0.52))"
            : "linear-gradient(to right, rgba(255,255,255,1) 0%, rgba(255,255,255,0.95) 56%, rgba(255,255,255,0.8) 100%)",
        }}
      />
    </div>
  );
}

function HandLink({ label, to, tilt }: { label: string; to: string; tilt: number }) {
  const cls =
    "group relative inline-block text-[1.7rem] sm:text-[1.9rem] leading-none text-[hsl(40,30%,98%)] px-1.5 py-1 rounded-[3px] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(38,58%,66%)]";
  const style = {
    fontFamily: HAND_FONT,
    fontWeight: 600,
    transform: `rotate(${tilt}deg)`,
    backgroundImage: "linear-gradient(hsl(38 75% 62% / 0.62), hsl(38 75% 62% / 0.62))",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "0 78%",
    backgroundSize: "100% 46%",
    transition: "background-size 220ms ease, transform 220ms ease",
    WebkitBoxDecorationBreak: "clone" as const,
    boxDecorationBreak: "clone" as const,
  };
  const grow = (el: HTMLElement | null, on: boolean) => {
    if (!el) return;
    el.style.backgroundSize = on ? "100% 92%" : "100% 46%";
    el.style.transform = `rotate(${on ? 0 : tilt}deg)`;
  };
  const inner = <>{label} <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span></>;

  if (to.startsWith("#")) {
    const id = to.slice(1);
    return (
      <a
        href={to}
        className={cls}
        style={style}
        onMouseEnter={(e) => grow(e.currentTarget, true)}
        onMouseLeave={(e) => grow(e.currentTarget, false)}
        onFocus={(e) => grow(e.currentTarget, true)}
        onBlur={(e) => grow(e.currentTarget, false)}
        onClick={(e) => {
          e.preventDefault();
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
          try { window.history.replaceState(null, "", to); } catch { /* ignore */ }
        }}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link
      href={to}
      className={cls}
      style={style}
      onMouseEnter={(e) => grow(e.currentTarget, true)}
      onMouseLeave={(e) => grow(e.currentTarget, false)}
      onFocus={(e) => grow(e.currentTarget, true)}
      onBlur={(e) => grow(e.currentTarget, false)}
    >
      {inner}
    </Link>
  );
}

/* Wrap **key words** in a highlight. "light" = highlighter on white, "dark" = gold on navy. */
function Rich({ text, tone = "light" }: { text: string; tone?: "light" | "dark" }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 === 1 ? (
          tone === "light" ? (
            <mark key={i} className="text-[hsl(225,52%,20%)] font-semibold px-0.5 rounded-[2px]" style={{ background: "linear-gradient(transparent 58%, hsl(38 70% 70% / 0.65) 58%)" }}>
              {part === "Hey Teammate" ? <HeyTeammateLink placement="services-pillar-intro" /> : part}
            </mark>
          ) : (
            <span key={i} className="text-[hsl(38,58%,68%)] font-semibold not-italic">{part}</span>
          )
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

const planIncludes = [
  "SEO optimisation",
  "Access to BizBrain to manage your business events as projects, plus your invoicing and accounts",
  "Domain registration",
  "Business email",
];

// Compact matching pill buttons so both actions sit on one line in a service tile.
const pillBtn = "wot-cta wot-cta-sm";
const pillBtnPrimary = "wot-cta-gold";
const pillBtnGhost = "wot-cta-ghost";

export default function Services() {
  return (
    <Layout title="Services">
      <MobileCTA label="Start a conversation" href="/contact" icon={<MessageCircle size={18} />} />
      <Helmet>
        <title>Restaurant & Brand Marketing in Johannesburg | WOT</title>
        <meta name="description" content="Brand, imagery and exposure for restaurants, stays and brands that want to reach people who spend with intention." />
        <link rel="canonical" href="https://www.womanoftaste.co.za/services" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&display=swap" />
      </Helmet>

      <section className="relative min-h-[80vh] flex items-center bg-[hsl(225,52%,20%)] overflow-hidden pt-28 pb-16">
        {/* the room */}
        <div className="absolute inset-y-0 right-0 w-full lg:w-[68%]">
          <motion.img
            src="/images/wot-services-hero.webp"
            alt="Women laughing together around a table with drinks and canapés"
            initial={{ scale: 1.07 }}
            animate={{ scale: 1 }}
            transition={{ duration: 3.2, ease: "easeOut" }}
            className="h-full w-full object-cover object-[55%_30%]"
          />
        </div>
        {/* gradient fade so the heading on the left stays clear */}
        <div aria-hidden="true" className="absolute inset-0 hidden lg:block" style={{ backgroundImage: "linear-gradient(to right, hsl(225 52% 20%) 0%, hsl(225 52% 20%) 30%, hsl(225 52% 20% / 0.82) 44%, hsl(225 52% 20% / 0.35) 62%, hsl(225 52% 20% / 0) 82%)" }} />
        <div aria-hidden="true" className="absolute inset-0 lg:hidden" style={{ backgroundImage: "linear-gradient(to bottom, hsl(225 52% 20% / 0.62) 0%, hsl(225 52% 20% / 0.84) 55%, hsl(225 52% 20%) 100%)" }} />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/4" style={{ backgroundImage: "linear-gradient(to top, hsl(225 52% 20% / 0.85), transparent)" }} />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1/5" style={{ backgroundImage: "linear-gradient(to bottom, hsl(225 52% 20% / 0.7), transparent)" }} />
        {/* butterflies fly in front of the picture and fade into it */}
        <HeroButterflyFlight />

        <div className="relative z-30 max-w-7xl mx-auto px-6 lg:px-12 w-full">
          <motion.div className="lg:max-w-[50%]" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[hsl(38,58%,68%)] mb-4 block">Work With Us</span>
            <h1 className="font-serif text-5xl sm:text-6xl font-light text-[hsl(40,30%,97%)] leading-tight mb-6">
              We partner with you.<br />We bring the network.<br /><em className="text-[hsl(38,58%,66%)] not-italic">We get you seen.</em>
            </h1>
            <p className="font-sans text-base font-light text-[hsl(40,20%,86%)] leading-relaxed max-w-xl mb-6">
              Woman of Taste brings together <strong className="font-semibold text-white">service providers</strong>, <strong className="font-semibold text-white">content creators</strong> and <strong className="font-semibold text-white">attendees</strong>. We partner with restaurants, stays and brands to put you in front of people who choose where they go. We also <strong className="font-semibold text-white">coach you for the camera</strong>, for interviews, podcasts and TV.
            </p>
            <nav aria-label="Explore the network" className="flex flex-wrap items-center gap-x-6 gap-y-4 mb-9">
              {heroLinks.map((l) => <HandLink key={l.label} {...l} />)}
            </nav>
            <Link href="/contact">
              <button className="wot-cta wot-cta-gold">
                Start a conversation <ArrowRight size={14} />
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-[hsl(38,35%,96%)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[hsl(38,58%,44%)] mb-4 block">What we do</span>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[hsl(225,52%,20%)] leading-tight mb-4 text-balance">Three services, each with a clear result</h2>
            <p className="font-sans text-base text-[hsl(28,16%,28%)] leading-relaxed">Each one takes work off your plate and adds something you can see.</p>
          </div>

          <div className="space-y-6 lg:space-y-8">
            {pillars.map((pl, i) => {
              const Icon = pl.icon;
              const flip = i % 2 === 1; // 0 left, 1 right, 2 left
              return (
                <motion.div
                  key={pl.title}
                  id={pl.id}
                  initial={{ opacity: 0, x: flip ? 48 : -48 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6 }}
                  className={`scroll-mt-28 grid gap-4 lg:gap-6 ${flip ? "lg:grid-cols-[1fr_1.55fr]" : "lg:grid-cols-[1.55fr_1fr]"}`}
                >
                  {/* detail tile */}
                  <div className={`group wot-tile-static relative bg-white rounded-3xl border border-[hsl(36,16%,87%)] p-7 sm:p-9 order-2 overflow-hidden ${flip ? "lg:order-2" : "lg:order-1"}`}>
                    <ServicePhoto photo={pl.photo} tone="light" />
                    <div className="relative z-10">
                      <p className="font-serif text-xl sm:text-[22px] text-[hsl(28,16%,22%)] leading-relaxed mb-6"><Rich text={pl.intro} /></p>
                      <p className="font-sans text-[10px] font-semibold tracking-[0.25em] uppercase text-[hsl(38,58%,40%)] mb-4">What we take off your plate</p>
                      <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                        {pl.items.map((it) => (
                          <li key={it.k} className="font-sans text-sm leading-relaxed text-[hsl(28,16%,34%)]">
                            <mark className="text-[hsl(225,52%,20%)] font-semibold px-0.5 rounded-[2px]" style={{ background: "linear-gradient(transparent 58%, hsl(38 70% 70% / 0.65) 58%)" }}>{it.k}</mark>{" "}
                            <span>{it.w}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* result tile */}
                  <div className={`group wot-tile-static wot-tile-dark relative overflow-hidden bg-[hsl(225,52%,20%)] text-[hsl(40,30%,97%)] rounded-3xl p-7 sm:p-9 flex flex-col order-1 ${flip ? "lg:order-1" : "lg:order-2"}`}>
                    <ServicePhoto photo={pl.photo} tone="dark" />
                    <span aria-hidden="true" className="lining-nums absolute z-10 -right-2 -top-4 font-serif font-light text-[9rem] leading-none text-white/[0.06] select-none">{pl.no}</span>
                    <div className="relative z-10 flex items-center gap-3 text-[hsl(38,58%,68%)] mb-4">
                      <Icon size={22} strokeWidth={1.5} />
                      <p className="font-sans text-[10px] font-semibold tracking-[0.3em] uppercase">Service {pl.no}</p>
                    </div>
                    <h3 className="relative z-10 font-serif text-4xl sm:text-5xl font-medium tracking-tight text-white leading-tight mb-2 [text-shadow:0_3px_18px_rgba(0,0,0,0.45)]">{pl.title}</h3>
                    <p className="relative z-10 font-serif italic text-lg text-[hsl(38,58%,72%)] mb-8">{pl.subtitle}</p>
                    <div className="relative z-10 mt-auto">
                      <p className="font-sans text-[10px] font-semibold tracking-[0.25em] uppercase text-[hsl(40,20%,75%)] mb-2">What you gain</p>
                      <p className="font-serif italic text-2xl leading-snug text-[hsl(40,30%,95%)] mb-6"><Rich text={pl.outcome} tone="dark" /></p>
                      {pl.note && <p className="font-sans text-xs text-[hsl(40,20%,78%)] mb-4">{pl.note}</p>}
                      <div className="flex flex-wrap items-center gap-2">
                        {pl.href.startsWith("#") ? (
                          <a href={pl.href} className={`${pillBtn} ${pillBtnPrimary}`}>{pl.cta} <ArrowRight size={14} /></a>
                        ) : (
                          <Link href={pl.href} className={`${pillBtn} ${pillBtnPrimary}`}>{pl.cta} <ArrowRight size={14} /></Link>
                        )}
                        <Link href={`/services/${pl.id}`} className={`${pillBtn} ${pillBtnGhost}`}>See the full process <ArrowRight size={14} /></Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white" id="monthly-plan">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[hsl(38,58%,44%)] mb-4 block">Monthly plan</span>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[hsl(225,52%,20%)] leading-tight mb-5">
              Your online essentials, looked after for one monthly price
            </h2>
            <p className="font-sans text-base text-[hsl(28,16%,28%)] leading-relaxed">
              Search optimisation, your domain and email, and the tools to run your events, invoicing and accounts, all in one plan. Building or rebuilding your website is a separate, quoted charge.
            </p>
          </div>

          <div className="grid lg:grid-cols-[1.15fr_1fr] gap-8 items-stretch">
            <div className="wot-tile-static wot-tile-dark border bg-[hsl(225,52%,20%)] rounded-3xl p-8 sm:p-10 text-[hsl(40,30%,97%)] flex flex-col">
              <p className="font-sans text-[10px] font-semibold tracking-[0.25em] uppercase text-[hsl(38,58%,68%)] mb-3">Woman of Taste services</p>
              <p className="lining-nums font-serif font-light text-6xl text-[hsl(38,58%,66%)] leading-none mb-1">R999</p>
              <p className="font-sans text-sm text-[hsl(40,20%,82%)] mb-8">per month</p>
              <ul className="space-y-3 mb-8">
                {planIncludes.map((it) => (
                  <li key={it} className="font-sans text-sm text-[hsl(40,20%,90%)] flex gap-3 leading-relaxed">
                    <Check size={18} strokeWidth={2} className="shrink-0 mt-0.5 text-[hsl(38,58%,66%)]" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto">
                <Link href="/services/social-media-management/enquire">
                  <button className="wot-cta wot-cta-gold">
                    Get started <ArrowRight size={14} />
                  </button>
                </Link>
              </div>
            </div>

            <div className="wot-tile-static bg-[hsl(38,35%,96%)] rounded-3xl p-8 sm:p-10 border border-[hsl(38,58%,54%)] flex flex-col">
              <p className="font-sans text-[10px] font-semibold tracking-[0.25em] uppercase text-[hsl(225,52%,20%)] mb-3">Add social media management</p>
              <h3 className="font-serif text-3xl font-light text-[hsl(225,52%,20%)] mb-4">Done through <HeyTeammateLink placement="services-plan-heading" className="font-normal" /></h3>
              <p className="lining-nums font-serif font-light text-5xl text-[hsl(225,52%,20%)] leading-none mb-1">from R699</p>
              <p className="font-sans text-sm text-[hsl(28,16%,32%)] mb-6">per month</p>
              <p className="font-sans text-sm text-[hsl(28,16%,28%)] leading-relaxed mb-4">
                {linkifyHeyTeammate("Our team manages your social media using Hey Teammate, an AI teammate for social media, reviews and admin. When you take it, the cost of your Hey Teammate plan is added to your monthly fee. Plans start from R699 per month.", "services-plan-copy")}
              </p>
              <p className="font-sans text-xs text-[hsl(28,16%,38%)] leading-relaxed mb-2">{linkifyHeyTeammate("Hey Teammate sets its own plan prices.", "services-plan-note")}</p>
              <p className="font-sans text-xs text-[hsl(28,16%,38%)] leading-relaxed mb-6">We may earn a commission if you sign up through our link.</p>
              <div className="mt-auto border-t border-[hsl(36,16%,82%)] pt-5">
                <p className="font-sans text-[10px] font-semibold tracking-[0.2em] uppercase text-[hsl(28,16%,38%)] mb-1">With social media management</p>
                <p className="lining-nums font-serif text-3xl font-light text-[hsl(225,52%,20%)]">from R1&nbsp;698 <span className="font-sans text-sm text-[hsl(28,16%,32%)]">per month</span></p>
              </div>
            </div>
          </div>
          <div className="wot-tile-static mt-8 bg-white rounded-3xl border border-[hsl(36,16%,87%)] p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
            <span className="shrink-0 flex h-12 w-12 items-center justify-center rounded-full bg-[hsl(38,58%,54%)]/15 text-[hsl(38,58%,40%)]"><Globe size={22} strokeWidth={1.6} /></span>
            <div className="flex-1">
              <p className="font-sans text-[10px] font-semibold tracking-[0.25em] uppercase text-[hsl(38,58%,40%)] mb-1">Separate charge</p>
              <h3 className="font-serif text-2xl sm:text-3xl font-light text-[hsl(225,52%,20%)] mb-2">Website building <span className="font-sans text-sm font-semibold tracking-widest uppercase text-[hsl(28,16%,34%)] ml-2">Price on application</span></h3>
              <p className="font-sans text-sm text-[hsl(28,16%,28%)] leading-relaxed">A new website, or a rebuild of the one you have, is quoted separately after your consultation, because the scope is different for every business.</p>
            </div>
            <Link href="/services/brand-management/enquire" className="wot-cta wot-cta-navy shrink-0">Request a quote <ArrowRight size={14} /></Link>
          </div>

          <p className="mt-8 max-w-3xl mx-auto text-center font-sans text-sm text-[hsl(28,16%,34%)] leading-relaxed">
            <span className="font-semibold text-[hsl(225,52%,20%)]">Good to know.</span> Planning and advice happen in our meetings. {servicePages.termsLine}
          </p>

        </div>
      </section>

      <section className="py-20 bg-[hsl(38,35%,96%)]">
        <div className="max-w-5xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-serif text-4xl font-light text-[hsl(225,52%,20%)] mb-4">Our promise</h2>
          <p className="font-sans text-base text-[hsl(28,16%,28%)] leading-relaxed max-w-3xl mx-auto">
            The guide stays independent. A paid partnership is always labelled, and the places in Explore are only ones PashieB has visited herself.
          </p>
        </div>
      </section>

      <FAQ items={faqsByPage.services || []} title="Questions About Woman of Taste Services" />
    </Layout>
  );
}

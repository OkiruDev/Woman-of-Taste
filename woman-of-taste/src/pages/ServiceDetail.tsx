import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, CalendarCheck, Camera, Check, Megaphone, Sparkles } from "lucide-react";
import MobileCTA from "@/components/MobileCTA";
import Layout from "@/components/Layout";
import FAQ from "@/components/FAQ";
import NotFound from "@/pages/not-found";
import servicePages from "@/data/servicePages.json";
import { renderRich } from "@/lib/richText";

type Stage = { t: string; what: string; you: string; get: string };
type Page = (typeof servicePages.pages)[keyof typeof servicePages.pages];

const ICONS: Record<string, typeof Camera> = {
  "brand-management": Camera,
  "event-partnership": Sparkles,
  "social-media-management": Megaphone,
};

const BASE = "https://www.womanoftaste.co.za";
const NAVY = "hsl(225,52%,20%)";
const mark = { background: "linear-gradient(transparent 58%, hsl(38 70% 70% / 0.65) 58%)" };

function jumpTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function ServiceDetail({ params }: { params: { slug: string } }) {
  const page = (servicePages.pages as Record<string, Page>)[params.slug];
  if (!page) return <NotFound />;

  const Icon = ICONS[page.slug] ?? Sparkles;
  const url = `${BASE}/services/${page.slug}`;
  const related = page.related.map((s) => (servicePages.pages as Record<string, Page>)[s]).filter(Boolean);
  const place = (section: string) => `service-${page.slug}-${section}`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.name,
      description: page.metaDescription,
      url,
      areaServed: "South Africa",
      provider: { "@type": "Organization", name: "Woman of Taste", url: BASE },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${BASE}/services` },
        { "@type": "ListItem", position: 3, name: page.name, item: url },
      ],
    },
  ];

  return (
    <Layout title={page.name}>
      <MobileCTA label="Book a consultation" href="/contact" icon={<CalendarCheck size={18} />} />
      <Helmet>
        <title>{page.metaTitle}</title>
        <meta name="description" content={page.metaDescription} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={page.metaTitle} />
        <meta property="og:description" content={page.metaDescription} />
        <meta property="og:url" content={url} />
        {schema.map((s, i) => (
          <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>
        ))}
      </Helmet>

      {/* Hero */}
      <section className="relative bg-[hsl(225,52%,20%)] overflow-hidden pt-32 pb-20">
        <span aria-hidden="true" className="lining-nums absolute -right-6 -top-10 font-serif font-light text-[18rem] leading-none text-white/[0.05] select-none">{page.no}</span>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-[1.35fr_1fr] gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="flex items-center gap-3 text-[hsl(38,58%,68%)] mb-5">
              <Icon size={22} strokeWidth={1.5} />
              <span className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase">Service {page.no}</span>
            </div>
            <h1 className="font-serif text-5xl sm:text-6xl font-light text-[hsl(40,30%,97%)] leading-[1.05] mb-6">
              {page.h1Lead} <em className="text-[hsl(38,58%,66%)] not-italic">{page.h1Em}</em>
            </h1>
            <p className="font-sans text-base sm:text-lg font-light text-[hsl(40,20%,86%)] leading-relaxed max-w-2xl mb-8">{renderRich(page.intro, place("intro"), "dark")}</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact">
                <button className="font-sans text-[11px] font-semibold tracking-widest uppercase px-8 py-4 bg-[hsl(38,58%,54%)] text-[hsl(225,52%,14%)] rounded-full hover:bg-[hsl(38,58%,60%)] transition-colors shadow-lg inline-flex items-center gap-2">
                  Book a consultation <ArrowRight size={14} />
                </button>
              </Link>
              <a href="#process" onClick={(e) => { e.preventDefault(); jumpTo("process"); }}>
                <button className="font-sans text-[11px] font-semibold tracking-widest uppercase px-8 py-4 border border-[hsl(38,58%,66%)]/60 text-[hsl(38,58%,78%)] rounded-full hover:bg-white/10 transition-colors">
                  See the process
                </button>
              </a>
            </div>
          </motion.div>

          <motion.aside initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }}
            className="wot-tile-static wot-tile-dark rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-sm p-7">
            <p className="font-sans text-[10px] font-semibold tracking-[0.25em] uppercase text-[hsl(38,58%,68%)] mb-4">Who it is for</p>
            <ul className="space-y-3">
              {page.audience.map((a) => (
                <li key={a} className="font-sans text-sm text-[hsl(40,20%,90%)] leading-relaxed flex gap-3">
                  <Check size={16} strokeWidth={2} className="shrink-0 mt-1 text-[hsl(38,58%,66%)]" /><span>{a}</span>
                </li>
              ))}
            </ul>
            <p className="font-serif italic text-lg text-[hsl(38,58%,72%)] mt-6 pt-5 border-t border-white/15">Every project starts with a consultation.</p>
          </motion.aside>
        </div>
      </section>

      {/* What goes into it */}
      <section className="py-20 bg-[hsl(38,35%,96%)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-2xl mb-12">
            <span className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[hsl(38,58%,44%)] mb-3 block">What goes into it</span>
            <h2 className="font-serif text-4xl sm:text-5xl font-light leading-tight" style={{ color: NAVY }}>What you get with {page.name.toLowerCase()}</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {page.includes.map((it, i) => (
              <motion.div key={it.t} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 4) * 0.06 }}
                className="wot-tile-static bg-white rounded-3xl border border-[hsl(36,16%,87%)] p-6">
                <Check size={18} strokeWidth={2} className="mb-3 text-[hsl(38,58%,50%)]" />
                <h3 className="font-sans text-sm leading-snug mb-2">
                  <mark className="font-semibold px-0.5 rounded-[2px]" style={{ ...mark, color: NAVY }}>{it.t}</mark>
                </h3>
                <p className="font-sans text-sm text-[hsl(28,16%,34%)] leading-relaxed">{renderRich(it.d, place("includes"))}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Staged process */}
      <section id="process" className="scroll-mt-28 py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[hsl(38,58%,44%)] mb-3 block">Our staged approach</span>
            <h2 className="font-serif text-4xl sm:text-5xl font-light leading-tight mb-4 text-balance" style={{ color: NAVY }}>{page.stages.length} stages, one at a time</h2>
            <p className="font-sans text-base text-[hsl(28,16%,28%)] leading-relaxed">We start with a consultation and move one stage at a time, so you always know what is happening and what comes next.</p>
          </div>

          <ol className="relative">
            <span aria-hidden="true" className="absolute left-5 lg:left-1/2 top-2 bottom-2 w-px bg-[hsl(36,22%,82%)] -translate-x-1/2" />
            {(page.stages as Stage[]).map((st, i) => {
              const right = i % 2 === 1;
              return (
                <motion.li key={st.t}
                  initial={{ opacity: 0, x: right ? 40 : -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.55 }}
                  className="relative grid lg:grid-cols-2 gap-6 lg:gap-16 pl-14 lg:pl-0 mb-8 lg:mb-10">
                  <span className="lining-nums absolute left-5 lg:left-1/2 top-5 -translate-x-1/2 w-10 h-10 rounded-full flex items-center justify-center font-serif text-lg text-[hsl(38,58%,68%)] ring-4 ring-white" style={{ background: NAVY }}>{i + 1}</span>
                  <div className={`bg-[hsl(40,40%,99%)] wot-tile-static rounded-3xl border border-[hsl(36,16%,87%)] p-6 sm:p-7 ${right ? "lg:col-start-2" : "lg:col-start-1"}`}>
                    <p className="font-sans text-[10px] font-semibold tracking-[0.25em] uppercase text-[hsl(38,58%,40%)] mb-1">Stage {i + 1}</p>
                    <h3 className="font-serif text-2xl sm:text-3xl font-normal mb-3" style={{ color: NAVY }}>{st.t}</h3>
                    <p className="font-sans text-sm text-[hsl(28,16%,28%)] leading-relaxed mb-4">{renderRich(st.what, place("stage"))}</p>
                    <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-[hsl(36,16%,90%)]">
                      <div>
                        <p className="font-sans text-[10px] font-semibold tracking-[0.2em] uppercase text-[hsl(28,16%,40%)] mb-1">What we need from you</p>
                        <p className="font-sans text-sm text-[hsl(28,16%,30%)] leading-relaxed">{st.you}</p>
                      </div>
                      <div>
                        <p className="font-sans text-[10px] font-semibold tracking-[0.2em] uppercase text-[hsl(28,16%,40%)] mb-1">What you get</p>
                        <p className="font-sans text-sm leading-relaxed"><mark className="font-medium px-0.5 rounded-[2px]" style={{ ...mark, color: NAVY }}>{st.get}</mark></p>
                      </div>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* What you gain */}
      <section className="py-16 bg-[hsl(225,52%,20%)]">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <p className="font-sans text-[10px] font-semibold tracking-[0.3em] uppercase text-[hsl(38,58%,68%)] mb-6 text-center">What you gain</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {page.gains.map((g) => (
              <p key={g} className="font-serif italic text-xl leading-snug text-[hsl(40,30%,95%)] border-l-2 border-[hsl(38,58%,54%)] pl-4">{g}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing and terms */}
      <section className="py-20 bg-[hsl(38,35%,96%)]">
        <div className="max-w-6xl mx-auto px-6 lg:px-12 grid lg:grid-cols-[1fr_1.1fr] gap-6">
          <div className="wot-tile-static bg-white rounded-3xl border border-[hsl(36,16%,87%)] p-8 sm:p-10">
            <p className="font-sans text-[10px] font-semibold tracking-[0.25em] uppercase text-[hsl(38,58%,40%)] mb-3">{page.pricing.label}</p>
            {page.pricing.amount && (
              <p className="lining-nums font-serif font-light text-5xl leading-none mb-1" style={{ color: NAVY }}>{page.pricing.amount}</p>
            )}
            {page.pricing.per && <p className="font-sans text-sm text-[hsl(28,16%,32%)] mb-5">{page.pricing.per}</p>}
            <p className="font-sans text-sm text-[hsl(28,16%,28%)] leading-relaxed mb-5">{renderRich(page.pricing.note, place("pricing"))}</p>
            {page.slug === "social-media-management" && (
              <p className="font-sans text-xs text-[hsl(28,16%,38%)] mb-5">We may earn a commission if you sign up through our link.</p>
            )}
            <Link href="/contact">
              <button className="font-sans text-[11px] font-semibold tracking-widest uppercase px-7 py-3.5 bg-[hsl(38,58%,54%)] text-[hsl(225,52%,14%)] rounded-full hover:bg-[hsl(38,58%,60%)] transition-colors inline-flex items-center gap-2">
                Book a consultation <ArrowRight size={14} />
              </button>
            </Link>
          </div>

          <div className="wot-tile-static rounded-3xl border border-[hsl(38,58%,54%)] bg-[hsl(40,40%,99%)] p-8 sm:p-10">
            <p className="font-sans text-[10px] font-semibold tracking-[0.25em] uppercase text-[hsl(38,58%,40%)] mb-4">Scope and terms</p>
            <ul className="space-y-4">
              {page.terms.map((t) => (
                <li key={t} className="font-sans text-sm text-[hsl(28,16%,24%)] leading-relaxed flex gap-3">
                  <span className="text-[hsl(38,58%,50%)] shrink-0">✦</span><span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FAQ items={page.faqs} title={`Questions About ${page.name} in South Africa`} />

      {/* Next steps and related services */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-serif text-4xl font-light mb-4" style={{ color: NAVY }}>Start with a consultation</h2>
            <p className="font-sans text-base text-[hsl(28,16%,28%)] leading-relaxed mb-6">Tell us what you are working on and we will agree the stages together.</p>
            <Link href="/contact">
              <button className="font-sans text-[11px] font-semibold tracking-widest uppercase px-8 py-4 bg-[hsl(38,58%,54%)] text-[hsl(225,52%,14%)] rounded-full hover:bg-[hsl(38,58%,60%)] transition-colors shadow-lg inline-flex items-center gap-2">
                Book a consultation <ArrowRight size={14} />
              </button>
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {related.map((r) => {
              const RIcon = ICONS[r.slug] ?? Sparkles;
              return (
                <Link key={r.slug} href={`/services/${r.slug}`}>
                  <div className="group wot-tile cursor-pointer rounded-3xl border border-[hsl(36,16%,87%)] bg-[hsl(38,35%,96%)] p-7">
                    <div className="flex items-center gap-3 text-[hsl(38,58%,40%)] mb-3"><RIcon size={20} strokeWidth={1.5} /><span className="font-sans text-[10px] font-semibold tracking-[0.25em] uppercase">Service {r.no}</span></div>
                    <h3 className="font-serif text-2xl font-normal mb-1" style={{ color: NAVY }}>{r.name}</h3>
                    <p className="font-serif italic text-base text-[hsl(28,16%,34%)] mb-4">{r.tagline}</p>
                    <span className="font-sans text-[11px] font-semibold tracking-widest uppercase inline-flex items-center gap-2" style={{ color: NAVY }}>See the process <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /></span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
}

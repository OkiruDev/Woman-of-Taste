import { Helmet } from "react-helmet-async";
import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CalendarDays, MapPin, ExternalLink } from "lucide-react";
import Layout from "@/components/Layout";
import AnimatedBackground from "@/components/AnimatedBackground";
import { experienceCategories } from "@/data/experiences";
import NotFound from "@/pages/not-found";
import FAQ from "@/components/FAQ";
import { faqsByPage } from "@/data/faqData";
import { providersForCategory } from "@/data/experienceProviders";

export default function ExperienceCategory() {
  const [, params] = useRoute("/experiences/:slug");
  const cat = experienceCategories.find((c) => c.slug === params?.slug);
  if (!cat) return <NotFound />;
  const providers = providersForCategory(cat.slug);

  return (
    <Layout title={cat.title}>
      <Helmet>
        <title>{cat.seoTitle}</title>
        <meta name="description" content={cat.seoDescription} />
        <link rel="canonical" href={`https://www.womanoftaste.co.za/experiences/${cat.slug}`} />
      </Helmet>
      <section className="relative flex items-end min-h-[70vh] sm:min-h-[75vh] bg-[hsl(225,52%,16%)] overflow-hidden pt-28 pb-14 sm:pb-20">
        <img src={cat.image} alt={cat.title} className="absolute inset-0 w-full h-full object-cover" fetchPriority="high" />
        {cat.standInPhoto && <span className="absolute right-4 top-28 z-10 font-sans text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full bg-black/55 text-white">Stand-in photo</span>}
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(225,52%,12%)] via-[hsl(225,52%,14%)]/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(225,52%,14%)]/75 via-[hsl(225,52%,14%)]/20 to-transparent" />
        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 lg:px-12">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-serif text-5xl sm:text-7xl font-light text-[hsl(40,30%,97%)] mb-5 leading-[1.05] [text-shadow:0_4px_24px_rgba(0,0,0,0.45)]">{cat.searchPhrase.charAt(0).toUpperCase() + cat.searchPhrase.slice(1)}</motion.h1>
          <p className="font-sans text-lg font-light text-[hsl(40,20%,90%)] max-w-2xl leading-relaxed mb-8 [text-shadow:0_2px_12px_rgba(0,0,0,0.5)]">{cat.intro}</p>
          <div className="flex flex-wrap gap-3">
            {providers.length > 0 ? (
              <a href="#providers" className="wot-cta wot-cta-gold"><ArrowRight size={14} />See where to book</a>
            ) : (
              <Link href="/whats-on" className="wot-cta wot-cta-gold"><CalendarDays size={14} />See what's on</Link>
            )}
            <Link href="/experiences" className="wot-cta wot-cta-ghost"><ArrowLeft size={14} />All experiences</Link>
          </div>
        </div>
        {cat.imageCredit && (
          <a href={cat.imageCredit.url} target="_blank" rel="noopener noreferrer" className="absolute right-4 bottom-3 z-10 font-sans text-[11px] text-white/80 hover:text-white underline underline-offset-2">
            {cat.imageCredit.label}
          </a>
        )}
      </section>
      <section className="py-20 bg-[hsl(38,35%,96%)]">
        <div className="max-w-5xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-serif text-3xl text-[hsl(225,52%,20%)] mb-5">What to expect</h2>
            <ul className="space-y-3">{cat.includes.map((it) => <li key={it} className="font-sans text-sm text-[hsl(28,16%,24%)] flex gap-3"><span className="text-[hsl(225,52%,20%)]">✦</span>{it}</li>)}</ul>
          </div>
          <div className="bg-white rounded-3xl p-8 border border-[hsl(36,16%,87%)]">
            {cat.slug === "team-building" ? (
              <>
                <h2 className="font-serif text-3xl text-[hsl(225,52%,20%)] mb-4">Planning a team day?</h2>
                <p className="font-sans text-sm text-[hsl(28,16%,30%)] mb-6">Pick a studio below, then ask them for a quote for your date and group size. We list the options, and you book directly.</p>
                <div className="flex flex-wrap gap-3">
                  <a href="#providers" className="wot-cta wot-cta-navy">See suggested studios</a>
                  <Link href="/contact" className="wot-cta wot-cta-light">Ask us</Link>
                </div>
              </>
            ) : (
              <>
                <h2 className="font-serif text-3xl text-[hsl(225,52%,20%)] mb-4">Get notified</h2>
                <p className="font-sans text-sm text-[hsl(28,16%,30%)] mb-6">Want first access to the next {cat.title.toLowerCase()} date? Join the community or check what's on.</p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/whats-on" className="wot-cta wot-cta-navy">See what's on</Link>
                  <Link href="/contact" className="wot-cta wot-cta-light">Enquire</Link>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {providers.length > 0 && (
        <section id="providers" className="pb-20 bg-[hsl(38,35%,96%)] scroll-mt-32">
          <div className="max-w-5xl mx-auto px-6 lg:px-12">
            <span className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[hsl(225,52%,20%)] mb-2 block">Suggested by Woman of Taste</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[hsl(225,52%,20%)] mb-3">Where to book {cat.title.toLowerCase()}</h2>
            <p className="font-sans text-sm text-[hsl(28,16%,30%)] mb-8 max-w-2xl">Studios and venues we like. We do not run these experiences, so you book directly with the provider.</p>
            <div className="grid sm:grid-cols-2 gap-6">
              {providers.map((p) => (
                <Link key={p.slug} href={`/experiences/${cat.slug}/${p.slug}`} className="block">
                  <article className="group wot-tile bg-white rounded-3xl overflow-hidden border border-[hsl(36,16%,87%)] cursor-pointer h-full">
                    <div className="wot-zoom h-52 overflow-hidden relative">
                      <img src={p.image} alt={p.imageAlt} className="w-full h-full object-cover object-[50%_60%]" loading="lazy" />
                      {p.standInPhoto && <span className="absolute bottom-3 right-3 font-sans text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full bg-black/55 text-white">Stand-in photo</span>}
                    </div>
                    <div className="p-6">
                      <p className="inline-flex items-center gap-1.5 font-sans text-xs text-[hsl(28,16%,34%)] mb-2"><MapPin size={13} /> {p.area}, {p.city}</p>
                      <h3 className="font-serif text-2xl text-[hsl(225,52%,20%)] mb-2">{p.name}</h3>
                      <p className="font-sans text-sm text-[hsl(28,16%,28%)] leading-relaxed mb-4">{p.tagline}</p>
                      <span className="font-sans text-[11px] font-semibold tracking-widest uppercase text-[hsl(225,52%,20%)] inline-flex items-center gap-2 min-h-[44px]">See details <ArrowRight size={13} /></span>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <FAQ items={faqsByPage.experiences || []} title={`Questions About ${cat.title} in South Africa`} />
    </Layout>
  );
}

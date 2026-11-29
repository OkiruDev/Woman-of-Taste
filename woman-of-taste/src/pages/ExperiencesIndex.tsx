import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, MapPin, SearchX } from "lucide-react";
import Layout from "@/components/Layout";
import AnimatedBackground from "@/components/AnimatedBackground";
import SearchFilterBar from "@/components/SearchFilterBar";
import { experienceCategories } from "@/data/experiences";
import { experienceProviders } from "@/data/experienceProviders";
import { experienceIntents, matchesQuery } from "@/lib/searchIntents";
import FAQ from "@/components/FAQ";
import { faqsByPage } from "@/data/faqData";

export default function ExperiencesIndex() {
  const [query, setQuery] = useState("");
  const [intent, setIntent] = useState("all");

  const categories = useMemo(
    () =>
      experienceCategories.filter(
        (c) =>
          (intent === "all" || c.tags.includes(intent)) &&
          (!query || matchesQuery([c.title, c.cardLine, c.searchPhrase, c.intro, ...c.tags, ...c.includes].join(" "), query))
      ),
    [query, intent]
  );
  const providers = useMemo(
    () =>
      experienceProviders.filter(
        (p) =>
          (intent === "all" || p.tags.includes(intent)) &&
          (!query || matchesQuery([p.name, p.tagline, p.summary, p.area, p.city, ...p.tags, ...p.goodFor, ...p.offers.map((o) => o.title + " " + o.detail)].join(" "), query))
      ),
    [query, intent]
  );

  return (
    <Layout title="Experiences">
      <Helmet>
        <title>Things to Do in Johannesburg: Date Nights, Girls' Nights and Team Building | Woman of Taste</title>
        <meta
          name="description"
          content="Date night ideas, girls' night out, birthday ideas, sip and paint, wine tasting, team building, picnics, high tea, boutique hotels and weekend getaways in Johannesburg and South Africa, picked by Woman of Taste."
        />
        <link rel="canonical" href="https://www.womanoftaste.co.za/experiences" />
      </Helmet>
      <section className="relative min-h-[60vh] flex items-center bg-[hsl(225,52%,20%)] overflow-hidden pt-28 pb-16">
        <AnimatedBackground variant="dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <span className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[hsl(38,58%,68%)] mb-4 block">Curated by Woman of Taste</span>
            <h1 className="font-serif text-5xl sm:text-6xl font-light text-[hsl(40,30%,97%)] mb-6 leading-tight">Experiences made for women who <em className="text-[hsl(38,58%,66%)] not-italic">choose</em> how they spend their time.</h1>
            <p className="font-sans text-base font-light text-[hsl(40,20%,82%)] max-w-2xl mx-auto mb-8">
              Date night ideas, girls' nights out, birthday ideas, team building, sip and paint, wine tasting, picnics, high tea, boutique hotels and getaways in Johannesburg and across South Africa.
            </p>
            <Link href="/whats-on" className="wot-cta wot-cta-gold">
              <ArrowRight size={14} /> See upcoming dates
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="pt-4 pb-20 bg-[hsl(38,35%,96%)]">
        <SearchFilterBar
          query={query}
          onQuery={setQuery}
          chips={experienceIntents}
          active={intent}
          onActive={setIntent}
          placeholder="Search experiences, e.g. sip and paint, team building"
          resultCount={categories.length + providers.length}
          resultNoun="result"
        />

        {categories.length + providers.length === 0 && (
          <div className="max-w-xl mx-auto px-6 pt-14 text-center">
            <SearchX size={36} className="mx-auto text-[hsl(38,58%,44%)] mb-4" />
            <h2 className="font-serif text-3xl text-[hsl(225,52%,20%)] mb-3">Nothing matches that yet</h2>
            <p className="font-sans text-sm text-[hsl(28,16%,30%)] mb-6">Try a broader search, or tell us what you are looking for and we will point you to the right experience.</p>
            <Link href="/contact" className="wot-cta wot-cta-navy">
              <ArrowRight size={14} /> Ask us
            </Link>
          </div>
        )}

        {categories.length > 0 && (
          <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((c, i) => (
              <motion.div key={c.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}>
                <Link href={`/experiences/${c.slug}`}>
                  <article className="group wot-tile bg-white rounded-2xl overflow-hidden border border-[hsl(36,16%,87%)] cursor-pointer h-full">
                    <div className="wot-zoom h-44 overflow-hidden relative">
                      <img src={c.image} alt={c.title} className="w-full h-full object-cover" loading="lazy" />
                      {c.standInPhoto && <span className="absolute bottom-3 right-3 font-sans text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full bg-black/55 text-white">Stand-in photo</span>}
                    </div>
                    <div className="p-5">
                      <h2 className="font-serif text-2xl text-[hsl(225,52%,20%)] mb-2">{c.title}</h2>
                      <p className="font-sans text-sm text-[hsl(28,16%,30%)] leading-relaxed mb-4">{c.cardLine}</p>
                      <span className="font-sans text-[11px] font-semibold tracking-widest uppercase text-[hsl(225,52%,20%)] inline-flex items-center gap-2 min-h-[44px]">Explore <ArrowRight size={12} /></span>
                    </div>
                  </article>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        {providers.length > 0 && (
          <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16">
            <span className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[hsl(225,52%,20%)] mb-2 block">Suggested by Woman of Taste</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[hsl(225,52%,20%)] mb-3">Places to book</h2>
            <p className="font-sans text-sm text-[hsl(28,16%,30%)] mb-8 max-w-2xl">Studios and venues we like. We do not run these experiences, so you book directly with the provider.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {providers.map((p) => (
                <Link key={p.slug} href={`/experiences/${p.categories[0]}/${p.slug}`} className="block">
                  <article className="group wot-tile bg-white rounded-3xl overflow-hidden border border-[hsl(36,16%,87%)] cursor-pointer h-full">
                    <div className="wot-zoom h-52 overflow-hidden relative">
                      <img src={p.image} alt={p.imageAlt} className="w-full h-full object-cover" loading="lazy" />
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
        )}
      </section>

      <FAQ items={faqsByPage.experiences || []} title="Questions About Experiences in South Africa" />
    </Layout>
  );
}

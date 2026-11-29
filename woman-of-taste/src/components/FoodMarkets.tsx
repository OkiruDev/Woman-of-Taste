import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Clock, ExternalLink, MapPin, SearchX } from "lucide-react";
import SearchFilterBar from "@/components/SearchFilterBar";
import { foodMarkets } from "@/data/foodMarkets";
import { matchesQuery } from "@/lib/searchIntents";
import { trackOutbound, withUtm } from "@/lib/outbound";

/** Food markets across South Africa, with a search box and city chips. */
export default function FoodMarkets() {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("all");

  const chips = useMemo(
    () => [{ id: "all", label: "All cities" }, ...Array.from(new Set(foodMarkets.map((m) => m.city))).map((c) => ({ id: c, label: c }))],
    []
  );
  const shown = foodMarkets.filter(
    (m) => (city === "all" || m.city === city) && (!query || matchesQuery([m.name, m.city, m.province, m.area, m.about, ...m.hours].join(" "), query))
  );

  return (
    <section id="food-markets" className="scroll-mt-32 py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <span className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[hsl(38,58%,44%)] mb-2 block">What's coming up</span>
        <h2 className="font-serif text-4xl sm:text-5xl font-light text-[hsl(225,52%,20%)] mb-3">Food markets across South Africa</h2>
        <p className="font-sans text-base text-[hsl(28,16%,28%)] leading-relaxed max-w-2xl">
          Most of these markets run on a regular weekly or monthly schedule with no ticket to buy, while a few charge a small entry fee and one opens in 2027. Hours change over the festive season, so check each market's website or official social page before you go.
        </p>
      </div>

      <SearchFilterBar
        query={query}
        onQuery={setQuery}
        chips={chips}
        active={city}
        onActive={setCity}
        placeholder="Search food markets, e.g. Johannesburg Saturday"
        resultCount={shown.length}
        resultNoun="market"
        chipsLabel="Cities"
      />

      {shown.length === 0 && (
        <div className="max-w-xl mx-auto px-6 pt-12 text-center">
          <SearchX size={32} className="mx-auto text-[hsl(38,58%,44%)] mb-3" />
          <p className="font-sans text-sm text-[hsl(28,16%,30%)]">No market matches that search yet. Try a city name, or clear the filters.</p>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {shown.map((m, i) => {
          const href = withUtm(m.website, m.slug, "website", "food-markets");
          return (
            <motion.article
              key={m.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.05 }}
              className="wot-tile-static flex flex-col bg-white rounded-3xl overflow-hidden border border-[hsl(36,16%,87%)]"
            >
              <div className="relative h-48 bg-cover bg-center" style={{ backgroundImage: `url(${m.image})` }}>
                <span className="absolute top-4 left-4 inline-flex items-center font-sans text-[10px] font-semibold tracking-[0.15em] uppercase px-3 py-1 rounded-full bg-white/15 text-white border border-white/30 backdrop-blur-sm">
                  {m.comingSoon ? "Coming soon" : "Food market"}
                </span>
                {m.standInPhoto && <span className="absolute bottom-3 right-3 font-sans text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full bg-black/55 text-white">Stand-in photo</span>}
              </div>
              <div className="p-6 flex flex-col flex-1">
                <p className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-[hsl(38,58%,40%)] mb-1">{m.area}, {m.city}</p>
                <h3 className="font-serif text-2xl text-[hsl(225,52%,20%)] mb-3">{m.name}</h3>
                <p className="flex items-start gap-2 font-sans text-sm text-[hsl(28,16%,30%)] mb-2"><MapPin size={15} className="mt-0.5 shrink-0 text-[hsl(225,52%,20%)]" />{m.address}</p>
                <div className="flex items-start gap-2 font-sans text-sm text-[hsl(28,16%,30%)] mb-3">
                  <Clock size={15} className="mt-0.5 shrink-0 text-[hsl(225,52%,20%)]" />
                  <ul>{m.hours.map((h) => <li key={h}>{h}</li>)}</ul>
                </div>
                {m.festiveNote && <p className="font-sans text-xs font-semibold text-[hsl(38,58%,36%)] mb-3">{m.festiveNote}</p>}
                <p className="font-sans text-sm text-[hsl(28,16%,26%)] leading-relaxed mb-5">{m.about}</p>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackOutbound(m.slug, "website", m.website)}
                  className="wot-cta wot-cta-light mt-auto self-start"
                >
                  <ExternalLink size={13} /> {m.websiteLabel ?? "Official website"}
                </a>
                {m.imageCredit && (
                  <a
                    href={m.imageCredit.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-[11px] text-[hsl(28,16%,42%)] underline underline-offset-2 mt-3 self-start"
                  >
                    {m.imageCredit.label}
                  </a>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
      <p className="max-w-7xl mx-auto px-6 lg:px-12 mt-8 font-sans text-xs text-[hsl(28,16%,38%)]">
        Details checked on 29 November 2026 from each market's own website or official social pages. Photos are from the market where available, and stand-ins are labelled. We are not affiliated with these markets.
      </p>
    </section>
  );
}

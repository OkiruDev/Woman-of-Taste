import { apiUrl } from "@/lib/api";
import CoverImage from "@/components/CoverImage";
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { motion, useReducedMotion } from "framer-motion";
import ButterflyHall from "@/components/ButterflyHall";
import { Link, useLocation } from "wouter";
import { MapPin, ArrowRight, Filter, Play, ShieldCheck, SearchX } from "lucide-react";
import SearchFilterBar from "@/components/SearchFilterBar";
import { placeIntents, placeHaystack, placeMatchesIntent, matchesQuery } from "@/lib/searchIntents";
import Layout from "@/components/Layout";
import FAQ from "@/components/FAQ";
import { faqsByPage } from "@/data/faqData";
import TikTokFeed from "@/components/TikTokFeed";

const NAVY = "hsl(225,52%,20%)";
const GOLD = "hsl(38,58%,54%)";
const CATEGORY_TABS = [
  { id: "All", label: "All" },
  { id: "Restaurant", label: "Eat" },
  { id: "Experience", label: "Do" },
  { id: "Stay", label: "Stay" },
];
const CATEGORY_COLOR: Record<string, string> = { Restaurant: NAVY, Experience: "#7c3aed", Stay: "#065f46" };
const PRICE_LABEL: Record<string, string> = { R: "Budget", RR: "Mid-range", RRR: "Upscale", RRRR: "Fine Dining" };
function fmtViews(n: number) { if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`; if (n >= 1000) return `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}K`; return String(n); }

export default function Explore() {
  const reduce = useReducedMotion();
  const [location] = useLocation();
  const canonicalPath = location.startsWith("/restaurants") ? "/restaurants" : "/explore";
  const [places, setPlaces] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeCity, setActiveCity] = useState("All");
  const [query, setQuery] = useState("");
  const [intent, setIntent] = useState("all");

  useEffect(() => {
    fetch(apiUrl("/api/places")).then(r => r.json()).then(d => setPlaces(d.places || [])).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const filtered = places.filter(p => (activeCategory === "All" || p.category === activeCategory) && (activeCity === "All" || p.city === activeCity) && placeMatchesIntent(p, intent) && (!query || matchesQuery(placeHaystack(p), query)));
  const featured = places[0];
  const showFeatured = !!featured && !query && intent === "all";
  const gridPlaces = filtered.filter(p => !showFeatured || p.slug !== featured?.slug);
  const cities = ["All", ...Array.from(new Set(places.map(p => p.city)))];

  return (
    <Layout title="Explore">
      <Helmet>
        <title>Best Restaurants, Date Night and Weekend Getaway Ideas in Johannesburg | WOT</title>
        <meta name="description" content="Restaurants, stays and hidden gems in Johannesburg visited by PashieB. Never sponsored. Find date night ideas, girls' night out spots, birthday dinners, brunch, budget-friendly places and weekend getaways." />
        <link rel="canonical" href={`https://www.womanoftaste.co.za${canonicalPath}`} />
        <meta property="og:url" content={`https://www.womanoftaste.co.za${canonicalPath}`} />
        <meta property="og:image" content="https://www.womanoftaste.co.za/images/explore-room.webp" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Best Restaurants, Date Night and Weekend Getaway Ideas in Johannesburg | WOT" />
        <meta name="twitter:description" content="Restaurants, stays and hidden gems in Johannesburg visited by PashieB. Never sponsored." />
        <meta name="twitter:image" content="https://www.womanoftaste.co.za/images/explore-room.webp" />
      </Helmet>

      <section style={{ position: "relative", overflow: "hidden", minHeight: 620, display: "flex", alignItems: "center", paddingTop: "6.5rem", paddingBottom: "4.5rem", background: NAVY, textAlign: "center" }}>
        {/* a still picture of a room with depth; its butterflies flap very slightly */}
        <ButterflyHall />
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(12,20,50,0.54) 0%, rgba(12,20,50,0.46) 45%, rgba(12,20,50,0.74) 100%)" }} />
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 46% 52% at 50% 50%, rgba(8,13,36,0.7) 0%, rgba(8,13,36,0) 100%), radial-gradient(ellipse at 50% 50%, rgba(8,12,30,0) 45%, rgba(8,12,30,0.45) 100%)" }} />
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: 760, margin: "0 auto", padding: "0 1.5rem" }}>
          <p style={{ fontFamily: "Raleway, sans-serif", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: GOLD, marginBottom: "1rem", textShadow: "3px 6px 12px rgba(0,0,0,0.6)" }}>The Plug · Explore</p>
          {/* the title floats just above the room, and casts a shadow on it */}
          <div style={{ position: "relative", marginBottom: "1.25rem" }}>
            <motion.h1 aria-hidden="true"
              animate={reduce ? undefined : { x: [10, 12, 10], y: [24, 27, 24], opacity: [0.7, 0.6, 0.7], filter: ["blur(9px)", "blur(11px)", "blur(9px)"] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              style={{ ...{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(2.6rem, 6vw, 4rem)", fontWeight: 500, lineHeight: 1.1, margin: 0 }, position: "absolute", inset: 0, color: "rgba(4,8,22,1)", x: 10, y: 24, opacity: 0.7, filter: "blur(9px)", userSelect: "none", pointerEvents: "none" }}>The places worth your time.</motion.h1>
            <motion.h1
              animate={reduce ? undefined : { y: [0, -4, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              style={{ ...{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(2.6rem, 6vw, 4rem)", fontWeight: 500, lineHeight: 1.1, margin: 0 }, position: "relative", color: "white", textShadow: "0 2px 3px rgba(0,0,0,0.35)" }}>The places worth your time.</motion.h1>
          </div>
          <p style={{ fontFamily: "Raleway, sans-serif", fontSize: "0.95rem", color: "rgba(255,255,255,0.88)", lineHeight: 1.8, maxWidth: 560, margin: "0 auto 1.5rem", textShadow: "3px 6px 14px rgba(0,0,0,0.65)" }}>Every restaurant, stay and hidden gem here was visited by PashieB first. No paid listings. Just honest insight from the Woman of Taste community.</p>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.88)", fontFamily: "Raleway, sans-serif", fontSize: "0.75rem", letterSpacing: "0.08em", textTransform: "uppercase", textShadow: "2px 4px 10px rgba(0,0,0,0.6)" }}><ShieldCheck size={14} color={GOLD} /> Personally visited · Never sponsored</div>
        </motion.div>
      </section>

      <TikTokFeed title="Discover Restaurants on TikTok" subtitle="Watch PashieB's restaurant and hidden-gem finds before you go  -  real visits, real insight, no paid listings." />

      {!loading && showFeatured && (
        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "2rem 1.5rem 0" }}>
          <Link href={`/explore/${featured.slug}`} style={{ textDecoration: "none" }}>
            <motion.div className="explore-featured wot-tile" style={{ borderRadius: 20, overflow: "hidden", display: "grid", gridTemplateColumns: "1fr 1fr", background: "white", border: "1px solid hsl(36,16%,88%)" }}>
              <div style={{ position: "relative", minHeight: 360 }}>
                <CoverImage place={featured} alt={featured.name} style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0 }} />
                <div style={{ position: "absolute", top: 16, left: 16 }}><span style={{ background: `${CATEGORY_COLOR[featured.category] || NAVY}18`, color: CATEGORY_COLOR[featured.category] || NAVY, border: `1px solid ${CATEGORY_COLOR[featured.category] || NAVY}30`, padding: "3px 10px", borderRadius: 99, fontSize: "0.7rem", fontWeight: 700, fontFamily: "Raleway, sans-serif" }}>{featured.category}</span></div>
                <div style={{ position: "absolute", bottom: 16, left: 16 }}><span style={{ display: "inline-flex", alignItems: "center", gap: 4, color: "white", fontSize: "0.7rem", fontWeight: 700, fontFamily: "Raleway, sans-serif" }}><Play size={11} color="white" />{fmtViews(featured.tiktokViews)} views</span></div>
              </div>
              <div style={{ padding: "2.5rem" }}>
                <p style={{ fontFamily: "Raleway, sans-serif", fontSize: "0.72rem", color: GOLD, marginBottom: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em" }}>Most watched</p>
                <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "2.4rem", color: NAVY, margin: "0 0 0.5rem", lineHeight: 1.1 }}>{featured.name}</h2>
                <p style={{ fontFamily: "Raleway, sans-serif", fontSize: "0.85rem", color: "#555", lineHeight: 1.75, marginBottom: "1.25rem" }}>{featured.excerpt}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 5, fontFamily: "Raleway, sans-serif", fontSize: "0.78rem", color: "#888" }}><MapPin size={13} color="hsl(225,52%,20%)" /> {featured.neighborhood}, {featured.city}</div>
                <div style={{ marginTop: "1.5rem", display: "inline-flex", alignItems: "center", gap: 6, color: NAVY, fontFamily: "Raleway, sans-serif", fontSize: "0.82rem", fontWeight: 700 }}>See the insight <ArrowRight size={14} /></div>
              </div>
            </motion.div>
          </Link>
        </section>
      )}

      <SearchFilterBar
        query={query}
        onQuery={setQuery}
        chips={placeIntents}
        active={intent}
        onActive={setIntent}
        placeholder="Search restaurants, stays and things to do, e.g. date night Sandton"
        resultCount={filtered.length}
        resultNoun="place"
      />

      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "1.5rem 1.5rem 0" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-start", flexWrap: "wrap", gap: "0.5rem 0.75rem" }}>
          <Filter size={14} color="#aaa" />
          {CATEGORY_TABS.map(t => <button key={t.id} className="wot-chip" onClick={() => setActiveCategory(t.id)} style={{ padding: "0.4rem 0.9rem", borderRadius: 99, border: `1.5px solid ${activeCategory === t.id ? NAVY : "#ddd"}`, background: activeCategory === t.id ? NAVY : "white", color: activeCategory === t.id ? "white" : "#555", fontSize: "0.78rem", fontWeight: 600, fontFamily: "Raleway, sans-serif", cursor: "pointer" }}>{t.label}</button>)}
          {cities.length > 2 && <><span style={{ width: 1, height: 20, background: "#e5e5e5" }} />{cities.map(c => <button key={c} className="wot-chip" onClick={() => setActiveCity(c)} style={{ padding: "0.4rem 0.9rem", borderRadius: 99, border: `1.5px solid ${activeCity === c ? NAVY : "#ddd"}`, background: activeCity === c ? NAVY : "white", color: activeCity === c ? "white" : "#555", fontSize: "0.78rem", fontWeight: 600, fontFamily: "Raleway, sans-serif", cursor: "pointer" }}>{c === "All" ? "All Cities" : c}</button>)}</>}
        </div>
      </section>

      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "3rem 1.5rem 4rem" }}>
        {!loading && filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "3rem 1rem" }}>
            <SearchX size={36} color={GOLD} style={{ margin: "0 auto 1rem" }} />
            <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.9rem", color: NAVY, margin: "0 0 0.5rem" }}>No places match that yet</h2>
            <p style={{ fontFamily: "Raleway, sans-serif", fontSize: "0.9rem", color: "#555", margin: "0 0 1.25rem" }}>Try a broader search or clear the filters. We add new places every week.</p>
            <button type="button" className="wot-cta wot-cta-navy" onClick={() => { setQuery(""); setIntent("all"); setActiveCategory("All"); setActiveCity("All"); }}><ArrowRight size={14} />Clear filters</button>
          </div>
        )}
        {loading ? <div style={{ textAlign: "center", padding: "4rem", fontFamily: "Raleway, sans-serif", color: "#aaa" }}>Loading places…</div> : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(330px, 1fr))", gap: "1.5rem" }}>
            {gridPlaces.map((place, i) => (
              <motion.div key={place.slug} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Link href={`/explore/${place.slug}`} style={{ textDecoration: "none" }}>
                  <article className="wot-tile" style={{ background: "white", borderRadius: 18, overflow: "hidden", border: "1px solid hsl(36,16%,88%)", height: "100%" }}>
                    <div className="wot-zoom" style={{ position: "relative", height: 220, overflow: "hidden" }}>
                      <CoverImage place={place} alt={place.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      <div style={{ position: "absolute", top: 12, left: 14 }}><span style={{ color: "white", fontSize: "0.7rem", fontWeight: 700, fontFamily: "Raleway, sans-serif", letterSpacing: "0.04em" }}>{place.category}</span></div>
                      <div style={{ position: "absolute", bottom: 12, left: 14, right: 14, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                        <div><p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.4rem", color: "white", fontWeight: 700, margin: 0 }}>{place.name}</p><div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 4 }}><MapPin size={10} color="rgba(255,255,255,0.85)" /><span style={{ fontFamily: "Raleway, sans-serif", fontSize: "0.7rem", color: "rgba(255,255,255,0.85)" }}>{place.neighborhood}, {place.city}</span></div></div>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 4, color: "white", fontSize: "0.7rem", fontWeight: 700, fontFamily: "Raleway, sans-serif" }}><Play size={11} color="white" />{fmtViews(place.tiktokViews)}</span>
                      </div>
                    </div>
                    <div style={{ padding: "1.1rem 1.15rem" }}>
                      <p style={{ fontFamily: "Raleway, sans-serif", fontSize: "0.83rem", color: "#555", lineHeight: 1.65, margin: "0 0 0.85rem" }}>{place.excerpt?.length > 130 ? place.excerpt.slice(0, 130) + "…" : place.excerpt}</p>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}><span style={{ fontFamily: "Raleway, sans-serif", fontSize: "0.72rem", fontWeight: 700, color: "hsl(225,52%,20%)" }}>{place.priceRange ? `${place.priceRange} · ${PRICE_LABEL[place.priceRange] || ""}` : ""}</span><span style={{ color: "hsl(225,52%,20%)", fontFamily: "Raleway, sans-serif", fontSize: "0.78rem", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 4 }}>Get insight <ArrowRight size={12} /></span></div>
                    </div>
                  </article>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      <FAQ items={faqsByPage.explore || []} title="Questions About Exploring South Africa" />
    </Layout>
  );
}

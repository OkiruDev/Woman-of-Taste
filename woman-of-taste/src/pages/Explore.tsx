import { apiUrl } from "@/lib/api";
import CoverImage from "@/components/CoverImage";
import { resolveCover } from "@/lib/placeLinks";
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { motion, useReducedMotion } from "framer-motion";
import RoomScene from "@/components/RoomScene";
import { Link } from "wouter";
import { MapPin, ArrowRight, Filter, Play, ShieldCheck } from "lucide-react";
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
  const [places, setPlaces] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeCity, setActiveCity] = useState("All");

  useEffect(() => {
    fetch(apiUrl("/api/places")).then(r => r.json()).then(d => setPlaces(d.places || [])).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const filtered = places.filter(p => (activeCategory === "All" || p.category === activeCategory) && (activeCity === "All" || p.city === activeCity));
  const featured = places[0];
  const cities = ["All", ...Array.from(new Set(places.map(p => p.city)))];

  return (
    <Layout title="Explore">
      <Helmet>
        <title>Best Restaurants & Hidden Gems in Johannesburg | WOT</title>
        <meta name="description" content="Restaurants, stays and hidden gems in Johannesburg visited by PashieB. Never sponsored. Find your next date night or girls' lunch." />
        <link rel="canonical" href="https://womanoftaste.co.za/explore" />
      </Helmet>

      <section style={{ position: "relative", overflow: "hidden", minHeight: 580, display: "flex", alignItems: "center", paddingTop: "6.5rem", paddingBottom: "4.5rem", background: NAVY, textAlign: "center" }}>
        <RoomScene />
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: 760, margin: "0 auto", padding: "0 1.5rem" }}>
          {/* the title block floats; its shadow on the floor shrinks as it rises */}
          <motion.div animate={reduce ? undefined : { y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
            <p style={{ fontFamily: "Raleway, sans-serif", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: GOLD, marginBottom: "1rem", textShadow: "0 6px 14px rgba(0,0,0,0.5)" }}>The Plug · Explore</p>
            <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(2.6rem, 6vw, 4rem)", fontWeight: 500, color: "white", lineHeight: 1.1, marginBottom: "1.25rem", textShadow: "0 2px 0 rgba(255,255,255,0.10), 0 16px 28px rgba(0,0,0,0.55), 0 36px 64px rgba(0,0,0,0.45)" }}>The places worth your time.</h1>
            <p style={{ fontFamily: "Raleway, sans-serif", fontSize: "0.95rem", color: "rgba(255,255,255,0.8)", lineHeight: 1.8, maxWidth: 560, margin: "0 auto", textShadow: "0 8px 18px rgba(0,0,0,0.55)" }}>Every restaurant, stay and hidden gem here was visited by PashieB first. No paid listings. Just honest insight from the Woman of Taste community.</p>
          </motion.div>
          <motion.div aria-hidden="true" animate={reduce ? undefined : { scaleX: [1, 0.78, 1], opacity: [0.75, 0.38, 0.75] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{ width: 340, maxWidth: "70%", height: 26, margin: "1.6rem auto 1.1rem", borderRadius: "50%", background: "radial-gradient(ellipse at center, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 70%)", filter: "blur(5px)" }} />
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.8)", fontFamily: "Raleway, sans-serif", fontSize: "0.75rem", letterSpacing: "0.08em", textTransform: "uppercase" }}><ShieldCheck size={14} color={GOLD} /> Personally visited · Never sponsored</div>
        </motion.div>
      </section>

      <TikTokFeed title="Discover Restaurants on TikTok" subtitle="Watch PashieB's restaurant and hidden-gem finds before you go  -  real visits, real insight, no paid listings." />

      {!loading && featured && (
        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "2rem 1.5rem 0" }}>
          <Link href={`/explore/${featured.slug}`} style={{ textDecoration: "none" }}>
            <motion.div whileHover={{ y: -4 }} className="explore-featured" style={{ borderRadius: 20, overflow: "hidden", display: "grid", gridTemplateColumns: "1fr 1fr", background: "white", boxShadow: "0 4px 32px rgba(0,0,0,0.1)" }}>
              <div style={{ position: "relative", minHeight: 360 }}>
                <CoverImage src={resolveCover(featured)} alt={featured.name} style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0 }} />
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

      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "1.5rem 1.5rem 0" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-start", flexWrap: "wrap", gap: "0.5rem 0.75rem" }}>
          <Filter size={14} color="#aaa" />
          {CATEGORY_TABS.map(t => <button key={t.id} onClick={() => setActiveCategory(t.id)} style={{ padding: "0.4rem 0.9rem", borderRadius: 99, border: `1.5px solid ${activeCategory === t.id ? NAVY : "#ddd"}`, background: activeCategory === t.id ? NAVY : "white", color: activeCategory === t.id ? "white" : "#555", fontSize: "0.78rem", fontWeight: 600, fontFamily: "Raleway, sans-serif", cursor: "pointer" }}>{t.label}</button>)}
          {cities.length > 2 && <><span style={{ width: 1, height: 20, background: "#e5e5e5" }} />{cities.map(c => <button key={c} onClick={() => setActiveCity(c)} style={{ padding: "0.4rem 0.9rem", borderRadius: 99, border: `1.5px solid ${activeCity === c ? NAVY : "#ddd"}`, background: activeCity === c ? NAVY : "white", color: activeCity === c ? "white" : "#555", fontSize: "0.78rem", fontWeight: 600, fontFamily: "Raleway, sans-serif", cursor: "pointer" }}>{c === "All" ? "All Cities" : c}</button>)}</>}
        </div>
      </section>

      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "3rem 1.5rem 4rem" }}>
        {loading ? <div style={{ textAlign: "center", padding: "4rem", fontFamily: "Raleway, sans-serif", color: "#aaa" }}>Loading places…</div> : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(330px, 1fr))", gap: "1.5rem" }}>
            {filtered.filter(p => p.slug !== featured?.slug).map((place, i) => (
              <motion.div key={place.slug} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Link href={`/explore/${place.slug}`} style={{ textDecoration: "none" }}>
                  <article style={{ background: "white", borderRadius: 18, overflow: "hidden", boxShadow: "0 2px 14px rgba(0,0,0,0.07)", height: "100%" }}>
                    <div style={{ position: "relative", height: 220 }}>
                      <CoverImage src={resolveCover(place)} alt={place.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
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

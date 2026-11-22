import { Helmet } from "react-helmet-async";
import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, CalendarDays, MapPin, ExternalLink } from "lucide-react";
import Layout from "@/components/Layout";
import AnimatedBackground from "@/components/AnimatedBackground";
import { experienceCategories } from "@/data/experiences";
import NotFound from "@/pages/not-found";
import FAQ from "@/components/FAQ";
import { faqsByPage } from "@/data/faqData";

const LIVE_MUSIC_LISTINGS = [
  { title: "Once Upon A Time in Joburg  -  Lucky Daye, Smino & Baby Rose", date: "5 December 2026", venue: "Johannesburg Botanical Gardens, Emmarentia", city: "Johannesburg", price: "From R750", href: "https://www.howler.co.za/events/once-upon-a-time-in-joburg-aa68", why: "Daytime R&B, soul and hip-hop in the gardens  -  Lucky Daye, Smino and Baby Rose on one bill." },
  { title: "J. Cole  -  The Fall-Off Tour", date: "12 December 2026", venue: "FNB Stadium, Nasrec", city: "Johannesburg", price: "From R715", href: "https://www.ticketmaster.co.za/artist/j-cole-tickets/3967451", why: "A stadium-scale hip-hop night for the crew that knows every lyric." },
  { title: "Limp Bizkit Live", date: "13 December 2026", venue: "Venue via Big Concerts", city: "Johannesburg", price: "Check tickets", href: "https://www.bigconcerts.co.za/event/allevents", why: "Nostalgia, volume and a proper release before year-end." },
  { title: "Kehlani  -  The Kehlani World Tour", date: "15 December 2026", venue: "SunBet Arena, Time Square", city: "Pretoria", price: "Check tickets", href: "https://www.bigconcerts.co.za/kehlani-tickets-adp767163", why: "Soulful R&B, big vocals and a dressed-up girls' night out." },
  { title: "Kehlani  -  The Kehlani World Tour", date: "17 December 2026", venue: "Grand Arena, GrandWest", city: "Cape Town", price: "Check tickets", href: "https://www.bigconcerts.co.za/kehlani-tickets-adp767163", why: "The Cape Town stop for Kehlani's world tour  -  dinner, then the show." },
  { title: "KAYTRANADA: Back to Nada", date: "18 December 2026", venue: "Hollywoodbets Kenilworth Racecourse", city: "Cape Town", price: "From R849", href: "https://mcmw.howler.co.za/events/kaytranada-back-to-nada-dcf7", why: "A groove-heavy summer dance night with Milk + Cookies Music Week." },
  { title: "KAYTRANADA: Back to Nada", date: "20 December 2026", venue: "Johannesburg Expo Centre, Nasrec", city: "Johannesburg", price: "From R849", href: "https://whatsonincapetown.com/event/kaytranada-back-to-nada", why: "Joburg's Kaytranada dancefloor  -  year-end energy, done right." },
];

export default function ExperienceCategory() {
  const [, params] = useRoute("/experiences/:slug");
  const cat = experienceCategories.find((c) => c.slug === params?.slug);
  if (!cat) return <NotFound />;

  return (
    <Layout title={cat.title}>
      <Helmet>
        <title>{cat.seoTitle}</title>
        <meta name="description" content={cat.seoDescription} />
        <link rel="canonical" href={`https://womanoftaste.co.za/experiences/${cat.slug}`} />
      </Helmet>
      <section className="relative min-h-[55vh] flex items-center bg-[hsl(225,52%,20%)] overflow-hidden pt-28 pb-16">
        <div className="absolute inset-0"><img src={cat.image} alt="" className="w-full h-full object-cover opacity-20" /><div className="absolute inset-0 bg-[hsl(225,52%,18%)/0.7]" /></div>
        <AnimatedBackground variant="dark" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12">
          <Link href="/experiences"><span className="inline-flex items-center gap-2 font-sans text-[11px] tracking-widest uppercase text-[hsl(225,52%,20%)] mb-6 cursor-pointer"><ArrowLeft size={14} /> All experiences</span></Link>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-serif text-5xl sm:text-6xl font-light text-[hsl(40,30%,97%)] mb-5">{cat.searchPhrase.charAt(0).toUpperCase() + cat.searchPhrase.slice(1)}</motion.h1>
          <p className="font-sans text-lg font-light text-[hsl(40,20%,82%)] max-w-2xl leading-relaxed">{cat.intro}</p>
        </div>
      </section>
      <section className="py-20 bg-[hsl(38,35%,96%)]">
        <div className="max-w-5xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-serif text-3xl text-[hsl(225,52%,20%)] mb-5">What to expect</h2>
            <ul className="space-y-3">{cat.includes.map((it) => <li key={it} className="font-sans text-sm text-[hsl(28,16%,24%)] flex gap-3"><span className="text-[hsl(225,52%,20%)]">✦</span>{it}</li>)}</ul>
          </div>
          <div className="bg-white rounded-3xl p-8 border border-[hsl(36,16%,87%)]">
            <h2 className="font-serif text-3xl text-[hsl(225,52%,20%)] mb-4">Get notified</h2>
            <p className="font-sans text-sm text-[hsl(28,16%,30%)] mb-6">Want first access to the next {cat.title.toLowerCase()} date? Join the community or check what's on.</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/whats-on"><button className="font-sans text-[11px] font-semibold tracking-widest uppercase px-6 py-3 bg-[hsl(225,52%,20%)] text-white rounded-full">See what's on</button></Link>
              <Link href="/contact"><button className="font-sans text-[11px] font-semibold tracking-widest uppercase px-6 py-3 border border-[hsl(225,52%,20%)] text-[hsl(225,52%,20%)] rounded-full">Enquire</button></Link>
            </div>
          </div>
        </div>

        {cat.slug === "concerts-live-music" && (
          <div className="max-w-5xl mx-auto px-6 lg:px-12 mt-16">
            <div className="mb-8">
              <span className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[hsl(225,52%,20%)] mb-2 block">December 2026 Picks</span>
              <h2 className="font-serif text-4xl font-light text-[hsl(225,52%,20%)]">Live music worth planning for</h2>
              <p className="font-sans text-sm text-[hsl(28,16%,30%)] mt-3 max-w-2xl">Curated by Woman of Taste. These are external events  -  we link you to the official ticket pages.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {LIVE_MUSIC_LISTINGS.map((c) => (
                <article key={`${c.title}-${c.date}-${c.city}`} className="bg-white rounded-3xl p-6 border border-[hsl(36,16%,87%)] shadow-sm hover:shadow-lg transition-shadow">
                  <p className="font-sans text-[10px] font-semibold tracking-[0.18em] uppercase text-[hsl(225,52%,20%)] mb-3">WOT Pick · Live Music</p>
                  <h3 className="font-serif text-2xl text-[hsl(225,52%,20%)] mb-3 leading-snug">{c.title}</h3>
                  <div className="space-y-2 font-sans text-sm text-[hsl(28,16%,30%)] mb-4">
                    <p className="inline-flex items-center gap-2"><CalendarDays size={14} className="text-[hsl(225,52%,20%)]" />{c.date}</p>
                    <p className="inline-flex items-center gap-2"><MapPin size={14} className="text-[hsl(225,52%,20%)]" />{c.venue}, {c.city}</p>
                  </div>
                  <p className="font-sans text-sm text-[hsl(28,16%,26%)] leading-relaxed mb-5"><span className="font-semibold text-[hsl(225,52%,20%)]">Why we like it: </span>{c.why}</p>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-sans text-sm text-[hsl(28,16%,30%)]">{c.price}</span>
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-sans text-[11px] font-semibold tracking-widest uppercase px-5 py-3 border border-[hsl(225,52%,20%)] text-[hsl(225,52%,20%)] rounded-full hover:bg-[hsl(225,52%,20%)] hover:text-white transition-all">Tickets <ExternalLink size={13} /></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

      <FAQ items={faqsByPage.experiences || []} title={`Questions About ${cat.title} in South Africa`} />
    </Layout>
  );
}

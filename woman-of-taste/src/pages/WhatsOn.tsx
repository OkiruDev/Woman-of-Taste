import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { CalendarDays, MapPin, ExternalLink, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import AnimatedBackground from "@/components/AnimatedBackground";
import { getUpcomingEvents, getPastEvents, Event } from "@/data/events";
import { apiUrl } from "@/lib/api";
import FAQ from "@/components/FAQ";
import { faqsByPage } from "@/data/faqData";

type Listing = Event & { host: "Woman of Taste"; ticketHref: string; why: string };

const PICKS: Array<{ title: string; date: string; venue: string; city: string; price: string; type: string; why: string; href: string; image: string }> = [
  {
    title: "Taste of Cape Town",
    date: "28  -  29 November 2026",
    venue: "Green Point Cricket Club",
    city: "Cape Town",
    price: "Check tickets",
    type: "Food Festival",
    why: "Cape Town's most exciting restaurants and chefs in one walkable weekend  -  come hungry, leave with a new favourite.",
    href: "https://tasteofcapetown.co/",
    image: "/images/events/taste-cape-town.jpg",
  },
  {
    title: "Padkos Food Truck Festival",
    date: "12  -  14 December 2026",
    venue: "Redberry Farm, Geelhoutboom, George",
    city: "George",
    price: "Check tickets",
    type: "Food Festival",
    why: "A Garden Route food-truck weekend  -  the perfect excuse for a December road trip with your favourite people.",
    href: "https://allevents.in/george/padkos-food-truck-festival-12-to-14-december-2026/80003483701159",
    image: "/images/events/padkos-festival.jpg",
  },
];

function toListing(e: Event): Listing {
  return { ...e, host: "Woman of Taste", ticketHref: `/events/${e.id}`, why: e.cardTagline || e.description };
}

export default function WhatsOn() {
  const [seatMap, setSeatMap] = useState<Record<string, number>>({});
  const upcoming = getUpcomingEvents().map(toListing);
  const past = getPastEvents();

  useEffect(() => {
    upcoming.filter((e) => e.totalCapacity).forEach((e) => {
      fetch(apiUrl(`/api/events/${e.id}/seats`)).then((r) => r.json()).then((d) => {
        if (d.ok) setSeatMap((p) => ({ ...p, [e.id]: Math.max(0, (e.totalCapacity || 0) - Number(d.confirmedTickets || 0) - Number(d.reservedTickets || 0)) }));
      }).catch(() => {});
    });
  }, []);

  return (
    <Layout title="What's On">
      <Helmet>
        <title>Events This Weekend in Johannesburg for Women | WOT</title>
        <meta name="description" content="Sip and paint, screenings, picnics, food festivals and more. Upcoming events for women in Johannesburg, Cape Town and Pretoria, picked by PashieB." />
        <link rel="canonical" href="https://www.womanoftaste.co.za/whats-on" />
      </Helmet>

      <section className="relative bg-[hsl(225,52%,20%)] overflow-hidden pt-28 pb-20">
        <AnimatedBackground variant="dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <span className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[hsl(38,58%,68%)] mb-4 block">The Plug · What's On</span>
            <h1 className="font-serif text-5xl sm:text-6xl font-light text-[hsl(40,30%,97%)] mb-6">What's on for women <em className="text-[hsl(38,58%,66%)] not-italic">in South Africa.</em></h1>
            <p className="font-sans text-base font-light text-[hsl(40,20%,82%)] max-w-2xl mx-auto leading-relaxed">Sip and paint, screenings, picnics, stays and more. The best of what is happening  -  curated by us and picked by PashieB.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-[hsl(38,35%,96%)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[hsl(225,52%,20%)] mb-2 block">Upcoming</span>
              <h2 className="font-serif text-4xl font-light text-[hsl(225,52%,20%)]">Curated for you</h2>
            </div>
            <Link href="/contact"><span className="font-sans text-[11px] font-semibold tracking-widest uppercase text-[hsl(225,52%,20%)] cursor-pointer">Submit an event</span></Link>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {upcoming.map((event, i) => (
              <motion.article key={event.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="bg-white rounded-3xl overflow-hidden border border-[hsl(36,16%,87%)] hover:shadow-xl transition-shadow">
                <div className="h-52 relative overflow-hidden" style={{ background: event.theme.gradient }}>
                  {event.heroBackgroundImage && (
                    <img src={event.heroBackgroundImage} alt={event.title} className="absolute inset-0 w-full h-full object-cover" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />
                  <div className="absolute top-5 left-5 flex gap-2 z-10">
                    <span className="font-sans text-[10px] font-semibold tracking-[0.15em] uppercase px-3 py-1 rounded-full bg-white/15 text-white border border-white/20 backdrop-blur-sm">WOT Pick</span>
                    <span className="font-sans text-[10px] font-semibold tracking-[0.15em] uppercase px-3 py-1 rounded-full bg-white/15 text-white border border-white/20 backdrop-blur-sm">{event.category}</span>
                  </div>
                  <div className="absolute bottom-5 left-5 right-5 z-10"><p className="font-serif text-2xl text-white">{event.title}</p><p className="font-sans text-sm text-white/80">{event.subtitle}</p></div>
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap gap-4 text-sm text-[hsl(28,16%,30%)] mb-4 font-sans">
                    <span className="inline-flex items-center gap-2"><CalendarDays size={14} className="text-[hsl(225,52%,20%)]" />{event.date}{event.time ? ` · ${event.time}` : ""}</span>
                    <span className="inline-flex items-center gap-2"><MapPin size={14} className="text-[hsl(225,52%,20%)]" />{event.location}</span>
                  </div>
                  <p className="font-sans text-sm text-[hsl(28,16%,26%)] leading-relaxed mb-4"><span className="font-semibold text-[hsl(225,52%,20%)]">Why we like it: </span>{event.why}</p>
                  <div className="flex items-center justify-between gap-4">
                    <div className="font-sans text-sm text-[hsl(28,16%,30%)]">{event.price ? `From R${event.price}` : "Details on booking"}{seatMap[event.id] !== undefined ? ` · ${seatMap[event.id]} left` : ""}</div>
                    <Link href={event.ticketHref}><button className="font-sans text-[11px] font-semibold tracking-widest uppercase px-5 py-3 bg-[hsl(225,52%,20%)] text-white rounded-full inline-flex items-center gap-2">Get tickets <ArrowRight size={13} /></button></Link>
                  </div>
                </div>
              </motion.article>
            ))}

            {PICKS.map((p) => (
              <article key={p.title} className="bg-white rounded-3xl overflow-hidden border border-[hsl(36,16%,87%)]">
                <div className="h-52 bg-cover bg-center relative" style={{ backgroundImage: `url(${p.image})` }}>
                  <span className="absolute top-5 left-5 font-sans text-[10px] font-semibold tracking-[0.15em] uppercase px-3 py-1 rounded-full bg-[hsl(38,58%,54%)] text-[hsl(225,52%,14%)]">WOT Pick</span>
                </div>
                <div className="p-6">
                  <p className="font-serif text-2xl text-[hsl(225,52%,20%)] mb-2">{p.title}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-[hsl(28,16%,30%)] mb-4 font-sans"><span>{p.date}</span><span>{p.venue}, {p.city}</span></div>
                  <p className="font-sans text-sm text-[hsl(28,16%,26%)] mb-4"><span className="font-semibold text-[hsl(225,52%,20%)]">Why we like it: </span>{p.why}</p>
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-sans text-[11px] font-semibold tracking-widest uppercase px-5 py-3 border border-[hsl(225,52%,20%)] text-[hsl(225,52%,20%)] rounded-full">Get tickets <ExternalLink size={13} /></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <h2 className="font-serif text-4xl font-light text-[hsl(225,52%,20%)] mb-4">Hosting something women will love?</h2>
          <p className="font-sans text-sm text-[hsl(28,16%,28%)] mb-6">Tell us about it. We review every submission. Free listings are chosen by fit, not by payment. Paid features are always labelled.</p>
          <Link href="/contact"><button className="font-sans text-[11px] font-semibold tracking-widest uppercase px-6 py-3 bg-[hsl(225,52%,20%)] text-white rounded-full">Submit an event</button></Link>
        </div>
      </section>

      {past.length > 0 && (
        <section className="py-16 bg-[hsl(38,35%,96%)]">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <h2 className="font-serif text-3xl font-light text-[hsl(225,52%,20%)] mb-8">Past events</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {past.map((e) => (
                <Link key={e.id} href={`/events/${e.id}`}><article className="bg-white rounded-2xl p-5 border border-[hsl(36,16%,87%)] cursor-pointer hover:shadow-md transition-shadow"><p className="font-sans text-[10px] tracking-widest uppercase text-[hsl(225,52%,20%)] mb-2">{e.date}</p><h3 className="font-serif text-2xl text-[hsl(225,52%,20%)]">{e.title}</h3><p className="font-sans text-sm text-[hsl(28,16%,30%)] mt-2">{e.location}</p></article></Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <FAQ items={faqsByPage.whatsOn || []} title="Questions About What's On in South Africa" />
    </Layout>
  );
}

import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { CalendarDays, MapPin, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import AnimatedBackground from "@/components/AnimatedBackground";
import { getPastEvents } from "@/data/events";
import EventGallery from "@/components/EventGallery";
import FoodMarkets from "@/components/FoodMarkets";
import FAQ from "@/components/FAQ";
import { faqsByPage } from "@/data/faqData";

export default function WhatsOn() {
  const past = getPastEvents();

  return (
    <Layout title="What's On">
      <Helmet>
        <title>Past Woman of Taste Events & Gallery | What's On</title>
        <meta name="description" content="A look back at past Woman of Taste events, gatherings and experiences curated by PashieB, with a gallery of moments from the community." />
        <link rel="canonical" href="https://www.womanoftaste.co.za/whats-on" />
      </Helmet>

      <section className="relative bg-[hsl(225,52%,20%)] overflow-hidden pt-28 pb-20">
        <AnimatedBackground variant="dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <span className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[hsl(38,58%,68%)] mb-4 block">The Plug · What's On</span>
            <h1 className="font-serif text-5xl sm:text-6xl font-light text-[hsl(40,30%,97%)] mb-6">What we have been up to <em className="text-[hsl(38,58%,66%)] not-italic">in South Africa.</em></h1>
            <p className="font-sans text-base font-light text-[hsl(40,20%,82%)] max-w-2xl mx-auto leading-relaxed">A look back at the events, gatherings and experiences we have hosted and curated  -  chosen with care by PashieB and the Woman of Taste community.</p>
          </motion.div>
        </div>
      </section>

      <FoodMarkets />

      <section className="py-16 bg-[hsl(38,35%,96%)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-10">
            <span className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[hsl(225,52%,20%)] mb-2 block">Look Back</span>
            <h2 className="font-serif text-4xl font-light text-[hsl(225,52%,20%)]">Past Woman of Taste events</h2>
            <p className="font-sans text-sm text-[hsl(28,16%,30%)] mt-3 max-w-2xl">These are the gatherings that have already happened  -  kept here as a record of the rooms we have gathered and the tables we have set.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {past.map((event, i) => (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="wot-tile wot-tile-sm bg-white rounded-2xl overflow-hidden border border-[hsl(36,16%,87%)]"
              >
                <Link href={`/events/${event.id}`} className="block h-full">
                  {event.heroBackgroundImage && (
                    <div className="h-40 overflow-hidden">
                      <img src={event.heroBackgroundImage} alt={event.title} loading="lazy" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="p-5">
                    <p className="font-sans text-[10px] tracking-widest uppercase text-[hsl(225,52%,20%)] mb-2">{event.date}</p>
                    <h3 className="font-serif text-2xl text-[hsl(225,52%,20%)]">{event.title}</h3>
                    <div className="flex flex-wrap gap-3 mt-3 text-sm font-sans text-[hsl(28,16%,30%)]">
                      <span className="inline-flex items-center gap-2"><CalendarDays size={13} />{event.subtitle}</span>
                      <span className="inline-flex items-center gap-2"><MapPin size={13} />{event.location}</span>
                    </div>
                    <span className="inline-flex items-center gap-2 mt-5 font-sans text-[11px] font-semibold tracking-widest uppercase text-[hsl(225,52%,20%)]">
                      View the recap <ArrowRight size={13} />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <EventGallery />

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <h2 className="font-serif text-4xl font-light text-[hsl(225,52%,20%)] mb-4">Hosting something women will love?</h2>
          <p className="font-sans text-sm text-[hsl(28,16%,28%)] mb-6">Tell us about it. We review every submission. Free listings are chosen by fit, not by payment. Paid features are always labelled.</p>
          <Link href="/contact"><button className="wot-cta wot-cta-navy">Submit an event</button></Link>
        </div>
      </section>

      <FAQ items={faqsByPage.whatsOn || []} title="Questions About What's On in South Africa" />
    </Layout>
  );
}

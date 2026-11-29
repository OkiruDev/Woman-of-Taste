import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { MapPin, CalendarDays, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import Layout from "@/components/Layout";
import FAQ from "@/components/FAQ";
import { faqsByPage } from "@/data/faqData";
import AnimatedBackground from "@/components/AnimatedBackground";
import { getPastEvents, getPrivateEvents } from "@/data/events";
import EventGallery from "@/components/EventGallery";

export default function Events() {
  const past = getPastEvents();
  const privateEvents = getPrivateEvents();

  return (
    <Layout title="Events">
      <Helmet>
        <title>Past Events & Gallery | Woman of Taste</title>
        <meta name="description" content="A look back at past Woman of Taste events  -  private screenings, gatherings and elegant soirées curated for women in South Africa, with a gallery of moments from the community." />
        <meta property="og:title" content="Past Events & Gallery | Woman of Taste" />
        <meta property="og:description" content="A look back at past Woman of Taste events, with a gallery of moments from the community." />
        <meta property="og:url" content="https://www.womanoftaste.co.za/events" />
        <link rel="canonical" href="https://www.womanoftaste.co.za/events" />
      </Helmet>

      {/* ── Hero ── */}
      <section className="relative bg-[hsl(225,50%,22%)] overflow-hidden pt-28 pb-20">
        <AnimatedBackground variant="dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="font-sans text-xs font-semibold tracking-[0.3em] uppercase text-[hsl(38,45%,65%)] mb-4 block">
              Gather with Us
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-[hsl(40,25%,96%)] mb-6 leading-tight">
              Events &<br />
              <em className="text-[hsl(38,45%,65%)] not-italic">Experiences.</em>
            </h1>
            <p className="font-sans text-base font-light text-[hsl(40,25%,75%)] max-w-xl mx-auto leading-relaxed">
              We create spaces where women gather, connect, and celebrate the beauty of intentional living  -  from intimate high teas to curated evenings of culture and conversation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Past Events ── */}
      {past.length > 0 && (
        <section className="py-20 bg-[hsl(225,50%,22%)]">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <motion.div className="mb-14" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <span className="font-sans text-xs font-semibold tracking-[0.3em] uppercase text-[hsl(38,45%,65%)] mb-2 block">
                Look Back
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-light text-[hsl(40,25%,96%)]">
                Past Events
              </h2>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-8">
              {past.map((event, i) => {
                return (
                  <motion.article
                    key={event.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="group overflow-hidden rounded-3xl border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.04)] hover:bg-[rgba(255,255,255,0.06)] transition-all duration-500 cursor-pointer"
                  >
                    <Link href={`/events/${event.id}`} className="block">
                      <div className="h-40 relative overflow-hidden" style={{ background: event.theme.gradient, filter: "grayscale(0.4) brightness(0.7)" }}>
                        <div className="absolute inset-0 opacity-[0.06] pointer-events-none">
                          <img src="/wot-logo.webp" alt="" className="w-full h-full object-contain" style={{ mixBlendMode: "screen" }} />
                        </div>
                        <div className="absolute top-5 left-6">
                          <span
                            className="font-sans text-[10px] font-semibold tracking-[0.2em] uppercase px-3 py-1 rounded-full"
                            style={{ background: "rgba(0,0,0,0.5)", color: "rgba(255,255,255,0.75)", backdropFilter: "blur(8px)" }}
                          >
                            Past WOT Event
                          </span>
                        </div>
                      </div>

                      <div className="p-8">
                        <h3 className="font-serif text-2xl font-medium text-[hsl(40,25%,90%)] mb-1 leading-snug">
                          {event.title}
                        </h3>
                        <p className="font-serif text-sm text-[hsl(38,45%,65%)] italic mb-5">{event.subtitle}</p>

                        <div className="flex flex-wrap gap-4 mb-6">
                          <span className="flex items-center gap-1.5 font-sans text-xs text-[rgba(255,255,255,0.6)]">
                            <CalendarDays size={12} className="text-[hsl(225,52%,20%)]" />
                            {event.date}
                          </span>
                          <span className="flex items-center gap-1.5 font-sans text-xs text-[rgba(255,255,255,0.6)]">
                            <MapPin size={12} className="text-[hsl(225,52%,20%)]" />
                            {event.location}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 font-sans text-xs font-semibold tracking-widest uppercase text-[hsl(38,45%,65%)] group-hover:text-[hsl(38,45%,80%)] transition-colors">
                          View Recap
                          <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <EventGallery />

      {/* ── Private Experiences ── */}
      <section className="py-20 bg-[hsl(35,15%,93%)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div className="mb-12" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="font-sans text-xs font-semibold tracking-[0.3em] uppercase text-[hsl(38,45%,55%)] mb-2 block">
              By Invitation Only
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[hsl(225,50%,22%)] mb-4">
              Private Experiences
            </h2>
            <p className="font-sans text-base font-normal text-[hsl(28,18%,20%)] max-w-xl leading-relaxed">
              Our most intimate gatherings  -  designed for depth, connection, and the kind of conversation that stays with you.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {privateEvents.map((event, i) => (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="wot-tile bg-[hsl(40,30%,98%)] border border-[hsl(35,15%,88%)] rounded-2xl group cursor-pointer"
              >
                <Link href="/contact" className="block p-10">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center text-white font-serif text-lg"
                      style={{ background: "linear-gradient(135deg, hsl(225,50%,22%), hsl(38,45%,55%))" }}>
                      ✦
                    </div>
                    <div>
                      {event.category && (
                        <span className="font-sans text-[10px] font-semibold tracking-[0.15em] uppercase text-[hsl(38,45%,55%)] mb-1 block">
                          {event.category}
                        </span>
                      )}
                      <h3 className="font-serif text-xl font-medium text-[hsl(225,50%,22%)] leading-snug group-hover:text-[hsl(38,45%,45%)] transition-colors">
                        {event.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 font-sans text-xs text-[hsl(28,18%,26%)] mb-5">
                    <CalendarDays size={13} className="text-[hsl(225,52%,20%)]" />
                    {event.date}
                  </div>
                  <div className="flex items-center gap-2 font-sans text-xs text-[hsl(28,18%,26%)] mb-5">
                    <MapPin size={13} className="text-[hsl(225,52%,20%)]" />
                    {event.location}
                  </div>

                  <p className="font-sans text-sm font-normal text-[hsl(28,18%,18%)] leading-relaxed mb-8">
                    {event.description}
                  </p>

                  <span className="wot-cta wot-cta-navy">
                    {event.ctaLabel ?? "Express Your Interest"}
                  </span>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Host with Us CTA ── */}
      <section className="py-20 bg-[hsl(40,25%,96%)] relative overflow-hidden">
        <AnimatedBackground />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="w-px h-14 bg-gradient-to-b from-transparent via-[hsl(38,45%,60%)] to-transparent mx-auto mb-8" />
            <h2 className="font-serif text-4xl font-light text-[hsl(225,50%,22%)] mb-5">Want to Host with Us?</h2>
            <p className="font-sans text-base font-normal text-[hsl(28,18%,18%)] leading-relaxed mb-8">
              We collaborate with venues, brands, and individuals who share our commitment to quality, elegance, and meaningful experiences.
            </p>
            <Link href="/contact">
              <button className="wot-cta wot-cta-navy">
                Get in Touch
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      <FAQ items={faqsByPage.events} title="Questions About Our Dining Events & Experiences" />
    </Layout>
  );
}

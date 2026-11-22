import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Camera, Megaphone, Sparkles } from "lucide-react";
import Layout from "@/components/Layout";
import AnimatedBackground from "@/components/AnimatedBackground";
import FAQ from "@/components/FAQ";
import { faqsByPage } from "@/data/faqData";

const offers = [
  {
    icon: Sparkles,
    title: "Host",
    subtitle: "Experiences for our community",
    body: "We design and host events women book out: screenings, sip and paint, picnics, high tea, live music and getaways. You bring the venue or the brand, we bring the guest list, the concept and the story.",
    items: ["Concept and programme", "Ticketing and guest list", "Hosting on the day", "Photo and video of the event"],
    outcome: "A full room of the right guests.",
    cta: "Host with us",
  },
  {
    icon: Camera,
    title: "Build",
    subtitle: "Brand and imagery",
    body: "We shape how your place or brand looks and sounds online, so the women who find you want to book.",
    items: ["Brand positioning and tone of voice", "Photography and short-form video direction", "Content calendar for TikTok and Instagram", "Guest experience review"],
    outcome: "A brand that looks as good as the experience feels.",
    cta: "Build with us",
  },
  {
    icon: Megaphone,
    title: "Amplify",
    subtitle: "Exposure and social",
    body: "We put you in front of our audience and help you keep the attention.",
    items: ["Honest feature on our channels, marked clearly as a partnership", "Social strategy and campaign planning", "SEO and listing set-up so you show up when women search", "Restaurant growth toolkit with DineXP"],
    outcome: "More bookings from women who spend with intention.",
    cta: "Get seen",
  },
];

export default function Services() {
  return (
    <Layout title="Services">
      <Helmet>
        <title>Restaurant & Brand Marketing in Johannesburg | WOT</title>
        <meta name="description" content="Brand, imagery and exposure for restaurants, stays and brands that want to reach women who spend with intention." />
        <link rel="canonical" href="https://womanoftaste.co.za/services" />
      </Helmet>

      <section className="relative min-h-[68vh] flex items-center bg-[hsl(225,52%,20%)] overflow-hidden pt-28 pb-16">
        <AnimatedBackground variant="dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[hsl(38,58%,68%)] mb-4 block">Work With Us</span>
            <h1 className="font-serif text-5xl sm:text-6xl font-light text-[hsl(40,30%,97%)] leading-tight mb-6">
              We host experiences.<br />We build brands.<br /><em className="text-[hsl(38,58%,66%)] not-italic">We get you seen.</em>
            </h1>
            <p className="font-sans text-base font-light text-[hsl(40,20%,82%)] leading-relaxed max-w-xl mb-8">
              Woman of Taste is a community of women who choose where they go and what they back. We help restaurants, stays and brands earn their place in it.
            </p>
            <Link href="/contact">
              <button className="font-sans text-[11px] font-semibold tracking-widest uppercase px-8 py-4 bg-[hsl(38,58%,54%)] text-[hsl(225,52%,14%)] rounded-full hover:bg-[hsl(38,58%,60%)] transition-colors shadow-lg inline-flex items-center gap-2">
                Start a conversation <ArrowRight size={14} />
              </button>
            </Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }} className="hidden lg:block">
            <img src="/images/wot-moment-3.jpeg" alt="Behind the scenes at a Woman of Taste experience" className="rounded-3xl shadow-2xl w-full h-[460px] object-cover" />
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-[hsl(38,35%,96%)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-3 gap-8">
          {offers.map((o, i) => {
            const Icon = o.icon;
            return (
              <motion.div key={o.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="bg-white rounded-3xl p-8 border border-[hsl(36,16%,87%)] shadow-sm hover:shadow-xl transition-shadow flex flex-col h-full">
                <div className="text-[hsl(225,52%,20%)] mb-5"><Icon size={28} strokeWidth={1.5} /></div>
                <p className="font-sans text-[10px] font-semibold tracking-[0.25em] uppercase text-[hsl(225,52%,20%)] mb-2">{o.title}</p>
                <h2 className="font-serif text-3xl font-light text-[hsl(225,52%,20%)] mb-4">{o.subtitle}</h2>
                <p className="font-sans text-sm text-[hsl(28,16%,28%)] leading-relaxed mb-5">{o.body}</p>
                <ul className="space-y-2 mb-6">
                  {o.items.map((it) => <li key={it} className="font-sans text-sm text-[hsl(28,16%,24%)] flex gap-2"><span className="text-[hsl(225,52%,20%)]">✦</span>{it}</li>)}
                </ul>
                <p className="font-sans text-sm font-semibold text-[hsl(225,52%,20%)] mb-8">Outcome: {o.outcome}</p>
                <div className="mt-auto pt-2 flex justify-center">
                  <Link href="/contact"><button className="font-sans text-[11px] font-semibold tracking-widest uppercase px-6 py-3 border border-[hsl(225,52%,20%)] text-[hsl(225,52%,20%)] rounded-full hover:bg-[hsl(225,52%,20%)] hover:text-white transition-all">{o.cta}</button></Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-serif text-4xl font-light text-[hsl(225,52%,20%)] mb-4">Our promise</h2>
          <p className="font-sans text-base text-[hsl(28,16%,28%)] leading-relaxed max-w-3xl mx-auto">
            The guide stays independent. A paid partnership is always labelled, and the places in Explore are only ones PashieB has visited herself.
          </p>
        </div>
      </section>

      <FAQ items={faqsByPage.services || []} title="Questions About Woman of Taste Services" />
    </Layout>
  );
}

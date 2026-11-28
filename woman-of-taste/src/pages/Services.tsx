import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Camera, Check, Megaphone, Sparkles } from "lucide-react";
import Layout from "@/components/Layout";
import AnimatedBackground from "@/components/AnimatedBackground";
import FAQ from "@/components/FAQ";
import { faqsByPage } from "@/data/faqData";

const books = [
  {
    icon: Camera,
    chapter: "Chapter one",
    title: "Brand management",
    subtitle: "Your brand, looked after",
    intro: "We shape how your business looks and sounds, so the women who find you want to book.",
    items: [
      "Positioning and tone of voice, so every post and page sounds like you",
      "Photography and short-form video direction, so you have content that is ready to use",
      "Website design and SEO, so women find you when they search",
      "A guest experience review, so what you promise matches what guests feel",
    ],
    outcome: "A brand that looks as good as the experience feels.",
    cta: "Build your brand",
    href: "/contact",
  },
  {
    icon: Sparkles,
    chapter: "Chapter two",
    title: "Event partnership",
    subtitle: "Experiences women book out",
    intro: "You bring the venue or the brand. We bring the concept, the guest list and the story.",
    items: [
      "Concept and programme, so you do not start from a blank page",
      "Ticketing and guest list, so bookings and arrivals are handled",
      "Hosting on the day, so you can focus on your guests",
      "Photo and video of the event, so you keep content to use afterwards",
      "An honest feature on our channels, marked clearly as a partnership, so our audience hears about you",
    ],
    outcome: "A full room of the right guests.",
    cta: "Host with us",
    href: "/contact",
  },
  {
    icon: Megaphone,
    chapter: "Chapter three",
    title: "Social media management",
    subtitle: "Your social, handled",
    intro: "Our team manages your social media using Hey Teammate, an AI teammate for social media, reviews and admin.",
    items: [
      "A content calendar for TikTok and Instagram, so you always know what goes out next",
      "Posts drafted and published for you, so you stay consistent without the daily effort",
      "Replies to comments, messages and reviews, so people hear back",
      "Social strategy and campaign planning, so your posts work towards a goal",
    ],
    outcome: "More bookings from women who spend with intention.",
    note: "Priced in the monthly plan below.",
    cta: "See pricing",
    href: "#monthly-plan",
  },
];

const planIncludes = [
  "Website design",
  "SEO optimisation",
  "Access to BizBrain to manage your business events as projects, plus your invoicing and accounts",
  "Domain registration",
  "Business email",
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
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[hsl(38,58%,44%)] mb-4 block">What we do</span>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[hsl(225,52%,20%)] leading-tight mb-4 text-balance">Three services, each with a clear result</h2>
            <p className="font-sans text-base text-[hsl(28,16%,28%)] leading-relaxed">Each one takes work off your plate and adds something you can see.</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-10 pb-4">
            {books.map((b, i) => {
              const Icon = b.icon;
              return (
                <motion.article key={b.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="relative flex flex-col h-full rounded-l-md rounded-r-2xl bg-[hsl(40,55%,98%)] border border-[hsl(36,22%,84%)] pl-14 pr-8 pt-10 pb-8 shadow-[5px_5px_0_-1px_hsl(38,30%,92%),9px_9px_0_-2px_hsl(38,24%,85%),0_22px_34px_-14px_rgba(26,37,71,0.30)]">
                  {/* spine */}
                  <div aria-hidden="true" className="absolute inset-y-0 left-0 w-9 rounded-l-md bg-[hsl(225,52%,20%)]">
                    <span className="absolute inset-y-7 left-3 w-px bg-[hsl(38,58%,54%)] opacity-80" />
                    <span className="absolute inset-y-7 left-[18px] w-px bg-[hsl(38,58%,54%)] opacity-40" />
                    <span className="absolute top-1/2 -translate-y-1/2 left-0 w-9 text-center font-serif text-[hsl(38,58%,66%)] text-lg">✦</span>
                  </div>
                  <div aria-hidden="true" className="absolute inset-y-0 left-9 w-6 bg-gradient-to-r from-[rgba(26,37,71,0.12)] to-transparent" />
                  {/* bookmark */}
                  <div aria-hidden="true" className="absolute -top-1.5 right-8 w-5 h-16 bg-[hsl(38,58%,54%)] [clip-path:polygon(0_0,100%_0,100%_100%,50%_82%,0_100%)] shadow" />

                  <div className="flex items-center gap-3 text-[hsl(225,52%,20%)] mb-3">
                    <Icon size={20} strokeWidth={1.5} />
                    <p className="font-sans text-[10px] font-semibold tracking-[0.3em] uppercase text-[hsl(38,58%,40%)]">{b.chapter}</p>
                  </div>
                  <h3 className="font-serif text-3xl font-normal text-[hsl(225,52%,20%)] leading-tight mb-1">{b.title}</h3>
                  <p className="font-serif italic text-lg text-[hsl(28,16%,34%)] mb-5">{b.subtitle}</p>
                  <div aria-hidden="true" className="flex items-center gap-3 text-[hsl(38,58%,54%)] mb-5">
                    <span className="h-px flex-1 bg-[hsl(36,22%,82%)]" /><span className="text-xs">✦</span><span className="h-px flex-1 bg-[hsl(36,22%,82%)]" />
                  </div>

                  <p className="font-serif text-[17px] text-[hsl(28,16%,22%)] leading-relaxed mb-6 first-letter:float-left first-letter:font-serif first-letter:text-[2.7rem] first-letter:leading-[0.8] first-letter:pr-0.5 first-letter:mt-1 first-letter:text-[hsl(38,58%,44%)]">{b.intro}</p>

                  <p className="font-sans text-[10px] font-semibold tracking-[0.22em] uppercase text-[hsl(225,52%,20%)] mb-3">What we take off your plate</p>
                  <ul className="space-y-3 mb-7">
                    {b.items.map((it) => (
                      <li key={it} className="font-sans text-sm text-[hsl(28,16%,24%)] leading-relaxed flex gap-3">
                        <span className="text-[hsl(38,58%,50%)] shrink-0">✦</span><span>{it}</span>
                      </li>
                    ))}
                  </ul>

                  <blockquote className="border-l-2 border-[hsl(38,58%,54%)] pl-4 mb-6">
                    <p className="font-sans text-[10px] font-semibold tracking-[0.22em] uppercase text-[hsl(38,58%,40%)] mb-1">What you gain</p>
                    <p className="font-serif italic text-xl text-[hsl(225,52%,20%)] leading-snug">{b.outcome}</p>
                  </blockquote>
                  {b.note && <p className="font-sans text-xs text-[hsl(28,16%,38%)] mb-4">{b.note}</p>}

                  <div className="mt-auto pt-2 flex flex-col items-center gap-4">
                    {b.href.startsWith("#") ? (
                      <a href={b.href}><button className="font-sans text-[11px] font-semibold tracking-widest uppercase px-6 py-3 border border-[hsl(225,52%,20%)] text-[hsl(225,52%,20%)] rounded-full hover:bg-[hsl(225,52%,20%)] hover:text-white transition-all">{b.cta}</button></a>
                    ) : (
                      <Link href={b.href}><button className="font-sans text-[11px] font-semibold tracking-widest uppercase px-6 py-3 border border-[hsl(225,52%,20%)] text-[hsl(225,52%,20%)] rounded-full hover:bg-[hsl(225,52%,20%)] hover:text-white transition-all">{b.cta}</button></Link>
                    )}
                    <p aria-hidden="true" className="lining-nums font-serif italic text-sm text-[hsl(28,16%,44%)]">{`– ${i + 1} –`}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white" id="monthly-plan">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[hsl(38,58%,44%)] mb-4 block">Monthly plan</span>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[hsl(225,52%,20%)] leading-tight mb-5">
              Everything your business needs online, for one monthly price
            </h2>
            <p className="font-sans text-base text-[hsl(28,16%,28%)] leading-relaxed">
              Your website, your search presence, your domain and email, and the tools to run your events, invoicing and accounts, looked after in one plan.
            </p>
          </div>

          <div className="grid lg:grid-cols-[1.15fr_1fr] gap-8 items-stretch">
            <div className="bg-[hsl(225,52%,20%)] rounded-3xl p-8 sm:p-10 text-[hsl(40,30%,97%)] flex flex-col">
              <p className="font-sans text-[10px] font-semibold tracking-[0.25em] uppercase text-[hsl(38,58%,68%)] mb-3">Woman of Taste services</p>
              <p className="lining-nums font-serif font-light text-6xl text-[hsl(38,58%,66%)] leading-none mb-1">R999</p>
              <p className="font-sans text-sm text-[hsl(40,20%,82%)] mb-8">per month</p>
              <ul className="space-y-3 mb-8">
                {planIncludes.map((it) => (
                  <li key={it} className="font-sans text-sm text-[hsl(40,20%,90%)] flex gap-3 leading-relaxed">
                    <Check size={18} strokeWidth={2} className="shrink-0 mt-0.5 text-[hsl(38,58%,66%)]" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto">
                <Link href="/contact">
                  <button className="font-sans text-[11px] font-semibold tracking-widest uppercase px-8 py-4 bg-[hsl(38,58%,54%)] text-[hsl(225,52%,14%)] rounded-full hover:bg-[hsl(38,58%,60%)] transition-colors shadow-lg inline-flex items-center gap-2">
                    Get started <ArrowRight size={14} />
                  </button>
                </Link>
              </div>
            </div>

            <div className="bg-[hsl(38,35%,96%)] rounded-3xl p-8 sm:p-10 border border-[hsl(38,58%,54%)] flex flex-col">
              <p className="font-sans text-[10px] font-semibold tracking-[0.25em] uppercase text-[hsl(225,52%,20%)] mb-3">Add social media management</p>
              <h3 className="font-serif text-3xl font-light text-[hsl(225,52%,20%)] mb-4">Done through Hey Teammate</h3>
              <p className="lining-nums font-serif font-light text-5xl text-[hsl(225,52%,20%)] leading-none mb-1">from R699</p>
              <p className="font-sans text-sm text-[hsl(28,16%,32%)] mb-6">per month</p>
              <p className="font-sans text-sm text-[hsl(28,16%,28%)] leading-relaxed mb-4">
                Our team manages your social media using Hey Teammate, an AI teammate for social media, reviews and admin. When you take it, the cost of your Hey Teammate plan is added to your monthly fee. Plans start from R699 per month.
              </p>
              <p className="font-sans text-xs text-[hsl(28,16%,38%)] leading-relaxed mb-6">Hey Teammate sets its own plan prices.</p>
              <div className="mt-auto border-t border-[hsl(36,16%,82%)] pt-5">
                <p className="font-sans text-[10px] font-semibold tracking-[0.2em] uppercase text-[hsl(28,16%,38%)] mb-1">With social media management</p>
                <p className="lining-nums font-serif text-3xl font-light text-[hsl(225,52%,20%)]">from R1&nbsp;698 <span className="font-sans text-sm text-[hsl(28,16%,32%)]">per month</span></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[hsl(38,35%,96%)]">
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

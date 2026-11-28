import type { ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Check, ExternalLink, Globe, Instagram, Facebook, Info, Mail, MapPin, Users } from "lucide-react";
import Layout from "@/components/Layout";
import MobileCTA from "@/components/MobileCTA";
import AnimatedBackground from "@/components/AnimatedBackground";
import NotFound from "@/pages/not-found";
import { experienceCategories } from "@/data/experiences";
import { providerBySlug } from "@/data/experienceProviders";
import { trackOutbound, type OutboundKind } from "@/lib/outbound";

const UTM = { utm_source: "womanoftaste", utm_medium: "referral", utm_campaign: "experience-provider" };
const tag = (url: string, slug: string, kind: OutboundKind) => {
  try {
    const u = new URL(url);
    if (u.hostname.includes("thecreatory.co.za")) {
      Object.entries(UTM).forEach(([k, v]) => u.searchParams.set(k, v));
      u.searchParams.set("utm_content", `${slug}-${kind}`);
    }
    return u.toString();
  } catch {
    return url;
  }
};

export default function ExperienceProvider() {
  const [, params] = useRoute("/experiences/:category/:provider");
  const provider = providerBySlug(params?.provider ?? "");
  const category = experienceCategories.find((c) => c.slug === params?.category);
  if (!provider || !category || !provider.categories.includes(category.slug)) return <NotFound />;

  const url = `https://www.womanoftaste.co.za/experiences/${category.slug}/${provider.slug}`;
  const book = tag(provider.bookUrl, provider.slug, "website");
  const crumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.womanoftaste.co.za/" },
      { "@type": "ListItem", position: 2, name: "Experiences", item: "https://www.womanoftaste.co.za/experiences" },
      { "@type": "ListItem", position: 3, name: category.title, item: `https://www.womanoftaste.co.za/experiences/${category.slug}` },
      { "@type": "ListItem", position: 4, name: provider.name, item: url },
    ],
  };

  const links: { label: string; href: string; kind: OutboundKind; icon: ReactNode }[] = [
    { label: "Website", href: provider.website, kind: "website", icon: <Globe size={16} /> },
    ...(provider.instagram ? [{ label: "Instagram", href: provider.instagram, kind: "instagram" as const, icon: <Instagram size={16} /> }] : []),
    ...(provider.facebook ? [{ label: "Facebook", href: provider.facebook, kind: "facebook" as const, icon: <Facebook size={16} /> }] : []),
  ];

  return (
    <Layout title={provider.name}>
      <MobileCTA label={provider.bookLabel} href={book} external icon={<ExternalLink size={16} />} />
      <Helmet>
        <title>{provider.seoTitle}</title>
        <meta name="description" content={provider.seoDescription} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={provider.seoTitle} />
        <meta property="og:description" content={provider.seoDescription} />
        <meta property="og:url" content={url} />
        <script type="application/ld+json">{JSON.stringify(crumbSchema)}</script>
      </Helmet>

      {/* Hero */}
      <section className="relative bg-[hsl(225,52%,20%)] overflow-hidden pt-28 pb-16 lg:pb-20">
        <AnimatedBackground variant="dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center whitespace-nowrap font-sans text-[10px] font-semibold tracking-[0.15em] uppercase px-3 py-1 rounded-full bg-white/15 text-white border border-white/30 mb-5">
              Suggested experience
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl font-light text-[hsl(40,30%,97%)] leading-[1.05] mb-4">
              {provider.name}
            </h1>
            <p className="font-serif italic text-2xl text-[hsl(38,58%,70%)] mb-6">{provider.tagline}</p>
            <p className="font-sans text-base sm:text-lg font-light text-[hsl(40,20%,86%)] leading-relaxed max-w-xl mb-6">{provider.summary}</p>
            <p className="flex items-start gap-2 font-sans text-sm text-[hsl(40,20%,80%)] mb-8">
              <MapPin size={16} className="mt-0.5 shrink-0 text-[hsl(38,58%,66%)]" /> {provider.address}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={book}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackOutbound(provider.slug, "website", book)}
                className="inline-flex items-center justify-center gap-2 font-sans text-[11px] font-semibold tracking-widest uppercase px-7 py-3.5 rounded-full border border-[hsl(38,58%,54%)] bg-[hsl(38,58%,54%)] text-[hsl(225,52%,14%)] hover:bg-[hsl(38,58%,62%)] hover:-translate-y-0.5 transition-all duration-300"
              >
                {provider.bookLabel} <ExternalLink size={14} />
              </a>
              <a
                href="#plan-a-group"
                className="inline-flex items-center justify-center gap-2 font-sans text-[11px] font-semibold tracking-widest uppercase px-7 py-3.5 rounded-full border border-[hsl(38,58%,54%)]/60 text-[hsl(38,58%,72%)] hover:bg-[hsl(38,58%,54%)]/12 hover:text-white hover:-translate-y-0.5 transition-all duration-300"
              >
                Plan a group event <Users size={14} />
              </a>
            </div>
          </motion.div>

          <motion.figure initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="m-0">
            <div className="wot-tile-static wot-tile-dark border rounded-3xl overflow-hidden">
              <img src={provider.image} alt={provider.imageAlt} className="w-full h-[320px] sm:h-[420px] object-cover object-[50%_60%]" loading="eager" fetchPriority="high" />
            </div>
            <figcaption className="mt-2 font-sans text-[11px] text-[hsl(40,20%,75%)]">
              <a href={provider.imageCredit.url} target="_blank" rel="noopener noreferrer" className="wot-link-dark">{provider.imageCredit.label}</a>
            </figcaption>
          </motion.figure>
        </div>
      </section>

      {/* What you can do */}
      <section className="py-16 sm:py-20 bg-[hsl(38,35%,96%)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <span className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[hsl(225,52%,20%)] mb-2 block">What you can do here</span>
          <h2 className="font-serif text-4xl font-light text-[hsl(225,52%,20%)] mb-10">Pick how you want to spend the time</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {provider.offers.map((o) => (
              <div key={o.title} className="wot-tile-static bg-white rounded-3xl border border-[hsl(36,16%,87%)] p-7">
                <h3 className="font-serif text-2xl text-[hsl(225,52%,20%)] mb-3">{o.title}</h3>
                <p className="font-sans text-sm text-[hsl(28,16%,28%)] leading-relaxed">{o.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-2.5" aria-label="Good for">
            {provider.goodFor.map((g) => (
              <span key={g} className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold px-4 py-2 rounded-full bg-white border border-[hsl(36,16%,87%)] text-[hsl(225,52%,20%)]">
                <Check size={13} className="text-[hsl(38,58%,44%)]" /> {g}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Good to know + plan a group */}
      <section className="pb-20 bg-[hsl(38,35%,96%)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-8">
          <div className="wot-tile-static bg-white rounded-3xl border border-[hsl(36,16%,87%)] p-8 sm:p-10">
            <h2 className="font-serif text-3xl text-[hsl(225,52%,20%)] mb-5 flex items-center gap-3"><Info size={22} className="text-[hsl(38,58%,44%)]" /> Good to know</h2>
            <ul className="space-y-3">
              {provider.goodToKnow.map((t) => (
                <li key={t} className="font-sans text-sm text-[hsl(28,16%,24%)] leading-relaxed flex gap-3"><span className="text-[hsl(38,58%,44%)]">✦</span>{t}</li>
              ))}
            </ul>
            <p className="mt-6 font-sans text-xs text-[hsl(28,16%,38%)]">
              Details checked on {provider.checkedOn} from {provider.name}'s own website. Prices and availability can change, so confirm when you book.
            </p>
          </div>

          <div id="plan-a-group" className="scroll-mt-40 wot-tile-static rounded-3xl border border-[hsl(38,58%,54%)] bg-[hsl(40,40%,99%)] p-8 sm:p-10 flex flex-col">
            <h2 className="font-serif text-3xl text-[hsl(225,52%,20%)] mb-4 flex items-center gap-3"><Users size={22} className="text-[hsl(38,58%,44%)]" /> Planning for a group or team?</h2>
            <p className="font-sans text-sm text-[hsl(28,16%,28%)] leading-relaxed mb-6">
              Private sessions and team days are arranged with the studio directly. Tell them your date, group size and what you have in mind, and ask for a quote.
            </p>
            <div className="mt-auto flex flex-col sm:flex-row gap-3">
              {provider.privateEventsEmail && (
                <a
                  href={`mailto:${provider.privateEventsEmail}?subject=${encodeURIComponent("Private event or team building enquiry (via Woman of Taste)")}`}
                  className="inline-flex items-center justify-center gap-2 font-sans text-[11px] font-semibold tracking-widest uppercase px-7 py-3.5 rounded-full border border-[hsl(225,52%,20%)] bg-[hsl(225,52%,20%)] text-white hover:bg-[hsl(225,52%,26%)] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Mail size={15} /> Email the studio
                </a>
              )}
              <a
                href={tag(provider.website, provider.slug, "website")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackOutbound(provider.slug, "website", provider.website)}
                className="inline-flex items-center justify-center gap-2 font-sans text-[11px] font-semibold tracking-widest uppercase px-7 py-3.5 rounded-full border border-[hsl(225,52%,20%)]/50 text-[hsl(225,52%,20%)] hover:bg-[hsl(225,52%,20%)]/8 hover:-translate-y-0.5 transition-all duration-300"
              >
                <Globe size={15} /> Visit website
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          {links.map((l) => (
            <a
              key={l.label}
              href={tag(l.href, provider.slug, l.kind)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackOutbound(provider.slug, l.kind, l.href)}
              className="wot-link inline-flex items-center gap-2 min-h-[44px] font-sans text-sm"
            >
              {l.icon} {l.label}
            </a>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-10">
          <p className="font-sans text-xs text-[hsl(28,16%,38%)] max-w-3xl leading-relaxed">
            Woman of Taste does not run or host this experience. {provider.name} is a suggestion from our team, and you book and pay with them directly.
            {" "}
            <Link href={`/experiences/${category.slug}`} className="wot-link">More {category.title.toLowerCase()} ideas</Link>
          </p>
        </div>
      </section>

      <section className="pb-20 bg-[hsl(38,35%,96%)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <Link href="/experiences" className="inline-flex items-center gap-2 min-h-[44px] font-sans text-[11px] font-semibold tracking-widest uppercase text-[hsl(225,52%,20%)]">
            All experiences <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </Layout>
  );
}

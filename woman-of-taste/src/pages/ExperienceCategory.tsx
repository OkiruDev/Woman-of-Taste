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

export default function ExperienceCategory() {
  const [, params] = useRoute("/experiences/:slug");
  const cat = experienceCategories.find((c) => c.slug === params?.slug);
  if (!cat) return <NotFound />;

  return (
    <Layout title={cat.title}>
      <Helmet>
        <title>{cat.seoTitle}</title>
        <meta name="description" content={cat.seoDescription} />
        <link rel="canonical" href={`https://www.womanoftaste.co.za/experiences/${cat.slug}`} />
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
      </section>

      <FAQ items={faqsByPage.experiences || []} title={`Questions About ${cat.title} in South Africa`} />
    </Layout>
  );
}

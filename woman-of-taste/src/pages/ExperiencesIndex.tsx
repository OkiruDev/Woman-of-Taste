import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import AnimatedBackground from "@/components/AnimatedBackground";
import { experienceCategories } from "@/data/experiences";
import FAQ from "@/components/FAQ";
import { faqsByPage } from "@/data/faqData";

export default function ExperiencesIndex() {
  return (
    <Layout title="Experiences">
      <Helmet>
        <title>Women's Experiences in Johannesburg | Woman of Taste</title>
        <meta name="description" content="Private screenings, sip and paint, picnics, live music, high tea and getaways for women, curated by Woman of Taste. Book your seat." />
        <link rel="canonical" href="https://womanoftaste.co.za/experiences" />
      </Helmet>
      <section className="relative min-h-[60vh] flex items-center bg-[hsl(225,52%,20%)] overflow-hidden pt-28 pb-16">
        <AnimatedBackground variant="dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <span className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[hsl(38,58%,68%)] mb-4 block">Curated by Woman of Taste</span>
            <h1 className="font-serif text-5xl sm:text-6xl font-light text-[hsl(40,30%,97%)] mb-6 leading-tight">Experiences made for women who <em className="text-[hsl(38,58%,66%)] not-italic">choose</em> how they spend their time.</h1>
            <p className="font-sans text-base font-light text-[hsl(40,20%,82%)] max-w-2xl mx-auto mb-8">Screenings, sip and paint, picnics, live music, high tea, stays and getaways  -  curated by Woman of Taste.</p>
            <Link href="/whats-on"><button className="font-sans text-[11px] font-semibold tracking-widest uppercase px-8 py-4 bg-[hsl(38,58%,54%)] text-[hsl(225,52%,14%)] rounded-full hover:bg-[hsl(38,58%,60%)] transition-colors">See upcoming dates</button></Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-[hsl(38,35%,96%)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {experienceCategories.map((c, i) => (
            <motion.div key={c.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}>
              <Link href={`/experiences/${c.slug}`}>
                <article className="group bg-white rounded-2xl overflow-hidden border border-[hsl(36,16%,87%)] hover:shadow-xl transition-all cursor-pointer h-full">
                  <div className="h-44 overflow-hidden"><img src={c.image} alt={c.title} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" loading="lazy" /></div>
                  <div className="p-5">
                    <h2 className="font-serif text-2xl text-[hsl(225,52%,20%)] mb-2">{c.title}</h2>
                    <p className="font-sans text-sm text-[hsl(28,16%,30%)] leading-relaxed mb-4">{c.cardLine}</p>
                    <span className="font-sans text-[11px] font-semibold tracking-widest uppercase text-[hsl(225,52%,20%)] inline-flex items-center gap-2">Explore <ArrowRight size={12} /></span>
                  </div>
                </article>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <FAQ items={faqsByPage.experiences || []} title="Questions About Experiences in South Africa" />
    </Layout>
  );
}

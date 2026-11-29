import { coverFor } from "@/data/blogCovers";
import { apiUrl } from "@/lib/api";
import { absoluteImageUrl, normalizeHtmlImages, webpUrl } from "@/lib/imageUrl";
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link, useParams } from "wouter";
import { Clock, ArrowLeft, Calendar } from "lucide-react";
import Layout from "@/components/Layout";
import BlogCard from "@/components/BlogCard";
import BlogShare from "@/components/BlogShare";
import { brandInfo } from "@/data/social";
import { blogPosts as localPosts } from "@/data/blog";


const absUrl = (u: string | null) => absoluteImageUrl(u);
interface Post {
  slug: string; title: string; excerpt: string; category: string;
  readTime: string; date: string; dateIso: string; content: string; author: string;
  featured: boolean; coverImageUrl: string | null;
}

function mapPost(p: any): Post {
  return {
    slug: p.slug, title: p.title, excerpt: p.excerpt ?? "",
    category: p.category, readTime: p.readTime ?? "5 min read",
    date: p.publishedAt ? new Date(p.publishedAt).toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" }) : "",
    dateIso: p.publishedAt ? new Date(p.publishedAt).toISOString() : "",
    content: p.content ?? "", author: p.author ?? "Woman of Taste Editorial",
    featured: p.featured ?? false, coverImageUrl: coverFor(p.slug, p.coverImageUrl),
  };
}

export default function JournalPost() {
  const params = useParams<{ slug: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [related, setRelated] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!params.slug) return;
    setLoading(true); setNotFound(false);
    const local = localPosts.find(p => p.slug === params.slug);
    const localMapped: Post | null = local ? {
      slug: local.slug, title: local.title, excerpt: local.excerpt, category: local.category,
      readTime: local.readTime, date: local.date, dateIso: local.date ? new Date(local.date).toISOString() : "",
      content: local.content, author: "Woman of Taste Editorial", featured: !!local.featured, coverImageUrl: coverFor(local.slug, local.coverImageUrl),
    } : null;
    fetch(apiUrl(`/api/blog/${params.slug}`)).then(r => r.json()).then(d => {
      const p = (d.ok && d.post) ? mapPost(d.post) : localMapped;
      if (p) {
        setPost(p);
        fetch(apiUrl("/api/blog")).then(r2 => r2.json()).then(d2 => {
          const apiPosts = (d2.ok && d2.posts) ? d2.posts.map(mapPost) : [];
          const bySlug = new Map<string, Post>();
          for (const lp of localPosts.map(lp => ({ slug: lp.slug, title: lp.title, excerpt: lp.excerpt, category: lp.category, readTime: lp.readTime, date: lp.date, dateIso: lp.date ? new Date(lp.date).toISOString() : "", content: lp.content, author: "Woman of Taste Editorial", featured: !!lp.featured, coverImageUrl: coverFor(lp.slug, lp.coverImageUrl) } as Post))) bySlug.set(lp.slug, lp);
          for (const ap of apiPosts) bySlug.set(ap.slug, ap);
          const rel = Array.from(bySlug.values()).filter(r => r.slug !== p.slug && r.category === p.category).slice(0, 3);
          setRelated(rel);
        }).catch(() => {
          const rel = localPosts.filter(r => r.slug !== p.slug && r.category === p.category).slice(0, 3).map(lp => ({ slug: lp.slug, title: lp.title, excerpt: lp.excerpt, category: lp.category, readTime: lp.readTime, date: lp.date, dateIso: "", content: lp.content, author: "Woman of Taste Editorial", featured: !!lp.featured, coverImageUrl: coverFor(lp.slug, lp.coverImageUrl) } as Post));
          setRelated(rel);
        });
      } else { setNotFound(true); }
    }).catch(() => {
      if (localMapped) setPost(localMapped); else setNotFound(true);
      if (localMapped) {
        const rel = localPosts.filter(r => r.slug !== localMapped.slug && r.category === localMapped.category).slice(0, 3).map(lp => ({ slug: lp.slug, title: lp.title, excerpt: lp.excerpt, category: lp.category, readTime: lp.readTime, date: lp.date, dateIso: "", content: lp.content, author: "Woman of Taste Editorial", featured: !!lp.featured, coverImageUrl: coverFor(lp.slug, lp.coverImageUrl) } as Post));
        setRelated(rel);
      }
    }).finally(() => setLoading(false));
  }, [params.slug]);

  useEffect(() => {
    if (!post) return;
    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": post.title,
      "description": post.excerpt,
      "datePublished": post.dateIso || post.date,
      "dateModified": post.dateIso || post.date,
      "author": { "@type": "Person", "name": "Patience Bwanya", "alternateName": "PashieB", "url": "https://www.womanoftaste.co.za/about" },
      "publisher": { "@type": "Organization", "name": "Woman of Taste", "logo": { "@type": "ImageObject", "url": "https://www.womanoftaste.co.za/wot-logo.webp" } },
      "url": `https://www.womanoftaste.co.za/journal/${post.slug}`,
      "mainEntityOfPage": { "@type": "WebPage", "@id": `https://www.womanoftaste.co.za/journal/${post.slug}` },
      "articleSection": post.category,
      "image": absUrl(post.coverImageUrl) ?? "https://www.womanoftaste.co.za/opengraph.webp",
      "inLanguage": "en-ZA",
    };
    const script = document.createElement("script");
    script.type = "application/ld+json"; script.id = "blog-post-schema";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
    return () => { document.getElementById("blog-post-schema")?.remove(); };
  }, [post?.slug]);

  if (loading) {
    return (
      <Layout title="Loading…">
        <div className="min-h-screen flex items-center justify-center bg-[hsl(40,25%,96%)] pt-20">
          <p className="font-serif text-2xl text-[hsl(225,50%,22%)]">Loading article…</p>
        </div>
      </Layout>
    );
  }

  if (notFound || !post) {
    return (
      <Layout title="Article Not Found">
        <div className="min-h-screen flex items-center justify-center bg-[hsl(40,25%,96%)] pt-20">
          <div className="text-center">
            <h1 className="font-serif text-4xl text-[hsl(225,50%,22%)] mb-4">Article Not Found</h1>
            <Link href="/journal">
              <button className="font-sans text-sm font-medium text-[hsl(225,50%,22%)] underline underline-offset-4">
                Return to the Journal
              </button>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title={post.title}>
      <Helmet>
        <title>{post.title} | Woman of Taste Journal</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://www.womanoftaste.co.za/journal/${post.slug}`} />
        {post.coverImageUrl && <meta property="og:image" content={absUrl(post.coverImageUrl) ?? ""} />}
        <link rel="canonical" href={`https://www.womanoftaste.co.za/journal/${post.slug}`} />
      </Helmet>

      {/* ── Article Hero ── */}
      <section className="bg-[hsl(225,50%,22%)] pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ background: "radial-gradient(ellipse at top right, hsl(38,45%,60%), transparent 60%)" }} />
        {post.coverImageUrl && (
          <div className="absolute inset-0 opacity-20">
            <img
              src={post.coverImageUrl}
              alt=""
              className="w-full h-full object-cover"
              style={post.slug === "celebrating-a-landmark-year" ? { objectPosition: "center 20%" } : undefined}
            />
          </div>
        )}
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Link href="/journal">
              <button className="flex items-center gap-2 font-sans text-sm text-[hsl(40,25%,75%)] hover:text-[hsl(38,45%,65%)] transition-colors mb-8">
                <ArrowLeft size={14} /> Back to the Journal
              </button>
            </Link>
            <span className="font-sans text-[10px] font-semibold tracking-[0.2em] uppercase text-[hsl(38,45%,65%)] mb-4 block">
              {post.category}
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[hsl(40,25%,96%)] leading-tight mb-6">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2 font-sans text-sm text-[hsl(40,25%,70%)]">
                <Calendar size={14} /> {post.date}
              </div>
              <div className="flex items-center gap-2 font-sans text-sm text-[hsl(40,25%,70%)]">
                <Clock size={14} /> {post.readTime}
              </div>
              <div className="font-sans text-sm text-[hsl(40,25%,70%)]">
                By <span className="text-[hsl(38,45%,65%)]">{post.author}</span>
              </div>
            </div>
            <BlogShare slug={post.slug} title={post.title} excerpt={post.excerpt} variant="light" />
          </motion.div>
        </div>
      </section>

      {/* ── Article Content ── */}
      <section className="py-16 bg-[hsl(40,25%,96%)]">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <motion.p
            className="font-serif text-xl sm:text-2xl font-light italic text-[hsl(225,50%,30%)] leading-relaxed mb-10 border-l-4 border-[hsl(38,45%,60%)] pl-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {post.excerpt}
          </motion.p>

          <motion.div
            className="prose-wot"
            dangerouslySetInnerHTML={{ __html: normalizeHtmlImages(post.content) }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          />

          <div className="mt-16 pt-8 border-t border-[hsl(35,15%,85%)]">
            <div className="flex items-center gap-4">
              <img src="/wot-logo.webp" alt="Woman of Taste" className="w-14 h-14 object-contain" style={{ mixBlendMode: "multiply" }} />
              <div>
                <p className="font-serif text-base font-medium text-[hsl(225,50%,22%)]">{brandInfo.name} Editorial</p>
                <p className="font-sans text-xs text-[hsl(28,18%,26%)]">By {brandInfo.founder} · {brandInfo.founderAlias}</p>
              </div>
            </div>
            <BlogShare slug={post.slug} title={post.title} excerpt={post.excerpt} />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-20 bg-[hsl(35,15%,93%)]">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <h2 className="font-serif text-3xl font-light text-[hsl(225,50%,22%)] mb-10">You May Also Enjoy</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {related.map((p, i) => (
                <BlogCard key={p.slug} post={p} index={i} basePath="/journal" />
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
}

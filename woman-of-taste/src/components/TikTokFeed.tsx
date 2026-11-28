import { useEffect, useRef, useState } from "react";
import { FaTiktok } from "react-icons/fa";

interface TikTokFeedProps {
  title?: string;
  subtitle?: string;
}

const PROFILE = "https://www.tiktok.com/@pashieb_the_wot";
const EMBED_SRC = "https://www.tiktok.com/embed.js";

/**
 * PashieB's TikTok feed. The embed script is heavy, so it is only loaded when the section is about to scroll
 * into view (not with the rest of the page), and a skeleton holds the space while it loads. The feed uses the
 * full width of the page with a small gutter on either side.
 */
export default function TikTokFeed({
  title = "Discover on TikTok",
  subtitle = "Restaurants, hidden gems and experiences featured by @pashieb_the_wot  -  watch, save, and plan your next outing.",
}: TikTokFeedProps) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);

  // start loading shortly before the feed comes into view
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setNear(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;
    const render = () => {
      // @ts-expect-error TikTok embed global
      window.tiktokEmbed?.lib?.render?.();
    };
    const existing = document.querySelector(`script[src="${EMBED_SRC}"]`) as HTMLScriptElement | null;
    if (existing) {
      render();
      return;
    }
    const script = document.createElement("script");
    script.src = EMBED_SRC;
    script.async = true;
    document.body.appendChild(script);
  }, [near]);

  // hide the skeleton once TikTok has put its iframe in place
  useEffect(() => {
    if (!near) return;
    const el = box.current;
    if (!el) return;
    const mo = new MutationObserver(() => {
      if (el.querySelector("iframe")) {
        setReady(true);
        mo.disconnect();
      }
    });
    mo.observe(el, { childList: true, subtree: true });
    const t = window.setTimeout(() => setReady(true), 12000); // never leave a skeleton up forever
    return () => {
      mo.disconnect();
      window.clearTimeout(t);
    };
  }, [near]);

  return (
    <section className="pt-4 pb-10 md:pt-6 md:pb-12 px-3 sm:px-4 lg:px-5 bg-[hsl(38,35%,96%)]">
      <link rel="preconnect" href="https://www.tiktok.com" />
      <div className="max-w-[1680px] mx-auto">
        <div className="text-center mb-5 px-3">
          <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-[hsl(225,52%,20%)] mb-2">As Seen on TikTok</p>
          <h2 className="font-serif text-3xl md:text-4xl font-light text-[hsl(225,50%,22%)] mb-3">{title}</h2>
          <p className="font-sans text-sm text-[hsl(28,16%,34%)] max-w-2xl mx-auto leading-relaxed">{subtitle}</p>
        </div>

        <div ref={box} className="relative w-full min-h-[420px]">
          {!ready && (
            <div aria-hidden="true" className="absolute inset-0 z-0 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className={`rounded-2xl bg-gradient-to-b from-[hsl(36,22%,90%)] to-[hsl(36,22%,94%)] animate-pulse ${i > 1 ? "hidden sm:block" : ""} ${i > 2 ? "sm:hidden lg:block" : ""}`}
                  style={{ aspectRatio: "9 / 14" }}
                />
              ))}
            </div>
          )}
          <blockquote
            className="tiktok-embed relative z-10"
            cite={PROFILE}
            data-unique-id="pashieb_the_wot"
            data-embed-type="creator"
            style={{ maxWidth: "100%", minWidth: 288, width: "100%", margin: 0 }}
          >
            <section>
              <a target="_blank" rel="noopener noreferrer" href={`${PROFILE}?refer=embed`} className="font-sans text-sm text-[hsl(225,50%,22%)]">
                @pashieb_the_wot
              </a>
            </section>
          </blockquote>
        </div>

        <div className="text-center mt-8">
          <a href={PROFILE} target="_blank" rel="noopener noreferrer" className="wot-cta wot-cta-gold">
            <FaTiktok /> Open TikTok
          </a>
        </div>
      </div>
    </section>
  );
}

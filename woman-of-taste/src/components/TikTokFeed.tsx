import { useEffect, useRef, useState } from "react";

interface TikTokFeedProps {
  title?: string;
  subtitle?: string;
}

const EMBED_SRC = "https://www.tiktok.com/embed/@pashieb_the_wot?lang=en-US";

/**
 * PashieB's TikTok profile. The embed is heavy, so the iframe is only mounted when the section is about to
 * scroll into view. A skeleton holds the space while it loads, and the iframe is sized to fill that space.
 * TikTok's own embed already includes an "Open TikTok" button, so no extra CTA is added here.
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
    let shown = false;
    const show = () => {
      if (shown) return;
      shown = true;
      setNear(true);
    };

    // Fallback check as well as the observer: some browsers/embeds do not fire IO for lazily inserted content.
    const checkPosition = () => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight + 600 && r.bottom > -600) show();
    };
    checkPosition();
    window.addEventListener("scroll", checkPosition, { passive: true });
    window.addEventListener("resize", checkPosition);

    if (!("IntersectionObserver" in window)) {
      return () => {
        window.removeEventListener("scroll", checkPosition);
        window.removeEventListener("resize", checkPosition);
      };
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          show();
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", checkPosition);
      window.removeEventListener("resize", checkPosition);
    };
  }, []);

  // never leave the skeleton up forever if TikTok is slow or blocked
  useEffect(() => {
    if (!near) return;
    const t = window.setTimeout(() => setReady(true), 12000);
    return () => window.clearTimeout(t);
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

        <div ref={box} className="relative w-full h-[500px] overflow-hidden rounded-2xl bg-[hsl(36,22%,92%)]">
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
          {near && (
            <iframe
              src={EMBED_SRC}
              title="PashieB on TikTok"
              scrolling="no"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; gyroscope; encrypted-media; picture-in-picture; fullscreen"
              onLoad={() => setReady(true)}
              className="absolute inset-0 z-10 w-full h-full border-0"
            />
          )}
        </div>
      </div>
    </section>
  );
}

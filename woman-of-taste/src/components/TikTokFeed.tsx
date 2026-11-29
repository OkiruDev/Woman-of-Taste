import { useEffect, useRef, useState } from "react";
import TikTokVideo, { tiktokProfileUrl } from "@/components/TikTokVideo";
import { TIKTOK_VIDEOS } from "@/data/tiktokVideos";

interface TikTokFeedProps {
  title?: string;
  subtitle?: string;
}

/**
 * PashieB's TikTok videos in a single scrollable row. Players are only mounted when the section is about
 * to scroll into view, and each card opens its own video on TikTok.
 */
export default function TikTokFeed({
  title = "Discover on TikTok",
  subtitle = "Restaurants, hidden gems and experiences featured by @pashieb_the_wot  -  watch, save, and plan your next outing.",
}: TikTokFeedProps) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let shown = false;
    const show = () => {
      if (shown) return;
      shown = true;
      setNear(true);
    };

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

  return (
    <section className="pt-4 pb-10 md:pt-6 md:pb-12 px-3 sm:px-4 lg:px-5 bg-[hsl(38,35%,96%)]">
      <link rel="preconnect" href="https://www.tiktok.com" />
      <div className="max-w-[1680px] mx-auto">
        <div className="text-center mb-6 px-3">
          <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-[hsl(225,52%,20%)] mb-2">As Seen on TikTok</p>
          <h2 className="font-serif text-3xl md:text-4xl font-light text-[hsl(225,50%,22%)] mb-3">{title}</h2>
          <p className="font-sans text-sm text-[hsl(28,16%,34%)] max-w-2xl mx-auto leading-relaxed">{subtitle}</p>
        </div>

        <div ref={box} className="w-full">
          <div className="flex gap-3 sm:gap-4 overflow-x-auto pb-3 snap-x snap-mandatory">
            {TIKTOK_VIDEOS.map((video) => (
              <div key={video.id} className="shrink-0 w-[210px] sm:w-[240px] lg:w-[270px] snap-start">
                {near ? (
                  <TikTokVideo id={video.id} venue={video.venue} />
                ) : (
                  <div
                    aria-hidden="true"
                    className="rounded-2xl bg-gradient-to-b from-[hsl(36,22%,90%)] to-[hsl(36,22%,94%)] animate-pulse"
                    style={{ aspectRatio: "9 / 16" }}
                  />
                )}
              </div>
            ))}
          </div>
          <p className="text-center font-sans text-[11px] text-[hsl(28,16%,45%)] mt-1">Scroll sideways for more videos →</p>
          <div className="flex justify-center mt-5">
            <a
              href={tiktokProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="wot-cta wot-cta-navy"
            >
              Open TikTok ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

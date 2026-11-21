import { useEffect } from "react";

interface TikTokFeedProps {
  title?: string;
  subtitle?: string;
}

export default function TikTokFeed({
  title = "Discover on TikTok",
  subtitle = "Restaurants, hidden gems and experiences featured by @pashieb_the_wot  -  watch, save, and plan your next outing.",
}: TikTokFeedProps) {
  useEffect(() => {
    const existing = document.querySelector('script[src="https://www.tiktok.com/embed.js"]') as HTMLScriptElement | null;
    if (existing) {
      // @ts-expect-error TikTok embed global
      if (window.tiktokEmbed?.lib?.render) window.tiktokEmbed.lib.render();
      return;
    }
    const script = document.createElement("script");
    script.src = "https://www.tiktok.com/embed.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <section className="pt-4 pb-10 md:pt-6 md:pb-12 px-6 lg:px-12 bg-[hsl(38,35%,96%)]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-5">
          <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-[hsl(225,52%,20%)] mb-2">As Seen on TikTok</p>
          <h2 className="font-serif text-3xl md:text-4xl font-light text-[hsl(225,50%,22%)] mb-3">{title}</h2>
          <p className="font-sans text-sm text-[hsl(28,16%,34%)] max-w-2xl mx-auto leading-relaxed">{subtitle}</p>
        </div>

        <div className="flex justify-center">
          <blockquote
            className="tiktok-embed"
            cite="https://www.tiktok.com/@pashieb_the_wot"
            data-unique-id="pashieb_the_wot"
            data-embed-type="creator"
            style={{ maxWidth: 780, minWidth: 288, width: "100%" }}
          >
            <section>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.tiktok.com/@pashieb_the_wot?refer=embed"
                className="font-sans text-sm text-[hsl(225,50%,22%)]"
              >
                @pashieb_the_wot
              </a>
            </section>
          </blockquote>
        </div>

        <div className="text-center mt-8">
          <a
            href="https://www.tiktok.com/@pashieb_the_wot"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center font-sans text-[11px] font-semibold tracking-widest uppercase px-7 py-3 bg-[hsl(225,52%,20%)] text-white rounded-full hover:bg-[hsl(38,45%,45%)] transition-colors duration-200"
          >
            Follow on TikTok
          </a>
        </div>
      </div>
    </section>
  );
}

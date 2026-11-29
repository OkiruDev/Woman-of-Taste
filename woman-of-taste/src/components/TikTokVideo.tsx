interface TikTokVideoProps {
  id: string;
  venue?: string;
  className?: string;
  showDescription?: boolean;
}

const CHANNEL = "pashieb_the_wot";

export const tiktokPlayerUrl = (id: string, showDescription = false) =>
  `https://www.tiktok.com/player/v1/${id}?embed_from=oembed&music_info=0&description=${showDescription ? 1 : 0}&autoplay=0&muted=1`;
export const tiktokVideoUrl = (id: string) => `https://www.tiktok.com/@${CHANNEL}/video/${id}`;
export const tiktokProfileUrl = `https://www.tiktok.com/@${CHANNEL}`;

/** A single PashieB TikTok video with a direct link to that exact clip. */
export default function TikTokVideo({ id, venue, className = "", showDescription = false }: TikTokVideoProps) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-[hsl(36,22%,92%)] shadow-sm ${className}`} style={{ aspectRatio: "9 / 16" }}>
      <iframe
        src={tiktokPlayerUrl(id, showDescription)}
        title={venue ? `PashieB at ${venue} on TikTok` : "PashieB on TikTok"}
        scrolling="no"
        referrerPolicy="strict-origin-when-cross-origin"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="absolute inset-0 w-full h-full border-0"
      />
      {venue && (
        <span className="absolute top-2 left-2 z-10 max-w-[calc(100%-5rem)] truncate rounded-full bg-[hsl(225,50%,22%)]/85 px-2.5 py-1 font-sans text-[10px] font-semibold text-white">
          {venue}
        </span>
      )}
      <a
        href={tiktokVideoUrl(id)}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-2 right-2 z-10 rounded-full bg-[hsl(225,50%,22%)]/90 px-3 py-1.5 font-sans text-[10px] font-semibold tracking-wide text-white hover:bg-[hsl(225,50%,30%)] transition-colors"
        aria-label={`View ${venue ? `${venue} ` : ""}TikTok video on TikTok`}
      >
        View video ↗
      </a>
    </div>
  );
}

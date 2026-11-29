import { useState, type CSSProperties } from "react";
import PlacePlaceholder from "@/components/PlacePlaceholder";
import { webpUrl } from "@/lib/imageUrl";
import { resolvePhoto } from "@/lib/placeLinks";
import { standInFor } from "@/lib/standIn";

type PlaceLike = { slug: string; name?: string | null; category?: string | null; cuisine?: string | null; coverImage?: string | null };

/**
 * A place photo. If it is a stand-in (not a photo of the venue) it carries a small "Stand-in photo" tag.
 * If a real photo fails to load it falls back to a stand-in; if that fails too, to the branded placeholder.
 */
export default function CoverImage({ place, alt, style, tag = "top-right" }: { place: PlaceLike; alt: string; style?: CSSProperties; tag?: "top-right" | "bottom-right" }) {
  const [failed, setFailed] = useState(false);
  const photo = resolvePhoto(place);
  let src = webpUrl(photo.src) || photo.src;
  let standIn = photo.standIn;
  if (failed) {
    if (photo.standIn) return <PlacePlaceholder />;
    src = webpUrl(standInFor(place)) || standInFor(place);
    standIn = true;
  }
  return (
    <>
      <img src={src} alt={alt} style={style} loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(true)} />
      {standIn && (
        <span
          title="Not a photo of this place"
          style={{
            position: "absolute", zIndex: 3, [tag === "top-right" ? "top" : "bottom"]: 10, right: 10,
            background: "rgba(0,0,0,0.58)", color: "white", fontFamily: "Raleway, sans-serif", fontSize: "0.58rem", fontWeight: 700,
            letterSpacing: "0.1em", textTransform: "uppercase", padding: "3px 9px", borderRadius: 99, backdropFilter: "blur(3px)",
          }}
        >
          Stand-in photo
        </span>
      )}
    </>
  );
}

import { useState, type CSSProperties } from "react";
import PlacePlaceholder from "@/components/PlacePlaceholder";

/** A place photo that falls back to the branded placeholder if it is missing or fails to load. */
export default function CoverImage({ src, alt, style }: { src?: string | null; alt: string; style?: CSSProperties }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return <PlacePlaceholder />;
  return <img src={src} alt={alt} style={style} loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(true)} />;
}

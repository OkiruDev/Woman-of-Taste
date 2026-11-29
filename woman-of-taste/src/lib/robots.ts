import { useEffect } from "react";

/**
 * Tokenized and invitation-only pages should never be indexed. The static
 * shell defaults to index, follow, so set the crawler directive on mount and
 * restore it when the user leaves the route.
 */
export function useNoIndex() {
  useEffect(() => {
    let meta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "robots";
      document.head.appendChild(meta);
    }
    const previous = meta.content;
    meta.content = "noindex, nofollow";
    return () => {
      meta?.setAttribute("content", previous || "index, follow");
    };
  }, []);
}

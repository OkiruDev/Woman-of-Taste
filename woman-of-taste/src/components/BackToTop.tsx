import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/** Round "back to top" button, bottom left (the Aura widget lives bottom right). Appears after one screen of scrolling. */
export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTop = () => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={goTop}
      aria-label="Back to top"
      title="Back to top"
      tabIndex={show ? 0 : -1}
      className={`fixed z-40 left-4 sm:left-6 bottom-[calc(var(--wot-bottom-ui)+16px)] lg:bottom-6 h-12 w-12 rounded-full flex items-center justify-center
        bg-[hsl(225,52%,18%)] text-[hsl(38,58%,70%)] border border-[hsl(38,58%,54%)]/50
        shadow-[0_6px_18px_-4px_rgba(15,23,60,0.45)] transition-all duration-300
        hover:-translate-y-0.5 hover:bg-[hsl(38,58%,54%)] hover:text-[hsl(225,52%,14%)]
        focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(38,58%,54%)]
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"}`}
    >
      <ArrowUp size={18} strokeWidth={2} />
    </button>
  );
}

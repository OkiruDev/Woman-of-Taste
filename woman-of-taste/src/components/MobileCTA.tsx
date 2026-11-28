import { ReactNode, useEffect } from "react";
import { Link } from "wouter";

type Props = {
  label: string;
  icon?: ReactNode;
  /** Internal path, external URL or in-page anchor such as "#booking". */
  href: string;
  external?: boolean;
};

/**
 * One main action per page, pinned just above the bottom tab bar on phones so the thumb reaches it
 * without stretching. Hidden from lg upwards, where the page's own button is in view.
 */
export default function MobileCTA({ label, icon, href, external }: Props) {
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--wot-cta-h", "68px");
    return () => {
      root.style.removeProperty("--wot-cta-h");
    };
  }, []);

  const cls =
    "wot-cta wot-cta-gold w-full";

  const onAnchor = (e: React.MouseEvent) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className="lg:hidden fixed left-0 right-0 z-40 px-4 pt-2 pb-2.5 bg-gradient-to-t from-[hsl(40,25%,96%)] via-[hsl(40,25%,96%)]/90 to-transparent pointer-events-none"
      style={{ bottom: "var(--wot-nav-h)" }}
    >
      <div className="pointer-events-auto">
        {external ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{icon}{label}</a>
        ) : href.startsWith("#") ? (
          <a href={href} onClick={onAnchor} className={cls}>{icon}{label}</a>
        ) : (
          <Link href={href} className={cls}>{icon}{label}</Link>
        )}
      </div>
    </div>
  );
}

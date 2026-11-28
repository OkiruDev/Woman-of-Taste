import { Link, useLocation } from "wouter";
import { Compass, CalendarDays, Sparkles, Briefcase, Menu, X } from "lucide-react";
import { useMobileMenu } from "@/lib/menuStore";

const tabs = [
  { label: "Explore", href: "/explore", Icon: Compass, match: ["/explore", "/restaurants"] },
  { label: "What's On", href: "/whats-on", Icon: CalendarDays, match: ["/whats-on", "/events"] },
  { label: "Experiences", href: "/experiences", Icon: Sparkles, match: ["/experiences"] },
  { label: "Services", href: "/services", Icon: Briefcase, match: ["/services"] },
];

/**
 * Phone and tablet tab bar. The main destinations sit at the bottom of the screen, inside the thumb's
 * natural reach, each with an icon and a label and a 64px touch target. "More" opens the full menu.
 */
export default function BottomNav() {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useMobileMenu();

  const base = "relative flex flex-1 flex-col items-center justify-center gap-1 min-h-[64px] font-sans text-[10px] font-semibold tracking-wide transition-colors";

  return (
    <nav
      aria-label="Main"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-[hsl(35,15%,84%)] bg-[hsl(40,25%,97%)]/95 backdrop-blur-md"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)", boxShadow: "0 -8px 24px -16px rgba(28,20,12,0.25)" }}
    >
      <div className="flex items-stretch max-w-xl mx-auto">
        {tabs.map(({ label, href, Icon, match }) => {
          const active = !menuOpen && match.some((m) => location === m || location.startsWith(m + "/"));
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              aria-current={active ? "page" : undefined}
              className={`${base} ${active ? "text-[hsl(225,52%,20%)]" : "text-[hsl(28,14%,42%)] active:text-[hsl(225,52%,20%)]"}`}
            >
              {active && <span className="absolute top-0 h-[3px] w-9 rounded-b-full bg-[hsl(38,58%,54%)]" />}
              <Icon size={22} strokeWidth={active ? 2.2 : 1.7} />
              <span>{label}</span>
            </Link>
          );
        })}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "More: open menu"}
          className={`${base} ${menuOpen ? "text-[hsl(225,52%,20%)]" : "text-[hsl(28,14%,42%)]"}`}
        >
          {menuOpen && <span className="absolute top-0 h-[3px] w-9 rounded-b-full bg-[hsl(38,58%,54%)]" />}
          {menuOpen ? <X size={22} strokeWidth={2.2} /> : <Menu size={22} strokeWidth={1.7} />}
          <span>{menuOpen ? "Close" : "More"}</span>
        </button>
      </div>
    </nav>
  );
}

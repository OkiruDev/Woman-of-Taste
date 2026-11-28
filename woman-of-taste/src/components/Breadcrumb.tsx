import { Link, useLocation } from "wouter";
import { ChevronRight, Home, ArrowLeft } from "lucide-react";
import { experienceCategories } from "@/data/experiences";

// Labels for single-level pages and for the section a detail page belongs to.
const routeLabels: Record<string, string> = {
  about: "About",
  explore: "Explore",
  restaurants: "Explore",
  journal: "Journal",
  blog: "Journal",
  events: "Events",
  "whats-on": "What's On",
  experiences: "Experiences",
  services: "Services",
  partnerships: "Partnerships",
  contact: "Contact",
  profile: "Profile",
  bookings: "Booking",
  refund: "Refund",
  ticket: "Ticket",
  johannesburg: "Johannesburg",
  "cape-town": "Cape Town",
  pretoria: "Pretoria",
};

// Where a detail page's "parent" lives. restaurants and blog reuse the Explore and Journal pages.
const sectionHome: Record<string, string> = {
  explore: "/explore",
  restaurants: "/explore",
  journal: "/journal",
  blog: "/journal",
  events: "/events",
  experiences: "/experiences",
  services: "/services",
};

// Segments that are only action words or tokens in the URL, never a page of their own.
const hiddenSegments = new Set(["approve", "decline", "setup", "attendees"]);

type Crumb = { label: string; href: string };

const titleCase = (s: string) => s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

export function buildCrumbs(location: string, currentLabel?: string): Crumb[] {
  const segments = location.split("/").filter(Boolean);
  if (segments.length === 0) return [];
  const crumbs: Crumb[] = [{ label: "Home", href: "/" }];
  const first = segments[0];

  if (segments.length === 1) {
    crumbs.push({ label: currentLabel || routeLabels[first] || titleCase(first), href: location });
    return crumbs;
  }

  // Provider page: Home > Experiences > Category > current page
  if (first === "experiences" && segments.length === 3) {
    const cat = experienceCategories.find((c) => c.slug === segments[1]);
    crumbs.push({ label: "Experiences", href: "/experiences" });
    crumbs.push({ label: cat?.title ?? titleCase(segments[1]), href: `/experiences/${segments[1]}` });
    crumbs.push({ label: currentLabel || titleCase(segments[2]), href: location });
    return crumbs;
  }

  // Detail page: Home > Section > current page
  if (sectionHome[first]) {
    crumbs.push({ label: routeLabels[first], href: sectionHome[first] });
  } else {
    crumbs.push({ label: routeLabels[first] || titleCase(first), href: "/" + first });
  }
  const rest = segments.slice(1).filter((s) => !hiddenSegments.has(s));
  const last = rest[rest.length - 1];
  const fallback = routeLabels[last] || titleCase(last ?? first);
  crumbs.push({ label: currentLabel || fallback, href: location });
  return crumbs;
}

/**
 * Always-visible strip under the navbar on every page except Home.
 * It carries the trail (Home > Section > Page) and one clear way back to the parent page.
 */
export default function Breadcrumb({ currentLabel }: { currentLabel?: string }) {
  const [location] = useLocation();
  const crumbs = buildCrumbs(location, currentLabel);
  if (crumbs.length === 0) return null;

  const parent = crumbs[crumbs.length - 2];

  return (
    <div
      className="fixed left-0 right-0 z-40 border-b top-16 lg:top-20"
      style={{
        background: "hsla(40,25%,97%,0.94)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        borderColor: "hsl(35,15%,88%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-[40px] sm:h-[34px] flex items-center justify-between gap-4 font-sans text-[12px] sm:text-[11px]">
        <Link href={parent.href}>
          <span
            className="inline-flex items-center gap-1.5 min-h-[44px] -my-1 pr-3 font-semibold tracking-wide cursor-pointer whitespace-nowrap transition-colors text-[hsl(225,50%,28%)] hover:text-[hsl(38,58%,40%)]"
            aria-label={`Back to ${parent.label}`}
          >
            <ArrowLeft size={14} /> Back to {parent.label}
          </span>
        </Link>

        <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-1.5 min-w-0">
          {crumbs.map((crumb, i) => {
            const isLast = i === crumbs.length - 1;
            return (
              <span key={crumb.href + i} className={`flex items-center gap-1.5 ${isLast ? "min-w-0" : ""}`}>
                {i === 0 && <Home size={11} style={{ color: "hsl(38,45%,52%)" }} />}
                {isLast ? (
                  <span aria-current="page" className="truncate max-w-[34ch] text-[hsl(28,18%,35%)]">
                    {crumb.label}
                  </span>
                ) : (
                  <>
                    <Link href={crumb.href}>
                      <span className="cursor-pointer transition-colors hover:underline text-[hsl(225,50%,32%)]">
                        {crumb.label}
                      </span>
                    </Link>
                    <ChevronRight size={11} style={{ color: "hsl(35,15%,70%)" }} />
                  </>
                )}
              </span>
            );
          })}
        </nav>

        <span className="sm:hidden truncate text-[hsl(28,18%,35%)] min-w-0">{crumbs[crumbs.length - 1].label}</span>
      </div>
    </div>
  );
}

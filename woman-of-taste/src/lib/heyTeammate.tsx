import React from "react";
import { ExternalLink } from "lucide-react";
import trackedLinks from "@/data/trackedLinks.json";

/**
 * Every mention of Hey Teammate on the site links here, with UTM parameters so traffic and
 * leads can be attributed (for example for commission). One place to change the destination
 * or the parameters.
 */
export const HEY_TEAMMATE_BASE = "https://platform.dinexp.club/hospitality";

const UTM = {
  utm_source: "womanoftaste",
  utm_medium: "affiliate",
  utm_campaign: "hey-teammate-referral",
};

/** `placement` says which mention was clicked, e.g. "services-plan-heading", so each can be compared. */
export function heyTeammateUrl(placement: string): string {
  // A tracked link generated in BizBrain, keyed by placement, is used exactly as written. Until BizBrain supplies
  // one, the default parameters below keep the traffic attributable.
  const fromBizBrain = (trackedLinks as Record<string, string>)[placement];
  if (fromBizBrain) return fromBizBrain;
  const url = new URL(HEY_TEAMMATE_BASE);
  Object.entries(UTM).forEach(([k, v]) => url.searchParams.set(k, v));
  url.searchParams.set("utm_content", placement);
  return url.toString();
}

type Tracker = { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] };

function track(placement: string, href: string) {
  try {
    const w = window as unknown as Tracker;
    if (typeof w.gtag === "function") {
      w.gtag("event", "hey_teammate_click", { placement, link_url: href });
    } else if (Array.isArray(w.dataLayer)) {
      w.dataLayer.push({ event: "hey_teammate_click", placement, link_url: href });
    }
  } catch {
    /* tracking must never block the click */
  }
}

export function HeyTeammateLink({
  placement,
  children = "Hey Teammate",
  className = "",
  tone = "light",
}: {
  placement: string;
  children?: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
}) {
  const href = heyTeammateUrl(placement);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer sponsored"
      onClick={() => track(placement, href)}
      className={`${tone === "dark" ? "wot-link-dark" : "wot-link"} inline-flex items-baseline gap-1 ${className}`}
    >
      {children}
      <ExternalLink size={12} className="self-center shrink-0" aria-hidden="true" />
    </a>
  );
}

/** Turns every "Hey Teammate" in a plain string into a tracked link. */
export function linkifyHeyTeammate(text: string, placement: string, tone: "light" | "dark" = "light"): React.ReactNode {
  const parts = text.split("Hey Teammate");
  if (parts.length === 1) return text;
  return parts.flatMap((part, i) =>
    i < parts.length - 1
      ? [<React.Fragment key={`t${i}`}>{part}</React.Fragment>, <HeyTeammateLink key={`l${i}`} placement={placement} tone={tone} />]
      : [<React.Fragment key={`t${i}`}>{part}</React.Fragment>]
  );
}

/** Short, URL-safe label for a FAQ question, used as the placement. */
export function slugPlacement(prefix: string, label: string): string {
  return `${prefix}-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40)}`;
}

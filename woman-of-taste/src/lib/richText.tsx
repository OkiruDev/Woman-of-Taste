import React from "react";
import { Link } from "wouter";
import { ExternalLink } from "lucide-react";
import { linkifyHeyTeammate } from "@/lib/heyTeammate";

/**
 * Renders plain copy with two kinds of links:
 *   [label](/path)  internal link (or https:// external link)
 *   Hey Teammate    tracked affiliate link (see heyTeammate.tsx)
 */
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export function renderRich(text: string, placement: string, tone: "light" | "dark" = "light"): React.ReactNode {
  const out: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  LINK.lastIndex = 0;
  while ((m = LINK.exec(text)) !== null) {
    if (m.index > last) out.push(<React.Fragment key={`p${last}`}>{linkifyHeyTeammate(text.slice(last, m.index), placement, tone)}</React.Fragment>);
    const cls = tone === "dark" ? "wot-link-dark" : "wot-link";
    if (m[2].startsWith("/")) {
      out.push(<Link key={`l${m.index}`} href={m[2]} className={cls}>{m[1]}</Link>);
    } else {
      out.push(<a key={`l${m.index}`} href={m[2]} target="_blank" rel="noopener noreferrer" className={`${cls} inline-flex items-baseline gap-1`}>{m[1]}<ExternalLink size={12} className="self-center shrink-0" aria-hidden="true" /></a>);
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(<React.Fragment key={`p${last}`}>{linkifyHeyTeammate(text.slice(last), placement, tone)}</React.Fragment>);
  return out.length === 1 ? out[0] : out;
}

/** Plain text for structured data: drops the link markup. */
export function stripRich(text: string): string {
  return text.replace(LINK, "$1");
}

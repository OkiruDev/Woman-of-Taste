import React from "react";
import { Link } from "wouter";
import { linkifyHeyTeammate } from "@/lib/heyTeammate";

/**
 * Renders plain copy with two kinds of links:
 *   [label](/path)  internal link (or https:// external link)
 *   Hey Teammate    tracked affiliate link (see heyTeammate.tsx)
 */
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export function renderRich(text: string, placement: string): React.ReactNode {
  const out: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  LINK.lastIndex = 0;
  while ((m = LINK.exec(text)) !== null) {
    if (m.index > last) out.push(<React.Fragment key={`p${last}`}>{linkifyHeyTeammate(text.slice(last, m.index), placement)}</React.Fragment>);
    const cls = "font-semibold text-[hsl(225,52%,20%)] underline decoration-[#C08050] decoration-1 underline-offset-[3px] hover:decoration-2";
    if (m[2].startsWith("/")) {
      out.push(<Link key={`l${m.index}`} href={m[2]} className={cls}>{m[1]}</Link>);
    } else {
      out.push(<a key={`l${m.index}`} href={m[2]} target="_blank" rel="noopener noreferrer" className={cls}>{m[1]}</a>);
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(<React.Fragment key={`p${last}`}>{linkifyHeyTeammate(text.slice(last), placement)}</React.Fragment>);
  return out.length === 1 ? out[0] : out;
}

/** Plain text for structured data: drops the link markup. */
export function stripRich(text: string): string {
  return text.replace(LINK, "$1");
}

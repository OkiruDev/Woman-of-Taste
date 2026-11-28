/**
 * One label system for who is behind an event.
 *  - gold  "WOT Hosted": Woman of Taste runs and hosts it.
 *  - clear "WOT Pick":   an external event we recommend but do not host.
 */
export default function EventTypePill({ hosted, className = "" }: { hosted: boolean; className?: string }) {
  const base = "inline-flex items-center whitespace-nowrap font-sans text-[10px] font-semibold tracking-[0.15em] uppercase px-3 py-1 rounded-full";
  return hosted ? (
    <span className={`${base} bg-[hsl(38,58%,54%)] text-[hsl(225,52%,14%)] border border-[hsl(38,58%,54%)] ${className}`}>WOT Hosted</span>
  ) : (
    <span className={`${base} bg-white/15 text-white border border-white/30 backdrop-blur-sm ${className}`}>WOT Pick</span>
  );
}

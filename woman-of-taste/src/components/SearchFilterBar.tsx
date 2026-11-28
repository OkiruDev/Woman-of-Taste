import { Search, X } from "lucide-react";

export type FilterChip = { id: string; label: string };

type Props = {
  query: string;
  onQuery: (v: string) => void;
  chips: FilterChip[];
  active: string;
  onActive: (id: string) => void;
  placeholder: string;
  resultCount: number;
  resultNoun: string;
  /** accessible name for the chip group */
  chipsLabel?: string;
};

/**
 * Search box plus one-tap chips named after what people actually search for ("date night", "team building").
 * The chips scroll sideways on a phone so they stay in thumb reach, and wrap on a desktop.
 */
export default function SearchFilterBar({ query, onQuery, chips, active, onActive, placeholder, resultCount, resultNoun, chipsLabel = "Popular searches" }: Props) {
  return (
    <div className="max-w-[1200px] mx-auto px-6 pt-6">
      <div className="relative">
        <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-[hsl(28,16%,45%)] pointer-events-none" />
        <input
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          className="w-full min-h-[52px] rounded-full border border-[hsl(36,16%,84%)] bg-white pl-12 pr-12 font-sans text-[16px] text-[hsl(225,52%,20%)] placeholder:text-[hsl(28,12%,55%)] shadow-[0_10px_24px_-16px_rgba(28,20,12,0.35)] focus:outline-none focus:border-[hsl(38,58%,54%)] focus:ring-2 focus:ring-[hsl(38,58%,54%)]/30"
        />
        {query && (
          <button type="button" onClick={() => onQuery("")} aria-label="Clear search" className="absolute right-2 top-1/2 -translate-y-1/2 h-11 w-11 flex items-center justify-center rounded-full text-[hsl(28,16%,40%)] hover:bg-[hsl(40,20%,92%)]">
            <X size={18} />
          </button>
        )}
      </div>

      <div role="group" aria-label={chipsLabel} className="mt-4 -mx-6 px-6 flex gap-2 overflow-x-auto sm:flex-wrap sm:overflow-visible snap-x scroll-pl-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {chips.map((c) => {
          const on = active === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => onActive(c.id)}
              aria-pressed={on}
              className={`snap-start shrink-0 min-h-[44px] px-5 rounded-full border font-sans text-[13px] font-semibold whitespace-nowrap transition-all duration-200 ${
                on
                  ? "bg-[hsl(225,52%,20%)] border-[hsl(225,52%,20%)] text-white shadow-[0_8px_18px_-10px_rgba(15,23,60,0.7)]"
                  : "bg-white border-[hsl(36,16%,84%)] text-[hsl(225,52%,24%)] hover:border-[hsl(38,58%,54%)] hover:-translate-y-0.5"
              }`}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <p className="mt-4 font-sans text-xs text-[hsl(28,16%,38%)]" aria-live="polite">
        {resultCount} {resultNoun}
        {resultCount === 1 ? "" : "s"}
        {(query || active !== "all") && (
          <button
            type="button"
            onClick={() => {
              onQuery("");
              onActive("all");
            }}
            className="wot-link ml-3 min-h-[44px]"
          >
            Clear filters
          </button>
        )}
      </p>
    </div>
  );
}

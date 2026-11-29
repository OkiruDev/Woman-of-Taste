/** Shown when a place has no photo yet: the brand emblem on navy, instead of a blank box or a stock photo of somewhere else. */
export default function PlacePlaceholder() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
        background: "linear-gradient(135deg, hsl(225,52%,16%), hsl(225,45%,28%))",
      }}
    >
      <img src="/wot-logo.webp" alt="" style={{ width: 110, opacity: 0.25 }} />
    </div>
  );
}

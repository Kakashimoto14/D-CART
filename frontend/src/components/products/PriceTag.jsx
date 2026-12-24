const SIZES = {
  sm: "px-2 py-1 text-xl",
  md: "px-2.5 py-1.5 text-2xl",
  lg: "px-3.5 py-2.5 text-5xl"
};

/** The yellow shelf label: peso amount large, centavos raised, unit beside it. */
export function PriceTag({ price, unit, size = "md", className = "" }) {
  const [pesos, centavos] = Number(price || 0).toFixed(2).split(".");

  return (
    <span className={`inline-flex items-baseline gap-1.5 rounded bg-tag text-ink ${SIZES[size]} ${className}`}>
      <span className="price">
        <span className="mr-px align-[0.2em] text-[0.7em]">₱</span>
        {Number(pesos).toLocaleString("en-PH")}
        {centavos !== "00" ? <span className="ml-px align-[0.45em] text-[0.5em]">{centavos}</span> : null}
      </span>
      {unit ? <span className="text-xs font-semibold leading-none">/ {unit}</span> : null}
    </span>
  );
}

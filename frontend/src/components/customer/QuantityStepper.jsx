import { Minus, Plus } from "lucide-react";

export function QuantityStepper({
  value,
  min = 1,
  max,
  disabled = false,
  compact = false,
  onDecrease,
  onIncrease,
  label = "",
  className = ""
}) {
  const containerClass = compact ? "h-10 rounded-xl" : "h-12 rounded-xl";
  const buttonClass = compact ? "h-9 w-9" : "h-11 w-11";

  return (
    <div
      className={`inline-flex items-center justify-between border border-ink bg-white ${containerClass} ${className}`}
    >
      <button
        type="button"
        onClick={onDecrease}
        disabled={disabled || value <= min}
        className={`inline-flex items-center justify-center rounded-lg text-ink transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 ${buttonClass}`}
        aria-label={label ? `Remove one ${label}` : "Decrease quantity"}
      >
        <Minus className="h-4 w-4" />
      </button>
      <span className="min-w-7 text-center tabular-nums text-sm font-semibold text-slate-900">{value}</span>
      <button
        type="button"
        onClick={onIncrease}
        disabled={disabled || (typeof max === "number" && value >= max)}
        className={`inline-flex items-center justify-center rounded-lg text-ink transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 ${buttonClass}`}
        aria-label={label ? `Add one more ${label}` : "Increase quantity"}
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}

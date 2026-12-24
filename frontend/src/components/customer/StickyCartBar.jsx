import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { currency } from "../../utils/format";

export function StickyCartBar({ itemCount, subtotal }) {
  if (!itemCount) {
    return null;
  }

  return (
    <Link
      to="/cart"
      className="fixed inset-x-3 bottom-[calc(4.25rem+env(safe-area-inset-bottom,0px))] z-40 flex min-h-14 items-center justify-between rounded-2xl bg-ink px-4 text-white shadow-lift sm:left-auto sm:right-6 sm:w-80 lg:bottom-6"
    >
      <span className="flex items-center gap-3">
        <span className="rounded bg-tag px-2 py-0.5 text-sm font-bold tabular-nums text-ink">{itemCount}</span>
        <span className="price text-2xl">{currency(subtotal)}</span>
      </span>
      <span className="inline-flex items-center gap-2 text-sm font-bold">
        View basket <ArrowRight className="h-4 w-4" />
      </span>
    </Link>
  );
}

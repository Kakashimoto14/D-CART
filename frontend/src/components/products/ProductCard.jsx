import { Plus } from "lucide-react";
import { QuantityStepper } from "../customer/QuantityStepper.jsx";
import { isAgeRestricted } from "../../utils/productText.js";
import { PriceTag } from "./PriceTag.jsx";
import { ProductImage } from "./ProductImage.jsx";

export function ProductCard({
  product,
  quantity = 0,
  onAddToCart,
  onIncrease,
  onDecrease,
  onOpen,
  busy,
  readonly = false
}) {
  const stock = Number(product.stock || 0);
  const isOutOfStock = stock <= 0;

  const picture = (
    <>
      <ProductImage
        product={product}
        className={`h-full w-full transition-transform duration-200 ease-out group-hover:-translate-y-1 ${isOutOfStock ? "opacity-40 grayscale" : ""}`}
      />
      <span className="absolute left-2 top-2 flex flex-col items-start gap-1">
        {isOutOfStock ? (
          <span className="rounded bg-ink px-2 py-1 text-xs font-semibold text-white">Out of stock</span>
        ) : stock <= 5 ? (
          <span className="rounded bg-brand-500 px-2 py-1 text-xs font-bold text-ink">Only {stock} left</span>
        ) : null}
        {isAgeRestricted(product) ? (
          <span className="rounded bg-ink px-2 py-1 text-xs font-semibold text-white">18+</span>
        ) : null}
      </span>
    </>
  );

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-ink">
      {onOpen ? (
        <button
          type="button"
          onClick={onOpen}
          aria-label={`See details for ${product.name}`}
          className="relative block h-36 w-full px-3 pt-3 -outline-offset-4 sm:h-44"
        >
          {picture}
        </button>
      ) : (
        <div className="relative h-36 px-3 pt-3 sm:h-44">{picture}</div>
      )}
      <div className="flex flex-1 flex-col gap-3 border-t-4 border-slate-200 p-3 transition-colors group-hover:border-ink">
        <h3 className="line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-ink">{product.name}</h3>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
          <PriceTag price={product.price} unit={product.unit || "pc"} size="sm" />
          {readonly ? (
            <span className="text-right text-xs font-semibold leading-4 text-slate-600">
              <span className="block">View only</span>
              <span className="block">{stock} in stock</span>
            </span>
          ) : quantity > 0 ? (
            <QuantityStepper
              value={quantity}
              min={0}
              max={stock}
              onDecrease={onDecrease}
              onIncrease={onIncrease}
              disabled={busy}
              compact
              className="max-sm:w-full"
              label={product.name}
            />
          ) : (
            <button
              type="button"
              onClick={onAddToCart}
              disabled={busy || isOutOfStock}
              aria-label={`Add ${product.name} to basket`}
              className="btn-primary h-10 gap-1 px-3 py-0 max-sm:w-full"
            >
              <Plus className="h-4 w-4" strokeWidth={3} />
              Add
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

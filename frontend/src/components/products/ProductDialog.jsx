import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { QuantityStepper } from "../customer/QuantityStepper.jsx";
import { getShopperDescription, isAgeRestricted } from "../../utils/productText.js";
import { PriceTag } from "./PriceTag.jsx";
import { ProductImage } from "./ProductImage.jsx";

export function ProductDialog({ product, quantity, busy, error, onAdd, onDecrease, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return undefined;
    dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      dialog.close();
    };
  }, []);

  const stock = Number(product.stock || 0);
  const description = getShopperDescription(product.description);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="product-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => event.target === dialogRef.current && onClose()}
      className="m-auto w-[min(92vw,760px)] max-w-none overflow-hidden rounded-3xl bg-white p-0 text-ink backdrop:bg-ink/70"
    >
      <div className="grid max-h-[88dvh] overflow-y-auto sm:grid-cols-2">
        <div className="bg-cream p-6 sm:p-8">
          <ProductImage product={product} className="mx-auto h-48 w-full sm:h-72" />
        </div>
        <div className="flex flex-col p-6 sm:p-8">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-ink hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
          <p className="pr-10 text-sm font-semibold text-slate-600">{product.category?.name || "Grocery"}</p>
          <h2 id="product-dialog-title" className="display mt-2 text-3xl">{product.name}</h2>
          {description ? <p className="mt-3 leading-7 text-slate-700">{description}</p> : null}
          {isAgeRestricted(product) ? (
            <p className="mt-3 text-sm font-semibold text-slate-700">For buyers 18 and older.</p>
          ) : null}
          <div className="mt-6">
            <PriceTag price={product.price} unit={product.unit || "pc"} size="lg" />
          </div>
          <p className="mt-3 text-sm text-slate-600">{stock > 0 ? `${stock} in stock` : "Out of stock right now"}</p>
          {error ? <p role="alert" className="mt-3 text-sm font-medium text-rose-700">{error}</p> : null}
          <div className="mt-6 sm:mt-auto sm:pt-6">
            {quantity > 0 ? (
              <div className="flex items-center gap-4">
                <QuantityStepper
                  value={quantity}
                  min={0}
                  max={stock}
                  disabled={busy}
                  onDecrease={onDecrease}
                  onIncrease={onAdd}
                  label={product.name}
                />
                <span className="text-sm font-semibold text-slate-700">in your basket</span>
              </div>
            ) : (
              <button type="button" onClick={onAdd} disabled={busy || stock <= 0} className="btn-primary w-full">
                Add to basket
              </button>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}

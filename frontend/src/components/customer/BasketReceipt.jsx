import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { useCustomer } from "../../hooks/useCustomer.js";
import { currency } from "../../utils/format.js";

const VISIBLE_LINES = 5;

/** The live basket, printed as a till receipt. */
export function BasketReceipt() {
  const { cart, cartCount, cartSubtotal } = useCustomer();
  const reduceMotion = useReducedMotion();
  const lines = cart.items.slice(0, VISIBLE_LINES);
  const hiddenCount = cart.items.length - lines.length;

  return (
    <section aria-label="Your basket" className="w-full">
      <div className="bg-white px-5 pb-4 pt-5 text-ink">
        <div className="flex items-baseline justify-between border-b-2 border-dashed border-slate-300 pb-3">
          <h2 className="display text-2xl">Your basket</h2>
          <span className="text-sm font-semibold tabular-nums text-slate-700">
            {cartCount} {cartCount === 1 ? "item" : "items"}
          </span>
        </div>

        <ul className="min-h-[10.5rem] py-2 text-sm">
          {lines.length === 0 ? (
            <li className="pt-3 leading-6 text-slate-700">
              Tap anything on the shelf and it prints here. No account needed until you check out.
            </li>
          ) : null}
          <AnimatePresence initial={false}>
            {lines.map((item) => (
              <motion.li
                key={item.productId}
                initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="overflow-hidden"
              >
                <span className="flex items-baseline gap-2 py-1">
                  <span className="w-6 shrink-0 font-bold tabular-nums">{item.quantity}x</span>
                  <span className="min-w-0 flex-1 truncate">{item.product.name}</span>
                  <span className="font-semibold tabular-nums">
                    {currency(Number(item.product.price) * item.quantity)}
                  </span>
                </span>
              </motion.li>
            ))}
          </AnimatePresence>
          {hiddenCount > 0 ? (
            <li className="py-1 text-slate-700">
              and {hiddenCount} more {hiddenCount === 1 ? "product" : "products"}
            </li>
          ) : null}
        </ul>

        <div className="flex items-end justify-between border-t-2 border-dashed border-slate-300 pt-3">
          <span className="text-sm font-semibold">Total before delivery</span>
          <span className="price text-4xl" aria-live="polite">{currency(cartSubtotal)}</span>
        </div>
        <Link to={cartCount ? "/cart" : "/products"} className="btn-primary mt-4 w-full">
          {cartCount ? "Review and check out" : "Browse all products"}
        </Link>
      </div>
      <div className="receipt-edge" aria-hidden="true" />
    </section>
  );
}

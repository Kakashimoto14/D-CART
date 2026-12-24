import { AlertCircle, ShoppingCart } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CartItemRow } from "../components/cart/CartItemRow";
import { EmptyState } from "../components/common/EmptyState";
import { LoadingState } from "../components/common/LoadingState";
import { useCustomer } from "../hooks/useCustomer.js";
import { currency } from "../utils/format";

export function CartPage() {
  const { cart, clearCart, isCartReady, isGuest, removeCartItem, updateCartItem } = useCustomer();
  const [error, setError] = useState("");
  const [isMutating, setIsMutating] = useState(false);
  const unavailableItems = useMemo(
    () => cart?.items?.filter((item) => Number(item.product.stock || 0) < Number(item.quantity || 0)) || [],
    [cart?.items]
  );

  const applyMutation = async (action) => {
    setIsMutating(true);
    setError("");

    try {
      await action();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Your basket did not update. Please try again.");
    } finally {
      setIsMutating(false);
    }
  };

  if (!isCartReady) {
    return <LoadingState label="Loading your basket..." />;
  }

  if (!cart || cart.items.length === 0) {
    return (
      <EmptyState
        title="Your basket is empty"
        description="Add a few groceries and they will show up here."
        action={
          <Link to="/products" className="btn-primary">
            Browse products
          </Link>
        }
      />
    );
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[1.45fr_0.75fr]">
      <div className="space-y-4">
        <div>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="display text-4xl text-ink sm:text-5xl">Your basket</h1>
            </div>
            <button
              type="button"
              onClick={() => applyMutation(() => clearCart())}
              className="min-h-11 self-start text-sm font-semibold text-rose-700 underline md:self-auto"
            >
              Empty basket
            </button>
          </div>
        </div>

        {unavailableItems.length ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
              <p>
                Some items now exceed available stock. Please adjust them before continuing to checkout.
              </p>
            </div>
          </div>
        ) : null}

        {error ? <p className="text-sm font-medium text-rose-600">{error}</p> : null}

        <div className="space-y-3">
          {cart.items.map((item) => (
            <CartItemRow
              key={item.productId}
              item={item}
              busy={isMutating}
              onQuantityChange={(productId, quantity) =>
                applyMutation(() =>
                  quantity <= 0 ? removeCartItem(productId) : updateCartItem(productId, quantity)
                )
              }
              onRemove={(productId) => applyMutation(() => removeCartItem(productId))}
            />
          ))}
        </div>
      </div>

      <aside className="space-y-4">
        <div className="panel h-fit px-6 py-6">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
              <ShoppingCart className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-ink">Order total</h2>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-900">{currency(cart.subtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span>Delivery</span>
              <span className="font-semibold text-slate-900">Calculated at checkout</span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-base font-semibold text-slate-900">
              <span>Total so far</span>
              <span>{currency(cart.subtotal)}</span>
            </div>
          </div>

          {isGuest ? (
            <p className="mt-6 text-sm leading-6 text-slate-700">
              Next you sign in or create an account. Your basket comes with you.
            </p>
          ) : null}
          <Link
            to="/checkout"
            className={`btn-primary mt-6 w-full ${unavailableItems.length ? "pointer-events-none opacity-60" : ""}`}
          >
            Proceed to checkout
          </Link>
          <Link to="/products" className="btn-secondary mt-3 w-full">
            Continue shopping
          </Link>
        </div>
      </aside>
    </section>
  );
}

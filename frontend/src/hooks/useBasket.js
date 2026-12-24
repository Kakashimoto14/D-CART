import { useCallback, useMemo, useState } from "react";
import { getApiErrorMessage } from "../utils/apiError.js";
import { useCustomer } from "./useCustomer.js";

/** Add and remove actions for product cards, with the quantity already in the basket. */
export function useBasket() {
  const { addToCart, cart, removeCartItem, updateCartItem } = useCustomer();
  const [busyProductId, setBusyProductId] = useState(null);
  const [error, setError] = useState("");

  const quantities = useMemo(
    () => new Map(cart.items.map((item) => [item.productId, Number(item.quantity || 0)])),
    [cart.items]
  );

  const run = useCallback(async (productId, action) => {
    setBusyProductId(productId);
    setError("");
    try {
      await action();
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "Your basket did not update. Please try again."));
    } finally {
      setBusyProductId(null);
    }
  }, []);

  const add = (product) => run(product.id, () => addToCart(product));
  const decrease = (product) => {
    const quantity = quantities.get(product.id) || 0;
    return run(product.id, () =>
      quantity <= 1 ? removeCartItem(product.id) : updateCartItem(product.id, quantity - 1)
    );
  };

  const getCardProps = (product) => ({
    product,
    quantity: quantities.get(product.id) || 0,
    busy: busyProductId === product.id,
    onAddToCart: () => add(product),
    onIncrease: () => add(product),
    onDecrease: () => decrease(product)
  });

  return { add, decrease, error, getCardProps };
}

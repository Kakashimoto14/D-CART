const GUEST_CART_KEY = "dcart_guest_cart";
const MAX_LINES = 100;

const isValidLine = (line) =>
  Number.isInteger(line?.productId) &&
  line.productId > 0 &&
  Number.isInteger(line.quantity) &&
  line.quantity > 0 &&
  typeof line.product?.name === "string";

/** Reads the basket a visitor built before signing in. Damaged storage reads as empty. */
export const readGuestCart = () => {
  try {
    const lines = JSON.parse(window.localStorage.getItem(GUEST_CART_KEY) || "[]");
    return Array.isArray(lines) ? lines.filter(isValidLine).slice(0, MAX_LINES) : [];
  } catch {
    return [];
  }
};

export const writeGuestCart = (lines) => {
  try {
    if (lines.length) {
      window.localStorage.setItem(GUEST_CART_KEY, JSON.stringify(lines.slice(0, MAX_LINES)));
    } else {
      window.localStorage.removeItem(GUEST_CART_KEY);
    }
  } catch {
    // Storage can be full or blocked. The basket still works until the page closes.
  }
};

let mergeInFlight = null;

/**
 * Moves the visitor basket into the account cart, one line at a time because
 * the API validates stock per line. Lines that are out of stock are dropped and
 * counted. Lines that fail for any other reason stay stored for the next try.
 */
export const mergeGuestCart = (addItem) => {
  if (mergeInFlight) return mergeInFlight;

  const lines = readGuestCart();
  if (!lines.length) return Promise.resolve({ moved: 0, dropped: 0 });

  mergeInFlight = (async () => {
    const remaining = [...lines];
    let moved = 0;
    let dropped = 0;

    for (const line of lines) {
      try {
        await addItem({ productId: line.productId, quantity: line.quantity });
        moved += 1;
      } catch (error) {
        const status = error?.response?.status;
        if (status !== 400 && status !== 404) break;
        dropped += 1;
      }
      remaining.shift();
      writeGuestCart(remaining);
    }

    return { moved, dropped };
  })().finally(() => {
    mergeInFlight = null;
  });

  return mergeInFlight;
};

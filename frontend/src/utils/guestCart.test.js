import { mergeGuestCart, readGuestCart, writeGuestCart } from "./guestCart.js";

const line = (productId, quantity = 1) => ({ productId, quantity, product: { id: productId, name: `Item ${productId}` } });

describe("guest cart", () => {
  beforeEach(() => window.localStorage.clear());

  it("ignores damaged storage and invalid lines", () => {
    window.localStorage.setItem("dcart_guest_cart", "{not json");
    expect(readGuestCart()).toEqual([]);
    writeGuestCart([line(1), { productId: 2, quantity: -4, product: { name: "Bad" } }]);
    expect(readGuestCart()).toEqual([line(1)]);
  });

  it("moves every line once, even when called twice at the same time", async () => {
    writeGuestCart([line(1, 2), line(2)]);
    const addItem = vi.fn().mockResolvedValue({});
    const [first, second] = await Promise.all([mergeGuestCart(addItem), mergeGuestCart(addItem)]);
    expect(first).toEqual({ moved: 2, dropped: 0 });
    expect(second).toBe(first);
    expect(addItem).toHaveBeenCalledTimes(2);
    expect(readGuestCart()).toEqual([]);
  });

  it("drops lines the store refuses and keeps the rest when the connection fails", async () => {
    writeGuestCart([line(1), line(2), line(3)]);
    const addItem = vi
      .fn()
      .mockRejectedValueOnce({ response: { status: 400 } })
      .mockRejectedValueOnce(new Error("Network Error"));
    expect(await mergeGuestCart(addItem)).toEqual({ moved: 0, dropped: 1 });
    expect(readGuestCart()).toEqual([line(2), line(3)]);
  });
});

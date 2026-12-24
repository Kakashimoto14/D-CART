import { getShopperDescription, splitProductName } from "./productText.js";

describe("product text", () => {
  it("removes staff notes from descriptions", () => {
    expect(
      getShopperDescription("Aromatic rice. Wholesale-ready item: add wholesale_price fields when the schema supports it.")
    ).toBe("Aromatic rice.");
    expect(getShopperDescription(null)).toBe("");
  });

  it("splits the size from the name", () => {
    expect(splitProductName("Piattos Cheese 85g")).toEqual({ title: "Piattos Cheese", size: "85g" });
    expect(splitProductName("Regular Rice per Kilo")).toEqual({ title: "Regular Rice", size: "" });
  });
});

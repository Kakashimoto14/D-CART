const SIZE_PATTERN = /\b\d+(?:\.\d+)?\s?(?:kg|g|ml|l)\b|\b\d+\s?(?:s|pulls|rolls|boxes|bottles)\b/i;
const CONTAINER_WORDS = /\b(?:per kilo|sack|sachet|pack|jar refill|case|bottled)\b/gi;

/** Splits "Piattos Cheese 85g" into the words and the size printed on a pack. */
export const splitProductName = (name = "") => {
  const size = name.match(SIZE_PATTERN)?.[0] || "";
  const title = name
    .replace(SIZE_PATTERN, "")
    .replace(CONTAINER_WORDS, "")
    .replace(/\s+/g, " ")
    .trim();

  return { title: title || name, size };
};

/** Stock notes for staff are stored inside some descriptions. Shoppers should not see them. */
export const getShopperDescription = (description) =>
  String(description || "")
    .replace(/\s*(?:Wholesale-ready item|Age-restricted item):.*$/is, "")
    .trim();

export const isWholesale = (product) =>
  Boolean(product.description?.toLowerCase().includes("wholesale-ready")) ||
  ["sack", "case", "box"].includes(String(product.unit || "").toLowerCase());

export const isBulkUnit = (product) =>
  ["sack", "case"].includes(String(product.unit || "").toLowerCase());

export const isAgeRestricted = (product) =>
  product.category?.name === "Alcoholic Beverages" ||
  Boolean(product.description?.toLowerCase().includes("age-restricted"));

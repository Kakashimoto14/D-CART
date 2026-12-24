import { useCallback, useEffect, useState } from "react";
import { categoryApi } from "../api/categoryApi.js";
import { productApi } from "../api/productApi.js";
import { getApiErrorMessage } from "../utils/apiError.js";

const FRESH_FOR_MS = 30_000;
const SLOW_AFTER_MS = 4_000;

let cached = null;
let inFlight = null;

const fetchCatalog = () => {
  if (inFlight) return inFlight;

  inFlight = Promise.all([productApi.list(), categoryApi.list()])
    .then(([{ products }, categories]) => ({
      products: products || [],
      categories: categories.filter((category) => category.isActive !== false),
      isSample: false
    }))
    .catch(async (error) => {
      if (!__SAMPLE_CATALOG__) throw error;
      const { default: sample } = await import("../preview/sampleCatalog.json");
      return { ...sample, isSample: true };
    })
    .then((catalog) => {
      cached = { catalog, at: Date.now() };
      return catalog;
    })
    .finally(() => {
      inFlight = null;
    });

  return inFlight;
};

/**
 * Products and categories for the storefront. Pages share one copy, so moving
 * between them is instant, and stock is checked again once it is 30 seconds old.
 */
export function useCatalog() {
  const [catalog, setCatalog] = useState(cached?.catalog || null);
  const [error, setError] = useState("");
  const [isSlow, setIsSlow] = useState(false);

  const load = useCallback(async () => {
    setError("");
    setIsSlow(false);
    const slowTimer = window.setTimeout(() => setIsSlow(true), SLOW_AFTER_MS);

    try {
      setCatalog(await fetchCatalog());
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "The product list did not load."));
    } finally {
      window.clearTimeout(slowTimer);
      setIsSlow(false);
    }
  }, []);

  useEffect(() => {
    if (!cached || Date.now() - cached.at > FRESH_FOR_MS) load();
  }, [load]);

  return {
    products: catalog?.products || [],
    categories: catalog?.categories || [],
    isSample: Boolean(catalog?.isSample),
    isLoading: !catalog && !error,
    isSlow: isSlow && !catalog,
    error: catalog ? "" : error,
    retry: load
  };
}

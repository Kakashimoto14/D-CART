import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { EmptyState } from "../components/common/EmptyState";
import { CatalogStatus } from "../components/customer/CatalogStatus.jsx";
import { ProductCard } from "../components/products/ProductCard";
import { ProductDialog } from "../components/products/ProductDialog.jsx";
import { useBasket } from "../hooks/useBasket.js";
import { useCatalog } from "../hooks/useCatalog.js";
import { useDebouncedValue } from "../hooks/useDebouncedValue.js";

const PAGE_SIZE = 40;

const SORTS = {
  stock: { label: "Most in stock", compare: (a, b) => Number(b.stock || 0) - Number(a.stock || 0) },
  price: { label: "Lowest price", compare: (a, b) => Number(a.price) - Number(b.price) },
  "price-desc": { label: "Highest price", compare: (a, b) => Number(b.price) - Number(a.price) },
  name: { label: "Name, A to Z", compare: (a, b) => a.name.localeCompare(b.name) }
};

const outOfStockLast = (a, b) => Number(Number(a.stock) <= 0) - Number(Number(b.stock) <= 0);

export function ProductsPage() {
  const catalog = useCatalog();
  const { products, categories } = catalog;
  const { add, decrease, error, getCardProps } = useBasket();
  const [searchParams, setSearchParams] = useSearchParams();
  const [openId, setOpenId] = useState(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const query = searchParams.get("q") || "";
  const category = searchParams.get("category") || "";
  const sort = SORTS[searchParams.get("sort")] ? searchParams.get("sort") : "stock";
  const [searchTerm, setSearchTerm] = useState(query);
  const debouncedSearch = useDebouncedValue(searchTerm, 180);

  const setParam = (name, value) =>
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value) next.set(name, value);
        else next.delete(name);
        return next;
      },
      { replace: true }
    );

  // The address bar follows the search box, so a search can be shared or refreshed.
  useEffect(() => {
    if (debouncedSearch.trim() !== query) setParam("q", debouncedSearch.trim());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  useEffect(() => setVisibleCount(PAGE_SIZE), [query, category, sort]);

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);

    return products
      .filter((product) => {
        const text = `${product.name} ${product.category?.name || ""}`.toLowerCase();
        return words.every((word) => text.includes(word)) && (!category || product.category?.name === category);
      })
      .sort((a, b) => outOfStockLast(a, b) || SORTS[sort].compare(a, b));
  }, [category, products, query, sort]);

  const clearFilters = () => {
    setSearchTerm("");
    setSearchParams({}, { replace: true });
  };

  const openProduct = products.find((product) => product.id === openId);
  const isReady = !catalog.isLoading && !catalog.error;

  const categoryButton = (name, label, count) => (
    <button
      key={label}
      type="button"
      aria-pressed={category === name}
      onClick={() => setParam("category", name)}
      className={`flex min-h-11 shrink-0 items-center justify-between gap-3 rounded-xl px-3.5 text-left text-sm font-semibold transition-colors ${
        category === name ? "bg-ink text-white" : "border border-slate-300 bg-white text-ink hover:border-ink lg:border-transparent lg:bg-transparent"
      }`}
    >
      {label}
      <span className={`hidden tabular-nums lg:inline ${category === name ? "text-slate-300" : "text-slate-600"}`}>{count}</span>
    </button>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-8">
      <aside className="min-w-0">
        <div
          role="group"
          aria-label="Categories"
          className="scroll-row -mx-4 flex gap-2 overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:sticky lg:top-24 lg:mx-0 lg:max-h-[calc(100dvh-7rem)] lg:flex-col lg:gap-0.5 lg:overflow-y-auto lg:px-0"
        >
          {categoryButton("", "Everything", products.length)}
          {categories.map((item) => categoryButton(item.name, item.name, item.productCount))}
        </div>
      </aside>

      <section className="min-w-0">
        <h1 className="display text-4xl text-ink sm:text-5xl">{category || "The whole store"}</h1>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <label className="relative block flex-1">
            <span className="sr-only">Search products</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-600" />
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search rice, noodles, soap..."
              className="field h-12 py-0 pl-12"
            />
          </label>
          <label className="block sm:w-48">
            <span className="sr-only">Sort products</span>
            <select value={sort} onChange={(event) => setParam("sort", event.target.value)} className="field h-12 py-0 font-semibold">
              {Object.entries(SORTS).map(([value, option]) => (
                <option key={value} value={value}>{option.label}</option>
              ))}
            </select>
          </label>
        </div>

        {error ? <p role="alert" className="mt-4 font-medium text-rose-700">{error}</p> : null}

        <div className="mt-6">
          {!isReady ? (
            <CatalogStatus catalog={catalog} cards={12} />
          ) : results.length === 0 ? (
            <EmptyState
              title={query ? `Nothing found for "${query}"` : "This aisle is empty right now"}
              description={query ? "Check the spelling, or try a shorter word such as rice or soap." : "Try another aisle."}
              action={
                <button type="button" onClick={clearFilters} className="btn-primary">
                  Show everything
                </button>
              }
            />
          ) : (
            <>
              <p role="status" className="mb-3 text-sm text-slate-700">
                {results.length} {results.length === 1 ? "product" : "products"}
              </p>
              <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
                {results.slice(0, visibleCount).map((product) => (
                  <li key={product.id}>
                    <ProductCard {...getCardProps(product)} onOpen={() => setOpenId(product.id)} />
                  </li>
                ))}
              </ul>
              {results.length > visibleCount ? (
                <button type="button" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)} className="btn-secondary mx-auto mt-8 flex">
                  Show {Math.min(PAGE_SIZE, results.length - visibleCount)} more
                </button>
              ) : null}
            </>
          )}
        </div>
      </section>

      {openProduct ? (
        <ProductDialog
          product={openProduct}
          quantity={getCardProps(openProduct).quantity}
          busy={getCardProps(openProduct).busy}
          error={error}
          onAdd={() => add(openProduct)}
          onDecrease={() => decrease(openProduct)}
          onClose={() => setOpenId(null)}
        />
      ) : null}
    </div>
  );
}

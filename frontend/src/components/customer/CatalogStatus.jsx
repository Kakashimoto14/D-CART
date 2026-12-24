import { ProductGridSkeleton } from "./ProductGridSkeleton.jsx";

/** Loading and failure states for pages that show products. */
export function CatalogStatus({ catalog, cards = 8 }) {
  if (catalog.error) {
    return (
      <div role="alert" className="panel px-6 py-12 text-center">
        <h2 className="display text-3xl text-ink">The shelves did not load</h2>
        <p className="mx-auto mt-3 max-w-md leading-7 text-slate-700">
          {catalog.error} Check your connection, then try again.
        </p>
        <button type="button" onClick={catalog.retry} className="btn-primary mt-6">
          Try again
        </button>
      </div>
    );
  }

  return (
    <div aria-busy="true">
      <p role="status" className="mb-4 min-h-6 text-sm font-medium text-slate-700">
        {catalog.isSlow ? "Still opening the store. The first visit in a while can take up to a minute." : ""}
      </p>
      <ProductGridSkeleton cards={cards} />
    </div>
  );
}

import { ArrowRight } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { BasketReceipt } from "../components/customer/BasketReceipt.jsx";
import { CatalogStatus } from "../components/customer/CatalogStatus.jsx";
import { DeliveryCheck } from "../components/customer/DeliveryCheck.jsx";
import { HeroShelf } from "../components/customer/HeroShelf.jsx";
import { OrderJourney } from "../components/customer/OrderJourney.jsx";
import { ProductCard } from "../components/products/ProductCard.jsx";
import { ProductDialog } from "../components/products/ProductDialog.jsx";
import { ProductImage } from "../components/products/ProductImage.jsx";
import { useBasket } from "../hooks/useBasket.js";
import { useCatalog } from "../hooks/useCatalog.js";
import { isBulkUnit } from "../utils/productText.js";

const BUDGET_LIMIT = 20;
const ROW_SIZE = 5;
const ALCOHOL = "Alcoholic Beverages";

const isInStock = (product) => Number(product.stock || 0) > 0;

/** At most one product per category, cheapest first, so the row stays varied. */
const pickBudget = (products) => {
  const seen = new Set();
  return products
    .filter((product) => isInStock(product) && Number(product.price) <= BUDGET_LIMIT)
    .sort((left, right) => Number(left.price) - Number(right.price))
    .filter((product) => {
      const category = product.category?.name;
      if (seen.has(category)) return false;
      seen.add(category);
      return true;
    })
    .slice(0, ROW_SIZE);
};

function ProductRow({ title, link, products, renderCard }) {
  if (products.length < 3) return null;

  return (
    <section>
      <div className="flex items-end justify-between gap-4">
        <h2 className="display text-3xl text-ink sm:text-4xl">{title}</h2>
        <Link to={link} className="inline-flex shrink-0 items-center gap-1.5 py-2 text-sm font-semibold text-ink hover:underline">
          See all <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <ul className="scroll-row -mx-4 mt-5 grid auto-cols-[10.75rem] grid-flow-col gap-3 overflow-x-auto px-4 sm:-mx-6 sm:auto-cols-[13rem] sm:px-6 lg:mx-0 lg:auto-cols-auto lg:grid-flow-row lg:grid-cols-5 lg:px-0">
        {products.map((product) => (
          <li key={product.id}>{renderCard(product)}</li>
        ))}
      </ul>
    </section>
  );
}

export function HomePage() {
  const catalog = useCatalog();
  const { products, categories } = catalog;
  const { add, decrease, error, getCardProps } = useBasket();
  const [openId, setOpenId] = useState(null);

  const budget = useMemo(() => pickBudget(products), [products]);
  const bulk = useMemo(
    () =>
      products
        .filter((product) => isInStock(product) && isBulkUnit(product) && product.category?.name !== ALCOHOL)
        .sort((left, right) => Number(left.price) - Number(right.price))
        .slice(0, ROW_SIZE),
    [products]
  );
  const aisles = useMemo(
    () =>
      categories
        .map((category) => ({
          ...category,
          sample: products.find((product) => product.category?.name === category.name)
        }))
        .filter((category) => category.sample)
        .sort((left, right) => Number(left.name === ALCOHOL) - Number(right.name === ALCOHOL)),
    [categories, products]
  );

  const openProduct = products.find((product) => product.id === openId);
  const renderCard = (product) => <ProductCard {...getCardProps(product)} onOpen={() => setOpenId(product.id)} />;
  const isReady = products.length > 0;

  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-7xl gap-x-10 gap-y-8 px-4 pb-10 pt-8 sm:px-6 md:grid-cols-[minmax(0,1fr)_17rem] lg:grid-cols-[minmax(0,1fr)_20rem] lg:px-8 lg:pb-12 lg:pt-10">
          <div className="flex min-w-0 flex-col justify-between gap-8">
            <div>
              <h1 className="display max-w-3xl text-[clamp(2.75rem,6.2vw,5.25rem)]">
                The grocery run, without the run.
              </h1>
              <p className="mt-4 max-w-xl text-lg leading-7 text-slate-200">
                Rice, ulam, merienda and everything under the sink. Decolores packs it and brings it to your door in Rodriguez, Rizal.
              </p>
            </div>
            {isReady ? (
              <HeroShelf products={products} getCardProps={getCardProps} />
            ) : (
              <div className="h-72 rounded-2xl bg-white/5" aria-hidden="true" />
            )}
          </div>
          <div className="self-start lg:pt-1">
            <BasketReceipt />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:space-y-20 lg:px-8 lg:py-16">
        {catalog.isSample ? (
          <p className="rounded-xl bg-tag px-4 py-3 text-sm font-semibold text-ink">
            Design preview with sample products. Sign-in and checkout work on the live site only.
          </p>
        ) : null}
        {error ? <p role="alert" className="font-medium text-rose-700">{error}</p> : null}

        {isReady ? (
          <>
            <section>
              <h2 className="display text-3xl text-ink sm:text-4xl">Pick an aisle</h2>
              <ul className="mt-5 grid grid-cols-2 overflow-hidden rounded-2xl border border-slate-300 bg-white md:grid-cols-3 lg:grid-cols-4">
                {aisles.map((aisle) => (
                  <li key={aisle.id} className="-mb-px -mr-px border-b border-r border-slate-300">
                    <Link
                      to={`/products?category=${encodeURIComponent(aisle.name)}`}
                      className="group flex h-full min-h-24 items-center gap-3 p-3 transition-colors hover:bg-tag sm:p-4"
                    >
                      <ProductImage product={aisle.sample} className="h-14 w-14 shrink-0 transition-transform duration-200 group-hover:-rotate-6 sm:h-20 sm:w-20" />
                      <span className="min-w-0">
                        <span className="block text-sm font-bold leading-5 text-ink sm:text-base">{aisle.name}</span>
                        <span className="mt-0.5 block text-sm text-slate-700">{aisle.productCount} products</span>
                      </span>
                    </Link>
                  </li>
                ))}
                <li className="-mb-px -mr-px border-b border-r border-slate-300">
                  <Link to="/products" className="flex h-full min-h-24 items-center justify-between gap-3 p-4 font-bold text-ink transition-colors hover:bg-tag">
                    The whole store <ArrowRight className="h-5 w-5 shrink-0" />
                  </Link>
                </li>
              </ul>
            </section>

            <ProductRow title={`Under ₱${BUDGET_LIMIT}`} link="/products?sort=price" products={budget} renderCard={renderCard} />
            <ProductRow title="By the sack" link="/products?category=Rice%20%26%20Grains" products={bulk} renderCard={renderCard} />
          </>
        ) : (
          <CatalogStatus catalog={catalog} />
        )}
      </div>

      <section className="bg-ink">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 py-16 sm:px-6 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:px-8 lg:py-20">
          <DeliveryCheck />
          <OrderJourney />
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
    </>
  );
}

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { PriceTag } from "../products/PriceTag.jsx";
import { ProductImage } from "../products/ProductImage.jsx";

const SHELF_SIZE = 6;

const SHELVES = [
  { label: "Everyday", categories: ["Noodles & Instant Food", "Canned Goods", "Condiments & Sauces", "Snacks / Chichirya", "Rice & Grains", "Personal Care"] },
  { label: "Merienda", categories: ["Snacks / Chichirya", "Beverages", "Candies & Sweets"] },
  { label: "Rice and ulam", categories: ["Rice & Grains", "Canned Goods", "Seasonings & Cooking Ingredients"] },
  { label: "Cleaning day", categories: ["Laundry & Cleaning", "Household Essentials"] }
];

/** Takes one product per category in turn, so a shelf always looks mixed. */
const fillShelf = (products, categories) => {
  const queues = categories.map((name) =>
    products.filter((product) => product.category?.name === name && Number(product.stock) > 0)
  );
  const picks = [];
  for (let round = 0; picks.length < SHELF_SIZE && queues.some((queue) => queue[round]); round += 1) {
    for (const queue of queues) {
      if (queue[round] && picks.length < SHELF_SIZE) picks.push(queue[round]);
    }
  }
  return picks;
};

export function HeroShelf({ products, getCardProps }) {
  const reduceMotion = useReducedMotion();
  const shelves = useMemo(() => {
    const filled = SHELVES.map((shelf) => ({ ...shelf, items: fillShelf(products, shelf.categories) })).filter(
      (shelf) => shelf.items.length >= 3
    );
    if (filled.length) return filled;
    return [{ label: "In stock now", items: products.filter((product) => Number(product.stock) > 0).slice(0, SHELF_SIZE) }];
  }, [products]);
  const [activeLabel, setActiveLabel] = useState(null);
  const shelf = shelves.find((item) => item.label === activeLabel) || shelves[0];

  if (!shelf.items.length) return null;

  return (
    <div>
      <div role="group" aria-label="Choose a shelf" className="scroll-row -mx-4 flex gap-1 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        {shelves.map((item) => (
          <button
            key={item.label}
            type="button"
            aria-pressed={item === shelf}
            onClick={() => setActiveLabel(item.label)}
            className={`min-h-11 shrink-0 rounded-xl px-3.5 text-sm font-semibold transition-colors ${
              item === shelf ? "bg-white text-ink" : "text-slate-200 hover:bg-white/10"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="scroll-row -mx-4 mt-4 snap-x overflow-x-auto px-4 md:mx-0 md:px-0">
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={shelf.label}
            initial={reduceMotion ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: -24 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="grid w-max min-w-full grid-cols-[repeat(6,8.25rem)] lg:w-full lg:grid-cols-6"
          >
            {shelf.items.map((product) => {
              const { quantity, busy, onAddToCart } = getCardProps(product);
              const isFull = quantity >= Number(product.stock);

              return (
                <li key={product.id} className="min-w-0 snap-start">
                  <button
                    type="button"
                    onClick={onAddToCart}
                    disabled={busy || isFull}
                    aria-label={`Add ${product.name} to basket${quantity ? `, ${quantity} in basket` : ""}`}
                    className="group relative block w-full -outline-offset-4"
                  >
                    <span className="absolute right-2 top-0 z-10 inline-flex h-8 min-w-8 items-center justify-center rounded-lg bg-brand-500 px-1.5 text-sm font-bold tabular-nums text-ink transition-transform group-hover:scale-110">
                      {quantity || <Plus className="h-4 w-4" strokeWidth={3} />}
                    </span>
                    <ProductImage
                      key={quantity}
                      product={product}
                      className={`relative -mb-3 block h-32 w-full transition-transform duration-150 ease-out group-hover:-translate-y-2 lg:h-36 ${quantity ? "shelf-pop" : ""}`}
                    />
                    <span className="relative block h-3 bg-slate-300" />
                    <span className="flex h-14 items-center justify-center bg-slate-100">
                      <PriceTag price={product.price} unit={product.unit} size="sm" />
                    </span>
                    <span className="block truncate px-1 pt-2 text-xs font-medium text-slate-300">{product.name}</span>
                  </button>
                </li>
              );
            })}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}

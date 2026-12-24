import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { BrandLogo } from "../brand/BrandLogo.jsx";
import { ProductArt } from "../products/ProductArt.jsx";

const SHELF = [
  { name: "Jasmine Rice 25kg Sack", unit: "sack", category: { name: "Rice & Grains" } },
  { name: "Tomato Sardines 155g", unit: "can", category: { name: "Canned Goods" } },
  { name: "Soy Sauce 1L", unit: "bottle", category: { name: "Condiments & Sauces" } },
  { name: "Prawn Crackers 60g", unit: "pack", category: { name: "Snacks / Chichirya" } }
];

/** Shared frame for the sign-in and account pages: form on one side, a store shelf on the other. */
export function AuthPanel({ headline, title, children }) {
  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-2">
      <section className="flex flex-col px-5 py-6 sm:px-10">
        <div className="flex items-center justify-between">
          <Link to="/home" aria-label="D'Cart home" className="text-ink">
            <BrandLogo imageClassName="h-10 w-auto" />
          </Link>
          <Link to="/products" className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-ink hover:underline">
            <ArrowLeft className="h-4 w-4" /> Back to the store
          </Link>
        </div>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <h1 className="display text-4xl text-ink sm:text-5xl">{title}</h1>
          <div className="mt-8">{children}</div>
        </div>
      </section>
      <aside className="hidden flex-col justify-between overflow-hidden bg-ink pt-16 text-white lg:flex">
        <p className="display max-w-xl px-12 text-[clamp(3rem,5vw,5rem)]">{headline}</p>
        <div className="mt-10" aria-hidden="true">
          <div className="-mb-3 grid grid-cols-4 px-8">
            {SHELF.map((product) => (
              <ProductArt key={product.name} product={product} className="relative w-full" />
            ))}
          </div>
          <div className="relative h-4 bg-slate-300" />
          <div className="h-20 bg-tag" />
        </div>
      </aside>
    </div>
  );
}

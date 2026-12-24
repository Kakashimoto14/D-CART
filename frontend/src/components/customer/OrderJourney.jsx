import { useState } from "react";
import { BrandLogo } from "../brand/BrandLogo.jsx";

const STEPS = [
  { name: "Placed", title: "You place the order", body: "Pay cash on delivery or with GCash, and pick same-day or a later slot." },
  { name: "Confirmed", title: "The store confirms it", body: "Your items are held in stock, so nobody else can buy them while we pack." },
  { name: "Packing", title: "A picker fills your bag", body: "If something runs out, the picker offers a substitute. You approve it or refuse it from your order page." },
  { name: "On the way", title: "A rider picks it up", body: "Your order page updates on its own and shows who is bringing your groceries." },
  { name: "Delivered", title: "Groceries at your door", body: "The receipt stays in your order history, ready to download." }
];

export function OrderJourney() {
  const [active, setActive] = useState(0);
  const step = STEPS[active];

  return (
    <div>
      <h2 className="display text-4xl text-white sm:text-5xl">Follow it to the door</h2>
      <div className="relative mt-10">
        <div className="absolute inset-x-[10%] top-[3.4rem] h-1 bg-white/20" aria-hidden="true">
          <div
            className="h-full origin-left bg-tag transition-transform duration-300 ease-out"
            style={{ transform: `scaleX(${active / (STEPS.length - 1)})` }}
          />
        </div>
        <div
          className="pointer-events-none absolute left-0 top-0 w-1/5 text-white transition-transform duration-300 ease-out"
          style={{ transform: `translateX(${active * 100}%)` }}
          aria-hidden="true"
        >
          <BrandLogo variant="icon" className="flex justify-center" imageClassName="h-11" />
        </div>
        <ol className="grid grid-cols-5">
          {STEPS.map((item, index) => (
            <li key={item.name}>
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-current={index === active ? "step" : undefined}
                className="flex w-full flex-col items-center gap-2 pt-12"
              >
                <span
                  className={`h-4 w-4 rounded-full border-4 border-ink transition-colors ${index <= active ? "bg-tag" : "bg-slate-500"}`}
                />
                <span className={`min-h-6 text-xs font-semibold sm:text-sm ${index === active ? "text-white" : "text-slate-300"}`}>
                  {item.name}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div aria-live="polite" className="mt-6 min-h-28 max-w-lg">
        <p className="text-xl font-bold text-white">{step.title}</p>
        <p className="mt-2 leading-7 text-slate-200">{step.body}</p>
      </div>
    </div>
  );
}

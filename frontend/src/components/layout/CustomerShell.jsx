import { ClipboardList, Home, LogOut, Search, ShoppingBasket, ShoppingCart, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { CustomerProvider } from "../../context/CustomerContext.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { useCustomer } from "../../hooks/useCustomer.js";
import { currency } from "../../utils/format.js";
import { BrandLogo } from "../brand/BrandLogo.jsx";
import { CustomerToastRegion } from "../customer/CustomerToastRegion.jsx";
import { StickyCartBar } from "../customer/StickyCartBar.jsx";

const mobileNavigation = [
  { to: "/home", label: "Home", icon: Home },
  { to: "/products", label: "Shop", icon: ShoppingBasket },
  { to: "/cart", label: "Basket", icon: ShoppingCart },
  { to: "/orders", label: "Orders", icon: ClipboardList },
  { to: "/account", label: "Account", icon: UserRound }
];

function HeaderSearch() {
  const navigate = useNavigate();
  const [term, setTerm] = useState("");

  return (
    <form
      role="search"
      className="relative hidden min-w-0 max-w-lg flex-1 md:block"
      onSubmit={(event) => {
        event.preventDefault();
        navigate(term.trim() ? `/products?q=${encodeURIComponent(term.trim())}` : "/products");
        setTerm("");
      }}
    >
      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-600" />
      <input
        type="search"
        value={term}
        onChange={(event) => setTerm(event.target.value)}
        aria-label="Search products"
        placeholder="Search rice, noodles, soap..."
        className="field h-11 py-0 pl-11"
      />
    </form>
  );
}

function CustomerLayout() {
  const location = useLocation();
  const { logout, user } = useAuth();
  const { activeOrder, cartCount, cartSubtotal, isGuest, toast } = useCustomer();
  const isHome = location.pathname === "/home";
  const isShop = location.pathname === "/products";
  const showStickyCart = cartCount > 0 && isShop;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[80] focus:rounded-xl focus:bg-white focus:px-4 focus:py-3">
        Skip to content
      </a>
      {/* The home receipt already shows each added item. */}
      <CustomerToastRegion toast={isHome && toast?.tone === "success" ? null : toast} />

      <header className="sticky top-0 z-30 border-b border-slate-300 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:gap-6 sm:px-6 lg:px-8">
          <Link to="/home" aria-label="D'Cart home" className="shrink-0 text-ink">
            <BrandLogo imageClassName="h-9 w-auto" />
          </Link>

          {isShop ? <div className="hidden flex-1 md:block" /> : <HeaderSearch />}

          <nav aria-label="Main" className="ml-auto hidden items-center gap-1 lg:flex">
            {[
              { to: "/products", label: "Shop" },
              { to: "/orders", label: "Orders" }
            ].map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors hover:bg-slate-100 ${
                    isActive ? "bg-slate-100 text-ink" : "text-slate-700"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            {isGuest ? (
              <Link to="/login" state={{ from: location.pathname }} className="rounded-xl px-3 py-2.5 text-sm font-semibold text-ink hover:bg-slate-100">
                Sign in
              </Link>
            ) : (
              <>
                <Link to="/account" className="hidden max-w-40 truncate rounded-xl px-3 py-2.5 text-sm font-semibold text-ink hover:bg-slate-100 lg:block">
                  {user?.name?.split(" ")[0] || "Account"}
                </Link>
                <button
                  type="button"
                  onClick={() => logout()}
                  aria-label="Sign out"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </>
            )}
            <Link
              to="/cart"
              aria-label={`Basket, ${cartCount} ${cartCount === 1 ? "item" : "items"}, ${currency(cartSubtotal)}`}
              className="hidden h-11 items-center gap-2.5 rounded-xl bg-ink px-3.5 text-sm font-bold tabular-nums text-white transition-colors hover:bg-slate-700 sm:inline-flex"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="rounded bg-tag px-1.5 text-ink">{cartCount}</span>
              <span className="hidden xl:inline">{currency(cartSubtotal)}</span>
            </Link>
          </div>
        </div>
      </header>

      {activeOrder && !location.pathname.startsWith("/orders/") ? (
        <Link to={`/orders/${activeOrder.id}`} className="bg-tag px-4 py-2.5 text-center text-sm font-semibold text-ink hover:underline">
          Order #{activeOrder.id} is {activeOrder.status.replaceAll("_", " ").toLowerCase()}. Track it
        </Link>
      ) : null}

      <main
        id="main"
        className={`w-full flex-1 ${isHome ? "" : "mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pt-8"}`}
      >
        <Outlet />
      </main>

      <footer className="border-t border-slate-300 bg-white pb-24 lg:pb-0">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8">
          <div>
            <BrandLogo className="text-ink" imageClassName="h-9 w-auto" />
            <p className="mt-3 max-w-sm text-sm leading-6 text-slate-700">
              Online ordering and delivery for Decolores Grocery Store in Rodriguez, Rizal.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-ink">
            <Link to="/products" className="py-2 hover:underline">All products</Link>
            <Link to="/orders" className="py-2 hover:underline">Track an order</Link>
            {isGuest ? <Link to="/register" className="py-2 hover:underline">Create an account</Link> : null}
            {isGuest ? <Link to="/login" className="py-2 hover:underline">Staff sign-in</Link> : null}
          </nav>
        </div>
      </footer>

      {showStickyCart ? <StickyCartBar itemCount={cartCount} subtotal={cartSubtotal} /> : null}

      <nav
        aria-label="Quick links"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-300 bg-white px-2 pb-[env(safe-area-inset-bottom,0px)] lg:hidden"
      >
        <div className="mx-auto grid max-w-xl grid-cols-5">
          {mobileNavigation.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `relative flex min-h-14 flex-col items-center justify-center gap-1 border-t-2 text-xs font-semibold ${
                  isActive ? "border-brand-500 text-ink" : "border-transparent text-slate-600"
                }`
              }
            >
              <Icon className="h-5 w-5" />
              {label}
              {to === "/cart" && cartCount ? (
                <span className="absolute left-1/2 top-1 ml-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded bg-tag px-1 text-xs font-bold tabular-nums text-ink">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              ) : null}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}

export function CustomerShell() {
  return (
    <CustomerProvider>
      <CustomerLayout />
    </CustomerProvider>
  );
}

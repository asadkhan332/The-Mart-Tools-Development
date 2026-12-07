import Link from "next/link";
import CartCount from "@/components/CartCount";

/**
 * Simple store header for the cart, checkout and confirmation pages.
 * Once the Catalog thread's SiteHeader is on main these pages can use it instead.
 */
export default function ShopHeader() {
  return (
    <header className="sticky top-0 z-10 bg-primary">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
        <Link href="/" className="font-heading text-xl font-semibold text-white">
          The Mart Tools
        </Link>
        <Link
          href="/cart"
          aria-label="Cart"
          className="relative flex h-11 w-11 items-center justify-center rounded-full text-white"
        >
          <svg
            aria-hidden="true"
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="9" cy="20" r="1.5" />
            <circle cx="18" cy="20" r="1.5" />
            <path d="M3 4h2l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.7a1.5 1.5 0 0 0 1.5-1.1L21 8H6.2" />
          </svg>
          <CartCount />
        </Link>
      </div>
    </header>
  );
}

import Link from "next/link";
import CartCount from "@/components/CartCount";

/** Green store header with the store name and a cart link with the item count. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 bg-primary">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between pl-4 pr-2">
        <Link
          href="/"
          className="font-heading text-xl font-bold text-white no-underline"
        >
          The Mart Tools
        </Link>
        <Link
          href="/cart"
          aria-label="Cart"
          className="flex h-12 w-12 items-center justify-center text-white"
        >
          {/* The badge is placed against the icon, not the whole tap area. */}
          <span className="relative flex">
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
              <path d="M2 3h3l2.6 12.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.5L22 7H6" />
            </svg>
            <CartCount />
          </span>
        </Link>
      </div>
    </header>
  );
}

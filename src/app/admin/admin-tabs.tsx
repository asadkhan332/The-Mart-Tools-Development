"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { signOut } from "./login/actions";

const tabs = [
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/products", label: "Products" },
];

function TabsNav({ pathname }: { pathname: string | null }) {
  return (
    <nav aria-label="Admin sections" className="flex gap-2 px-4 pb-3">
      {tabs.map((tab) => {
        const active = pathname?.startsWith(tab.href) ?? false;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-11 flex-1 items-center justify-center rounded-lg font-semibold ${
              active ? "bg-white text-primary" : "bg-white/15 text-white"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
      <form action={signOut}>
        <button
          type="submit"
          className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-white underline"
        >
          Sign out
        </button>
      </form>
    </nav>
  );
}

function ActiveTabs() {
  const pathname = usePathname();
  if (pathname === "/admin/login") return null;
  return <TabsNav pathname={pathname} />;
}

/** Orders / Products tabs. The active tab is filled in once the URL is known. */
export function AdminTabs() {
  return (
    <Suspense fallback={null}>
      <ActiveTabs />
    </Suspense>
  );
}

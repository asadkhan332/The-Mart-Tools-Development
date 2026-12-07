"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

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
    </nav>
  );
}

function ActiveTabs() {
  return <TabsNav pathname={usePathname()} />;
}

/** Orders / Products tabs. The active tab is filled in once the URL is known. */
export function AdminTabs() {
  return (
    <Suspense fallback={<TabsNav pathname={null} />}>
      <ActiveTabs />
    </Suspense>
  );
}

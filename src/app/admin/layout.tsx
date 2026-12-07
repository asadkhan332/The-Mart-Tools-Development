import type { Metadata } from "next";
import Link from "next/link";
import { AdminTabs } from "./admin-tabs";

export const metadata: Metadata = {
  title: "Admin · The Mart Tools",
  // Keep the admin pages out of search engines. This is not protection:
  // the admin panel has no login yet (see the PR notes).
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="flex flex-1 flex-col">
      <header className="bg-primary">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
          <p className="font-heading text-xl font-semibold text-white">
            The Mart Tools <span className="font-normal text-white/80">Admin</span>
          </p>
          <Link href="/" className="text-sm font-medium text-white underline">
            View shop
          </Link>
        </div>
        <div className="mx-auto max-w-3xl">
          <AdminTabs />
        </div>
      </header>
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6">{children}</main>
    </div>
  );
}

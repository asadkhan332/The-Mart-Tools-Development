import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

export default function ProductNotFound() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-start gap-4 px-4 py-10">
        <h1 className="text-2xl font-semibold">Product not found</h1>
        <p>This product may have been removed or the link is wrong.</p>
        <Link
          href="/"
          className="flex h-12 items-center rounded-xl bg-primary px-5 font-semibold text-white no-underline"
        >
          See all products
        </Link>
      </main>
    </>
  );
}

import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";
import { ProductImage } from "@/components/ProductImage";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-[14px] bg-white shadow-[0_1px_3px_rgba(43,43,43,0.08)]">
      <Link
        href={`/products/${product.id}`}
        className="flex flex-1 flex-col text-foreground no-underline"
      >
        <ProductImage src={product.image_url} alt={product.name} />
        <div className="flex flex-col gap-1.5 px-3 pt-3">
          <h2 className="line-clamp-2 min-h-[2.8em] font-sans text-[15px] font-medium leading-[1.4] text-foreground">
            {product.name}
          </h2>
          <span className="font-heading text-lg font-semibold text-accent">
            {formatPrice(product.price_pkr)}
          </span>
        </div>
      </Link>
      <div className="px-3 pb-3 pt-2.5">
        <AddToCartButton productId={product.id} />
      </div>
    </article>
  );
}

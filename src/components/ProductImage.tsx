/**
 * Square product image. Shows the photo when the product has one, otherwise a
 * labelled placeholder (the sample products have no photos yet).
 */
export function ProductImage({
  src,
  alt,
  large = false,
}: {
  src: string | null;
  alt: string;
  large?: boolean;
}) {
  if (src) {
    return (
      // A plain <img> so any image URL the admin saves works without extra config.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        className="aspect-square w-full bg-[#EFE9DF] object-cover"
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`${alt} (photo coming soon)`}
      className="flex aspect-square w-full flex-col items-center justify-center gap-2 bg-[#EFE9DF] text-[#5A5A5A]"
    >
      <svg
        width={large ? 56 : 36}
        height={large ? 56 : 36}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={large ? 1.4 : 1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <circle cx="9" cy="10" r="2" />
        <path d="M21 17l-5-5-9 8" />
      </svg>
      <span className={`font-medium ${large ? "text-sm" : "text-xs"}`}>
        Product photo
      </span>
    </div>
  );
}

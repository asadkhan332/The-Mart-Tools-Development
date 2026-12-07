/** Small square product picture, or a labelled placeholder until real photos are added. */
export default function ProductThumb({ src, alt }: { src: string | null; alt: string }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} className="h-20 w-20 shrink-0 rounded-lg object-cover" />;
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-primary/10 px-1 text-center text-[11px] leading-tight text-primary"
    >
      Product photo
    </div>
  );
}

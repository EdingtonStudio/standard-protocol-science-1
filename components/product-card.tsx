import Link from "next/link";
import Image from "next/image";
import { type Product, formatUSD } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const variant =
    product.variants.find((v) => v.id === product.defaultVariantId) ??
    product.variants[0];

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group frame block bg-panel/40 transition-colors hover:bg-panel"
    >
      {/* spec header */}
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="mono text-[0.62rem] tracking-[0.22em] text-bone-faint">
          {product.protocol}
        </span>
        <span className="mono text-[0.62rem] tracking-[0.22em] text-bone-faint">
          {product.batch}
        </span>
      </div>

      {/* image */}
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={product.image}
          alt={`${product.compound} packaging`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className={`transition-transform duration-500 group-hover:scale-[1.03] ${
            product.imageFit === "contain" ? "object-contain p-8" : "object-cover"
          }`}
        />
        <span className="stamp absolute left-3 top-3 bg-ink/70">
          RESEARCH USE ONLY
        </span>
      </div>

      {/* meta */}
      <div className="flex items-end justify-between border-t border-line px-4 py-4">
        <div>
          <h3 className="font-display text-2xl text-bone">{product.compound}</h3>
          <p className="mono mt-1 text-[0.7rem] text-bone-dim">
            {variant.label} · ≥99% HPLC
          </p>
        </div>
        <div className="text-right">
          <p className="mono text-base text-bone">{formatUSD(variant.price)}</p>
          <p className="mono text-[0.62rem] text-od-bright">
            VIEW PROTOCOL →
          </p>
        </div>
      </div>
    </Link>
  );
}

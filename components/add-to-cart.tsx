"use client";

import { useMemo, useState } from "react";
import { type Product, formatUSD } from "@/lib/products";

export function AddToCart({ product }: { product: Product }) {
  const [variantId, setVariantId] = useState(product.defaultVariantId);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const variant = useMemo(
    () => product.variants.find((v) => v.id === variantId) ?? product.variants[0],
    [product.variants, variantId]
  );

  const savings = Math.round(
    ((variant.marketPrice - variant.price) / variant.marketPrice) * 100
  );

  function handleAdd() {
    if (!variant.inStock) return;
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  }

  return (
    <div className="mt-8">
      {/* price */}
      <div className="flex items-baseline gap-4">
        <span className="font-display text-5xl text-bone">
          {formatUSD(variant.price)}
        </span>
        <span className="mono text-sm text-bone-faint line-through">
          {formatUSD(variant.marketPrice)}
        </span>
        <span className="stamp">{savings}% BELOW MARKET</span>
      </div>

      {/* variant selector */}
      <fieldset className="mt-8">
        <legend className="kicker text-bone-faint">SELECT QUANTITY / MASS</legend>
        <div className="mt-3 grid grid-cols-3 gap-px border border-line bg-line">
          {product.variants.map((v) => {
            const active = v.id === variantId;
            return (
              <button
                key={v.id}
                type="button"
                disabled={!v.inStock}
                onClick={() => setVariantId(v.id)}
                className={`mono px-3 py-4 text-sm transition-colors disabled:cursor-not-allowed ${
                  active
                    ? "bg-od text-bone"
                    : "bg-ink text-bone-dim hover:bg-panel disabled:text-bone-faint disabled:hover:bg-ink"
                }`}
              >
                <span className="block text-base tracking-[0.1em]">{v.label}</span>
                <span className="mt-1 block text-[0.6rem] tracking-[0.18em]">
                  {v.inStock ? formatUSD(v.price) : "DEPLETED"}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* qty + add */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <div className="flex items-center border border-line-strong">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="mono px-4 py-3 text-bone-dim transition-colors hover:text-bone"
          >
            −
          </button>
          <span className="mono w-10 text-center text-bone">
            {qty.toString().padStart(2, "0")}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQty((q) => Math.min(99, q + 1))}
            className="mono px-4 py-3 text-bone-dim transition-colors hover:text-bone"
          >
            +
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          disabled={!variant.inStock}
          className="btn btn-solid flex-1"
        >
          {!variant.inStock
            ? "Depleted"
            : added
              ? "✓ Added to cart"
              : `Add to cart — ${formatUSD(variant.price * qty)}`}
        </button>
      </div>

      <p className="mono mt-4 text-[0.66rem] leading-relaxed tracking-[0.06em] text-bone-faint">
        For research use only. Not for human consumption. By ordering you confirm
        you are a qualified researcher operating in a controlled setting.
      </p>
    </div>
  );
}

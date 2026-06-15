import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { products, getProduct } from "@/lib/products";
import { AddToCart } from "@/components/add-to-cart";
import { Accordion } from "@/components/accordion";
import { ProductCard } from "@/components/product-card";
import { ComplianceBand } from "@/components/compliance-band";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Compound not found" };
  return {
    title: `${product.compound} — ${product.protocol}`,
    description: product.summary,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = products.filter((p) => p.slug !== product.slug);

  return (
    <>
      {/* breadcrumb */}
      <div className="border-b border-line">
        <div className="mx-auto max-w-[1320px] px-5 py-3 md:px-8">
          <nav className="mono flex items-center gap-2 text-[0.66rem] tracking-[0.2em] text-bone-faint">
            <Link href="/" className="hover:text-bone">HOME</Link>
            <span>/</span>
            <Link href="/#catalog" className="hover:text-bone">CATALOG</Link>
            <span>/</span>
            <span className="text-od-bright">{product.compound}</span>
          </nav>
        </div>
      </div>

      {/* main */}
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-2">
        {/* gallery */}
        <div>
          <div className="frame bg-panel/30 p-3">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={product.image}
                alt={`${product.compound} packaging`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={product.imageFit === "contain" ? "object-contain p-8" : "object-cover"}
              />
              <span className="stamp absolute left-3 top-3 bg-ink/70">
                RESEARCH USE ONLY
              </span>
              <span className="mono absolute bottom-3 right-3 bg-ink/70 px-2 py-1 text-[0.6rem] tracking-[0.2em] text-bone-dim">
                {product.protocol} · {product.batch}
              </span>
            </div>
          </div>
          {product.gallery.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {product.gallery.map((src, i) => (
                <div key={i} className="frame relative aspect-square overflow-hidden bg-panel/30">
                  <Image
                    src={src}
                    alt={`${product.compound} view ${i + 1}`}
                    fill
                    sizes="120px"
                    className={product.imageFit === "contain" ? "object-contain p-2" : "object-cover"}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* info */}
        <div>
          <div className="flex items-center gap-3">
            <span className="kicker text-od-bright">{product.protocol}</span>
            <span className="h-px w-8 bg-line-strong" />
            <span className="kicker text-bone-faint">{product.batch}</span>
          </div>

          <h1 className="font-display mt-5 text-7xl text-bone">{product.compound}</h1>
          <p className="mono mt-3 text-sm tracking-[0.06em] text-od-bright">
            {product.tagline}
          </p>
          <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-bone-dim">
            {product.summary}
          </p>

          <AddToCart product={product} />

          <div className="mt-10">
            <Accordion
              items={[
                {
                  title: "SPECIFICATION",
                  body: (
                    <dl className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2">
                      {product.specs.map((s) => (
                        <div key={s.label} className="flex justify-between gap-4 bg-ink px-4 py-3">
                          <dt className="mono text-[0.64rem] tracking-[0.18em] text-bone-faint">
                            {s.label}
                          </dt>
                          <dd className="mono text-right text-[0.74rem] text-bone">
                            {s.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ),
                },
                {
                  title: "HANDLING & RECONSTITUTION",
                  body: (
                    <p>
                      Store lyophilized at −20°C, desiccated and protected from
                      light. Reconstitute with bacteriostatic water per the
                      enclosed protocol sheet. Handle under controlled laboratory
                      conditions by trained personnel only.
                    </p>
                  ),
                },
                {
                  title: "DOCUMENTATION",
                  body: (
                    <ul className="space-y-2">
                      {product.documentation.map((d) => (
                        <li key={d} className="flex items-center gap-3">
                          <span className="text-od-bright">▸</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  ),
                },
              ]}
            />
          </div>
        </div>
      </div>

      {/* related */}
      <section className="border-t border-line bg-ink-soft">
        <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-8">
          <span className="kicker text-od-bright">SERIOUS RESEARCH DESERVES SERIOUS SUPPLY</span>
          <h2 className="font-display mt-4 text-5xl text-bone">More compounds.</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <ComplianceBand />
    </>
  );
}

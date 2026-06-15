import Link from "next/link";
import Image from "next/image";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { ComplianceBand } from "@/components/compliance-band";

const PILLARS = [
  { n: "01", title: "PRECISION", body: "Every compound formulated to exacting research standards. No guesswork, no variance." },
  { n: "02", title: "ACCESS", body: "Research-grade quality should not be gatekept by price. 40–50% below market, without compromise." },
  { n: "03", title: "INTEGRITY", body: "Built on a compliance structure engineered for a volatile regulatory landscape. We are not going anywhere." },
  { n: "04", title: "RESTRAINT", body: "The brand does not shout. Neither does the product. Let the protocol speak." },
];

export default function Home() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="kicker text-od-bright">DOC&nbsp;001</span>
              <span className="h-px w-10 bg-line-strong" />
              <span className="kicker text-bone-faint">RESEARCH-GRADE COMPOUNDS</span>
            </div>

            <h1 className="font-display mt-6 text-[clamp(3.5rem,11vw,8.5rem)] text-bone">
              Built to
              <br />
              <span className="text-od-bright">Standard.</span>
            </h1>

            <p className="mt-7 max-w-md text-[1.05rem] leading-relaxed text-bone-dim">
              Standard Protocol Sciences is a research-grade peptide compound
              supplier operating at the intersection of compliance, precision,
              and access. Structured to last — priced to disrupt.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/products/bpc-157" className="btn btn-solid">
                View Compounds
              </Link>
              <Link href="#protocol" className="btn btn-outline">
                The Protocol
              </Link>
            </div>

            <dl className="mt-12 grid max-w-md grid-cols-3 gap-px border border-line bg-line">
              {[
                ["≥99%", "HPLC PURITY"],
                ["40–50%", "BELOW MARKET"],
                ["100%", "BATCH-LOGGED"],
              ].map(([stat, label]) => (
                <div key={label} className="bg-ink px-3 py-4">
                  <dt className="font-display text-2xl text-bone">{stat}</dt>
                  <dd className="mono mt-1 text-[0.6rem] tracking-[0.18em] text-bone-faint">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* product visual */}
          <div className="relative">
            <div className="frame bg-panel/30 p-3">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="/products/protocol-157-duo.png"
                  alt="SPS Protocol 157 packaging — short and tall"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-contain p-6"
                />
                <span className="stamp absolute left-3 top-3 bg-ink/70">
                  PROTOCOL 157
                </span>
                <span className="mono absolute bottom-3 right-3 bg-ink/70 px-2 py-1 text-[0.6rem] tracking-[0.2em] text-bone-dim">
                  N 38.0317 · W 78.0312
                </span>
              </div>
            </div>
            <div className="mono mt-3 flex justify-between text-[0.6rem] tracking-[0.2em] text-bone-faint">
              <span>FIG. 01 — REFERENCE COMPOUND</span>
              <span>BATCH 012</span>
            </div>
          </div>
        </div>

        {/* campaign marquee */}
        <div className="overflow-hidden border-t border-line bg-od/15 py-3">
          <div className="ticker-track">
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={i}
                className="font-display px-8 text-3xl text-bone/80 md:text-4xl"
              >
                THE COMPOUND IS THE PROTOCOL
                <span className="px-8 text-od-bright">/</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PILLARS ============ */}
      <section id="protocol" className="border-b border-line">
        <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-8 md:py-24">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="kicker text-od-bright">SECTION 08 — BRAND PILLARS</span>
              <h2 className="font-display mt-4 text-5xl text-bone md:text-6xl">
                What we stand on.
              </h2>
            </div>
            <p className="mono max-w-xs text-[0.78rem] leading-relaxed text-bone-dim">
              Where others cut corners, we set the standard.
            </p>
          </div>

          <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((p) => (
              <div key={p.n} className="group bg-ink p-7 transition-colors hover:bg-panel">
                <span className="mono text-[0.7rem] tracking-[0.3em] text-od-bright">
                  {p.n}
                </span>
                <h3 className="font-display mt-6 text-3xl text-bone">{p.title}</h3>
                <p className="mt-4 text-[0.92rem] leading-relaxed text-bone-dim">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CATALOG ============ */}
      <section id="catalog" className="border-b border-line bg-ink-soft">
        <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-8 md:py-24">
          <div className="flex items-end justify-between">
            <div>
              <span className="kicker text-od-bright">THE CATALOG</span>
              <h2 className="font-display mt-4 text-5xl text-bone md:text-6xl">
                Compounds.
              </h2>
            </div>
            <Link
              href="/products/bpc-157"
              className="kicker hidden text-bone-dim hover:text-od-bright sm:block"
            >
              VIEW ALL →
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
            {/* coming-soon slot keeps the mil-spec grid full */}
            <div className="frame flex flex-col items-center justify-center bg-panel/20 p-10 text-center">
              <span className="font-display text-3xl text-bone-faint">
                CLASSIFIED
              </span>
              <p className="mono mt-3 text-[0.66rem] tracking-[0.22em] text-bone-faint">
                PROTOCOL PENDING — Q3 RELEASE
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ MISSION / ABOUT ============ */}
      <section id="about" className="border-b border-line">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
          <div>
            <span className="kicker text-od-bright">SECTION 09 — VOICE</span>
            <h2 className="font-display mt-4 text-5xl text-bone md:text-6xl">
              The standard.
              <br />
              Defined.
            </h2>
          </div>
          <div className="flex flex-col justify-center gap-6">
            <p className="text-lg leading-relaxed text-bone-dim">
              Standard Protocol Sciences exists to advance access to precision
              peptide research compounds, delivering clinical-grade quality at a
              fraction of the market cost — for researchers who operate where
              standards actually matter.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="stamp">UNCOMPROMISED COMPOUNDS</span>
              <span className="stamp">TRANSPARENT PROCESS</span>
              <span className="stamp">EVERY TIME</span>
            </div>
          </div>
        </div>
      </section>

      <ComplianceBand />
    </>
  );
}

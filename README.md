# Standard Protocol Sciences — Storefront

Military-esque e-commerce front-end for SPS, a research-grade peptide compound supplier.
Vertical slice: **homepage** + **product detail page** (data-driven, all compounds).

## Stack
- **Next.js 16** (App Router, Turbopack) + **React 19**
- **Tailwind CSS v4** (design tokens in `app/globals.css`)
- TypeScript

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (prerenders / and /products/[slug])
```

## Brand implementation (from SPS Brand Document 001 / Rev. A / 2026)
- **Colors** (`app/globals.css` → `:root`): Matte Black `#0E0E0C`, OD Green `#4D4C31`,
  Off-White `#E7E6DE`. `--od-bright` (`#9A9768`) is a lifted olive added for legible
  accents/lines on black — not a brand color, swap if undesired.
- **Type** (`app/fonts.ts`):
  - United Sans Condensed Bold → display/headlines (`.font-display`, all-caps)
  - Proto Mono → kickers, labels, batch/compound IDs (`.kicker`, `.mono`)
  - **DIN** is specified for body but was **not in the brand packet** — substituted with
    **Barlow** (close free grotesque). Drop the DIN files in `app/fonts/` and update
    `app/fonts.ts` to swap.
- **Logos**: `public/logos/` (white SVGs). **Compliance** warning block is rendered on
  every page (`components/compliance-band.tsx`) per brand guide §13.

## Content / placeholders
- Catalog + pricing in `lib/products.ts`. Prices are **placeholder**, benchmarked to
  research-peptide market value. Copy follows brand voice (sparse, technical, no
  human-use claims). Product slugs: `bpc-157`, `tb-500`.
- TB-500 currently reuses the lineup mockup image (no standalone shot was supplied).

## Structure
```
app/
  layout.tsx            root layout, fonts, header/footer
  page.tsx              homepage (hero, pillars, catalog, about, compliance)
  products/[slug]/      product detail page (async params, generateStaticParams)
components/             header, footer, ticker, product-card, add-to-cart, accordion, compliance-band
lib/products.ts         catalog data + helpers
```

## Cart
`Add to cart` is a local UI affordance (variant + quantity, confirmation state). No
backend/checkout yet — wire to Shopify/Stripe when ready.

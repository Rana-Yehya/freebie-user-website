# Freebie Gifts — Next.js storefront

This is the version 20 native Next.js App Router storefront export for the supplied
`v0/freebie-with-product-view` branch. It retains the branch's split hero,
Marhey typography, route conventions and component approach, and integrates the
current Freebie catalog contract and photographs from the existing Sites release.

It is a **customer storefront**, not the internal staff/partner Business OS.
This export includes the latest deployed version 20 homepage category artwork, restored Ramadan, gift-card, packaging and future collections sections, and matching theme icon. The deployed Sites app and its Neon data are not overwritten by this archive.

The independent storefront runs at /, rather than the hosted comparison path /next-preview. It includes the native Next.js server and SEO routes (not the platform-specific Vinext/Worker wrapper).

## Run locally

Requirements: Node.js 22.13+ and npm.

```bash
npm ci
cp .env.example .env.local
# Windows PowerShell: Copy-Item .env.example .env.local
npm run dev
```

In `.env.local`, set:

- `DATABASE_URL`: a new Neon **read-only** pooled connection string from project
  `plain-union-95481960`, branch `br-calm-dream-bgw25oag`, database `neondb`.
  Use a dedicated reader with access to the existing published catalog views;
  do not use an owner password in frontend code or commit it. See `neon/02-reader-grants.sql`.
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: the provided Freebie number (already in the example).
- `NEXT_PUBLIC_SITE_URL`: the real deployed HTTPS origin, with no trailing slash.
- `SITE_INDEXABLE`: leave false until the site is public, all catalog details and
  policies have been reviewed, and you have set the real domain. Set true to enable
  indexing, sitemap and robots directives.

```bash
npm run typecheck
npm run build
npm start
```

Use an actual Node-compatible Next.js host, not plain static hosting. The included npm start script copies public assets and runs the Next.js standalone server. A custom standalone deployment should do the same. Environment variables prefixed
NEXT_PUBLIC are compiled at build time; changing them requires a rebuild.

## Architecture

- `src/app/(routes)`: real App Router URLs. Product details and metadata use
  the server-side catalog, with native 404s for unknown IDs.
- `src/components/shared`: provider, shell, reusable product card, tags, prices,
  interests, gallery, quantity controls, cart, and page sections.
- `src/lib/neon-query.ts`: existing read-only Neon query contract, via
  `@neondatabase/serverless`. No database credentials reach browser components.
- `src/lib/catalog.ts`: request-scoped React cache. Data comes from
  `freebie_site.public_products`, published categories and published occasions.
  Catalog failure is explicit, not replaced with fake products.
- `src/app/api/catalog/route.ts`: read-only public catalog API.
- `src/app/sitemap.ts`, `robots.ts`, dynamic product metadata and JSON-LD provide
  SEO. Estimated prices intentionally do not produce structured-data offers.
- Cart stores product IDs and quantities in localStorage, with current catalog
  prices used at display and checkout. It reads the prior Sites cart key on the
  same origin. On a new domain, browser storage cannot automatically transfer.
- WhatsApp opens a prefilled order request for the customer to review and send.
  The site does **not** process or verify payments; delivery and final order price
  are confirmed with Freebie on WhatsApp. No login, wishlist or registration.
- Ramadan is an occasion with its own URL, backed by the RAMADAN-PLANNER
  record, including images and descriptions. It is not a product category.
- No schema changes are needed for this candidate. The SQL folder documents
  earlier migrations; **do not re-run those scripts on production**.

## Routes

| Route | Responsibility |
|---|---|
| / | Home |
| /product/search | Products and filters |
| /product/[productId] | Product view |
| /category | Parent categories |
| /occasions/ramadan | Ramadan planner |
| /cart | Guest cart |
| /about-us | About Freebie |
| /faq | FAQ |
| /privacy-policy | Privacy |
| /terms-of-service | Terms |
| /api/catalog | Catalog JSON |
| /sitemap.xml | Sitemap |
| /robots.txt | Crawling rules |

Old `#/store/...` URLs are redirected in the browser to native routes. The
privacy and terms copy was carried over from the current site; review the
business commitments and legal wording before public launch.

## Git workflow

The supplied ZIP does not include a Git remote or credentials. This archive is
a migration candidate, not a push to your existing Git repository. Do not
overwrite your main branch directly. Use a new branch from
`v0/freebie-with-product-view`, compare files, merge the source changes, and run
the build and smoke tests. Once the new deployment passes review, promote it to
production. Keep the existing branch and site as rollback points.

## Validation scope

Version 20 storefront source synchronized from deployed commit `35933e8c2d5b2598853abbe0db6a74cd9d9e9a93`. The hosted catalog returned 18 published products. Native Next.js production build and TypeScript checks passed. All 13 route and error-state smoke checks passed, along with the restored homepage section and artwork asset checks. Local tests ran with no database credentials, validating the unavailable state without querying or changing production data. Configure your own read-only Neon connection and test the live catalog and WhatsApp order flow before launch. The site does not process or verify payments. The original legacy Business OS is not included in this standalone customer storefront.

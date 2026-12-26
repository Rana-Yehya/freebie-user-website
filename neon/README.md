# Freebie / Neon setup (Stage 1: storefront catalog)
The Site remains private. Staff and partner workspaces are local demos, not operational database clients. Customer registration is disabled, guest carts stay in localStorage, and payment/order confirmation happens via WhatsApp.

## Connect a real database
1. In https://console.neon.tech/ create a project or use your Freebie project. Start on a development branch. Select the intended database.
2. In SQL Editor run 01-catalog.sql as owner. It creates an isolated freebie_site schema and the four agreed categories plus occasions; it does not create or modify the full Business OS v2.1 model, or import invented products.
3. Create a dedicated database login role named freebie_site_reader in SQL Editor using `CREATE ROLE freebie_site_reader LOGIN NOINHERIT PASSWORD '<strong unique password>';` (replace the placeholder privately in Neon). Do not use the default elevated console-created role; verify no privileged role memberships and no access to private tables. Run 02-reader-grants.sql as owner. In Neon Connect select this role and the same branch/database; copy the PostgreSQL connection string.
4. Set the server-side secret DATABASE_URL in the deployment environment. In Sites use its environment configuration for the current project and mark the value secret; redeploy. If your interface has no environment settings, ask for a secure deployment configuration route. Never paste the credential into ordinary chat, browser code, Git, or public files. For local execution use an untracked .dev.vars with DATABASE_URL. .env.example is only a template; the public WhatsApp number is not a secret.
5. Open /api/catalog on the Site. mode=demo means absent secret, mode=live means query succeeded, mode=unavailable means the configured database query failed. Check database/branch, schema, grants and connection string if unavailable. The storefront does not fall back to sample prices after a configured connection fails.

## Load real products
Use SQL Editor Table view (freebie_site.products) or modify 03-example-product.sql. Each product has a stable SKU (id), English and Arabic names, category_id and/or occasion_id, price_minor in integer piastres (EGP 180 = 18000), image_url (HTTPS or existing /assets/... path), descriptions, and size. Confirm fields before setting published and available true. NULL price and unavailable means not orderable. Ramadan planner belongs to occasion_id=ramadan; category_id may be NULL. When published and priced it appears in Ramadan occasion page; otherwise the planner campaign is an inquiry.

If you already have a database, avoid copying live business records into two sources of truth. Map existing published category/occasion/product tables into this contract using read-only views; adapt SQL to your actual schema. For Excel/CSV export clean CSV, map headers using products-template.csv, then import with PostgreSQL client COPY or psql \copy, preferably into a staging table for validation. Never import private customer/supplier records into the catalog.

The official @neondatabase/serverless driver runs in the server Worker. A future stage must implement authenticated staff and partner APIs, role-based permissions, orders, inventory, pricing and auditable updates before connecting real operational records. WhatsApp is not a payment gateway: payment reconciliation is manual until a secured workflow is added.

## Merchandising (06-product-merchandising.sql)
Apply this migration once after 04 and 05 on an isolated Neon branch, validate, then apply to production. Existing base prices remain unchanged. `tags` is a PostgreSQL enum array; choose zero or more of `featured`, `new`, `bestseller`, `limited_edition`. `discount_rate` is a percentage (0–100, up to two decimal places); zero means no sale. The read-only public view calculates the discounted price in integer piastres using PostgreSQL rounding. The storefront and cart use this calculated price, not a duplicated editable sale amount. Products with no regular price cannot have a discount.

In Neon Table Editor, update `freebie_site.products.tags` and `discount_rate`, and add or remove product/interest pairs in `freebie_site.product_interests`. Interest labels are bilingual in `freebie_site.interests`. The migration assigns Jewelry lovers to products already in the Accessories hierarchy and adds other reusable interest definitions; it does not invent discounts or promotional badges.

For example, to make a product featured with 18% off (replace YOUR-SKU with its actual id):
```sql
UPDATE freebie_site.products
SET tags = ARRAY['featured']::freebie_site.product_tag[], discount_rate = 18
WHERE id = 'YOUR-SKU';
```
Set discount_rate = 0 to end the sale. Update price_minor only when the genuine regular price changes. Do not advertise fictional previous prices. Images continue to use the product_images table; their count comes from the actual gallery records rather than a manual field.

## Ramadan planner (07-ramadan-planner.sql)
The occasion page uses the same published product data as accessories, including price, tags, interests and gallery. The record is `RAMADAN-PLANNER` with `occasion_id = ramadan` and `category_id = NULL`. It is seeded with the existing design preview, an unset price and inquiry mode. Edit `freebie_site.products` to set its true price (EGP in piastres) and set inquiry_only=false when ready to order. Add image URLs in `freebie_site.product_images` with unique sort_order values. A hidden/unavailable product will not be shown as a static fallback on the live occasion page. The homepage also reads the published Ramadan product from the catalog.

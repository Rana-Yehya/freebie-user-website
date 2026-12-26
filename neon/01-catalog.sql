-- Run once in a Neon development branch first, as the database owner.
-- Isolated storefront adapter; does not change existing business tables.
BEGIN;
CREATE SCHEMA IF NOT EXISTS freebie_site;
CREATE TABLE IF NOT EXISTS freebie_site.categories (
 id text PRIMARY KEY CHECK (id ~ '^[a-zA-Z0-9_-]{1,80}$'),
 name_en text NOT NULL, name_ar text NOT NULL,
 description_en text NOT NULL DEFAULT '', description_ar text NOT NULL DEFAULT '',
 upcoming boolean NOT NULL DEFAULT false, published boolean NOT NULL DEFAULT false,
 sort_order int NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS freebie_site.occasions (
 id text PRIMARY KEY CHECK (id ~ '^[a-zA-Z0-9_-]{1,80}$'),
 name_en text NOT NULL, name_ar text NOT NULL,
 published boolean NOT NULL DEFAULT false, sort_order int NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS freebie_site.products (
 id text PRIMARY KEY CHECK (id ~ '^[a-zA-Z0-9_-]{1,80}$'),
 name_en text NOT NULL, name_ar text NOT NULL,
 category_id text REFERENCES freebie_site.categories(id),
 occasion_id text REFERENCES freebie_site.occasions(id),
 description_en text NOT NULL DEFAULT '', description_ar text NOT NULL DEFAULT '',
 price_minor integer CHECK (price_minor>=0), -- Egyptian piastres; 8500 = EGP 85
 image_url text, size_label text NOT NULL DEFAULT '',
 published boolean NOT NULL DEFAULT false, available boolean NOT NULL DEFAULT false,
 CHECK (category_id IS NOT NULL OR occasion_id IS NOT NULL)
);
CREATE OR REPLACE VIEW freebie_site.public_products AS
 SELECT p.id,p.name_en,p.name_ar,c.name_en AS category_en,o.name_en AS occasion_en,
 p.description_en,p.description_ar,p.price_minor,p.image_url,p.size_label
 FROM freebie_site.products p
 LEFT JOIN freebie_site.categories c ON c.id=p.category_id
 LEFT JOIN freebie_site.occasions o ON o.id=p.occasion_id
 WHERE p.published AND p.available AND p.price_minor IS NOT NULL
  AND (p.category_id IS NULL OR (c.published AND NOT c.upcoming))
  AND (p.occasion_id IS NULL OR o.published);
INSERT INTO freebie_site.categories(id,name_en,name_ar,description_en,description_ar,upcoming,published,sort_order) VALUES
 ('accessories','Accessories','الإكسسوارات','Stainless steel jewelry & accessories.','إكسسوارات وحُلي من الستانلس ستيل.',false,true,1),
 ('coloring-books','Coloring books','كتب التلوين','Creative moments for little artists.','لحظات إبداعية لفنانينا الصغار.',false,true,2),
 ('keepsake-boxes','Keepsake boxes','صناديق الذكريات','A place for the things that matter.','مكان لكل الذكريات الجميلة.',true,true,3),
 ('photo-albums','Photo albums','ألبومات الصور','Your favorite memories, beautifully kept.','احتفظ بأجمل ذكرياتك.',true,true,4)
 ON CONFLICT (id) DO NOTHING;
INSERT INTO freebie_site.occasions(id,name_en,name_ar,published,sort_order) VALUES
 ('birthday','Birthday','عيد ميلاد',true,1),
 ('everyday','Everyday joy','هدايا يومية',true,2),
 ('ramadan','Ramadan','رمضان',true,3)
 ON CONFLICT (id) DO NOTHING;
COMMIT;
-- Create a separate LOGIN role named freebie_site_reader in Neon Console,
-- then run 02-reader-grants.sql. Do not use your owner connection for storefront.

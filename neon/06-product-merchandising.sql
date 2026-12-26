-- Additive merchandising migration: retain existing price_minor as regular price.
-- No sales or promotional tags are assigned to existing products.
CREATE TYPE freebie_site.product_tag AS ENUM ('featured', 'new', 'bestseller', 'limited_edition');
ALTER TABLE freebie_site.products
 ADD COLUMN tags freebie_site.product_tag[] NOT NULL DEFAULT '{}'::freebie_site.product_tag[],
 ADD COLUMN discount_rate numeric(5,2) NOT NULL DEFAULT 0
 CHECK (discount_rate >= 0 AND discount_rate <= 100),
 ADD CONSTRAINT product_discount_requires_price CHECK (discount_rate = 0 OR (price_minor IS NOT NULL AND price_minor > 0));
CREATE TABLE freebie_site.interests (
 id text PRIMARY KEY,
 name_en text NOT NULL,
 name_ar text NOT NULL,
 published boolean NOT NULL DEFAULT true,
 sort_order integer NOT NULL DEFAULT 0
);
CREATE TABLE freebie_site.product_interests (
 product_id text NOT NULL REFERENCES freebie_site.products(id) ON DELETE CASCADE,
 interest_id text NOT NULL REFERENCES freebie_site.interests(id),
 sort_order integer NOT NULL DEFAULT 0,
 PRIMARY KEY (product_id, interest_id)
);
INSERT INTO freebie_site.interests(id,name_en,name_ar,sort_order) VALUES
 ('jewelry-lovers','Jewelry lovers','محبو الإكسسوارات',1),
 ('creative-activities','Creative activities','الأنشطة الإبداعية',2),
 ('coloring','Coloring','التلوين',3),
 ('memory-keeping','Memory keeping','حفظ الذكريات',4),
 ('planning','Planning & organization','التخطيط والتنظيم',5);
-- A category-derived interest: the imported items really are jewelry/accessories.
INSERT INTO freebie_site.product_interests(product_id,interest_id)
 SELECT p.id,'jewelry-lovers' FROM freebie_site.products p
 JOIN freebie_site.categories c ON c.id=p.category_id
 WHERE c.id='accessories' OR c.parent_id='accessories'
 ON CONFLICT DO NOTHING;
CREATE OR REPLACE VIEW freebie_site.public_products AS
 SELECT p.id,p.name_en,p.name_ar,c.name_en AS category_en,o.name_en AS occasion_en,
 p.description_en,p.description_ar,p.price_minor,p.image_url,p.size_label,
 p.category_id,c.parent_id,p.inquiry_only,
 COALESCE((SELECT jsonb_agg(jsonb_build_object('url',i.image_url,'alt',i.alt_text) ORDER BY i.sort_order)
 FROM freebie_site.product_images i WHERE i.product_id=p.id),'[]'::jsonb) AS images,
 p.price_is_estimate,
 to_jsonb(p.tags) AS tags,p.discount_rate,
 CASE WHEN p.price_minor IS NULL THEN NULL ELSE round(p.price_minor*(100-p.discount_rate)/100)::integer END AS sale_price_minor,
 COALESCE((SELECT jsonb_agg(jsonb_build_object('id',i.id,'name_en',i.name_en,'name_ar',i.name_ar) ORDER BY pi.sort_order,i.sort_order,i.id)
 FROM freebie_site.product_interests pi JOIN freebie_site.interests i ON i.id=pi.interest_id
 WHERE pi.product_id=p.id AND i.published),'[]'::jsonb) AS interests
 FROM freebie_site.products p
 LEFT JOIN freebie_site.categories c ON c.id=p.category_id
 LEFT JOIN freebie_site.categories parent ON parent.id=c.parent_id
 LEFT JOIN freebie_site.occasions o ON o.id=p.occasion_id
 WHERE p.published AND p.available AND (p.price_minor IS NOT NULL OR p.inquiry_only)
 AND (p.category_id IS NULL OR (c.published AND NOT c.upcoming))
 AND (c.parent_id IS NULL OR (parent.published AND NOT parent.upcoming))
 AND (p.occasion_id IS NULL OR o.published);

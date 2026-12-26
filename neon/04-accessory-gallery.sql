-- Additive catalog migration. Existing products and categories are preserved.
ALTER TABLE freebie_site.categories ADD COLUMN IF NOT EXISTS parent_id text REFERENCES freebie_site.categories(id);
ALTER TABLE freebie_site.products ADD COLUMN IF NOT EXISTS inquiry_only boolean NOT NULL DEFAULT false;
ALTER TABLE freebie_site.products ADD COLUMN IF NOT EXISTS price_is_estimate boolean NOT NULL DEFAULT false;
CREATE TABLE IF NOT EXISTS freebie_site.product_images (
  product_id text NOT NULL REFERENCES freebie_site.products(id) ON DELETE CASCADE,
  sort_order integer NOT NULL CHECK (sort_order >= 0),
  image_url text NOT NULL CHECK (image_url LIKE 'https://%' OR image_url LIKE '/assets/%'),
  alt_text text NOT NULL DEFAULT '',
  PRIMARY KEY (product_id, sort_order),
  UNIQUE (product_id, image_url)
);
CREATE OR REPLACE VIEW freebie_site.public_products AS
 SELECT p.id,p.name_en,p.name_ar,c.name_en AS category_en,o.name_en AS occasion_en,
 p.description_en,p.description_ar,p.price_minor,p.image_url,p.size_label,
 p.category_id, c.parent_id, p.inquiry_only,
 COALESCE((SELECT jsonb_agg(jsonb_build_object('url',i.image_url,'alt',i.alt_text) ORDER BY i.sort_order)
 FROM freebie_site.product_images i WHERE i.product_id=p.id),'[]'::jsonb) AS images, p.price_is_estimate
 FROM freebie_site.products p
 LEFT JOIN freebie_site.categories c ON c.id=p.category_id
 LEFT JOIN freebie_site.categories parent ON parent.id=c.parent_id
 LEFT JOIN freebie_site.occasions o ON o.id=p.occasion_id
 WHERE p.published AND p.available AND (p.price_minor IS NOT NULL OR p.inquiry_only)
 AND (p.category_id IS NULL OR (c.published AND NOT c.upcoming))
 AND (c.parent_id IS NULL OR (parent.published AND NOT parent.upcoming))
 AND (p.occasion_id IS NULL OR o.published);
INSERT INTO freebie_site.categories(id,name_en,name_ar,description_en,description_ar,upcoming,published,sort_order,parent_id) VALUES
 ('bracelets','Bracelets','أساور','Stainless steel bracelets for everyday gifting.','أساور ستانلس ستيل للإهداء اليومي.',false,true,1,'accessories'),
 ('sets','Sets','أطقم','Coordinated stainless steel accessories.','أطقم إكسسوارات ستانلس ستيل.',false,true,2,'accessories'),
 ('earrings','Earrings','أقراط','Stainless steel earrings to complement your look.','أقراط ستانلس ستيل تكمّل إطلالتك.',false,true,3,'accessories'),
 ('necklaces','Necklaces','قلائد','Stainless steel necklaces for special moments.','قلائد ستانلس ستيل للمناسبات الجميلة.',false,true,4,'accessories')
 ON CONFLICT (id) DO NOTHING;

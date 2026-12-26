-- Seed the occasion-linked planner using the existing product/gallery schema.
-- No price is invented. Set price_minor (EGP in piastres) and inquiry_only=false
-- when the owner confirms a price. Existing catalog rows are not overwritten.
BEGIN;
INSERT INTO freebie_site.products(id,name_en,name_ar,category_id,occasion_id,description_en,description_ar,price_minor,image_url,size_label,published,available,inquiry_only,price_is_estimate)
VALUES ('RAMADAN-PLANNER','Khareetat Ramadan Planner','بلانر خريطة رمضان',NULL,'ramadan','A thoughtful companion for planning your Ramadan days, making time for reflection and keeping meaningful moments close.','رفيق ليك في تنظيم أيام رمضان، وتخصيص وقت للعبادة والتأمل واللحظات الجميلة.',NULL,'/assets/ramadan.png','A5',true,true,true,false)
ON CONFLICT (id) DO NOTHING;
INSERT INTO freebie_site.product_images(product_id,sort_order,image_url,alt_text)
VALUES ('RAMADAN-PLANNER',0,'/assets/ramadan.png','Khareetat Ramadan planner design preview') ON CONFLICT DO NOTHING;
INSERT INTO freebie_site.product_interests(product_id,interest_id,sort_order)
SELECT 'RAMADAN-PLANNER','planning',0 WHERE EXISTS (SELECT 1 FROM freebie_site.interests WHERE id='planning') ON CONFLICT DO NOTHING;
COMMIT;

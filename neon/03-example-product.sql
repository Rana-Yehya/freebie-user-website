-- OPTIONAL template. Change all values to your real data and price.
-- Starts unpublished and unavailable. Only publish once verified.
INSERT INTO freebie_site.products(id,name_en,name_ar,category_id,occasion_id,price_minor,image_url,description_en,description_ar,size_label,published,available)
VALUES ('YOUR-SKU','Your product name','اسم المنتج','coloring-books',NULL,NULL,'/assets/animals.png','Your description','وصف المنتج','15 × 15 cm',false,false)
ON CONFLICT (id) DO NOTHING;
-- Update your real product with the actual price in piastres, then set published=true, available=true.
-- A Ramadan planner may use category_id=NULL and occasion_id='ramadan'.

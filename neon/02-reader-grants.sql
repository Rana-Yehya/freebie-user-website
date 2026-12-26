-- Run as owner after creating a dedicated least-privilege SQL login role named freebie_site_reader.
-- Verify it has no privileged membership (including neon_superuser).
GRANT USAGE ON SCHEMA freebie_site TO freebie_site_reader;
GRANT SELECT ON freebie_site.categories, freebie_site.occasions, freebie_site.public_products TO freebie_site_reader;
-- No direct SELECT on products table, and no INSERT, UPDATE or DELETE grants.

-- =====================================================================
-- AURÉLUNE Seed Data — Run AFTER schema.sql in Supabase SQL Editor
-- =====================================================================

insert into public.product_categories (name, slug, description, display_order) values
  ('Rings', 'rings', 'Architectural 18k gold & solitaire silhouettes', 1),
  ('Necklaces', 'necklaces', 'Luminous chains & brilliant-cut pendants', 2),
  ('Earrings', 'earrings', 'Sculpted drops that capture every movement', 3),
  ('Bracelets', 'bracelets', 'Refined cuffs & diamond-set wristwear', 4),
  ('Pendants', 'pendants', 'Heirloom-weight medallions & charms', 5),
  ('Wedding Collection', 'wedding-collection', 'Eternity bands crafted for devotion', 6),
  ('Engagement Collection', 'engagement-collection', 'GIA-certified diamond solitaires', 7)
on conflict (slug) do nothing;


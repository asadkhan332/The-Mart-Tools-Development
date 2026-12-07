-- The Mart Tools: the 10 sample kitchen gadgets from products.csv.
-- Safe to run more than once: rows that already exist are left alone.

insert into public.products (id, name, category, price_pkr, stock, description) values
  (1,  'Stainless Steel Vegetable Chopper', 'Cutting',    2499, 25, 'Chops onions, tomatoes and vegetables in seconds with 3 blade sizes.'),
  (2,  'Electric Hand Blender',             'Appliances', 6999, 15, '400W stick blender for shakes, soups and chutneys.'),
  (3,  'Non-Stick Frying Pan 26cm',         'Cookware',   3999, 20, 'Even heating, easy to clean, works on gas and electric stoves.'),
  (4,  'Silicone Spatula Set (3 pcs)',      'Utensils',   1299, 40, 'Heat-safe spatulas that do not scratch non-stick pans.'),
  (5,  'Digital Kitchen Scale',             'Measuring',  2199, 30, 'Weighs up to 5 kg with a clear LCD screen.'),
  (6,  'Garlic Press',                      'Utensils',    899, 50, 'Crushes garlic quickly without peeling.'),
  (7,  'Manual Citrus Juicer',              'Appliances', 1499, 35, 'Squeezes fresh lemon and orange juice with no electricity.'),
  (8,  'Airtight Spice Jars (6 pcs)',       'Storage',    1999, 30, 'Glass jars with labels to keep masalas fresh.'),
  (9,  'Measuring Cups and Spoons Set',     'Measuring',   999, 45, 'Stainless steel set for exact baking and cooking.'),
  (10, 'Electric Egg Beater',               'Appliances', 3499, 18, '5-speed beater for cakes, cream and eggs.')
on conflict (id) do nothing;

-- Make sure new products added by the admin get ids after the sample ones.
select setval(
  pg_get_serial_sequence('public.products', 'id'),
  greatest((select max(id) from public.products), 1)
);

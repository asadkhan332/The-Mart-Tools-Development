# Progress

Each thread adds one entry at the end of its work. Newest at the top.

| Date | Thread | What was done | What is left | PR link |
|---|---|---|---|---|
| 2026-12-07 | Catalog | Home page with all products in a 2-column phone grid (3 to 4 columns on bigger screens): photo placeholder, name, price as "Rs 2,499", Add to cart. Product detail page at /products/<id> with name, image placeholder, price, description and a large Add to cart, plus a "Product not found" page. Shared store header with the cart icon and item count. Product data is cached for about a minute and tagged "products". | Admin thread: call `updateTag("products")` after saving a product so the shop updates at once. Real product photos. Check on a real phone once Supabase keys are set. | Catalog PR |
| 2026-12-07 | Database | Next.js app set up with the theme and fonts. Supabase tables for products, orders and order items, with status "Pending payment" by default and order numbers TMT-1001 onwards. The 10 sample products seeded. A `place_order` database function that saves an order safely. Applied to the "The Mart Tools" Supabase project. | Asad: add the 3 Supabase values to `.env.local` and to Vercel. Catalog, Cart and Orders, and Admin threads build the pages on top of this. | (this PR) |

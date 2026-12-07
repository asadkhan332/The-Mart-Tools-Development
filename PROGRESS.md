# Progress

Each thread adds one entry at the end of its work. Newest at the top.

| Date | Thread | What was done | What is left | PR link |
|---|---|---|---|---|
| 2026-12-07 | Cart and Orders | Cart page (quantity − / +, Remove, items count, total of items only), kept in the browser so it survives a reload. Order form (full name, Pakistani mobile number, one address box) that saves the order through `place_order` with status "Pending payment". Confirmation page with the order number (TMT-1001 style), status, summary and delivery details. Shared `AddToCartButton` and `CartCount` badge for the Catalog thread. Tested on phone sizes against a local stand-in for the database. | Catalog: use `AddToCartButton` on cards and the detail page and put `CartCount` in the header cart link. After both PRs merge, switch cart/checkout/confirmation to the Catalog SiteHeader. Place one real test order once the site runs with the Supabase keys. | (this PR) |
| 2026-12-07 | Database | Next.js app set up with the theme and fonts. Supabase tables for products, orders and order items, with status "Pending payment" by default and order numbers TMT-1001 onwards. The 10 sample products seeded. A `place_order` database function that saves an order safely. Applied to the "The Mart Tools" Supabase project. | Asad: add the 3 Supabase values to `.env.local` and to Vercel. Catalog, Cart and Orders, and Admin threads build the pages on top of this. | (this PR) |

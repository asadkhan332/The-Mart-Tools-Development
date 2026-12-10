# Progress

Each thread adds one entry at the end of its work. Newest at the top.

| Date | Thread | What was done | What is left | PR link |
|---|---|---|---|---|
| 2026-12-10 | Admin | Admin panel at `/admin` with Orders and Products tabs. Orders: every order, newest first, with order number, date (Pakistan time), name, phone, address, items, total and status. Products: list with Edit buttons, plus add and edit forms (image link, name, price, description). Locked behind one admin password set in the `ADMIN_PASSWORD` env var (sign in, sign out, stays signed in 7 days). Server-side with the secret key. Nothing can be deleted. Tested on a phone-size screen against a stand-in database. | Asad: set `ADMIN_PASSWORD` (12+ characters) in `.env.local` and Vercel, then try it against the live Supabase project. Later, if wanted: stock and category fields, order status changes, photo upload. | [PR 4](https://github.com/asadkhan332/The-Mart-Tools-Development/pull/4) |
| 2026-12-07 | Database | Next.js app set up with the theme and fonts. Supabase tables for products, orders and order items, with status "Pending payment" by default and order numbers TMT-1001 onwards. The 10 sample products seeded. A `place_order` database function that saves an order safely. Applied to the "The Mart Tools" Supabase project. | Asad: add the 3 Supabase values to `.env.local` and to Vercel. Catalog, Cart and Orders, and Admin threads build the pages on top of this. | (this PR) |

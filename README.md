# The Mart Tools

Online store for kitchen gadgets, for customers in Pakistan. Prices are in PKR.
No payments are taken in this version: every order is saved as "Pending payment".

Stack: Next.js (App Router, TypeScript, Tailwind CSS) and Supabase Postgres.

## Run it locally

1. Install Node.js 20 or newer.
2. `npm install`
3. Copy `.env.example` to `.env.local` and fill in the three values from your
   Supabase project (Project Settings > API Keys).
4. `npm run dev` and open http://localhost:3000

## Database

SQL migrations live in `supabase/migrations/` and run in file-name order:

| File | What it does |
|---|---|
| `20261207000001_create_store_schema.sql` | Tables `products`, `orders`, `order_items`, the `place_order` function and access rules |
| `20261207000002_seed_sample_products.sql` | The 10 sample kitchen gadgets |

To set up a new Supabase project, open the SQL Editor and run each file in order,
or use the Supabase CLI: `supabase link` then `supabase db push`.

### Tables

- **products**: `id`, `name`, `description`, `price_pkr` (whole rupees), `image_url`,
  `category`, `stock`, `created_at`, `updated_at`.
- **orders**: `id` (starts at 1001), `order_number` ("TMT-1001", made from the id),
  `customer_name`, `phone`, `delivery_address`, `status` (default "Pending payment"),
  `total_pkr`, `created_at`, `updated_at`.
- **order_items**: `order_id`, `product_id`, `product_name` and `unit_price_pkr`
  (copied at order time), `quantity`, `line_total_pkr`.

### Placing an order

The storefront calls one database function, which reads prices from the products
table, works out the total and saves the order and its items together:

```ts
const { data, error } = await supabase.rpc("place_order", {
  p_customer_name: "Ali Khan",
  p_phone: "0300 1234567",
  p_delivery_address: "House 1, Street 2, Lahore",
  p_items: [{ product_id: 1, quantity: 2 }],
});
// data[0] -> { order_id: 1001, order_number: "TMT-1001", total_pkr: 4998 }
```

### Who can do what

- The public key (browser) can read products and call `place_order`. It cannot
  read or change orders, or change products.
- The secret key (server only, `src/lib/supabase/admin.ts`) can do everything.
  Admin pages use it.

## Code helpers

- `src/lib/supabase/public.ts`: Supabase client for the storefront.
- `src/lib/supabase/admin.ts`: Supabase client for admin server code.
- `src/lib/types.ts`: row types for the tables.
- `src/lib/format.ts`: `formatPrice(1250)` gives "Rs 1,250".
- Theme colours and fonts are in `src/app/globals.css` as Tailwind classes:
  `bg-primary`, `text-accent`, `bg-background`, `text-foreground`, `font-heading`.

// Row shapes for the tables in supabase/migrations. Prices are whole rupees.

export type Product = {
  id: number;
  name: string;
  description: string;
  price_pkr: number;
  image_url: string | null;
  category: string | null;
  stock: number | null;
  created_at: string;
  updated_at: string;
};

export const ORDER_STATUS_PENDING_PAYMENT = "Pending payment";

export type Order = {
  id: number;
  order_number: string; // "TMT-1001"
  customer_name: string;
  phone: string;
  delivery_address: string;
  status: string; // always "Pending payment" for now
  total_pkr: number;
  created_at: string;
  updated_at: string;
};

export type OrderItem = {
  id: number;
  order_id: number;
  product_id: number;
  product_name: string;
  unit_price_pkr: number;
  quantity: number;
  line_total_pkr: number;
  created_at: string;
};

/** One cart line sent to the place_order database function. */
export type CartLine = { product_id: number; quantity: number };

/** What place_order returns. */
export type PlacedOrder = {
  order_id: number;
  order_number: string;
  total_pkr: number;
};

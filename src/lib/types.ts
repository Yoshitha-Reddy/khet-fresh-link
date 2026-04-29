export interface Listing {
  id: string;
  farmer_id: string;
  title: string;
  description: string | null;
  category: string;
  price_per_unit: number;
  unit: string;
  quantity_available: number;
  image_url: string | null;
  location: string | null;
  status: "active" | "sold_out" | "archived";
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  buyer_id: string;
  status: "pending" | "confirmed" | "packed" | "out_for_delivery" | "delivered" | "cancelled";
  total_amount: number;
  delivery_address: string;
  contact_phone: string | null;
  notes: string | null;
  created_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  listing_id: string;
  farmer_id: string;
  quantity: number;
  unit_price: number;
}

export interface Delivery {
  id: string;
  order_id: string;
  delivery_user_id: string | null;
  status: "assigned" | "picked_up" | "in_transit" | "delivered" | "failed";
  picked_up_at: string | null;
  delivered_at: string | null;
  notes: string | null;
}

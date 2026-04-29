import { useSyncExternalStore } from "react";
import { Listing } from "@/lib/types";

export interface CartItem {
  listing: Listing;
  quantity: number;
}

let cart: CartItem[] = JSON.parse(localStorage.getItem("khetlink_cart") || "[]");
const listeners = new Set<() => void>();

const persist = () => {
  localStorage.setItem("khetlink_cart", JSON.stringify(cart));
  listeners.forEach((l) => l());
};

export const cartStore = {
  add(listing: Listing, quantity = 1) {
    const existing = cart.find((c) => c.listing.id === listing.id);
    if (existing) existing.quantity += quantity;
    else cart = [...cart, { listing, quantity }];
    persist();
  },
  remove(id: string) { cart = cart.filter((c) => c.listing.id !== id); persist(); },
  setQuantity(id: string, quantity: number) {
    cart = cart.map((c) => c.listing.id === id ? { ...c, quantity } : c).filter((c) => c.quantity > 0);
    persist();
  },
  clear() { cart = []; persist(); },
  subscribe(l: () => void) { listeners.add(l); return () => listeners.delete(l); },
  get() { return cart; },
};

export const useCart = () => useSyncExternalStore(cartStore.subscribe, cartStore.get, cartStore.get);

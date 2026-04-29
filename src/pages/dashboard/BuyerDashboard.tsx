import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Listing } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Store, ShoppingCart, Package, Plus, Minus, Trash2, Loader2, Image as ImageIcon } from "lucide-react";
import { useCart, cartStore } from "@/store/cart";
import { toast } from "@/hooks/use-toast";

const nav = [
  { to: "/buyer", label: "Marketplace", icon: Store },
  { to: "/buyer/cart", label: "Cart", icon: ShoppingCart },
  { to: "/buyer/orders", label: "My Orders", icon: Package },
];

const Marketplace = () => {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from("listings").select("*").eq("status", "active").order("created_at", { ascending: false });
      setListings((data ?? []) as Listing[]);
      setLoading(false);
    })();
  }, []);

  const filtered = listings.filter((l) =>
    l.title.toLowerCase().includes(search.toLowerCase()) || l.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <h1 className="font-display text-3xl font-bold">Fresh from the farm 🥬</h1>
        <Input placeholder="Search produce..." value={search} onChange={(e) => setSearch(e.target.value)} className="max-w-xs" />
      </div>
      {loading ? <Loader2 className="h-6 w-6 animate-spin text-primary" /> : filtered.length === 0 ? (
        <Card className="p-12 text-center text-muted-foreground">No produce available right now.</Card>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((l) => (
            <Card key={l.id} className="overflow-hidden hover:shadow-elegant transition-smooth group">
              <div className="aspect-square bg-muted grid place-items-center overflow-hidden">
                {l.image_url ? <img src={l.image_url} alt={l.title} className="w-full h-full object-cover group-hover:scale-105 transition-smooth" /> : <ImageIcon className="h-8 w-8 text-muted-foreground" />}
              </div>
              <div className="p-4 space-y-2">
                <div>
                  <h3 className="font-semibold">{l.title}</h3>
                  <div className="text-xs text-muted-foreground">{l.category} {l.location && `• ${l.location}`}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="font-display text-xl font-bold">₹{l.price_per_unit}<span className="text-sm font-normal text-muted-foreground">/{l.unit}</span></div>
                </div>
                <Button size="sm" variant="hero" className="w-full" onClick={() => { cartStore.add(l); toast({ title: "Added to cart" }); }}>
                  <Plus className="h-4 w-4 mr-1" /> Add
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

const Cart = () => {
  const cart = useCart();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);

  const total = cart.reduce((s, i) => s + i.quantity * Number(i.listing.price_per_unit), 0);

  const checkout = async () => {
    if (!user) return;
    setBusy(true);
    const { data: order, error } = await supabase.from("orders").insert({
      buyer_id: user.id,
      delivery_address: address,
      contact_phone: phone || null,
      notes: notes || null,
      total_amount: total,
    }).select().single();
    if (error || !order) { toast({ title: "Order failed", description: error?.message, variant: "destructive" }); setBusy(false); return; }
    const { error: itemErr } = await supabase.from("order_items").insert(cart.map((c) => ({
      order_id: order.id, listing_id: c.listing.id, farmer_id: c.listing.farmer_id, quantity: c.quantity, unit_price: c.listing.price_per_unit,
    })));
    setBusy(false);
    if (itemErr) { toast({ title: "Order items failed", description: itemErr.message, variant: "destructive" }); return; }
    cartStore.clear();
    setOpen(false);
    toast({ title: "Order placed!", description: "Farmers have been notified." });
  };

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold">Your Cart</h1>
      {cart.length === 0 ? (
        <Card className="p-12 text-center text-muted-foreground">Your cart is empty.</Card>
      ) : (
        <Card className="divide-y divide-border">
          {cart.map((item) => (
            <div key={item.listing.id} className="p-4 flex items-center gap-4">
              <div className="w-16 h-16 rounded-lg bg-muted overflow-hidden grid place-items-center flex-shrink-0">
                {item.listing.image_url ? <img src={item.listing.image_url} className="w-full h-full object-cover" /> : <ImageIcon className="h-5 w-5 text-muted-foreground" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold truncate">{item.listing.title}</div>
                <div className="text-sm text-muted-foreground">₹{item.listing.price_per_unit}/{item.listing.unit}</div>
              </div>
              <div className="flex items-center gap-2">
                <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => cartStore.setQuantity(item.listing.id, item.quantity - 1)}><Minus className="h-3 w-3" /></Button>
                <div className="w-8 text-center font-medium">{item.quantity}</div>
                <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => cartStore.setQuantity(item.listing.id, item.quantity + 1)}><Plus className="h-3 w-3" /></Button>
              </div>
              <div className="font-bold w-20 text-right">₹{(item.quantity * Number(item.listing.price_per_unit)).toFixed(2)}</div>
              <Button size="icon" variant="ghost" onClick={() => cartStore.remove(item.listing.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
            </div>
          ))}
          <div className="p-4 flex items-center justify-between bg-muted/30">
            <div className="font-display text-2xl font-bold">Total: ₹{total.toFixed(2)}</div>
            <Button variant="hero" onClick={() => setOpen(true)}>Checkout</Button>
          </div>
        </Card>
      )}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Delivery details</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div><Label>Delivery address</Label><Textarea required value={address} onChange={(e) => setAddress(e.target.value)} /></div>
            <div><Label>Contact phone</Label><Input value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
            <div><Label>Notes</Label><Textarea value={notes} onChange={(e) => setNotes(e.target.value)} /></div>
            <Button variant="hero" className="w-full" onClick={checkout} disabled={busy || !address}>
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : `Place Order — ₹${total.toFixed(2)}`}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

const MyOrders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data } = await supabase.from("orders").select("*, order_items(quantity, unit_price, listings(title))").eq("buyer_id", user.id).order("created_at", { ascending: false });
      setOrders(data ?? []);
    })();
  }, [user]);
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold">My Orders</h1>
      {orders.length === 0 ? <Card className="p-12 text-center text-muted-foreground">No orders yet.</Card> : (
        <div className="space-y-3">
          {orders.map((o) => (
            <Card key={o.id} className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs text-muted-foreground">{new Date(o.created_at).toLocaleString()}</div>
                <Badge>{o.status}</Badge>
              </div>
              <div className="space-y-1 text-sm">
                {o.order_items?.map((it: any, i: number) => (
                  <div key={i} className="flex justify-between"><span>{it.listings?.title} × {it.quantity}</span><span>₹{(Number(it.quantity) * Number(it.unit_price)).toFixed(2)}</span></div>
                ))}
              </div>
              <div className="border-t border-border mt-3 pt-2 flex justify-between font-semibold"><span>Total</span><span>₹{Number(o.total_amount).toFixed(2)}</span></div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

const BuyerDashboard = () => (
  <DashboardLayout title="Buyer" nav={nav}>
    <Routes>
      <Route index element={<Marketplace />} />
      <Route path="cart" element={<Cart />} />
      <Route path="orders" element={<MyOrders />} />
    </Routes>
  </DashboardLayout>
);

export default BuyerDashboard;

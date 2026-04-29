import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Listing, Order, OrderItem } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { LayoutDashboard, Sprout, ShoppingBag, Plus, Loader2, Trash2, Image as ImageIcon } from "lucide-react";
import { Routes, Route, Link } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const nav = [
  { to: "/farmer", label: "Overview", icon: LayoutDashboard },
  { to: "/farmer/listings", label: "My Listings", icon: Sprout },
  { to: "/farmer/orders", label: "Orders", icon: ShoppingBag },
];

const Overview = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ listings: 0, active: 0, orders: 0, revenue: 0 });
  const [chart, setChart] = useState<{ name: string; revenue: number }[]>([]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data: listings } = await supabase.from("listings").select("*").eq("farmer_id", user.id);
      const { data: items } = await supabase.from("order_items").select("*, orders(status, created_at)").eq("farmer_id", user.id);
      const revenue = (items ?? []).reduce((s, i: any) => s + Number(i.quantity) * Number(i.unit_price), 0);
      const orderIds = new Set((items ?? []).map((i: any) => i.order_id));
      setStats({
        listings: listings?.length ?? 0,
        active: (listings ?? []).filter((l) => l.status === "active").length,
        orders: orderIds.size,
        revenue,
      });
      // group by month
      const byMonth: Record<string, number> = {};
      (items ?? []).forEach((i: any) => {
        const d = new Date(i.orders?.created_at || Date.now());
        const key = d.toLocaleString("en", { month: "short" });
        byMonth[key] = (byMonth[key] || 0) + Number(i.quantity) * Number(i.unit_price);
      });
      setChart(Object.entries(byMonth).map(([name, revenue]) => ({ name, revenue })));
    })();
  }, [user]);

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold">Welcome back 🌾</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Listings" value={stats.listings} />
        <StatCard label="Active" value={stats.active} />
        <StatCard label="Orders" value={stats.orders} />
        <StatCard label="Revenue" value={`₹${stats.revenue.toFixed(0)}`} />
      </div>
      <Card className="p-6">
        <h3 className="font-semibold mb-4">Revenue by month</h3>
        <div className="h-72">
          <ResponsiveContainer>
            <BarChart data={chart}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "0.5rem" }} />
              <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
};

const StatCard = ({ label, value }: { label: string; value: string | number }) => (
  <Card className="p-5">
    <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
    <div className="font-display text-3xl font-bold mt-2">{value}</div>
  </Card>
);

const ListingsView = () => {
  const { user } = useAuth();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", category: "Vegetables", price_per_unit: "", unit: "kg", quantity_available: "", location: "" });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    if (!user) return;
    const { data } = await supabase.from("listings").select("*").eq("farmer_id", user.id).order("created_at", { ascending: false });
    setListings((data ?? []) as Listing[]);
    setLoading(false);
  };
  useEffect(() => { load(); }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    let image_url: string | null = null;
    if (imageFile) {
      const path = `${user.id}/${Date.now()}-${imageFile.name}`;
      const { error: upErr } = await supabase.storage.from("listings").upload(path, imageFile);
      if (upErr) { toast({ title: "Upload failed", description: upErr.message, variant: "destructive" }); setSaving(false); return; }
      image_url = supabase.storage.from("listings").getPublicUrl(path).data.publicUrl;
    }
    const { error } = await supabase.from("listings").insert({
      farmer_id: user.id,
      title: form.title,
      description: form.description || null,
      category: form.category,
      price_per_unit: Number(form.price_per_unit),
      unit: form.unit,
      quantity_available: Number(form.quantity_available),
      location: form.location || null,
      image_url,
    });
    setSaving(false);
    if (error) { toast({ title: "Failed", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Listing created" });
    setOpen(false);
    setForm({ title: "", description: "", category: "Vegetables", price_per_unit: "", unit: "kg", quantity_available: "", location: "" });
    setImageFile(null);
    load();
  };

  const remove = async (id: string) => {
    const { error } = await supabase.from("listings").delete().eq("id", id);
    if (error) toast({ title: "Failed", description: error.message, variant: "destructive" });
    else { toast({ title: "Deleted" }); load(); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-bold">My Listings</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild><Button variant="hero"><Plus className="h-4 w-4 mr-1" /> New Listing</Button></DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader><DialogTitle>Create a listing</DialogTitle></DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div><Label>Title</Label><Input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
              <div><Label>Description</Label><Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Category</Label>
                  <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {["Vegetables", "Fruits", "Grains", "Dairy", "Pulses", "Spices", "Other"].map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div><Label>Location</Label><Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></div>
                <div><Label>Price (₹)</Label><Input type="number" step="0.01" required value={form.price_per_unit} onChange={(e) => setForm({ ...form, price_per_unit: e.target.value })} /></div>
                <div><Label>Unit</Label><Input required value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} /></div>
                <div className="col-span-2"><Label>Quantity available</Label><Input type="number" step="0.01" required value={form.quantity_available} onChange={(e) => setForm({ ...form, quantity_available: e.target.value })} /></div>
                <div className="col-span-2"><Label>Image</Label><Input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] ?? null)} /></div>
              </div>
              <Button type="submit" variant="hero" className="w-full" disabled={saving}>{saving ? <Loader2 className="h-4 w-4 animate-spin" /> : "Create"}</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? <Loader2 className="h-6 w-6 animate-spin text-primary" /> : listings.length === 0 ? (
        <Card className="p-12 text-center text-muted-foreground">No listings yet. Create your first!</Card>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {listings.map((l) => (
            <Card key={l.id} className="overflow-hidden">
              <div className="aspect-video bg-muted grid place-items-center">
                {l.image_url ? <img src={l.image_url} alt={l.title} className="w-full h-full object-cover" /> : <ImageIcon className="h-8 w-8 text-muted-foreground" />}
              </div>
              <div className="p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold">{l.title}</h3>
                    <div className="text-xs text-muted-foreground">{l.category} • {l.location}</div>
                  </div>
                  <Badge variant={l.status === "active" ? "default" : "secondary"}>{l.status}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="font-display text-xl font-bold">₹{l.price_per_unit}<span className="text-sm font-normal text-muted-foreground">/{l.unit}</span></div>
                  <div className="text-sm text-muted-foreground">{l.quantity_available} {l.unit}</div>
                </div>
                <Button size="sm" variant="ghost" className="w-full text-destructive" onClick={() => remove(l.id)}><Trash2 className="h-4 w-4 mr-1" /> Delete</Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

const OrdersView = () => {
  const { user } = useAuth();
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data } = await supabase.from("order_items").select("*, listings(title), orders(id, status, delivery_address, created_at)").eq("farmer_id", user.id).order("created_at", { ascending: false });
      setItems(data ?? []);
    })();
  }, [user]);

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold">Incoming Orders</h1>
      <Card>
        <Table>
          <TableHeader>
            <TableRow><TableHead>Date</TableHead><TableHead>Item</TableHead><TableHead>Qty</TableHead><TableHead>Total</TableHead><TableHead>Status</TableHead></TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 && <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground py-8">No orders yet</TableCell></TableRow>}
            {items.map((it) => (
              <TableRow key={it.id}>
                <TableCell className="text-xs">{new Date(it.orders?.created_at).toLocaleDateString()}</TableCell>
                <TableCell>{it.listings?.title}</TableCell>
                <TableCell>{it.quantity}</TableCell>
                <TableCell>₹{(Number(it.quantity) * Number(it.unit_price)).toFixed(2)}</TableCell>
                <TableCell><Badge variant="secondary">{it.orders?.status}</Badge></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
};

const FarmerDashboard = () => (
  <DashboardLayout title="Farmer" nav={nav}>
    <Routes>
      <Route index element={<Overview />} />
      <Route path="listings" element={<ListingsView />} />
      <Route path="orders" element={<OrdersView />} />
    </Routes>
  </DashboardLayout>
);

export default FarmerDashboard;

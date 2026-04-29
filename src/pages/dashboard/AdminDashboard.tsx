import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { LayoutDashboard, Users, Sprout, ShoppingBag } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell, Legend } from "recharts";

const nav = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/listings", label: "Listings", icon: Sprout },
  { to: "/admin/orders", label: "Orders", icon: ShoppingBag },
];

const COLORS = ["hsl(var(--primary))", "hsl(var(--secondary))", "hsl(var(--accent))", "hsl(var(--muted-foreground))"];

const Overview = () => {
  const [stats, setStats] = useState({ users: 0, listings: 0, orders: 0, revenue: 0 });
  const [byRole, setByRole] = useState<any[]>([]);
  const [ordersByDay, setOrdersByDay] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      const [{ count: users }, { data: listings }, { data: orders }, { data: roles }] = await Promise.all([
        supabase.from("profiles").select("*", { count: "exact", head: true }),
        supabase.from("listings").select("id"),
        supabase.from("orders").select("total_amount, created_at"),
        supabase.from("user_roles").select("role"),
      ]);
      setStats({
        users: users ?? 0,
        listings: listings?.length ?? 0,
        orders: orders?.length ?? 0,
        revenue: (orders ?? []).reduce((s, o: any) => s + Number(o.total_amount), 0),
      });
      const counts: Record<string, number> = {};
      (roles ?? []).forEach((r: any) => { counts[r.role] = (counts[r.role] || 0) + 1; });
      setByRole(Object.entries(counts).map(([name, value]) => ({ name, value })));

      const byDay: Record<string, number> = {};
      (orders ?? []).forEach((o: any) => {
        const k = new Date(o.created_at).toLocaleDateString("en", { month: "short", day: "numeric" });
        byDay[k] = (byDay[k] || 0) + 1;
      });
      setOrdersByDay(Object.entries(byDay).map(([name, orders]) => ({ name, orders })));
    })();
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold">Admin Overview</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5"><div className="text-xs uppercase text-muted-foreground">Users</div><div className="font-display text-3xl font-bold mt-2">{stats.users}</div></Card>
        <Card className="p-5"><div className="text-xs uppercase text-muted-foreground">Listings</div><div className="font-display text-3xl font-bold mt-2">{stats.listings}</div></Card>
        <Card className="p-5"><div className="text-xs uppercase text-muted-foreground">Orders</div><div className="font-display text-3xl font-bold mt-2">{stats.orders}</div></Card>
        <Card className="p-5"><div className="text-xs uppercase text-muted-foreground">GMV</div><div className="font-display text-3xl font-bold mt-2">₹{stats.revenue.toFixed(0)}</div></Card>
      </div>
      <div className="grid lg:grid-cols-2 gap-4">
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Orders trend</h3>
          <div className="h-64"><ResponsiveContainer><LineChart data={ordersByDay}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
            <YAxis stroke="hsl(var(--muted-foreground))" />
            <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "0.5rem" }} />
            <Line type="monotone" dataKey="orders" stroke="hsl(var(--primary))" strokeWidth={2} />
          </LineChart></ResponsiveContainer></div>
        </Card>
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Users by role</h3>
          <div className="h-64"><ResponsiveContainer><PieChart>
            <Pie data={byRole} dataKey="value" nameKey="name" outerRadius={80} label>
              {byRole.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Pie>
            <Legend /><Tooltip />
          </PieChart></ResponsiveContainer></div>
        </Card>
      </div>
    </div>
  );
};

const UsersView = () => {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => {
    (async () => {
      const { data: profiles } = await supabase.from("profiles").select("*").order("created_at", { ascending: false });
      const { data: roles } = await supabase.from("user_roles").select("user_id, role");
      const roleMap: Record<string, string[]> = {};
      (roles ?? []).forEach((r: any) => { (roleMap[r.user_id] = roleMap[r.user_id] || []).push(r.role); });
      setRows((profiles ?? []).map((p: any) => ({ ...p, roles: roleMap[p.id] || [] })));
    })();
  }, []);
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold">Users</h1>
      <Card><Table>
        <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Phone</TableHead><TableHead>Roles</TableHead><TableHead>Joined</TableHead></TableRow></TableHeader>
        <TableBody>
          {rows.map((u) => (
            <TableRow key={u.id}>
              <TableCell className="font-medium">{u.full_name || "—"}</TableCell>
              <TableCell>{u.phone || "—"}</TableCell>
              <TableCell><div className="flex gap-1 flex-wrap">{u.roles.map((r: string) => <Badge key={r} variant="secondary">{r}</Badge>)}</div></TableCell>
              <TableCell className="text-xs text-muted-foreground">{new Date(u.created_at).toLocaleDateString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table></Card>
    </div>
  );
};

const ListingsView = () => {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => {
    (async () => {
      const { data } = await supabase.from("listings").select("*, profiles!listings_farmer_id_fkey(full_name)").order("created_at", { ascending: false });
      setRows(data ?? []);
    })();
  }, []);
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold">All Listings</h1>
      <Card><Table>
        <TableHeader><TableRow><TableHead>Title</TableHead><TableHead>Farmer</TableHead><TableHead>Price</TableHead><TableHead>Qty</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
        <TableBody>
          {rows.map((l) => (
            <TableRow key={l.id}>
              <TableCell className="font-medium">{l.title}</TableCell>
              <TableCell>{l.profiles?.full_name || "—"}</TableCell>
              <TableCell>₹{l.price_per_unit}/{l.unit}</TableCell>
              <TableCell>{l.quantity_available}</TableCell>
              <TableCell><Badge>{l.status}</Badge></TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table></Card>
    </div>
  );
};

const OrdersView = () => {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => {
    (async () => {
      const { data } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
      setRows(data ?? []);
    })();
  }, []);
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold">All Orders</h1>
      <Card><Table>
        <TableHeader><TableRow><TableHead>ID</TableHead><TableHead>Total</TableHead><TableHead>Status</TableHead><TableHead>Date</TableHead></TableRow></TableHeader>
        <TableBody>
          {rows.map((o) => (
            <TableRow key={o.id}>
              <TableCell className="font-mono text-xs">{o.id.slice(0, 8)}</TableCell>
              <TableCell>₹{Number(o.total_amount).toFixed(2)}</TableCell>
              <TableCell><Badge>{o.status}</Badge></TableCell>
              <TableCell className="text-xs">{new Date(o.created_at).toLocaleString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table></Card>
    </div>
  );
};

const AdminDashboard = () => (
  <DashboardLayout title="Admin" nav={nav}>
    <Routes>
      <Route index element={<Overview />} />
      <Route path="users" element={<UsersView />} />
      <Route path="listings" element={<ListingsView />} />
      <Route path="orders" element={<OrdersView />} />
    </Routes>
  </DashboardLayout>
);

export default AdminDashboard;

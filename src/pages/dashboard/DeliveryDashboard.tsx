import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Truck } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const nav = [{ to: "/delivery", label: "Deliveries", icon: Truck }];

const DeliveryDashboard = () => {
  const { user } = useAuth();
  const [deliveries, setDeliveries] = useState<any[]>([]);

  const load = async () => {
    if (!user) return;
    const { data } = await supabase.from("deliveries").select("*, orders(delivery_address, contact_phone, total_amount)").order("created_at", { ascending: false });
    setDeliveries(data ?? []);
  };
  useEffect(() => { load(); }, [user]);

  const claim = async (id: string) => {
    if (!user) return;
    const { error } = await supabase.from("deliveries").update({ delivery_user_id: user.id, status: "picked_up", picked_up_at: new Date().toISOString() }).eq("id", id);
    if (error) toast({ title: "Failed", description: error.message, variant: "destructive" });
    else { toast({ title: "Delivery claimed" }); load(); }
  };

  const updateStatus = async (id: string, status: string) => {
    const patch: any = { status };
    if (status === "delivered") patch.delivered_at = new Date().toISOString();
    const { error } = await supabase.from("deliveries").update(patch).eq("id", id);
    if (error) toast({ title: "Failed", description: error.message, variant: "destructive" });
    else load();
  };

  const mine = deliveries.filter((d) => d.delivery_user_id === user?.id);
  const available = deliveries.filter((d) => !d.delivery_user_id);

  return (
    <DashboardLayout title="Delivery" nav={nav}>
      <div className="space-y-8">
        <div>
          <h1 className="font-display text-3xl font-bold mb-4">My Deliveries</h1>
          {mine.length === 0 ? <Card className="p-8 text-center text-muted-foreground">No active deliveries.</Card> : (
            <div className="grid md:grid-cols-2 gap-3">
              {mine.map((d) => (
                <Card key={d.id} className="p-4 space-y-2">
                  <div className="flex justify-between"><div className="text-xs text-muted-foreground">#{d.order_id.slice(0, 8)}</div><Badge>{d.status}</Badge></div>
                  <div className="text-sm">{d.orders?.delivery_address}</div>
                  <div className="text-xs text-muted-foreground">{d.orders?.contact_phone} • ₹{d.orders?.total_amount}</div>
                  <div className="flex gap-2">
                    {d.status !== "in_transit" && d.status !== "delivered" && <Button size="sm" variant="outline" onClick={() => updateStatus(d.id, "in_transit")}>In transit</Button>}
                    {d.status !== "delivered" && <Button size="sm" variant="hero" onClick={() => updateStatus(d.id, "delivered")}>Mark delivered</Button>}
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="font-display text-2xl font-bold mb-4">Available</h2>
          {available.length === 0 ? <Card className="p-8 text-center text-muted-foreground">No unassigned deliveries.</Card> : (
            <div className="grid md:grid-cols-2 gap-3">
              {available.map((d) => (
                <Card key={d.id} className="p-4 space-y-2">
                  <div className="text-xs text-muted-foreground">#{d.order_id.slice(0, 8)}</div>
                  <div className="text-sm">{d.orders?.delivery_address}</div>
                  <div className="text-xs text-muted-foreground">₹{d.orders?.total_amount}</div>
                  <Button size="sm" variant="hero" onClick={() => claim(d.id)}>Claim</Button>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DeliveryDashboard;

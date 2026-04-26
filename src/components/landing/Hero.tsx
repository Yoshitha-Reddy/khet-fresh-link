import { Button } from "@/components/ui/button";
import { ArrowRight, BadgeCheck, Truck, Leaf } from "lucide-react";
import heroImage from "@/assets/hero-farmer.jpg";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-hero-gradient">
      <div className="container pt-16 pb-24 md:pt-24 md:pb-32 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-8 animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full bg-card border border-border px-4 py-1.5 text-xs font-semibold shadow-card">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Empowering 12,000+ Indian farmers
          </div>

          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
            Fresh produce <span className="italic text-primary">direct</span> from Indian farmers.
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
            Khetlink connects rural farms to urban kitchens — no middlemen, fairer prices, and same-day delivery coordinated through your neighborhood WhatsApp group.
          </p>

          <div className="flex flex-wrap gap-3">
            <Button variant="hero" size="xl">
              Order fresh produce <ArrowRight className="ml-1 h-5 w-5" />
            </Button>
            <Button variant="warm" size="xl">
              Join as a farmer
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-primary" /> Verified farms</div>
            <div className="flex items-center gap-2"><Truck className="h-4 w-4 text-secondary" /> Same-day delivery</div>
            <div className="flex items-center gap-2"><Leaf className="h-4 w-4 text-primary" /> 100% chemical-tested</div>
          </div>
        </div>

        <div className="lg:col-span-6 relative">
          <div className="relative rounded-[2rem] overflow-hidden shadow-elegant border border-border/50 animate-fade-up [animation-delay:120ms]">
            <img
              src={heroImage}
              alt="Indian farmer handing fresh vegetables directly to an urban customer"
              width={1536}
              height={1280}
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Floating cards */}
          <div className="hidden md:flex absolute -left-6 bottom-10 items-center gap-3 rounded-2xl bg-card border border-border px-4 py-3 shadow-elegant animate-float">
            <div className="h-10 w-10 rounded-xl bg-primary/10 grid place-items-center">
              <Leaf className="h-5 w-5 text-primary" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Harvested</div>
              <div className="text-sm font-semibold">Today, 5:30 AM</div>
            </div>
          </div>

          <div className="hidden md:flex absolute -right-4 top-12 items-center gap-3 rounded-2xl bg-card border border-border px-4 py-3 shadow-warm animate-float [animation-delay:1s]">
            <div className="h-10 w-10 rounded-xl bg-secondary/15 grid place-items-center">
              <Truck className="h-5 w-5 text-secondary" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Arriving in</div>
              <div className="text-sm font-semibold">2 hours</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import { Sprout, MessageCircle, Truck } from "lucide-react";

const steps = [
  {
    icon: Sprout,
    title: "Farmers list fresh harvest",
    desc: "Verified farmers post produce, prices and harvest dates straight from their fields.",
    tone: "primary",
  },
  {
    icon: MessageCircle,
    title: "Order via WhatsApp group",
    desc: "Join your neighborhood group, browse the daily basket, and place bulk or solo orders.",
    tone: "accent",
  },
  {
    icon: Truck,
    title: "Same-day doorstep delivery",
    desc: "Our logistics partners pick up at dawn and deliver to your apartment by evening.",
    tone: "secondary",
  },
];

export const HowItWorks = () => {
  return (
    <section id="how" className="py-24 md:py-32 bg-gradient-leaf">
      <div className="container">
        <div className="max-w-2xl mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">How it works</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">
            From the field to your kitchen in <em className="text-primary not-italic font-display italic">three simple steps</em>.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="group relative rounded-3xl bg-card border border-border p-8 shadow-card hover:shadow-elegant transition-smooth hover:-translate-y-1"
              >
                <div className="absolute top-6 right-6 font-display text-5xl font-bold text-muted-foreground/20">
                  0{i + 1}
                </div>
                <div className={`h-14 w-14 rounded-2xl grid place-items-center mb-6 ${
                  step.tone === "primary" ? "bg-primary/10 text-primary" :
                  step.tone === "secondary" ? "bg-secondary/15 text-secondary" :
                  "bg-accent/20 text-accent-foreground"
                }`}>
                  <Icon className="h-7 w-7" strokeWidth={2} />
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

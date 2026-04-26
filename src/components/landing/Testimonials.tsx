import { Star } from "lucide-react";

const items = [
  {
    quote: "I used to lose 30% of my harvest to middlemen. With Khetlink, my tomatoes reach Bengaluru kitchens the same day — and I'm paid that evening.",
    name: "Ramesh Patil",
    role: "Tomato farmer, Kolar",
    initials: "RP",
  },
  {
    quote: "Our apartment WhatsApp group orders together every Tuesday. The greens are crisper than anything in the supermarket, and 20% cheaper.",
    name: "Ananya Shetty",
    role: "Resident, HSR Layout",
    initials: "AS",
  },
  {
    quote: "Three pickups a day, clean routes, instant payouts. Khetlink treats delivery partners like real partners.",
    name: "Imran Sheikh",
    role: "Logistics partner, Pune",
    initials: "IS",
  },
];

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-muted/40">
      <div className="container">
        <div className="max-w-2xl mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Stories</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">
            Trusted across <em className="font-display italic text-secondary not-italic">villages and cities</em>.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((t) => (
            <figure key={t.name} className="rounded-3xl bg-card border border-border p-8 shadow-card flex flex-col gap-6">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <blockquote className="text-lg leading-relaxed font-display">
                "{t.quote}"
              </blockquote>
              <figcaption className="flex items-center gap-3 mt-auto pt-4 border-t border-border">
                <div className="h-11 w-11 rounded-full bg-gradient-primary text-primary-foreground grid place-items-center font-semibold">
                  {t.initials}
                </div>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

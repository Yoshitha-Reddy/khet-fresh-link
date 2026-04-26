import { Check } from "lucide-react";
import produceImage from "@/assets/produce-flatlay.jpg";

const farmerPerks = [
  "Earn up to 40% more by skipping middlemen",
  "Instant payments to your bank account",
  "Free quality verification & branding",
  "Direct relationship with loyal buyers",
];
const buyerPerks = [
  "Produce harvested within 24 hours",
  "Transparent pricing — no hidden markups",
  "Group orders unlock community discounts",
  "Trace every basket back to its farm",
];

export const Benefits = () => {
  return (
    <section id="benefits" className="py-24 md:py-32">
      <div className="container grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative order-2 lg:order-1">
          <div className="rounded-[2rem] overflow-hidden shadow-elegant border border-border/50">
            <img
              src={produceImage}
              alt="Top-down flat lay of fresh Indian vegetables and fruits"
              width={1280}
              height={896}
              loading="lazy"
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 rounded-2xl bg-gradient-warm text-secondary-foreground px-6 py-5 shadow-warm max-w-[220px] hidden md:block">
            <div className="font-display text-3xl font-bold">₹4.2 Cr</div>
            <div className="text-sm opacity-90">paid directly to farmers in 2025</div>
          </div>
        </div>

        <div className="order-1 lg:order-2 space-y-10">
          <div>
            <span className="text-sm font-semibold text-secondary uppercase tracking-widest">Why Khetlink</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">
              Fairer for farmers. Fresher for families.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-card border border-border p-6 shadow-card">
              <h3 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-primary" /> For Farmers
              </h3>
              <ul className="space-y-3">
                {farmerPerks.map(p => (
                  <li key={p} className="flex gap-2 text-sm text-muted-foreground">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-card border border-border p-6 shadow-card">
              <h3 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-secondary" /> For Buyers
              </h3>
              <ul className="space-y-3">
                {buyerPerks.map(p => (
                  <li key={p} className="flex gap-2 text-sm text-muted-foreground">
                    <Check className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

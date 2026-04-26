import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const CTA = () => (
  <section className="py-20">
    <div className="container">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-primary text-primary-foreground p-10 md:p-16 shadow-elegant">
        <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
        <div className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-secondary/40 blur-3xl" />
        <div className="relative grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
              Ready to taste the difference?
            </h2>
            <p className="mt-4 text-primary-foreground/85 text-lg max-w-md">
              Join thousands of families and farmers building India's fairest food supply chain.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Button variant="warm" size="xl">
              Order produce <ArrowRight className="ml-1 h-5 w-5" />
            </Button>
            <Button variant="outline" size="xl" className="bg-transparent border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
              Become a farmer
            </Button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

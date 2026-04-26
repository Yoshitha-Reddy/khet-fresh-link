import { Sprout, Instagram, Twitter, Facebook } from "lucide-react";

export const Footer = () => (
  <footer className="border-t border-border bg-muted/30">
    <div className="container py-16 grid gap-10 md:grid-cols-4">
      <div className="md:col-span-2 space-y-4">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-gradient-primary grid place-items-center shadow-soft">
            <Sprout className="h-5 w-5 text-primary-foreground" strokeWidth={2.5} />
          </div>
          <span className="font-display text-xl font-bold">Khetlink</span>
        </div>
        <p className="text-muted-foreground max-w-sm">
          From farm to city, fresh & fair. Building India's most transparent produce network — one neighborhood at a time.
        </p>
        <div className="flex gap-3 pt-2">
          {[Instagram, Twitter, Facebook].map((Icon, i) => (
            <a key={i} href="#" className="h-10 w-10 rounded-full border border-border grid place-items-center hover:bg-card transition-smooth" aria-label="Social link">
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
      <div>
        <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Product</h4>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li><a href="#how" className="hover:text-foreground">How it works</a></li>
          <li><a href="#benefits" className="hover:text-foreground">For farmers</a></li>
          <li><a href="#benefits" className="hover:text-foreground">For buyers</a></li>
          <li><a href="#faq" className="hover:text-foreground">FAQ</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>hello@khetlink.in</li>
          <li>+91 80 4567 8910</li>
          <li>Bengaluru, India</li>
        </ul>
      </div>
    </div>
    <div className="border-t border-border">
      <div className="container py-6 flex flex-col md:flex-row gap-2 justify-between text-xs text-muted-foreground">
        <p>© 2026 Khetlink. Made with love for Indian agriculture.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-foreground">Privacy</a>
          <a href="#" className="hover:text-foreground">Terms</a>
        </div>
      </div>
    </div>
  </footer>
);

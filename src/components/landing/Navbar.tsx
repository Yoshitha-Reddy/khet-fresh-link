import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Sprout } from "lucide-react";

export const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-xl bg-background/70 border-b border-border/50">
      <div className="container flex h-16 items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <div className="h-9 w-9 rounded-xl bg-gradient-primary grid place-items-center shadow-soft group-hover:scale-105 transition-smooth">
            <Sprout className="h-5 w-5 text-primary-foreground" strokeWidth={2.5} />
          </div>
          <span className="font-display text-xl font-bold tracking-tight">Khetlink</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#how" className="hover:text-foreground transition-smooth">How it works</a>
          <a href="#benefits" className="hover:text-foreground transition-smooth">Benefits</a>
          <a href="#testimonials" className="hover:text-foreground transition-smooth">Stories</a>
          <a href="#faq" className="hover:text-foreground transition-smooth">FAQ</a>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button variant="ghost" className="hidden sm:inline-flex">Sign in</Button>
          <Button variant="hero" size="sm">Get started</Button>
        </div>
      </div>
    </header>
  );
};

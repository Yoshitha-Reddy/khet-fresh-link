import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useAuth, dashboardPathFor } from "@/hooks/useAuth";
import logo from "@/assets/khetlink-logo.jpg";

export const Navbar = () => {
  const { user, roles } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-xl bg-background/70 border-b border-border/50">
      <div className="container flex h-16 items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <img src={logo} alt="Khetlink logo" className="h-9 w-9 rounded-xl object-cover shadow-soft group-hover:scale-105 transition-smooth" />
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
          {user ? (
            <Button variant="hero" size="sm" onClick={() => navigate(dashboardPathFor(roles))}>Dashboard</Button>
          ) : (
            <>
              <Button variant="ghost" className="hidden sm:inline-flex" asChild>
                <Link to="/auth">Sign in</Link>
              </Button>
              <Button variant="hero" size="sm" asChild>
                <Link to="/auth">Get started</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

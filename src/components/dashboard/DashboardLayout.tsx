import { ReactNode } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LogOut } from "lucide-react";
import logo from "@/assets/khetlink-logo.jpg";
import { cn } from "@/lib/utils";

interface NavItem {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface Props {
  title: string;
  nav: NavItem[];
  children: ReactNode;
}

export const DashboardLayout = ({ title, nav, children }: Props) => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen bg-background flex">
      <aside className="hidden md:flex w-64 flex-col border-r border-border bg-card/50 backdrop-blur-xl">
        <Link to="/" className="flex items-center gap-2 px-6 h-16 border-b border-border">
          <img src={logo} alt="" className="h-8 w-8 rounded-lg object-cover" />
          <span className="font-display font-bold">Khetlink</span>
        </Link>
        <div className="px-4 py-2 text-xs uppercase tracking-wider text-muted-foreground mt-4">{title}</div>
        <nav className="flex-1 px-3 py-2 space-y-1">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-smooth",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-soft"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )
              }
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-border space-y-2">
          <div className="text-xs text-muted-foreground truncate">{user?.email}</div>
          <div className="flex items-center justify-between">
            <ThemeToggle />
            <Button size="sm" variant="ghost" onClick={handleSignOut}>
              <LogOut className="h-4 w-4 mr-1" /> Sign out
            </Button>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="md:hidden sticky top-0 z-40 backdrop-blur-xl bg-background/70 border-b border-border h-14 flex items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="" className="h-7 w-7 rounded-lg object-cover" />
            <span className="font-display font-bold text-sm">{title}</span>
          </Link>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Button size="sm" variant="ghost" onClick={handleSignOut}><LogOut className="h-4 w-4" /></Button>
          </div>
        </header>

        <nav className="md:hidden flex overflow-x-auto gap-1 px-2 py-2 border-b border-border bg-card/50">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end
              className={({ isActive }) =>
                cn(
                  "flex-shrink-0 flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-smooth",
                  isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"
                )
              }
            >
              <item.icon className="h-3.5 w-3.5" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <main className="flex-1 p-4 md:p-8 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
};

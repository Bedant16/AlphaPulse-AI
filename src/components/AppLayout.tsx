import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Bell, Bot, Compass, LayoutDashboard, Menu, Newspaper, Settings, Star, Sun, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { GlobalSearch } from "./GlobalSearch";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const navItems = [
  { to: "/app", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/app/markets", label: "Markets", icon: Compass },
  { to: "/app/watchlist", label: "Watchlist", icon: Star },
  { to: "/app/signals", label: "Signals", icon: Bot },
  { to: "/app/news", label: "News", icon: Newspaper },
  { to: "/app/alerts", label: "Alerts", icon: Bell },
  { to: "/app/settings", label: "Settings", icon: Settings },
];

export const AppLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  // Close mobile sidebar on route change
  const handleNavClick = () => setMobileOpen(false);

  return (
    <div className="min-h-screen flex w-full bg-background">
      {/* Sidebar (desktop) */}
      <aside className="hidden lg:flex w-60 flex-col border-r border-sidebar-border bg-sidebar fixed inset-y-0 z-40">
        <div className="h-16 flex items-center px-5 border-b border-sidebar-border">
          <Link to="/" aria-label="Go to home" className="hover:opacity-80 transition-opacity"><Logo /></Link>
        </div>
        <nav className="flex-1 px-3 py-5 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all group",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-card"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                )
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon className={cn("h-4 w-4 transition-colors", isActive && "text-primary")} />
                  <span>{item.label}</span>
                  {isActive && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary shadow-glow" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="p-3 border-t border-sidebar-border">
          <div className="glass rounded-xl p-3 space-y-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-success animate-glow-pulse" />
              <p className="text-xs font-semibold">Markets Open</p>
            </div>
            <p className="text-[10px] text-muted-foreground">NYSE · 14:32 ET</p>
            <Button size="sm" className="w-full bg-gradient-primary hover:opacity-90 text-xs">Upgrade to Pro</Button>
          </div>
        </div>
      </aside>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="relative w-64 bg-sidebar border-r border-sidebar-border flex flex-col animate-slide-in-right">
            <div className="h-16 flex items-center justify-between px-5 border-b border-sidebar-border">
              <Logo />
              <Button size="icon" variant="ghost" onClick={() => setMobileOpen(false)}><X className="h-4 w-4" /></Button>
            </div>
            <nav className="flex-1 px-3 py-5 space-y-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={handleNavClick}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                      isActive
                        ? "bg-sidebar-accent text-sidebar-accent-foreground"
                        : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                    )
                  }
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col lg:pl-60">
        {/* Topbar */}
        <header className="h-16 border-b border-border/50 glass sticky top-0 z-30 flex items-center px-4 lg:px-6 gap-3">
          <Button size="icon" variant="ghost" className="lg:hidden" onClick={() => setMobileOpen(true)}>
            <Menu className="h-5 w-5" />
          </Button>

          <GlobalSearch />

          <div className="flex-1 sm:hidden" />

          <Badge variant="outline" className="bg-success/10 border-success/30 text-success hidden md:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-glow-pulse mr-1.5" />
            Live
          </Badge>

          <Button size="icon" variant="ghost"><Sun className="h-4 w-4" /></Button>
          <Button size="icon" variant="ghost" className="relative">
            <Bell className="h-4 w-4" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive shadow-glow" />
          </Button>
          <div className="h-9 w-9 rounded-full bg-gradient-purple flex items-center justify-center font-semibold text-sm text-primary-foreground shadow-glow">
            AP
          </div>
        </header>

        <main key={location.pathname} className="flex-1 p-4 lg:p-8 animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

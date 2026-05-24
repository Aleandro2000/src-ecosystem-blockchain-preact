import { useState } from "preact/hooks";
import { Menu, X, LayoutDashboard, UserPlus, BarChart2, ArrowLeftRight, ChevronLeft } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logoImg from "../assets/logo.png";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/onboarding", label: "Onboarding", icon: UserPlus },
  { to: "/api", label: "API Data", icon: BarChart2 },
  { to: "/transaction", label: "Transfer", icon: ArrowLeftRight },
];

export function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const { pathname } = useLocation();

  return (
    <aside
      className={`glass-strong fixed left-0 top-0 z-40 hidden h-screen flex-col border-r border-border transition-all duration-300 md:flex ${
        collapsed ? "w-[72px]" : "w-60"
      }`}
    >
      <div className="flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2.5 overflow-hidden">
          <img src={logoImg} alt="Logo" className="h-8 w-8 shrink-0 rounded-lg" />
          {!collapsed && <span className="gradient-text text-lg font-bold tracking-tight">SRC</span>}
        </Link>
        <button onClick={onToggle} className="text-text-muted transition-colors hover:text-text-primary">
          <ChevronLeft size={18} className={`transition-transform ${collapsed ? "rotate-180" : ""}`} />
        </button>
      </div>

      <nav className="mt-4 flex flex-1 flex-col gap-1 px-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              title={collapsed ? item.label : undefined}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                active
                  ? "bg-primary/15 text-primary-light glow-purple"
                  : "text-text-secondary hover:bg-white/5 hover:text-text-primary"
              }`}
            >
              <Icon size={20} className="shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-3">
        {!collapsed && (
          <div className="flex items-center justify-center gap-1.5 rounded-full bg-cyan/10 px-3 py-1.5 text-xs font-semibold text-cyan">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan" />
            Live
          </div>
        )}
        {collapsed && (
          <div className="flex justify-center">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan" />
          </div>
        )}
      </div>
    </aside>
  );
}

export function TopNav() {
  const { pathname } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="glass-strong sticky top-0 z-50 md:hidden">
      <div className="flex h-14 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <img src={logoImg} alt="Logo" className="h-7 w-7 rounded-lg" />
          <span className="gradient-text font-bold">SRC</span>
        </Link>

        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-text-secondary">
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="animate-slide-up border-t border-border bg-surface/95 backdrop-blur-xl">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-5 py-3 text-sm font-medium transition-colors ${
                  pathname === item.to ? "bg-primary/10 text-primary-light" : "text-text-secondary"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}

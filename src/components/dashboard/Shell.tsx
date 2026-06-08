import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  LayoutDashboard, Map, Newspaper, AlertTriangle, Sparkles,
  ClipboardCheck, Users, Settings, Bell, ChevronLeft, ChevronRight,
  Sun, Moon, Search,
} from "lucide-react";

type NavItem = { to: string; label: string; icon: typeof LayoutDashboard; highlight?: boolean };
const NAV: NavItem[] = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/map", label: "LGA Map & Zones", icon: Map },
  { to: "/reports", label: "Citizen Reports", icon: Newspaper },
  { to: "/alerts", label: "Alerts & Escalations", icon: AlertTriangle },
  { to: "/intelligence", label: "Tarié Intelligence", icon: Sparkles, highlight: true },
  { to: "/projects", label: "Projects & Accountability", icon: ClipboardCheck },
  { to: "/demographics", label: "Demographics", icon: Users },
  { to: "/settings", label: "Settings", icon: Settings },
];

export function Shell({ children }: { children?: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const pathname = useRouterState({ select: s => s.location.pathname });

  const today = new Date().toLocaleDateString("en-NG", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

  return (
    <div className={theme === "light" ? "light" : ""}>
      <div className="min-h-screen w-full flex bg-background text-foreground relative z-10">
        {/* Sidebar */}
        <aside
          className={`${collapsed ? "w-16" : "w-64"} shrink-0 bg-sidebar text-sidebar-foreground border-r border-sidebar-border flex flex-col transition-[width] duration-200 sticky top-0 h-screen`}
        >
          <div className="h-16 flex items-center gap-3 px-4 border-b border-sidebar-border">
            <div className="size-9 rounded-md bg-gold text-forest-dark grid place-items-center font-display font-bold text-xl shrink-0">T</div>
            {!collapsed && (
              <div className="leading-tight">
                <div className="font-display text-xl tracking-tight">Tarié</div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-sidebar-foreground/60">Governance Intelligence</div>
              </div>
            )}
          </div>

          <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
            {NAV.map((item) => {
              const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={[
                    "group flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors relative",
                    active
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/75 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
                    item.highlight && !active ? "text-gold" : "",
                  ].join(" ")}
                >
                  {active && <span className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-r bg-gold" />}
                  <Icon className="size-4 shrink-0" />
                  {!collapsed && (
                    <span className="truncate flex-1">{item.label}</span>
                  )}
                  {!collapsed && item.highlight && (
                    <span className="size-1.5 rounded-full bg-gold animate-pulse-dot" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="p-2 border-t border-sidebar-border">
            <button
              onClick={() => setCollapsed(v => !v)}
              className="w-full flex items-center justify-center gap-2 rounded-md px-3 py-2 text-xs text-sidebar-foreground/60 hover:bg-sidebar-accent/60"
            >
              {collapsed ? <ChevronRight className="size-4" /> : (<><ChevronLeft className="size-4" /> Collapse</>)}
            </button>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Top bar */}
          <header className="h-16 border-b border-border bg-background/70 backdrop-blur sticky top-0 z-20 flex items-center px-6 gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Viewing as</div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-card border border-border text-sm">
                <span className="size-1.5 rounded-full bg-status-green" />
                <span className="font-medium">Delta State</span>
                <span className="text-muted-foreground">|</span>
                <span className="text-muted-foreground">Executive Overview</span>
                <ChevronRight className="size-3.5 text-muted-foreground rotate-90" />
              </div>
            </div>

            {collapsed ? (
              <button
                aria-label="Search"
                className="size-9 rounded-md border border-border grid place-items-center hover:bg-card text-muted-foreground"
              >
                <Search className="size-4" />
              </button>
            ) : (
              <div className="flex-1 max-w-md hidden md:flex items-center gap-2 px-3 py-2 rounded-md bg-card border border-border">
                <Search className="size-4 text-muted-foreground shrink-0" />
                <input
                  type="text"
                  placeholder="Search"
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
                <span className="text-[10px] px-1.5 py-0.5 rounded border border-border text-muted-foreground shrink-0">⌘K</span>
              </div>
            )}

            <div className="ml-auto flex items-center gap-4">
              <span className="hidden lg:block text-xs text-muted-foreground">{today}</span>
              <button onClick={() => setTheme(t => t === "dark" ? "light" : "dark")} className="size-9 rounded-md border border-border grid place-items-center hover:bg-card">
                {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
              </button>
              <button className="size-9 rounded-md border border-border grid place-items-center hover:bg-card relative">
                <Bell className="size-4" />
                <span className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-status-red" />
              </button>
              <div className="flex items-center gap-3 pl-4 border-l border-border">
                <div className="text-right leading-tight hidden sm:block">
                  <div className="text-sm font-medium">Hon. Adaeze Okocha</div>
                  <div className="text-[11px] text-muted-foreground">Commissioner, Special Duties</div>
                </div>
                <div className="size-9 rounded-full bg-gradient-to-br from-gold to-gold-bright text-forest-dark grid place-items-center font-semibold text-sm">AO</div>
              </div>
            </div>
          </header>

          <main className="flex-1 p-6 lg:p-8 overflow-x-hidden">
            {children ?? <Outlet />}
          </main>
        </div>
      </div>
    </div>
  );
}

export function SectionTitle({ eyebrow, title, action }: { eyebrow?: string; title: string; action?: ReactNode }) {
  return (
    <div className="flex items-end justify-between gap-4 mb-4">
      <div>
        {eyebrow && <div className="text-[10px] uppercase tracking-[0.2em] text-gold mb-1">{eyebrow}</div>}
        <h2 className="font-display text-2xl tracking-tight">{title}</h2>
      </div>
      {action}
    </div>
  );
}

export function GoldRule() { return <div className="gold-rule my-6 opacity-40" />; }

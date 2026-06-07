import { createFileRoute } from "@tanstack/react-router";
import { Shell, SectionTitle } from "@/components/dashboard/Shell";
import { DeltaMap } from "@/components/dashboard/DeltaMap";
import { ReportFeed } from "@/components/dashboard/ReportFeed";
import { KPI, WEEKLY_TREND, LGAS } from "@/lib/mock-data";
import { Users, Activity, AlertOctagon, Clock, TrendingUp, TrendingDown } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Overview · Tarié Governance Intelligence" },
      { name: "description", content: "Delta State executive overview: live citizen signal, LGA zone status, and pending government responses." },
    ],
  }),
  component: Overview,
});

function Overview() {
  return (
    <Shell>
      <div className="mb-6">
        <div className="text-[10px] uppercase tracking-[0.2em] text-gold mb-1">Executive Overview</div>
        <h1 className="font-display text-3xl tracking-tight">Good morning, Commissioner.</h1>
        <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
          Civic signal across Delta State's 25 LGAs, synthesized from the citizen network. <span className="text-gold">3 zones</span> are currently flagged critical.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Kpi icon={Users} label="Registered Citizens" value={KPI.citizens.toLocaleString()} delta="+1.4% wk" trend="up" />
        <Kpi icon={Activity} label="Active Reports (7d)" value={KPI.weeklyReports.toLocaleString()} delta="+18.2% wk" trend="up" />
        <Kpi icon={AlertOctagon} label="Red Zone LGAs" value={`${KPI.redZones} / ${KPI.redZoneTotal}`} delta="+1 since Mon" trend="down" tone="red" />
        <Kpi icon={Clock} label="Pending Gov Responses" value={KPI.pending.toString()} delta="-12 today" trend="up" tone="warn" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-8">
        <div className="xl:col-span-2"><DeltaMap /></div>
        <div><ReportFeed /></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-lg border border-border bg-card p-5">
          <SectionTitle eyebrow="7-day trend" title="Report volume by category" />
          <TrendChart />
        </div>
        <div className="rounded-lg border border-border bg-card p-5">
          <SectionTitle eyebrow="Civic participation" title="Top reporting LGAs" />
          <ol className="space-y-3">
            {[...LGAS].sort((a, b) => b.reports - a.reports).slice(0, 7).map((l, i) => (
              <li key={l.id} className="flex items-center gap-3">
                <span className="font-display text-lg w-6 text-gold">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{l.name}</div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden mt-1">
                    <div className="h-full bg-gradient-to-r from-gold to-gold-bright" style={{ width: `${(l.reports / 412) * 100}%` }} />
                  </div>
                </div>
                <span className="text-xs text-muted-foreground font-mono">{l.reports}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Shell>
  );
}

function Kpi({ icon: Icon, label, value, delta, trend, tone }: {
  icon: typeof Users; label: string; value: string; delta: string; trend: "up" | "down"; tone?: "red" | "warn";
}) {
  const toneRing = tone === "red" ? "ring-1 ring-status-red/30" : tone === "warn" ? "ring-1 ring-status-yellow/25" : "";
  return (
    <div className={`rounded-lg border border-border bg-card p-5 relative overflow-hidden ${toneRing}`}>
      <div className="absolute top-0 right-0 size-24 rounded-full bg-gold/5 blur-2xl" />
      <div className="flex items-start justify-between mb-4 relative">
        <div className="size-9 rounded-md bg-background border border-border grid place-items-center">
          <Icon className="size-4 text-gold" />
        </div>
        <span className={`inline-flex items-center gap-1 text-[11px] ${trend === "up" ? "text-status-green" : "text-status-red"}`}>
          {trend === "up" ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
          {delta}
        </span>
      </div>
      <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-1">{label}</div>
      <div className="font-display text-3xl tracking-tight">{value}</div>
    </div>
  );
}

function TrendChart() {
  const cats = ["Infrastructure", "Safety", "Health", "Corruption", "Emergency"] as const;
  const colors: Record<string, string> = {
    Infrastructure: "var(--color-gold)",
    Safety: "var(--color-status-yellow)",
    Health: "var(--color-status-green)",
    Corruption: "var(--color-forest-mid)",
    Emergency: "var(--color-status-red)",
  };
  const w = 600, h = 220, pad = 28;
  const max = Math.max(...WEEKLY_TREND.flatMap(d => cats.map(c => d[c]))) * 1.1;
  const x = (i: number) => pad + (i * (w - pad * 2)) / (WEEKLY_TREND.length - 1);
  const y = (v: number) => h - pad - (v / max) * (h - pad * 2);

  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
        {[0, 0.25, 0.5, 0.75, 1].map(t => (
          <line key={t} x1={pad} x2={w - pad} y1={pad + t * (h - pad * 2)} y2={pad + t * (h - pad * 2)} stroke="var(--color-border)" strokeWidth="1" strokeDasharray="2 4" />
        ))}
        {cats.map(c => (
          <polyline
            key={c}
            fill="none"
            stroke={colors[c]}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={WEEKLY_TREND.map((d, i) => `${x(i)},${y(d[c])}`).join(" ")}
          />
        ))}
        {WEEKLY_TREND.map((d, i) => (
          <text key={d.day} x={x(i)} y={h - 8} fontSize="10" textAnchor="middle" fill="var(--color-muted-foreground)" fontFamily="var(--font-sans)">{d.day}</text>
        ))}
      </svg>
      <div className="flex flex-wrap gap-3 mt-2">
        {cats.map(c => (
          <span key={c} className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <span className="size-2 rounded-full" style={{ background: colors[c] }} /> {c}
          </span>
        ))}
      </div>
    </div>
  );
}

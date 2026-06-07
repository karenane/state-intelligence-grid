import { createFileRoute } from "@tanstack/react-router";
import { Shell, SectionTitle } from "@/components/dashboard/Shell";
import { REPORTS, relativeTime } from "@/lib/mock-data";
import { AlertTriangle, Siren, Users, Clock } from "lucide-react";

export const Route = createFileRoute("/alerts")({
  head: () => ({ meta: [{ title: "Alerts & Escalations · Tarié" }] }),
  component: AlertsPage,
});

function AlertsPage() {
  // Escalated or emergency reports with high upvotes
  const alerts = REPORTS
    .filter(r => r.status === "Escalated" || r.category === "Emergency" || r.upvotes > 200)
    .slice(0, 8)
    .map((r, i) => ({
      ...r,
      severity: r.category === "Emergency" ? "critical" as const : i % 3 === 0 ? "high" as const : "elevated" as const,
      citizenCount: 12 + ((i * 31) % 248),
      daysUnresolved: (i * 2 + 3) % 14,
    }));

  return (
    <Shell>
      <SectionTitle eyebrow="High priority" title="Alerts & Escalations" action={
        <div className="text-xs text-status-red inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-status-red animate-pulse" />{alerts.length} active</div>
      } />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {alerts.map(a => (
          <div key={a.id} className="rounded-lg border border-border bg-card overflow-hidden">
            <div className={`h-1 ${a.severity === "critical" ? "bg-status-red" : a.severity === "high" ? "bg-status-yellow" : "bg-gold"}`} />
            <div className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  {a.category === "Emergency" ? <Siren className="size-5 text-status-red" /> : <AlertTriangle className="size-5 text-status-yellow" />}
                  <span className={`px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider border ${
                    a.severity === "critical" ? "bg-status-red/15 text-status-red border-status-red/40" :
                    a.severity === "high" ? "bg-status-yellow/15 text-status-yellow border-status-yellow/40" :
                    "bg-gold/15 text-gold border-gold/40"
                  }`}>{a.severity}</span>
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{a.category}</span>
                </div>
                <span className="font-mono text-[10px] text-muted-foreground">{a.id}</span>
              </div>
              <h3 className="font-display text-lg leading-snug mb-1">{a.description}</h3>
              <div className="text-xs text-muted-foreground mb-4">{a.lga} · {a.ward} · first reported {relativeTime(a.submittedMinutesAgo)}</div>

              <div className="grid grid-cols-3 gap-3 mb-4">
                <Mini icon={Users} label="Citizens" value={a.citizenCount.toString()} />
                <Mini icon={Clock} label="Unresolved" value={`${a.daysUnresolved}d`} />
                <Mini icon={AlertTriangle} label="Priority" value={(a.priority * 100).toFixed(0)} />
              </div>

              <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Severity</div>
              <div className="h-2 rounded-full bg-muted overflow-hidden mb-4">
                <div className={`h-full ${a.severity === "critical" ? "bg-status-red" : a.severity === "high" ? "bg-status-yellow" : "bg-gold"}`}
                  style={{ width: `${a.severity === "critical" ? 92 : a.severity === "high" ? 71 : 54}%` }} />
              </div>

              <div className="flex gap-2">
                <button className="flex-1 px-3 py-2 rounded-md bg-gold text-forest-dark font-medium text-sm">Assign to Department</button>
                <button className="px-3 py-2 rounded-md border border-border text-sm hover:bg-muted">Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Shell>
  );
}

function Mini({ icon: Icon, label, value }: { icon: typeof Users; label: string; value: string }) {
  return (
    <div className="rounded-md border border-border bg-background/40 p-2">
      <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-muted-foreground"><Icon className="size-3" />{label}</div>
      <div className="font-display text-lg">{value}</div>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Shell, SectionTitle } from "@/components/dashboard/Shell";
import { PROJECTS } from "@/lib/mock-data";
import { AlertTriangle, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/projects")({
  head: () => ({ meta: [{ title: "Projects & Accountability · Tarié" }] }),
  component: ProjectsPage,
});

function formatBudget(n: number) {
  if (n >= 1e9) return `₦${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `₦${(n / 1e6).toFixed(0)}M`;
  return `₦${n.toLocaleString()}`;
}

function ProjectsPage() {
  return (
    <Shell>
      <SectionTitle eyebrow="Accountability" title="Projects & Discrepancy Tracker" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {PROJECTS.map(p => (
          <div key={p.id} className={`rounded-lg border bg-card p-5 ${p.discrepancy ? "border-status-yellow/50" : "border-border"}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{p.category}</span>
              {p.discrepancy ? (
                <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-status-yellow/15 text-status-yellow border border-status-yellow/40">
                  <AlertTriangle className="size-3" />Discrepancy
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-status-green/15 text-status-green border border-status-green/40">
                  <CheckCircle2 className="size-3" />Aligned
                </span>
              )}
            </div>
            <h3 className="font-display text-lg leading-snug mb-1">{p.name}</h3>
            <div className="text-xs text-muted-foreground mb-4">{p.lga} · {p.ward} · <span className="font-mono">{p.id}</span></div>

            <div className="space-y-2 text-sm">
              <Row k="Budget" v={formatBudget(p.budget)} mono />
              <Row k="Official status" v={p.officialStatus} />
              <Row k="Citizen status" v={p.citizenStatus} tone={p.discrepancy ? "warn" : "ok"} />
            </div>

            <button className="mt-4 w-full text-xs px-3 py-2 rounded-md border border-border hover:bg-muted">View project file</button>
          </div>
        ))}
      </div>
    </Shell>
  );
}

function Row({ k, v, mono, tone }: { k: string; v: string; mono?: boolean; tone?: "ok" | "warn" }) {
  return (
    <div className="flex justify-between gap-3">
      <span className="text-muted-foreground text-xs">{k}</span>
      <span className={`text-sm ${mono ? "font-mono" : ""} ${tone === "warn" ? "text-status-yellow" : ""}`}>{v}</span>
    </div>
  );
}

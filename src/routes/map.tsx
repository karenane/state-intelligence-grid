import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Shell, SectionTitle } from "@/components/dashboard/Shell";
import { DeltaMap, ZoneBadge } from "@/components/dashboard/DeltaMap";
import { LGAS, type LGA } from "@/lib/mock-data";
import { X } from "lucide-react";

export const Route = createFileRoute("/map")({
  head: () => ({ meta: [{ title: "LGA Map & Zones · Tarié" }] }),
  component: MapPage,
});

function MapPage() {
  const [selected, setSelected] = useState<LGA | null>(null);
  const [statusFilter, setStatusFilter] = useState<"all" | LGA["status"]>("all");

  return (
    <Shell>
      <SectionTitle eyebrow="Geo intelligence" title="LGA Map & Zones" />

      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-4">
        <aside className="rounded-lg border border-border bg-card p-4 space-y-5 h-fit">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-2">Zone status</div>
            <div className="space-y-1">
              {(["all", "red", "yellow", "green"] as const).map(s => (
                <button key={s} onClick={() => setStatusFilter(s)}
                  className={`w-full text-left px-2.5 py-1.5 rounded text-sm capitalize ${statusFilter === s ? "bg-accent text-accent-foreground" : "hover:bg-muted"}`}>
                  {s === "all" ? "All zones" : s}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-2">Category</div>
            <div className="space-y-1.5">
              {["Infrastructure", "Safety", "Health", "Corruption", "Emergency"].map(c => (
                <label key={c} className="flex items-center gap-2 text-sm">
                  <input type="checkbox" defaultChecked className="accent-gold" /> {c}
                </label>
              ))}
            </div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-2">Date range</div>
            <select className="w-full bg-input rounded-md px-2 py-1.5 text-sm border border-border">
              <option>Last 7 days</option><option>Last 30 days</option><option>This quarter</option>
            </select>
          </div>
        </aside>

        <div>
          <DeltaMap onSelect={setSelected} />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
            {LGAS.filter(l => statusFilter === "all" || l.status === statusFilter).map(l => (
              <button key={l.id} onClick={() => setSelected(l)} className="text-left rounded-md border border-border bg-card p-3 hover:border-gold/50 transition">
                <div className="flex items-center justify-between mb-1">
                  <div className="text-sm font-medium truncate">{l.name}</div>
                  <ZoneBadge status={l.status} />
                </div>
                <div className="text-[11px] text-muted-foreground">{l.reports} reports · {l.responseRate}% resp.</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {selected && (
        <div className="fixed inset-y-0 right-0 w-full max-w-md bg-popover border-l border-border shadow-2xl z-40 animate-fade-up overflow-y-auto">
          <div className="p-5 border-b border-border flex items-start justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-wider text-gold">LGA Detail</div>
              <h3 className="font-display text-2xl">{selected.name}</h3>
              <div className="text-sm text-muted-foreground">{selected.chairman}</div>
            </div>
            <button onClick={() => setSelected(null)} className="size-8 rounded-md hover:bg-muted grid place-items-center"><X className="size-4" /></button>
          </div>
          <div className="p-5 space-y-5">
            <div className="flex items-center gap-3">
              <ZoneBadge status={selected.status} />
              <span className="text-xs text-muted-foreground">Trend: <span className={selected.trend === "improving" ? "text-status-green" : selected.trend === "worsening" ? "text-status-red" : "text-foreground"}>{selected.trend}</span></span>
            </div>
            <Stat label="Government response rate" value={`${selected.responseRate}%`} bar={selected.responseRate} />
            <Stat label="Reports this week" value={selected.reports.toString()} bar={Math.min(100, (selected.reports / 4) | 0)} />
            <div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-2">Top 5 issues this week</div>
              <ul className="space-y-1.5">
                {selected.topIssues.map((i, idx) => (
                  <li key={idx} className="text-sm flex gap-2"><span className="text-gold font-mono">{idx + 1}.</span>{i}</li>
                ))}
              </ul>
            </div>
            <div className="text-xs text-muted-foreground border-t border-border pt-3">Last government activity: <span className="text-foreground">{selected.lastGovActivity}</span></div>
            <button className="w-full px-3 py-2 rounded-md bg-gold text-forest-dark font-medium text-sm">Open full LGA dossier</button>
          </div>
        </div>
      )}
    </Shell>
  );
}

function Stat({ label, value, bar }: { label: string; value: string; bar: number }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1"><span className="text-muted-foreground">{label}</span><span className="font-medium">{value}</span></div>
      <div className="h-1.5 rounded-full bg-muted overflow-hidden"><div className="h-full bg-gradient-to-r from-gold to-gold-bright" style={{ width: `${bar}%` }} /></div>
    </div>
  );
}

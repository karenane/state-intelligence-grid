import { createFileRoute } from "@tanstack/react-router";
import { Shell, SectionTitle } from "@/components/dashboard/Shell";
import { DEMOGRAPHICS } from "@/lib/mock-data";

export const Route = createFileRoute("/demographics")({
  head: () => ({ meta: [{ title: "Demographics & Participation · Tarié" }] }),
  component: DemoPage,
});

function DemoPage() {
  const totalAge = DEMOGRAPHICS.byAge.reduce((s, x) => s + x.value, 0);
  const totalGender = DEMOGRAPHICS.byGender.reduce((s, x) => s + x.value, 0);

  return (
    <Shell>
      <SectionTitle eyebrow="Citizen network" title="Demographics & Participation" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        <div className="rounded-lg border border-border bg-card p-5">
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-3">By age</div>
          <div className="space-y-3">
            {DEMOGRAPHICS.byAge.map(a => (
              <div key={a.bucket}>
                <div className="flex justify-between text-sm mb-1"><span>{a.bucket}</span><span className="font-mono text-xs text-muted-foreground">{a.value.toLocaleString()}</span></div>
                <div className="h-2 rounded-full bg-muted overflow-hidden"><div className="h-full bg-gradient-to-r from-gold to-gold-bright" style={{ width: `${(a.value / totalAge) * 100}%` }} /></div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-5">
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-3">By gender</div>
          <div className="flex items-end gap-2 h-40 mb-3">
            {DEMOGRAPHICS.byGender.map((g, i) => (
              <div key={g.label} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full rounded-t-md" style={{
                  height: `${(g.value / totalGender) * 100}%`,
                  background: i === 0 ? "var(--color-gold)" : i === 1 ? "var(--color-forest-mid)" : "var(--color-muted-foreground)",
                }} />
                <div className="text-[11px] text-muted-foreground">{g.label}</div>
              </div>
            ))}
          </div>
          <div className="text-xs text-muted-foreground">Total registered: <span className="text-foreground font-mono">{totalGender.toLocaleString()}</span></div>
        </div>

        <div className="rounded-lg border border-border bg-card p-5">
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-3">Participation pulse</div>
          <div className="font-display text-5xl text-gold mb-2">73.4%</div>
          <div className="text-sm">of registered citizens have engaged in the last 30 days.</div>
          <div className="text-xs text-muted-foreground mt-2">+4.2pp vs prior 30-day window.</div>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-5">
        <SectionTitle eyebrow="Civic leaderboard" title="Top participating LGAs" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {DEMOGRAPHICS.topLgas.map((l, i) => (
            <div key={l.id} className="flex items-center gap-3 p-3 rounded-md border border-border">
              <span className="font-display text-2xl text-gold w-8">{i + 1}</span>
              <div className="flex-1 min-w-0">
                <div className="font-medium truncate">{l.name}</div>
                <div className="text-[11px] text-muted-foreground">{l.reports} reports · {l.responseRate}% gov response</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}

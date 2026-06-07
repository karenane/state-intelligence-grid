import { useState } from "react";
import { LGAS, type LGA } from "@/lib/mock-data";

interface Props {
  highlightedId?: string | null;
  onSelect?: (lga: LGA) => void;
  compact?: boolean;
}

const STATUS_BG: Record<LGA["status"], string> = {
  green: "bg-status-green/20 border-status-green/50 text-status-green",
  yellow: "bg-status-yellow/15 border-status-yellow/45 text-status-yellow",
  red: "bg-status-red/20 border-status-red/55 text-status-red animate-zone-red",
};

export function DeltaMap({ highlightedId, onSelect, compact }: Props) {
  const [hover, setHover] = useState<LGA | null>(null);

  const cols = 8;
  const rows = 7;

  return (
    <div className="relative rounded-lg border border-border bg-card overflow-hidden">
      <div className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="px-4 py-3 border-b border-border flex items-center justify-between bg-background/40 relative z-10">
        <div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-gold">Delta State</div>
          <div className="font-display text-lg leading-tight">25 LGA Zone Status</div>
        </div>
        <div className="flex items-center gap-3 text-[11px]">
          <Legend color="bg-status-green" label="Stable" />
          <Legend color="bg-status-yellow" label="Elevated" />
          <Legend color="bg-status-red" label="Critical" />
        </div>
      </div>

      <div className={`relative p-4 ${compact ? "" : "min-h-[420px]"}`}>
        <div
          className="grid gap-1.5 relative z-10"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${rows}, minmax(${compact ? 40 : 56}px, auto))` }}
        >
          {LGAS.map((lga) => {
            const highlighted = highlightedId === lga.id;
            return (
              <button
                key={lga.id}
                onMouseEnter={() => setHover(lga)}
                onMouseLeave={() => setHover(null)}
                onClick={() => onSelect?.(lga)}
                style={{ gridColumn: lga.col, gridRow: lga.row }}
                className={[
                  "rounded-md border text-left p-2 transition-all",
                  STATUS_BG[lga.status],
                  highlighted ? "ring-2 ring-gold ring-offset-2 ring-offset-card scale-105 z-20" : "hover:scale-[1.03] hover:z-20",
                ].join(" ")}
              >
                <div className="text-[10px] font-medium truncate text-foreground/90">{lga.name}</div>
                {!compact && <div className="text-[9px] opacity-70">{lga.reports} rpts</div>}
              </button>
            );
          })}
        </div>

        {hover && (
          <div className="absolute bottom-3 right-3 w-64 rounded-md border border-border bg-popover/95 backdrop-blur p-3 shadow-xl z-30 animate-fade-up">
            <div className="flex items-center justify-between">
              <div className="font-display text-base">{hover.name}</div>
              <ZoneBadge status={hover.status} />
            </div>
            <div className="text-[11px] text-muted-foreground mb-2">{hover.chairman}</div>
            <div className="space-y-1 text-xs">
              <Row k="Reports this week" v={hover.reports.toString()} />
              <Row k="Gov response rate" v={`${hover.responseRate}%`} />
              <Row k="Last gov activity" v={hover.lastGovActivity} />
            </div>
            <div className="mt-2 pt-2 border-t border-border">
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Top issues</div>
              <ul className="text-xs space-y-0.5">
                {hover.topIssues.slice(0, 3).map(i => <li key={i} className="truncate">• {i}</li>)}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return <span className="inline-flex items-center gap-1.5 text-muted-foreground"><span className={`size-2 rounded-full ${color}`} />{label}</span>;
}

function Row({ k, v }: { k: string; v: string }) {
  return <div className="flex justify-between gap-2"><span className="text-muted-foreground">{k}</span><span className="font-medium">{v}</span></div>;
}

export function ZoneBadge({ status }: { status: LGA["status"] }) {
  const map = {
    green: "bg-status-green/20 text-status-green border-status-green/40",
    yellow: "bg-status-yellow/20 text-status-yellow border-status-yellow/40",
    red: "bg-status-red/20 text-status-red border-status-red/40",
  };
  return <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider border ${map[status]}`}>
    <span className={`size-1.5 rounded-full ${status === "red" ? "bg-status-red" : status === "yellow" ? "bg-status-yellow" : "bg-status-green"}`} />
    {status}
  </span>;
}

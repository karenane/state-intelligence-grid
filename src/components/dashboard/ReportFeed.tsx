import { REPORTS, relativeTime, type ReportCategory, type ReportStatus } from "@/lib/mock-data";
import { Wrench, Shield, HeartPulse, Scale, Siren, ChevronUp } from "lucide-react";

const CAT_ICONS: Record<ReportCategory, typeof Wrench> = {
  Infrastructure: Wrench,
  Safety: Shield,
  Health: HeartPulse,
  Corruption: Scale,
  Emergency: Siren,
};

const CAT_COLOR: Record<ReportCategory, string> = {
  Infrastructure: "border-l-status-yellow",
  Safety: "border-l-gold",
  Health: "border-l-status-green",
  Corruption: "border-l-forest-mid",
  Emergency: "border-l-status-red",
};

const STATUS_PILL: Record<ReportStatus, string> = {
  New: "bg-status-yellow/15 text-status-yellow border-status-yellow/40",
  "Under Review": "bg-gold/15 text-gold border-gold/40",
  Resolved: "bg-status-green/15 text-status-green border-status-green/40",
  Escalated: "bg-status-red/15 text-status-red border-status-red/40",
};

export function ReportFeed({ limit = 12 }: { limit?: number }) {
  const items = REPORTS.slice(0, limit);
  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden flex flex-col h-full">
      <div className="px-4 py-3 border-b border-border bg-background/40 flex items-center justify-between">
        <div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-gold">Live signal</div>
          <div className="font-display text-lg leading-tight">Citizen Reports Feed</div>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <span className="size-1.5 rounded-full bg-status-green animate-pulse" />
          streaming
        </div>
      </div>
      <div className="divide-y divide-border overflow-y-auto max-h-[520px]">
        {items.map((r, i) => {
          const Icon = CAT_ICONS[r.category];
          return (
            <div key={r.id} className={`p-3 border-l-2 ${CAT_COLOR[r.category]} hover:bg-background/40 transition-colors animate-fade-up`} style={{ animationDelay: `${i * 30}ms` }}>
              <div className="flex items-start gap-3">
                <div className="size-8 rounded-md bg-background/60 border border-border grid place-items-center shrink-0">
                  <Icon className="size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-[11px] text-muted-foreground mb-0.5 flex-wrap">
                    <span className="font-medium text-foreground/80">{r.category}</span>
                    <span>·</span>
                    <span>{r.lga} / {r.ward}</span>
                    <span>·</span>
                    <span>{relativeTime(r.submittedMinutesAgo)}</span>
                  </div>
                  <p className="text-sm leading-snug line-clamp-1">{r.description}</p>
                  <div className="mt-1.5 flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider border ${STATUS_PILL[r.status]}`}>{r.status}</span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                      <ChevronUp className="size-3" /> {r.upvotes}
                    </span>
                    <span className="text-[10px] text-muted-foreground/60 ml-auto font-mono">{r.id}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

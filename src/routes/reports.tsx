import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Shell, SectionTitle } from "@/components/dashboard/Shell";
import { REPORTS, relativeTime } from "@/lib/mock-data";
import { ChevronUp, Filter } from "lucide-react";

export const Route = createFileRoute("/reports")({
  head: () => ({ meta: [{ title: "Citizen Reports · Tarié" }] }),
  component: ReportsPage,
});

const STATUS_COLOR: Record<string, string> = {
  New: "bg-status-yellow/15 text-status-yellow border-status-yellow/40",
  "Under Review": "bg-gold/15 text-gold border-gold/40",
  Resolved: "bg-status-green/15 text-status-green border-status-green/40",
  Escalated: "bg-status-red/15 text-status-red border-status-red/40",
};

function ReportsPage() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [cat, setCat] = useState("all");
  const [status, setStatus] = useState("all");

  const filtered = REPORTS.filter(r => (cat === "all" || r.category === cat) && (status === "all" || r.status === status));

  return (
    <Shell>
      <SectionTitle eyebrow="Network feed" title="Citizen Reports" action={
        <div className="text-xs text-muted-foreground">{filtered.length} of {REPORTS.length}</div>
      } />

      <div className="rounded-lg border border-border bg-card mb-4 p-3 flex flex-wrap items-center gap-3">
        <Filter className="size-4 text-muted-foreground" />
        <Select label="Category" value={cat} onChange={setCat} options={["all", "Infrastructure", "Safety", "Health", "Corruption", "Emergency"]} />
        <Select label="Status" value={status} onChange={setStatus} options={["all", "New", "Under Review", "Resolved", "Escalated"]} />
        <Select label="LGA" value="all" onChange={() => {}} options={["all", "Warri South", "Asaba", "Sapele", "Patani"]} />
        <Select label="Date" value="7d" onChange={() => {}} options={["7d", "30d", "Quarter"]} />
        <div className="ml-auto text-xs text-muted-foreground">Sorted by <span className="text-gold">Priority Score (AI)</span></div>
      </div>

      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <div className="grid grid-cols-[100px_120px_140px_1fr_70px_100px_120px_140px] gap-3 px-4 py-3 text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border bg-background/40">
          <div>ID</div><div>Category</div><div>LGA / Ward</div><div>Description</div>
          <div className="text-right">Upvotes</div><div>Submitted</div><div>Status</div><div>Actions</div>
        </div>
        <div className="divide-y divide-border">
          {filtered.map(r => (
            <div key={r.id}>
              <div className="grid grid-cols-[100px_120px_140px_1fr_70px_100px_120px_140px] gap-3 px-4 py-3 text-sm items-center hover:bg-background/40">
                <div className="font-mono text-[11px] text-muted-foreground">{r.id}</div>
                <div>{r.category}</div>
                <div className="text-xs"><div className="font-medium">{r.lga}</div><div className="text-muted-foreground">{r.ward}</div></div>
                <button onClick={() => setExpanded(expanded === r.id ? null : r.id)} className="text-left truncate hover:text-gold">{r.description}</button>
                <div className="text-right inline-flex items-center justify-end gap-1 text-xs"><ChevronUp className="size-3" />{r.upvotes}</div>
                <div className="text-xs text-muted-foreground">{relativeTime(r.submittedMinutesAgo)}</div>
                <div><span className={`px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider border ${STATUS_COLOR[r.status]}`}>{r.status}</span></div>
                <div className="flex gap-1">
                  <button className="text-[11px] px-2 py-1 rounded border border-border hover:bg-muted">Assign</button>
                  <button className="text-[11px] px-2 py-1 rounded border border-status-red/40 text-status-red hover:bg-status-red/10">Escalate</button>
                </div>
              </div>
              {expanded === r.id && (
                <div className="px-4 pb-4 bg-background/30 animate-fade-up">
                  <div className="grid md:grid-cols-3 gap-4 text-sm pl-[260px]">
                    <div className="md:col-span-2"><div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Full report</div>{r.description}</div>
                    <div className="space-y-1 text-xs">
                      <div><span className="text-muted-foreground">Reporter: </span>{r.reporter}</div>
                      <div><span className="text-muted-foreground">Assigned: </span>{r.assignedTo}</div>
                      <div><span className="text-muted-foreground">Priority Score: </span><span className="text-gold font-mono">{(r.priority * 100).toFixed(0)}</span></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <label className="text-xs flex items-center gap-1.5">
      <span className="text-muted-foreground">{label}:</span>
      <select value={value} onChange={e => onChange(e.target.value)} className="bg-input border border-border rounded px-2 py-1 text-xs">
        {options.map(o => <option key={o} value={o}>{o === "all" ? "All" : o}</option>)}
      </select>
    </label>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Shell } from "@/components/dashboard/Shell";
import { DeltaMap } from "@/components/dashboard/DeltaMap";
import { LGAS } from "@/lib/mock-data";
import { Send, Sparkles, TrendingUp, AlertOctagon } from "lucide-react";

export const Route = createFileRoute("/intelligence")({
  head: () => ({ meta: [{ title: "Tarié Intelligence · AI Analyst" }] }),
  component: IntelligencePage,
});

type Msg = { role: "user" | "ai"; text: string; lgaId?: string; viz?: "trend" | "risk" };

const SUGGESTED = [
  "What happened across Delta State this weekend?",
  "Which LGAs are currently in the red zone and why?",
  "Is any region trending toward a red zone in the next 7 days?",
  "What are the top 3 unresolved issues in Warri South?",
  "How many citizens reported road issues this month vs last month?",
  "Which LGA chairman has the lowest response rate?",
];

function answer(q: string): Msg {
  const lower = q.toLowerCase();
  if (lower.includes("warri south")) {
    return {
      role: "ai", lgaId: "warri-south",
      text: "Warri South is currently in the red zone (412 reports / 38% response rate). The top three unresolved issues this week are: (1) recurrent flooding on Airport Road — 87 citizen reports, escalating since Tuesday; (2) prolonged power outages in Wards 3, 5, and 9 — 64 reports; (3) refuse collection backlog — 41 reports.\n\nRecommended action: dispatch the State Drainage Task Force to Airport Road within 48 hours, and request a status update from the LGA Chairman, Hon. Michael Tidi.",
    };
  }
  if (lower.includes("red zone") || lower.includes("weekend")) {
    return {
      role: "ai", viz: "risk",
      text: "Three LGAs crossed into the red zone this weekend: Warri South, Warri South-West, and Patani. Combined, they generated 867 reports — 28% of the state's total volume.\n\nThe common signal: infrastructure failure compounded by slow LGA response. Patani in particular requires urgent attention — flood reports tripled in 72 hours.\n\nRecommended action: convene an emergency cross-LGA briefing with all three Chairmen before Tuesday.",
    };
  }
  if (lower.includes("trending") || lower.includes("7 days")) {
    return {
      role: "ai", viz: "trend",
      text: "Two LGAs are trending toward red-zone status within the next 7 days based on report velocity and unresolved-case backlog: Ughelli North (currently yellow, +34% week-over-week) and Burutu (currently yellow, +29% w/w driven by coastal erosion reports).\n\nRecommended action: pre-emptively assign a Special Response Officer to each, before they cross the threshold.",
    };
  }
  if (lower.includes("response rate") || lower.includes("chairman")) {
    const sorted = [...LGAS].sort((a, b) => a.responseRate - b.responseRate).slice(0, 3);
    return {
      role: "ai", lgaId: sorted[0].id,
      text: `The three lowest-performing LGAs by government response rate this week are:\n\n1. ${sorted[0].name} — ${sorted[0].chairman} (${sorted[0].responseRate}%)\n2. ${sorted[1].name} — ${sorted[1].chairman} (${sorted[1].responseRate}%)\n3. ${sorted[2].name} — ${sorted[2].chairman} (${sorted[2].responseRate}%)\n\nRecommended action: trigger a formal performance review with ${sorted[0].chairman} and require a written response plan within 5 working days.`,
    };
  }
  if (lower.includes("road")) {
    return {
      role: "ai", viz: "trend",
      text: "Road-related reports this month: 1,847 (vs 1,392 last month — +32.7%). The spike is concentrated in Uvwie, Warri South, and Ethiope East, all of which received infrastructure interventions in Q1 that citizens are now reporting as incomplete.\n\nRecommended action: audit Q1 road contracts in those three LGAs for completion against payment milestones.",
    };
  }
  return {
    role: "ai",
    text: "I've reviewed the question against current state-wide signal. The data is inconclusive at this granularity — would you like me to narrow by LGA, ward, or report category?",
  };
}

function IntelligencePage() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: "ai", text: "Good morning, Commissioner. I'm Tarié Intelligence — your governance analyst. I've finished synthesizing this morning's signal across all 25 LGAs. Ask me anything." },
  ]);
  const [input, setInput] = useState("");

  function send(q: string) {
    if (!q.trim()) return;
    const userMsg: Msg = { role: "user", text: q };
    const aiMsg = answer(q);
    setMessages(prev => [...prev, userMsg, aiMsg]);
    setInput("");
  }

  const lastAi = [...messages].reverse().find(m => m.role === "ai");
  const focusLga = lastAi?.lgaId ?? null;

  return (
    <Shell>
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-4 h-[calc(100vh-9rem)]">
        {/* Chat */}
        <div className="rounded-lg border border-border bg-card flex flex-col overflow-hidden">
          <div className="px-5 py-4 border-b border-border bg-background/40 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-9 rounded-md bg-gradient-to-br from-gold to-gold-bright text-forest-dark grid place-items-center">
                <Sparkles className="size-4" />
              </div>
              <div>
                <div className="font-display text-xl leading-tight">Tarié Intelligence</div>
                <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                  <span className="size-1.5 rounded-full bg-gold animate-pulse-dot" />
                  Live · synced 2 min ago
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"} animate-fade-up`}>
                <div className={`max-w-[85%] rounded-lg px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                  m.role === "user" ? "bg-gold text-forest-dark" : "bg-background/60 border border-border"
                }`}>{m.text}</div>
              </div>
            ))}
            {messages.length === 1 && (
              <div className="pt-4">
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-2">Suggested prompts</div>
                <div className="grid gap-2">
                  {SUGGESTED.map(s => (
                    <button key={s} onClick={() => send(s)} className="text-left text-sm px-3 py-2 rounded-md border border-border hover:border-gold/50 hover:bg-background/40 transition">
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-border">
            <form onSubmit={e => { e.preventDefault(); send(input); }} className="flex gap-2 items-end rounded-md border border-border bg-background/40 p-2">
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }}
                rows={1}
                placeholder="Ask Tarié anything about Delta State…"
                className="flex-1 bg-transparent text-sm resize-none outline-none px-2 py-1.5 min-h-[36px] max-h-32"
              />
              <button type="submit" className="size-9 rounded-md bg-gold text-forest-dark grid place-items-center shrink-0">
                <Send className="size-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Right: dynamic data panel */}
        <div className="rounded-lg border border-border bg-card overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-border bg-background/40">
            <div className="text-[10px] uppercase tracking-[0.2em] text-gold">Visual companion</div>
            <div className="font-display text-lg">Analyst workspace</div>
          </div>
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            <DeltaMap highlightedId={focusLga} compact />
            {lastAi?.viz === "risk" && (
              <div className="rounded-lg border border-status-red/40 bg-status-red/5 p-4 animate-fade-up">
                <div className="flex items-center gap-2 mb-2"><AlertOctagon className="size-4 text-status-red" /><div className="font-display text-base">Risk Cluster Detected</div></div>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div><div className="font-display text-2xl text-status-red">3</div><div className="text-[10px] uppercase tracking-wider text-muted-foreground">Red LGAs</div></div>
                  <div><div className="font-display text-2xl">867</div><div className="text-[10px] uppercase tracking-wider text-muted-foreground">Reports (72h)</div></div>
                  <div><div className="font-display text-2xl">28%</div><div className="text-[10px] uppercase tracking-wider text-muted-foreground">Of state vol.</div></div>
                </div>
              </div>
            )}
            {lastAi?.viz === "trend" && (
              <div className="rounded-lg border border-border bg-background/40 p-4 animate-fade-up">
                <div className="flex items-center gap-2 mb-3"><TrendingUp className="size-4 text-gold" /><div className="font-display text-base">Velocity trend</div></div>
                <svg viewBox="0 0 320 100" className="w-full">
                  <polyline points="0,80 40,72 80,68 120,55 160,48 200,40 240,30 280,18 320,8" fill="none" stroke="var(--color-gold)" strokeWidth="2" />
                  <polyline points="0,90 40,86 80,84 120,78 160,72 200,65 240,58 280,52 320,46" fill="none" stroke="var(--color-status-yellow)" strokeWidth="2" strokeDasharray="3 3" />
                </svg>
                <div className="flex gap-3 text-[11px] text-muted-foreground mt-2">
                  <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-gold" />Ughelli North</span>
                  <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-status-yellow" />Burutu</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Shell>
  );
}

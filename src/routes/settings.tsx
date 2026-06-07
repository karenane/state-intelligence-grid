import { createFileRoute } from "@tanstack/react-router";
import { Shell, SectionTitle } from "@/components/dashboard/Shell";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings · Tarié" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <Shell>
      <SectionTitle eyebrow="System" title="Settings" />
      <div className="max-w-2xl space-y-4">
        <Card title="Role & access">
          <Field label="Display name" value="Hon. Adaeze Okocha" />
          <Field label="Role" value="Commissioner, Special Duties" />
          <Field label="Jurisdiction" value="Delta State · All LGAs" />
        </Card>
        <Card title="Alert preferences">
          <Toggle label="Red-zone escalations" on />
          <Toggle label="Emergency category reports" on />
          <Toggle label="Weekly executive digest" on />
          <Toggle label="Project discrepancy flags" />
        </Card>
        <Card title="Data & sync">
          <Field label="Last sync" value="2 minutes ago" />
          <Field label="Data residency" value="NG · Lagos region" />
        </Card>
      </div>
    </Shell>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <h3 className="font-display text-lg mb-3">{title}</h3>
      <div className="space-y-3">{children}</div>
    </div>
  );
}
function Field({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between text-sm py-1.5 border-b border-border last:border-0"><span className="text-muted-foreground">{label}</span><span>{value}</span></div>;
}
function Toggle({ label, on }: { label: string; on?: boolean }) {
  return (
    <div className="flex justify-between items-center py-1.5">
      <span className="text-sm">{label}</span>
      <span className={`w-9 h-5 rounded-full p-0.5 ${on ? "bg-gold" : "bg-muted"} flex ${on ? "justify-end" : "justify-start"}`}>
        <span className="size-4 rounded-full bg-background" />
      </span>
    </div>
  );
}

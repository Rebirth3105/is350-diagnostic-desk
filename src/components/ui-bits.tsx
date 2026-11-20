import type { ReactNode } from "react";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { CONFIDENCE_LABEL, SEVERITY_LABEL, type Confidence, type Severity } from "@/lib/dtc";
import type { Source } from "@/lib/sources";

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <header className="mb-6">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-1 text-2xl font-semibold md:text-3xl">{title}</h1>
      <div className="accent-rule mt-3 w-16" />
      {children && <div className="mt-3 max-w-3xl text-sm text-muted-foreground">{children}</div>}
    </header>
  );
}

export function Panel({ title, className, children, actions }: { title?: string; className?: string; children: ReactNode; actions?: ReactNode }) {
  return (
    <section className={cn("panel print-plain p-5", className)}>
      {(title || actions) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          {title && <h2 className="text-base font-semibold">{title}</h2>}
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}

const sevTone: Record<Severity, string> = {
  low: "border-info/40 bg-info/10 text-info",
  moderate: "border-warn/40 bg-warn/10 text-warn",
  high: "border-danger/40 bg-danger/10 text-danger",
  critical: "border-danger bg-danger/20 text-danger",
};
export function SeverityBadge({ s }: { s: Severity }) {
  return <span className={cn("inline-flex rounded-md border px-2 py-0.5 text-xs font-medium", sevTone[s])}>{SEVERITY_LABEL[s]}</span>;
}

const confTone: Record<Confidence, string> = {
  "generic-obd2": "border-ok/40 text-ok",
  "vehicle-verify": "border-primary/50 text-primary",
  unverified: "border-warn/50 text-warn",
};
export function ConfidenceBadge({ c }: { c: Confidence }) {
  return <span className={cn("inline-flex rounded-md border px-2 py-0.5 font-mono text-[11px] uppercase tracking-wide", confTone[c])}>{CONFIDENCE_LABEL[c]}</span>;
}

export function Tag({ children, tone = "muted" }: { children: ReactNode; tone?: "muted" | "warn" | "ok" | "danger" | "info" }) {
  const t = { muted: "border-border text-muted-foreground", warn: "border-warn/50 text-warn", ok: "border-ok/50 text-ok", danger: "border-danger/50 text-danger", info: "border-info/50 text-info" }[tone];
  return <span className={cn("inline-flex items-center rounded-md border px-2 py-0.5 text-xs", t)}>{children}</span>;
}

export function SourceList({ sources }: { sources: Source[] }) {
  return (
    <ul className="space-y-1 text-sm">
      {sources.map((s) => (
        <li key={s.id}>
          <a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">
            {s.label} <ExternalLink className="h-3 w-3" aria-hidden />
          </a>
          <span className="ml-2 text-xs text-muted-foreground">({s.kind})</span>
        </li>
      ))}
    </ul>
  );
}

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed p-8 text-center">
      <p className="font-medium">{title}</p>
      {children && <div className="mt-2 text-sm text-muted-foreground">{children}</div>}
    </div>
  );
}

export function Field({ label, id, children, hint }: { label: string; id: string; children: ReactNode; hint?: string }) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="text-xs font-medium text-muted-foreground">{label}</label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

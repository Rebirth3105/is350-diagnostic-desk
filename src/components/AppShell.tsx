import { useMemo, useState, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Activity, BookOpen, Cable, ClipboardList, Gauge, History, Menu, Search, Stethoscope, TriangleAlert, X, ScanLine } from "lucide-react";
import { searchDtcs } from "@/lib/dtc";
import { SYMPTOMS } from "@/lib/symptoms";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Dashboard", icon: Gauge },
  { to: "/scan", label: "Guided scan", icon: ScanLine },
  { to: "/codes", label: "DTC lookup", icon: Search },
  { to: "/symptoms", label: "Symptoms", icon: Stethoscope },
  { to: "/data", label: "Data worksheet", icon: Activity },
  { to: "/sessions", label: "Sessions", icon: History },
  { to: "/learn", label: "Learn", icon: BookOpen },
  { to: "/hardware", label: "Adapter (future)", icon: Cable },
] as const;

function GlobalSearch() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (s.length < 2) return [];
    const codes = searchDtcs(s).slice(0, 5).map((d) => ({ key: d.code, label: `${d.code} — ${d.title}`, go: () => navigate({ to: "/codes", search: { q: d.code } }) }));
    const sym = SYMPTOMS.filter((x) => x.label.toLowerCase().includes(s)).slice(0, 3).map((x) => ({ key: x.id, label: `Symptom: ${x.label}`, go: () => navigate({ to: "/symptoms", search: { s: x.id } }) }));
    const pages = NAV.filter((n) => n.label.toLowerCase().includes(s)).map((n) => ({ key: n.to, label: `Page: ${n.label}`, go: () => navigate({ to: n.to }) }));
    const unknown = /^[pbcu][0-3][0-9a-f]{3}$/i.test(s) && codes.length === 0 ? [{ key: "u", label: `${s.toUpperCase()} — not in local database (open lookup)`, go: () => navigate({ to: "/codes", search: { q: s.toUpperCase() } }) }] : [];
    return [...codes, ...unknown, ...sym, ...pages];
  }, [q, navigate]);

  return (
    <div className="relative w-full max-w-md">
      <label htmlFor="global-search" className="sr-only">Search codes, symptoms and pages</label>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
      <input
        id="global-search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter" && results[0]) { results[0].go(); setQ(""); } }}
        placeholder="Search codes (P0301), symptoms, pages…"
        className="field pl-9"
        autoComplete="off"
      />
      {results.length > 0 && (
        <ul role="listbox" className="absolute z-50 mt-1 w-full overflow-hidden rounded-md border bg-popover shadow-lg">
          {results.map((r) => (
            <li key={r.key}>
              <button type="button" className="w-full px-3 py-2 text-left text-sm hover:bg-accent" onClick={() => { r.go(); setQ(""); }}>{r.label}</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Main" className="space-y-1">
      {NAV.map(({ to, label, icon: Icon }) => (
        <Link
          key={to}
          to={to}
          onClick={onNavigate}
          activeOptions={{ exact: to === "/" }}
          className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-sidebar-foreground/80 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-[status=active]:bg-sidebar-accent data-[status=active]:text-primary"
        >
          <Icon className="h-4 w-4" aria-hidden /> {label}
        </Link>
      ))}
    </nav>
  );
}

function Brand() {
  return (
    <Link to="/" className="block">
      <p className="font-display text-lg font-semibold tracking-wide">IS350 <span className="text-primary">Diagnostic Desk</span></p>
      <p className="eyebrow mt-0.5">2GR-FSE · owner/mechanic aid</p>
    </Link>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="no-print hidden border-r border-sidebar-border bg-sidebar p-5 lg:block">
        <Brand />
        <div className="accent-rule my-5" />
        <NavLinks />
        <div className="mt-8 rounded-md border border-warn/40 bg-warn/5 p-3 text-xs text-muted-foreground">
          <p className="mb-1 flex items-center gap-1 font-medium text-warn"><TriangleAlert className="h-3.5 w-3.5" aria-hidden /> Informational aid</p>
          Not a substitute for Techstream or a qualified technician.
        </div>
      </aside>

      {open && (
        <div className="no-print fixed inset-0 z-50 bg-background/80 lg:hidden" onClick={() => setOpen(false)}>
          <div className="h-full w-72 border-r bg-sidebar p-5" onClick={(e) => e.stopPropagation()}>
            <div className="mb-5 flex items-start justify-between"><Brand /><button aria-label="Close menu" onClick={() => setOpen(false)}><X className="h-5 w-5" /></button></div>
            <NavLinks onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}

      <div className="min-w-0">
        <header className="no-print sticky top-0 z-40 flex items-center gap-3 border-b bg-background/90 px-4 py-3 backdrop-blur md:px-8">
          <button className="lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}><Menu className="h-5 w-5" /></button>
          <GlobalSearch />
          <Link to="/hardware" className="ml-auto hidden items-center gap-2 rounded-md border px-3 py-1.5 text-xs text-muted-foreground md:flex">
            <span className="h-2 w-2 rounded-full bg-muted-foreground" aria-hidden />
            Manual mode — no adapter connected
          </Link>
        </header>
        <div className={cn("no-print border-b border-warn/30 bg-warn/5 px-4 py-2 text-xs text-muted-foreground md:px-8")}>
          <strong className="text-warn">Informational aid only.</strong> Not a substitute for professional diagnosis. Hypotheses here are not confirmed failed parts. Stop safely and seek help for a flashing check-engine light, oil-pressure warning, overheating, brake/steering failure, fuel smell/leak, or severe noise.
        </div>
        <main className="mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  );
}

export { ClipboardList };

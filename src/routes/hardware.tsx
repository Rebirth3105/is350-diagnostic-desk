import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/ui-bits";
export const Route = createFileRoute("/hardware")({
  
  head: () => ({ meta: [{ title: "Adapter (future) — IS350 Diagnostic Desk" }, { name: "description", content: "Adapter (future) for a 2008 Lexus IS 350." }, { property: "og:title", content: "Adapter (future) — IS350 Diagnostic Desk" }, { property: "og:description", content: "Adapter (future) for a 2008 Lexus IS 350." }] }),
  component: () => <AppShell><PageHeader eyebrow="In progress" title="Adapter (future)">This page is not finished yet.</PageHeader></AppShell>,
});

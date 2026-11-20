import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/ui-bits";
export const Route = createFileRoute("/scan")({
  
  head: () => ({ meta: [{ title: "Guided scan — IS350 Diagnostic Desk" }, { name: "description", content: "Guided scan for a 2008 Lexus IS 350." }, { property: "og:title", content: "Guided scan — IS350 Diagnostic Desk" }, { property: "og:description", content: "Guided scan for a 2008 Lexus IS 350." }] }),
  component: () => <AppShell><PageHeader eyebrow="In progress" title="Guided scan">This page is not finished yet.</PageHeader></AppShell>,
});

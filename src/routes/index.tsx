import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/ui-bits";
export const Route = createFileRoute("/")({
  
  head: () => ({ meta: [{ title: "Dashboard — IS350 Diagnostic Desk" }, { name: "description", content: "Dashboard for a 2008 Lexus IS 350." }, { property: "og:title", content: "Dashboard — IS350 Diagnostic Desk" }, { property: "og:description", content: "Dashboard for a 2008 Lexus IS 350." }] }),
  component: () => <AppShell><PageHeader eyebrow="In progress" title="Dashboard">This page is not finished yet.</PageHeader></AppShell>,
});

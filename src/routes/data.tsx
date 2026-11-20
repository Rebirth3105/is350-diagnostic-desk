import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/ui-bits";
export const Route = createFileRoute("/data")({
  
  head: () => ({ meta: [{ title: "Data worksheet — IS350 Diagnostic Desk" }, { name: "description", content: "Data worksheet for a 2008 Lexus IS 350." }, { property: "og:title", content: "Data worksheet — IS350 Diagnostic Desk" }, { property: "og:description", content: "Data worksheet for a 2008 Lexus IS 350." }] }),
  component: () => <AppShell><PageHeader eyebrow="In progress" title="Data worksheet">This page is not finished yet.</PageHeader></AppShell>,
});

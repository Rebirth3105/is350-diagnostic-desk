import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/ui-bits";
export const Route = createFileRoute("/sessions")({
  
  head: () => ({ meta: [{ title: "Sessions — IS350 Diagnostic Desk" }, { name: "description", content: "Sessions for a 2008 Lexus IS 350." }, { property: "og:title", content: "Sessions — IS350 Diagnostic Desk" }, { property: "og:description", content: "Sessions for a 2008 Lexus IS 350." }] }),
  component: () => <AppShell><PageHeader eyebrow="In progress" title="Sessions">This page is not finished yet.</PageHeader></AppShell>,
});

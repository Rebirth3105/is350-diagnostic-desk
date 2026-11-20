import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/ui-bits";
export const Route = createFileRoute("/learn")({
  
  head: () => ({ meta: [{ title: "Learn — IS350 Diagnostic Desk" }, { name: "description", content: "Learn for a 2008 Lexus IS 350." }, { property: "og:title", content: "Learn — IS350 Diagnostic Desk" }, { property: "og:description", content: "Learn for a 2008 Lexus IS 350." }] }),
  component: () => <AppShell><PageHeader eyebrow="In progress" title="Learn">This page is not finished yet.</PageHeader></AppShell>,
});

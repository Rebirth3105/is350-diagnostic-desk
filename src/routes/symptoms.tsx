import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/ui-bits";
export const Route = createFileRoute("/symptoms")({
  validateSearch: (s: Record<string, unknown>) => ({ s: typeof s["s"] === "string" ? s["s"] : undefined }),
  head: () => ({ meta: [{ title: "Symptoms — IS350 Diagnostic Desk" }, { name: "description", content: "Symptoms for a 2008 Lexus IS 350." }, { property: "og:title", content: "Symptoms — IS350 Diagnostic Desk" }, { property: "og:description", content: "Symptoms for a 2008 Lexus IS 350." }] }),
  component: () => <AppShell><PageHeader eyebrow="In progress" title="Symptoms">This page is not finished yet.</PageHeader></AppShell>,
});

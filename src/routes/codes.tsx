import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/ui-bits";
export const Route = createFileRoute("/codes")({
  validateSearch: (s: Record<string, unknown>) => ({ q: typeof s["q"] === "string" ? s["q"] : undefined }),
  head: () => ({ meta: [{ title: "DTC lookup — IS350 Diagnostic Desk" }, { name: "description", content: "DTC lookup for a 2008 Lexus IS 350." }, { property: "og:title", content: "DTC lookup — IS350 Diagnostic Desk" }, { property: "og:description", content: "DTC lookup for a 2008 Lexus IS 350." }] }),
  component: () => <AppShell><PageHeader eyebrow="In progress" title="DTC lookup">This page is not finished yet.</PageHeader></AppShell>,
});

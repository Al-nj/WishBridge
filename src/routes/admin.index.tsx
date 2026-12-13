import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/brand/PlaceholderPage";
import { createRouteMeta } from "@/lib/route-meta";

export const Route = createFileRoute("/admin/")({
  head: () => ({ meta: createRouteMeta("Admin · WishBridge", "A WishBridge admin page placeholder.") }),
  component: () => <PlaceholderPage title="Admin overview" description="A frontend-only starting point for the WishBridge admin area." />,
});
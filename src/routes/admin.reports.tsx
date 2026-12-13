import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/brand/PlaceholderPage";
import { createRouteMeta } from "@/lib/route-meta";

export const Route = createFileRoute("/admin/reports")({
  head: () => ({ meta: createRouteMeta("Admin reports · WishBridge", "A WishBridge admin page placeholder for reports.") }),
  component: () => <PlaceholderPage title="Reports" description="A frontend-only place for WishBridge reports and signals." />,
});
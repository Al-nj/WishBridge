import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/brand/PlaceholderPage";
import { createRouteMeta } from "@/lib/route-meta";

export const Route = createFileRoute("/admin/wishes")({
  head: () => ({ meta: createRouteMeta("Admin wishes · WishBridge", "A WishBridge admin page placeholder for community wishes.") }),
  component: () => <PlaceholderPage title="Wish review" description="A frontend-only place to review community wishes." />,
});
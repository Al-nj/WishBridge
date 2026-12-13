import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/brand/PlaceholderPage";
import { createRouteMeta } from "@/lib/route-meta";

export const Route = createFileRoute("/admin/users")({
  head: () => ({ meta: createRouteMeta("Admin community · WishBridge", "A WishBridge admin page placeholder for the community.") }),
  component: () => <PlaceholderPage title="Community" description="A frontend-only place for the people behind WishBridge." />,
});
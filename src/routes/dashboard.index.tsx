import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/brand/PlaceholderPage";
import { createRouteMeta } from "@/lib/route-meta";

export const Route = createFileRoute("/dashboard/")({
  head: () => ({ meta: createRouteMeta("Dashboard · WishBridge", "A WishBridge dashboard page placeholder.") }),
  component: () => <PlaceholderPage title="Your dashboard" description="A place to keep your WishBridge activity together." />,
});
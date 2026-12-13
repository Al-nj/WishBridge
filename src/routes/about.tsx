import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/brand/PlaceholderPage";
import { createRouteMeta } from "@/lib/route-meta";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: createRouteMeta("About WishBridge", "Meet the idea behind WishBridge and a community built around kindness.") }),
  component: () => <PlaceholderPage title="About WishBridge" description="A community for hopeful wishes, generous hearts, and small acts of care." />,
});
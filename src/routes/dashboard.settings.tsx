import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/brand/PlaceholderPage";
import { createRouteMeta } from "@/lib/route-meta";

export const Route = createFileRoute("/dashboard/settings")({
  head: () => ({ meta: createRouteMeta("Settings · WishBridge", "A WishBridge dashboard settings page placeholder.") }),
  component: () => <PlaceholderPage title="Settings" description="A quiet place for the details of your WishBridge profile." />,
});
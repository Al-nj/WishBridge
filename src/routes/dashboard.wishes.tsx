import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/brand/PlaceholderPage";
import { createRouteMeta } from "@/lib/route-meta";

export const Route = createFileRoute("/dashboard/wishes")({
  head: () => ({ meta: createRouteMeta("Your wishes · WishBridge", "A WishBridge dashboard page placeholder for shared wishes.") }),
  component: () => <PlaceholderPage title="Your wishes" description="A simple home for wishes you have shared." />,
});
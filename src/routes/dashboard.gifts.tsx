import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/brand/PlaceholderPage";
import { createRouteMeta } from "@/lib/route-meta";

export const Route = createFileRoute("/dashboard/gifts")({
  head: () => ({ meta: createRouteMeta("Your gifts · WishBridge", "A WishBridge dashboard page placeholder for community gifts.") }),
  component: () => <PlaceholderPage title="Your gifts" description="A record of kindness shared with the community." />,
});
import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/brand/PlaceholderPage";
import { createRouteMeta } from "@/lib/route-meta";

export const Route = createFileRoute("/discover")({
  head: () => ({ meta: createRouteMeta("Discover wishes · WishBridge", "Explore wishes shared by people in the WishBridge community.") }),
  component: () => <PlaceholderPage title="Discover wishes" description="A welcoming place to find a wish you can help carry." />,
});
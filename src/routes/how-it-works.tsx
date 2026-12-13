import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/brand/PlaceholderPage";
import { createRouteMeta } from "@/lib/route-meta";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({ meta: createRouteMeta("How WishBridge works", "Learn how a shared wish can find its way to a caring community.") }),
  component: () => <PlaceholderPage title="How it works" description="A clear path from sharing a wish to finding community support." />,
});
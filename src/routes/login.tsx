import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/brand/PlaceholderPage";
import { createRouteMeta } from "@/lib/route-meta";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: createRouteMeta("Login · WishBridge", "A welcoming WishBridge sign-in page placeholder.") }),
  component: () => <PlaceholderPage title="Welcome back" description="Your WishBridge sign-in page will live here." />,
});
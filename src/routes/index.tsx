import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { WishSlip } from "@/components/brand/WishSlip";
import { Button } from "@/components/ui/button";
import { createRouteMeta } from "@/lib/route-meta";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({ meta: createRouteMeta("WishBridge · A little help goes a long way", "Find a wish to lift, or share a hope of your own with a caring community.") }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="relative mx-auto w-full max-w-7xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-16">
      <section className="grid items-center gap-8 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
        <div className="max-w-2xl">
          <p className="font-hand text-2xl text-brand-terracotta">A bridge built from kindness</p>
          <h1 className="mt-3 font-display text-5xl font-semibold leading-[1.05] text-foreground sm:text-6xl">
            Little wishes can make a <span className="text-brand-dye-blue">big difference.</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground">
            Share a hope. Find a wish to lift. A little help goes a long way when we carry it together.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/discover">
                Discover wishes <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/share-wish">Share your wish</Link>
            </Button>
          </div>
          <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
            <span aria-hidden="true" className="size-2 rounded-full bg-brand-palm" />
            <span>Hope grows when we share it</span>
          </div>
        </div>

        <div className="relative px-2 py-4 sm:px-8">
          <div aria-hidden="true" className="absolute inset-x-7 inset-y-3 -rotate-2 rounded-lg border border-brand-brass/50 bg-brand-paper/70 sm:inset-x-16" />
          <WishSlip
            category="Education"
            recipient="Amara"
            raised={75000}
            target={120000}
            verificationLevel={2}
            story="A secondhand laptop would help me complete my design course and build a brighter future for my family."
          />
        </div>
      </section>

      <section className="mt-14 border-t border-border pt-8 sm:mt-20 sm:pt-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-hand text-xl text-brand-terracotta">A little kindness, in motion</p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-foreground">Wishes worth sharing</h2>
          </div>
          <Button asChild size="sm" variant="ghost">
            <Link to="/discover">
              Meet the wishes <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <WishSlip
            category="Small business"
            recipient="Tunde"
            raised={46000}
            target={90000}
            verificationLevel={1}
            story="A sturdy sewing machine will help me take more orders and make clothes for families in my neighbourhood."
          />
          <WishSlip
            category="Home"
            recipient="Zainab"
            raised={162000}
            target={240000}
            verificationLevel={3}
            story="I am gathering the tools to make our shared community garden an even more welcoming place to grow together."
          />
        </div>
      </section>
    </div>
  );
}
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Moon, Sun, X } from "lucide-react";

import { AdirePattern } from "@/components/brand/AdirePattern";
import { Button } from "@/components/ui/button";

const navigation = [
  { label: "Discover", to: "/discover" as const },
  { label: "How it works", to: "/how-it-works" as const },
  { label: "About", to: "/about" as const },
  { label: "Login", to: "/login" as const },
];

function BrandMark() {
  return (
    <Link aria-label="WishBridge home" className="inline-flex items-center gap-2" to="/">
      <svg aria-hidden="true" className="size-8 shrink-0 text-brand-terracotta" viewBox="0 0 36 36" fill="none">
        <path d="M5 22c5-12 9-12 13 0s8 12 13 0" stroke="currentColor" strokeLinecap="round" strokeWidth="2.3" />
        <path d="M7 27c4-7 7-7 11 0s7 7 11 0" stroke="var(--brass)" strokeLinecap="round" strokeWidth="1.4" />
      </svg>
      <span className="font-display text-xl font-semibold text-foreground">WishBridge</span>
    </Link>
  );
}

function ThemeButton() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggleTheme() {
    const nextIsDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextIsDark);
    setIsDark(nextIsDark);
  }

  return (
    <Button
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
      className="shrink-0"
      onClick={toggleTheme}
      size="icon"
      type="button"
      variant="ghost"
    >
      {isDark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
    </Button>
  );
}

function HeaderLink({ to, label }: { to: (typeof navigation)[number]["to"]; label: string }) {
  return (
    <Link
      className="rounded-md px-2 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      to={to}
    >
      {label}
    </Link>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background text-foreground">
      <header className="relative z-20 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex min-h-16 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <BrandMark />
          <nav aria-label="Main navigation" className="hidden items-center gap-2 md:flex">
            {navigation.map((item) => (
              <HeaderLink key={item.to} label={item.label} to={item.to} />
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-1">
            <ThemeButton />
            <Button asChild className="hidden sm:inline-flex" size="sm">
              <Link to="/share-wish">Share your wish</Link>
            </Button>
            <Button
              aria-controls="mobile-navigation"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
              className="md:hidden"
              onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
              size="icon"
              type="button"
              variant="outline"
            >
              {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </div>
        {mobileMenuOpen ? (
          <nav
            aria-label="Mobile navigation"
            className="grid gap-1 border-t border-border bg-background px-4 py-3 md:hidden"
            id="mobile-navigation"
          >
            {navigation.map((item) => (
              <HeaderLink key={item.to} label={item.label} to={item.to} />
            ))}
            <Button asChild className="mt-2 w-full" size="sm">
              <Link onClick={() => setMobileMenuOpen(false)} to="/share-wish">
                Share your wish
              </Link>
            </Button>
          </nav>
        ) : null}
      </header>
      <main className="relative isolate flex-1">
        <AdirePattern className="z-[-1]" />
        <div className="relative">{children}</div>
      </main>
      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <BrandMark />
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            <HeaderLink label="Discover" to="/discover" />
            <HeaderLink label="About" to="/about" />
          </nav>
        </div>
      </footer>
    </div>
  );
}
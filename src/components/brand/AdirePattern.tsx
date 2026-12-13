import { cn } from "@/lib/utils";

type AdirePatternProps = {
  className?: string;
};

export function AdirePattern({ className }: AdirePatternProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 size-full overflow-hidden text-brand-brass/10", className)}
      viewBox="0 0 120 120"
      fill="none"
    >
      <defs>
        <pattern id="adire-diamond" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M12 2 22 12 12 22 2 12Z" stroke="currentColor" strokeWidth=".5" />
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth=".5" />
          <path d="M12 7v10M7 12h10" stroke="currentColor" strokeWidth=".35" />
        </pattern>
      </defs>
      <rect width="120" height="120" fill="url(#adire-diamond)" />
    </svg>
  );
}

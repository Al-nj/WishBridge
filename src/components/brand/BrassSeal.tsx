import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const verificationLabels: Record<1 | 2 | 3, string> = {
  1: "Level 1 · Introductory verification",
  2: "Level 2 · Additional verification",
  3: "Level 3 · Highest verification",
};

export function BrassSeal({ level }: { level: 1 | 2 | 3 }) {
  const rings = [10.5, 6.7, 2.8].slice(0, level);
  const label = verificationLabels[level];

  return (
    <TooltipProvider delayDuration={150}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            aria-label={label}
            className="text-brand-brass hover:bg-brand-brass/15 hover:text-brand-brass"
            size="icon"
            type="button"
            variant="ghost"
          >
            <svg aria-hidden="true" className="size-6" viewBox="0 0 24 24" fill="none">
              {rings.map((radius) => (
                <circle key={radius} cx="12" cy="12" r={radius} stroke="currentColor" strokeWidth="1.4" />
              ))}
            </svg>
          </Button>
        </TooltipTrigger>
        <TooltipContent side="top">{label}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
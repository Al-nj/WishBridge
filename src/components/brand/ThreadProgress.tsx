import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

type ThreadProgressProps = {
  raised: number;
  target: number;
  className?: string;
};

const threadPath =
  "M2 16 C8 5 14 5 20 16 S32 27 38 16 S50 5 56 16 S68 27 74 16 S86 5 92 16 S104 27 110 16 S122 5 128 16 S140 27 146 16 S158 5 164 16 S176 27 182 16 S194 5 200 16 S212 27 218 16 S230 5 238 16";

function formatNaira(value: number) {
  return new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 }).format(value);
}

export function ThreadProgress({ raised, target, className }: ThreadProgressProps) {
  const percentage = target > 0 ? Math.min(100, Math.max(0, Math.round((raised / target) * 100))) : 0;

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-display text-lg font-semibold text-foreground">{percentage}%</span>
        <span className="text-right text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">₦{formatNaira(raised)}</span> raised of ₦
          {formatNaira(target)} target
        </span>
      </div>
      <div
        aria-label={`${percentage}% funded`}
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={percentage}
        className="h-7 w-full"
        role="progressbar"
      >
        <svg aria-hidden="true" className="h-full w-full overflow-visible" viewBox="0 0 240 32">
          <path d={threadPath} fill="none" stroke="currentColor" strokeOpacity="0.16" strokeWidth="3" />
          <motion.path
            animate={{ pathLength: percentage / 100 }}
            d={threadPath}
            fill="none"
            initial={{ pathLength: 0 }}
            pathLength={1}
            stroke="var(--terracotta)"
            strokeLinecap="round"
            strokeWidth="3"
            transition={{ duration: 1.1, ease: "easeOut" }}
          />
          <path
            d="M8 16h224"
            fill="none"
            stroke="var(--brass)"
            strokeDasharray="1 11"
            strokeLinecap="round"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    </div>
  );
}
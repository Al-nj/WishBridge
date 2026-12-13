import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import { BrassSeal } from "@/components/brand/BrassSeal";
import { ThreadProgress } from "@/components/brand/ThreadProgress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type WishSlipProps = {
  category: string;
  story: string;
  recipient: string;
  raised: number;
  target: number;
  verificationLevel?: 1 | 2 | 3;
  className?: string;
};

export function WishSlip({
  category,
  story,
  recipient,
  raised,
  target,
  verificationLevel = 1,
  className,
}: WishSlipProps) {
  const [tilt, setTilt] = useState(0);

  useEffect(() => {
    setTilt(Math.random() * 3 - 1.5);
  }, []);

  return (
    <motion.article
      animate={{ rotate: tilt }}
      className={cn("relative mx-auto w-full max-w-[26rem]", className)}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      whileHover={{ rotate: 0, y: -6, scale: 1.01 }}
    >
      <div className="wish-slip-paper relative min-h-80 px-6 pb-6 pt-10 text-brand-ink sm:px-7">
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-1 z-10 size-5 -translate-x-1/2 rounded-full border-[3px] border-brand-paper bg-brand-brass shadow-sm"
        />
        <div className="flex items-center justify-between gap-3">
          <Badge className="border-brand-brass/70 bg-transparent text-brand-indigo" variant="outline">
            {category}
          </Badge>
          <BrassSeal level={verificationLevel} />
        </div>
        <p className="mt-3 font-hand text-lg text-brand-terracotta">A wish from {recipient}</p>
        <h2 className="mt-1 font-display text-2xl font-semibold leading-tight text-brand-ink">{story.split(".")[0]}</h2>
        <p className="mt-3 text-sm leading-6 text-brand-ink/75">{story}</p>
        <ThreadProgress className="mt-6" raised={raised} target={target} />
      </div>
    </motion.article>
  );
}
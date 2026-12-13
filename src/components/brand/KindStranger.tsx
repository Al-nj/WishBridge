import { cn } from "@/lib/utils";

type KindStrangerProps = {
  className?: string;
  size?: "sm" | "md";
  label?: string;
};

export function KindStranger({ className, size = "md", label = "Anonymous giver" }: KindStrangerProps) {
  return (
    <span
      aria-label={label}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-brand-indigo text-brand-brass",
        size === "sm" ? "size-8" : "size-11",
        className,
      )}
      role="img"
    >
      <svg aria-hidden="true" className={size === "sm" ? "size-4" : "size-5"} viewBox="0 0 24 24" fill="none">
        <path d="M9 3h6m-3 0v2m-5 4h10l2 11H5L7 9Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.6" />
        <path d="M8 9c0-2 1.8-3.5 4-3.5S16 7 16 9m-4 2v5m-2.5-2.5h5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" />
        <path d="M9 20v1m6-1v1" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" />
      </svg>
    </span>
  );
}
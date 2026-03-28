import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { CheckCircle2, AlertTriangle, XCircle, Activity } from "lucide-react";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface StatusBadgeProps {
  status: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function StatusBadge({ status, className, size = "md" }: StatusBadgeProps) {
  const normalized = status?.toLowerCase() || "unknown";

  const variants = {
    fresh: {
      colors: "bg-fresh/10 text-fresh border-fresh/20",
      icon: CheckCircle2,
      glow: "shadow-[0_0_15px_rgba(22,163,74,0.15)]",
    },
    marginal: {
      colors: "bg-marginal/10 text-marginal border-marginal/20",
      icon: AlertTriangle,
      glow: "shadow-[0_0_15px_rgba(234,179,8,0.15)]",
    },
    spoiled: {
      colors: "bg-spoiled/10 text-spoiled border-spoiled/20",
      icon: XCircle,
      glow: "shadow-[0_0_15px_rgba(220,38,38,0.15)]",
    },
    unknown: {
      colors: "bg-muted text-muted-foreground border-white/10",
      icon: Activity,
      glow: "",
    },
  };

  // Determine variant based on string matching
  let activeVariant = variants.unknown;
  if (normalized.includes("fresh") || normalized === "good" || normalized === "safe") activeVariant = variants.fresh;
  if (normalized.includes("margin") || normalized === "warning") activeVariant = variants.marginal;
  if (normalized.includes("spoil") || normalized === "bad" || normalized === "danger") activeVariant = variants.spoiled;

  const Icon = activeVariant.icon;

  const sizes = {
    sm: "px-2 py-0.5 text-xs gap-1.5",
    md: "px-3 py-1 text-sm gap-2",
    lg: "px-4 py-1.5 text-base gap-2.5",
  };

  const iconSizes = {
    sm: "w-3 h-3",
    md: "w-4 h-4",
    lg: "w-5 h-5",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full font-semibold border backdrop-blur-md",
        activeVariant.colors,
        activeVariant.glow,
        sizes[size],
        className
      )}
    >
      <Icon className={iconSizes[size]} />
      <span className="capitalize">{status || "Unknown"}</span>
    </div>
  );
}

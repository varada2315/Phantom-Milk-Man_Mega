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
      colors: "bg-green-50 text-green-700 border-green-200",
      icon: CheckCircle2,
    },
    marginal: {
      colors: "bg-amber-50 text-amber-700 border-amber-200",
      icon: AlertTriangle,
    },
    spoiled: {
      colors: "bg-red-50 text-red-700 border-red-200",
      icon: XCircle,
    },
    unknown: {
      colors: "bg-slate-100 text-slate-600 border-slate-200",
      icon: Activity,
    },
  };

  let activeVariant = variants.unknown;
  if (normalized.includes("fresh") || normalized === "good" || normalized === "safe") activeVariant = variants.fresh;
  if (normalized.includes("margin") || normalized === "warning" || normalized === "borderline") activeVariant = variants.marginal;
  if (normalized.includes("spoil") || normalized === "bad" || normalized === "danger") activeVariant = variants.spoiled;

  const Icon = activeVariant.icon;

  const sizes = {
    sm: "px-2.5 py-0.5 text-xs gap-1.5",
    md: "px-3 py-1 text-sm gap-2",
    lg: "px-5 py-2 text-base gap-2.5",
  };

  const iconSizes = {
    sm: "w-3.5 h-3.5",
    md: "w-4 h-4",
    lg: "w-5 h-5",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full font-semibold border",
        activeVariant.colors,
        sizes[size],
        className
      )}
    >
      <Icon className={iconSizes[size]} />
      <span className="capitalize">{status || "Unknown"}</span>
    </div>
  );
}

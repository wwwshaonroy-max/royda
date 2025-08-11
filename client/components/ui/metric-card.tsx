import * as React from "react";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus, LucideIcon } from "lucide-react";

export interface MetricCardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    timeframe: string;
  };
  icon?: LucideIcon;
  variant?: "default" | "primary" | "success" | "warning" | "info";
  trend?: "up" | "down" | "neutral";
  className?: string;
  children?: React.ReactNode;
}

const getTrendIcon = (trend?: string) => {
  switch (trend) {
    case "up":
      return TrendingUp;
    case "down":
      return TrendingDown;
    default:
      return Minus;
  }
};

const getTrendColor = (trend?: string) => {
  switch (trend) {
    case "up":
      return "text-success";
    case "down":
      return "text-destructive";
    default:
      return "text-muted-foreground";
  }
};

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  icon: Icon,
  variant = "default",
  trend,
  className,
  children,
}) => {
  const TrendIcon = getTrendIcon(trend);
  const trendColor = getTrendColor(trend);

  const variantClasses = {
    default: "metric-card",
    primary: "metric-card-primary",
    success: "metric-card-success",
    warning: "metric-card-warning",
    info: "metric-card-info",
  };

  return (
    <div className={cn(variantClasses[variant], "card-3d group relative overflow-hidden", className)}>
      {/* Shimmer effect overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-shimmer"
           style={{ backgroundSize: "200% 100%" }} />

      <div className="flex items-start justify-between relative z-10">
        <div className="space-y-3">
          <p className="text-sm font-medium text-muted-foreground/90 tracking-wide uppercase">{title}</p>
          <div className="flex items-center gap-3">
            <p className="text-3xl font-bold text-foreground bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent drop-shadow-sm">
              {value}
            </p>
            {change && (
              <div
                className={cn("flex items-center gap-1 text-sm px-2 py-1 rounded-full backdrop-blur-sm", trendColor)}
              >
                <TrendIcon className="w-4 h-4" />
                <span className="font-semibold">{Math.abs(change.value)}%</span>
                <span className="text-muted-foreground text-xs font-medium">
                  {change.timeframe}
                </span>
              </div>
            )}
          </div>
        </div>
        {Icon && (
          <div className="p-3 rounded-xl bg-gradient-to-br from-muted/30 to-muted/60 backdrop-blur-sm border border-border/30 group-hover:scale-110 transition-transform duration-300">
            <Icon className="w-6 h-6 text-muted-foreground group-hover:text-foreground transition-colors duration-300" />
          </div>
        )}
      </div>
      {children && <div className="mt-6 relative z-10">{children}</div>}

      {/* Gradient accent border */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </div>
  );
};

export const MetricGrid: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => {
  return (
    <div
      className={cn(
        "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6",
        className,
      )}
    >
      {children}
    </div>
  );
};

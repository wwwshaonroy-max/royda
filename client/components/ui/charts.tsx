import * as React from "react";
import { cn } from "@/lib/utils";

// Simple chart components for the legal prediction dashboard
// In a real app, you'd use recharts or chart.js, but this provides the structure

export interface ChartContainerProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  actions?: React.ReactNode;
}

export const ChartContainer: React.FC<ChartContainerProps> = ({
  title,
  children,
  className,
  actions,
}) => {
  return (
    <div className={cn("chart-container group relative overflow-hidden", className)}>
      {/* Subtle shimmer effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/2 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-shimmer pointer-events-none"
           style={{ backgroundSize: "200% 100%" }} />

      <div className="flex items-center justify-between mb-6 relative z-10">
        <h3 className="text-xl font-bold text-foreground bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
          {title}
        </h3>
        <div className="opacity-80 group-hover:opacity-100 transition-opacity duration-300">
          {actions}
        </div>
      </div>
      <div className="relative z-10">
        {children}
      </div>

      {/* Subtle border glow on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/10 via-blue-500/5 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </div>
  );
};

export interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  variant?: "default" | "success" | "warning" | "destructive";
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  label,
  variant = "default",
  className,
}) => {
  const percentage = Math.min((value / max) * 100, 100);

  const variantClasses = {
    default: "bg-primary",
    success: "bg-success",
    warning: "bg-warning",
    destructive: "bg-destructive",
  };

  return (
    <div className={cn("space-y-2", className)}>
      {label && (
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">{label}</span>
          <span className="text-foreground font-medium">{value}%</span>
        </div>
      )}
      <div className="w-full bg-muted/30 rounded-full h-2">
        <div
          className={cn(
            "h-2 rounded-full transition-all duration-500 ease-out",
            variantClasses[variant],
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export interface SimpleBarChartProps {
  data: Array<{
    label: string;
    value: number;
    color?: string;
  }>;
  className?: string;
}

export const SimpleBarChart: React.FC<SimpleBarChartProps> = ({
  data,
  className,
}) => {
  const maxValue = Math.max(...data.map((d) => d.value));

  return (
    <div className={cn("space-y-4", className)}>
      {data.map((item, index) => (
        <div key={index} className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">{item.label}</span>
            <span className="text-foreground font-medium">{item.value}</span>
          </div>
          <div className="w-full bg-muted/30 rounded-full h-2">
            <div
              className="h-2 rounded-full bg-primary transition-all duration-500 ease-out"
              style={{
                width: `${(item.value / maxValue) * 100}%`,
                backgroundColor: item.color || undefined,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export interface StatListProps {
  items: Array<{
    label: string;
    value: string | number;
    trend?: "up" | "down" | "neutral";
    change?: string;
  }>;
  className?: string;
}

export const StatList: React.FC<StatListProps> = ({ items, className }) => {
  return (
    <div className={cn("space-y-4", className)}>
      {items.map((item, index) => (
        <div key={index} className="flex items-center justify-between py-2">
          <span className="text-sm text-muted-foreground">{item.label}</span>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-foreground">
              {item.value}
            </span>
            {item.change && (
              <span
                className={cn(
                  "text-xs px-2 py-1 rounded-full",
                  item.trend === "up" && "bg-success/20 text-success",
                  item.trend === "down" && "bg-destructive/20 text-destructive",
                  item.trend === "neutral" &&
                    "bg-muted/20 text-muted-foreground",
                )}
              >
                {item.change}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export interface PredictionMeterProps {
  title: string;
  probability: number;
  confidence: number;
  outcome: string;
  className?: string;
}

export const PredictionMeter: React.FC<PredictionMeterProps> = ({
  title,
  probability,
  confidence,
  outcome,
  className,
}) => {
  const getColorFromProbability = (prob: number) => {
    if (prob >= 80) return "text-success";
    if (prob >= 60) return "text-warning";
    return "text-destructive";
  };

  return (
    <div className={cn("space-y-4", className)}>
      <div className="text-center">
        <h4 className="text-sm font-medium text-muted-foreground mb-2">
          {title}
        </h4>
        <div
          className={cn(
            "text-3xl font-bold",
            getColorFromProbability(probability),
          )}
        >
          {probability}%
        </div>
        <p className="text-sm text-muted-foreground mt-1">{outcome}</p>
      </div>

      <div className="space-y-2">
        <ProgressBar
          value={probability}
          label="Win Probability"
          variant={
            probability >= 60
              ? "success"
              : probability >= 40
                ? "warning"
                : "destructive"
          }
        />
        <ProgressBar
          value={confidence}
          label="Model Confidence"
          variant="default"
        />
      </div>
    </div>
  );
};

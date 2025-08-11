import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { 
  Brain, 
  Zap, 
  TrendingUp, 
  AlertCircle, 
  Sparkles,
  Bot,
  Cpu,
  Eye
} from "lucide-react";

interface AIInsight {
  id: string;
  type: "performance" | "prediction" | "anomaly" | "optimization";
  title: string;
  description: string;
  confidence: number;
  impact: "high" | "medium" | "low";
  timestamp: Date;
}

const mockInsights: AIInsight[] = [
  {
    id: "1",
    type: "prediction",
    title: "Player Retention Spike",
    description: "AI predicts 23% increase in player retention this week based on engagement patterns",
    confidence: 94,
    impact: "high",
    timestamp: new Date()
  },
  {
    id: "2", 
    type: "performance",
    title: "Server Optimization",
    description: "Detected optimal server scaling opportunity to reduce latency by 15ms",
    confidence: 87,
    impact: "medium",
    timestamp: new Date()
  },
  {
    id: "3",
    type: "anomaly",
    title: "Unusual Activity Pattern",
    description: "Identified irregular gaming pattern in Battle Royale mode requiring attention",
    confidence: 78,
    impact: "medium",
    timestamp: new Date()
  }
];

export const AIInsights: React.FC<{ className?: string }> = ({ className }) => {
  const [currentInsight, setCurrentInsight] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentInsight((prev) => (prev + 1) % mockInsights.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "prediction": return TrendingUp;
      case "performance": return Zap;
      case "anomaly": return AlertCircle;
      case "optimization": return Cpu;
      default: return Brain;
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high": return "text-red-400 border-red-400/30 bg-red-400/10";
      case "medium": return "text-yellow-400 border-yellow-400/30 bg-yellow-400/10";
      case "low": return "text-green-400 border-green-400/30 bg-green-400/10";
      default: return "text-blue-400 border-blue-400/30 bg-blue-400/10";
    }
  };

  const insight = mockInsights[currentInsight];
  const Icon = getInsightIcon(insight.type);

  return (
    <div className={cn("relative overflow-hidden rounded-xl", className)}>
      <div className="glass-subtle p-6 border border-cyan-500/20">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/30">
              <Bot className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                AI Insights
                <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
              </h3>
              <p className="text-xs text-muted-foreground">Neural Analysis Engine</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
            <span className="text-xs text-green-400">Processing</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-start gap-3 p-4 rounded-lg bg-card/30 border border-border/50 transition-all duration-300 hover:bg-card/50">
            <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30">
              <Icon className="w-4 h-4 text-purple-400" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-foreground text-sm">{insight.title}</h4>
                <span className={cn(
                  "px-2 py-1 text-xs rounded-full border capitalize",
                  getImpactColor(insight.impact)
                )}>
                  {insight.impact}
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {insight.description}
              </p>
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center gap-2">
                  <Eye className="w-3 h-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">
                    Confidence: {insight.confidence}%
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className={cn(
                        "w-1 h-1 rounded-full",
                        i === currentInsight ? "bg-cyan-400" : "bg-muted-foreground/30"
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 p-3 rounded-lg bg-gradient-to-r from-cyan-500/10 to-blue-600/10 border border-cyan-500/20">
          <div className="flex items-center gap-2 text-sm text-cyan-400">
            <Cpu className="w-4 h-4 animate-pulse" />
            <span>Neural processing: 47 insights generated today</span>
          </div>
        </div>
      </div>
    </div>
  );
};

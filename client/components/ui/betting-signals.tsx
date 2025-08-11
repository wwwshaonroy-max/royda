import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  Clock,
  Zap,
  Target,
  Brain,
  Signal,
  Percent,
  ArrowUp,
  ArrowDown,
  Minus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNotificationSound } from "@/hooks/use-notification-sound";

interface BettingSignal {
  id: string;
  type: "BUY" | "SELL" | "HOLD";
  confidence: number;
  amount: number;
  expectedReturn: number;
  timeframe: string;
  riskLevel: "LOW" | "MEDIUM" | "HIGH";
  reasoning: string;
  timestamp: Date;
}

const mockSignals: BettingSignal[] = [
  {
    id: "1",
    type: "BUY",
    confidence: 87,
    amount: 250,
    expectedReturn: 18.5,
    timeframe: "2-4 hours",
    riskLevel: "MEDIUM",
    reasoning:
      "Strong momentum detected in Battle Royale matches. Win rate increasing 15% above average.",
    timestamp: new Date(),
  },
  {
    id: "2",
    type: "SELL",
    confidence: 92,
    amount: 150,
    expectedReturn: 22.3,
    timeframe: "30 minutes",
    riskLevel: "LOW",
    reasoning:
      "Optimal exit point reached. Market showing resistance at current levels.",
    timestamp: new Date(Date.now() - 300000),
  },
  {
    id: "3",
    type: "HOLD",
    confidence: 76,
    amount: 0,
    expectedReturn: 0,
    timeframe: "1 hour",
    riskLevel: "LOW",
    reasoning:
      "Market consolidation phase. Wait for clearer directional signals.",
    timestamp: new Date(Date.now() - 600000),
  },
];

export const BettingSignals: React.FC<{ className?: string }> = ({
  className,
}) => {
  const [signals, setSignals] = useState(mockSignals);
  const [activeSignal, setActiveSignal] = useState(0);
  const [totalProfit, setTotalProfit] = useState(1247.5);
  const [todayProfit, setTodayProfit] = useState(89.3);
  const { playBettingSignal, playSuccess, playWarning } =
    useNotificationSound();

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate new signals
      setSignals((prev) => {
        const newSignals = prev.map((signal) => {
          const oldConfidence = signal.confidence;
          const newConfidence = Math.max(
            50,
            Math.min(99, signal.confidence + (Math.random() - 0.5) * 10),
          );

          // Play sound for significant confidence changes
          if (Math.abs(newConfidence - oldConfidence) > 15) {
            if (newConfidence > oldConfidence) {
              playSuccess();
            } else if (newConfidence < 60) {
              playWarning();
            }
          }

          return {
            ...signal,
            confidence: newConfidence,
            expectedReturn: Math.max(
              0,
              signal.expectedReturn + (Math.random() - 0.5) * 5,
            ),
          };
        });

        // Play betting signal sound for high confidence signals
        const highConfidenceSignals = newSignals.filter(
          (s) => s.confidence > 85,
        );
        if (
          highConfidenceSignals.length >
          prev.filter((s) => s.confidence > 85).length
        ) {
          playBettingSignal();
        }

        return newSignals;
      });

      const oldProfit = totalProfit;
      const newTotalProfit = totalProfit + (Math.random() - 0.3) * 25;
      const newTodayProfit = todayProfit + (Math.random() - 0.4) * 5;

      // Play sound for significant profit increases
      if (newTotalProfit > oldProfit + 20) {
        playSuccess();
      }

      setTotalProfit(newTotalProfit);
      setTodayProfit(newTodayProfit);
    }, 3000);

    return () => clearInterval(interval);
  }, [totalProfit, todayProfit, playBettingSignal, playSuccess, playWarning]);

  const getSignalIcon = (type: string) => {
    switch (type) {
      case "BUY":
        return ArrowUp;
      case "SELL":
        return ArrowDown;
      case "HOLD":
        return Minus;
      default:
        return Signal;
    }
  };

  const getSignalColor = (type: string) => {
    switch (type) {
      case "BUY":
        return "text-green-400 border-green-400/30 bg-green-400/10";
      case "SELL":
        return "text-red-400 border-red-400/30 bg-red-400/10";
      case "HOLD":
        return "text-yellow-400 border-yellow-400/30 bg-yellow-400/10";
      default:
        return "text-blue-400 border-blue-400/30 bg-blue-400/10";
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "LOW":
        return "text-green-400";
      case "MEDIUM":
        return "text-yellow-400";
      case "HIGH":
        return "text-red-400";
      default:
        return "text-blue-400";
    }
  };

  const currentSignal = signals[activeSignal];
  const SignalIcon = getSignalIcon(currentSignal.type);

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-gradient-to-br from-green-500/20 to-emerald-600/20 border border-green-500/30">
            <Signal className="w-5 h-5 text-green-400 animate-pulse" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">
              AI Betting Signals
            </h3>
            <p className="text-xs text-muted-foreground">
              Real-time market analysis
            </p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-green-400">
            +${totalProfit.toFixed(2)}
          </div>
          <div className="text-xs text-muted-foreground">Total Profit</div>
        </div>
      </div>

      {/* Today's Performance */}
      <div className="grid grid-cols-3 gap-4">
        <div className="glass-subtle rounded-lg p-3 text-center">
          <div className="text-sm font-medium text-green-400">
            +${todayProfit.toFixed(2)}
          </div>
          <div className="text-xs text-muted-foreground">Today</div>
        </div>
        <div className="glass-subtle rounded-lg p-3 text-center">
          <div className="text-sm font-medium text-foreground">
            {signals.filter((s) => s.type === "BUY").length}
          </div>
          <div className="text-xs text-muted-foreground">Buy Signals</div>
        </div>
        <div className="glass-subtle rounded-lg p-3 text-center">
          <div className="text-sm font-medium text-foreground">87%</div>
          <div className="text-xs text-muted-foreground">Accuracy</div>
        </div>
      </div>

      {/* Current Signal */}
      <div className="glass rounded-lg p-6 border border-green-500/20">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "p-3 rounded-xl border",
                getSignalColor(currentSignal.type),
              )}
            >
              <SignalIcon className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-xl text-foreground">
                {currentSignal.type} SIGNAL
              </h4>
              <p className="text-sm text-muted-foreground">
                Active recommendation
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-foreground">
              {currentSignal.confidence}%
            </div>
            <div className="text-xs text-muted-foreground">Confidence</div>
          </div>
        </div>

        <div className="space-y-4">
          {/* Signal Details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">
                  Recommended Amount:
                </span>
                <span className="font-medium text-foreground">
                  ${currentSignal.amount}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">
                  Expected Return:
                </span>
                <span className="font-medium text-green-400">
                  +{currentSignal.expectedReturn.toFixed(1)}%
                </span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">
                  Timeframe:
                </span>
                <span className="font-medium text-foreground">
                  {currentSignal.timeframe}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">
                  Risk Level:
                </span>
                <span
                  className={cn(
                    "font-medium",
                    getRiskColor(currentSignal.riskLevel),
                  )}
                >
                  {currentSignal.riskLevel}
                </span>
              </div>
            </div>
          </div>

          {/* Confidence Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">AI Confidence</span>
              <span className="text-foreground font-medium">
                {currentSignal.confidence}%
              </span>
            </div>
            <div className="h-2 bg-muted/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full transition-all duration-500"
                style={{ width: `${currentSignal.confidence}%` }}
              />
            </div>
          </div>

          {/* AI Reasoning */}
          <div className="p-4 rounded-lg bg-card/30 border border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <Brain className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-medium text-foreground">
                AI Analysis
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {currentSignal.reasoning}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <Button
              className={cn(
                "flex-1 gap-2",
                currentSignal.type === "BUY"
                  ? "bg-green-600 hover:bg-green-700"
                  : currentSignal.type === "SELL"
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-yellow-600 hover:bg-yellow-700",
              )}
            >
              <DollarSign className="w-4 h-4" />
              Execute {currentSignal.type}
            </Button>
            <Button variant="outline" className="gap-2">
              <Clock className="w-4 h-4" />
              Set Alert
            </Button>
          </div>
        </div>
      </div>

      {/* Recent Signals */}
      <div className="space-y-3">
        <h4 className="font-medium text-foreground">Recent Signals</h4>
        {signals.map((signal, index) => {
          const Icon = getSignalIcon(signal.type);
          return (
            <div
              key={signal.id}
              className={cn(
                "glass-subtle rounded-lg p-3 cursor-pointer transition-all duration-200",
                index === activeSignal && "ring-2 ring-primary/50 bg-card/60",
              )}
              onClick={() => setActiveSignal(index)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "p-2 rounded-lg border",
                      getSignalColor(signal.type),
                    )}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground text-sm">
                      {signal.type} • {signal.confidence}%
                    </div>
                    <div className="text-xs text-muted-foreground">
                      ${signal.amount} • {signal.timeframe}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-green-400">
                    +{signal.expectedReturn.toFixed(1)}%
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {Math.floor(
                      (Date.now() - signal.timestamp.getTime()) / 60000,
                    )}
                    m ago
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Risk Warning */}
      <div className="glass rounded-lg p-4 border-l-4 border-yellow-500 bg-yellow-500/5">
        <div className="flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-yellow-400" />
          <div>
            <p className="font-medium text-foreground text-sm">Risk Warning</p>
            <p className="text-xs text-muted-foreground">
              Trading involves risk. Never invest more than you can afford to
              lose. Past performance doesn't guarantee future results.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

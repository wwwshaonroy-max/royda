import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Activity, Wifi, Database, Zap, Globe, Server } from "lucide-react";

interface StreamData {
  label: string;
  value: number;
  unit: string;
  status: "active" | "warning" | "error";
  icon: React.ElementType;
}

const streamSources: StreamData[] = [
  { label: "Game Events", value: 0, unit: "/sec", status: "active", icon: Activity },
  { label: "Player Actions", value: 0, unit: "/sec", status: "active", icon: Wifi },
  { label: "Server Metrics", value: 0, unit: "/sec", status: "active", icon: Server },
  { label: "API Calls", value: 0, unit: "/sec", status: "active", icon: Globe },
];

export const RealTimeDataStream: React.FC<{ className?: string }> = ({ className }) => {
  const [streams, setStreams] = useState(streamSources);
  const [totalDataPoints, setTotalDataPoints] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStreams(prevStreams => 
        prevStreams.map(stream => ({
          ...stream,
          value: Math.floor(Math.random() * 100) + 50,
          status: Math.random() > 0.9 ? "warning" : "active"
        }))
      );
      
      setTotalDataPoints(prev => prev + Math.floor(Math.random() * 50) + 25);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "text-green-400 border-green-400/30 bg-green-400/10";
      case "warning": return "text-yellow-400 border-yellow-400/30 bg-yellow-400/10";
      case "error": return "text-red-400 border-red-400/30 bg-red-400/10";
      default: return "text-blue-400 border-blue-400/30 bg-blue-400/10";
    }
  };

  return (
    <div className={cn("space-y-4", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/20 to-teal-600/20 border border-emerald-500/30">
            <Database className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <h3 className="font-medium text-foreground">Live Data Stream</h3>
            <p className="text-xs text-muted-foreground">Real-time ingestion</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-emerald-400">
            {totalDataPoints.toLocaleString()}
          </div>
          <div className="text-xs text-muted-foreground">Total points</div>
        </div>
      </div>

      {/* Stream Sources */}
      <div className="space-y-2">
        {streams.map((stream, index) => {
          const Icon = stream.icon;
          return (
            <div
              key={index}
              className="flex items-center justify-between p-3 rounded-lg bg-card/30 border border-border/50"
            >
              <div className="flex items-center gap-3">
                <Icon className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-foreground">{stream.label}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-sm font-medium text-foreground">
                    {stream.value}{stream.unit}
                  </div>
                </div>
                <div className={cn(
                  "w-2 h-2 rounded-full animate-pulse",
                  stream.status === "active" && "bg-green-400",
                  stream.status === "warning" && "bg-yellow-400",
                  stream.status === "error" && "bg-red-400"
                )} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Stream Visualization */}
      <div className="p-4 rounded-lg bg-gradient-to-r from-emerald-500/5 to-teal-600/5 border border-emerald-500/20">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-emerald-400">Data Flow Rate</span>
          <div className="flex items-center gap-2">
            <Zap className="w-3 h-3 text-emerald-400" />
            <span className="text-xs text-emerald-400">Real-time</span>
          </div>
        </div>
        <div className="h-2 bg-muted/20 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${Math.min(95, (streams.reduce((acc, s) => acc + s.value, 0) / 400) * 100)}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>Low</span>
          <span>High</span>
        </div>
      </div>
    </div>
  );
};

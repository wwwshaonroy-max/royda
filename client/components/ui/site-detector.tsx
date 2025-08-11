import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { 
  Globe, 
  Eye, 
  Wifi, 
  Activity,
  Shield,
  AlertCircle,
  CheckCircle,
  Clock,
  Monitor,
  Smartphone,
  RefreshCw
} from "lucide-react";

interface DetectedSite {
  name: string;
  url: string;
  type: "gaming" | "betting" | "trading" | "unknown";
  status: "connected" | "monitoring" | "disconnected";
  lastSeen: Date;
  dataPoints: number;
  confidence: number;
}

const mockDetectedSites: DetectedSite[] = [
  {
    name: "Stake.com",
    url: "stake.com",
    type: "betting",
    status: "connected",
    lastSeen: new Date(),
    dataPoints: 1247,
    confidence: 94
  },
  {
    name: "Fortnite",
    url: "fortnite.com",
    type: "gaming", 
    status: "monitoring",
    lastSeen: new Date(Date.now() - 120000),
    dataPoints: 892,
    confidence: 87
  },
  {
    name: "TradingView",
    url: "tradingview.com",
    type: "trading",
    status: "disconnected",
    lastSeen: new Date(Date.now() - 600000),
    dataPoints: 456,
    confidence: 78
  }
];

export const SiteDetector: React.FC<{ className?: string }> = ({ className }) => {
  const [detectedSites, setDetectedSites] = useState(mockDetectedSites);
  const [isScanning, setIsScanning] = useState(true);
  const [currentSite, setCurrentSite] = useState<DetectedSite | null>(mockDetectedSites[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate site detection updates
      setDetectedSites(prev => prev.map(site => ({
        ...site,
        dataPoints: site.status === "connected" ? site.dataPoints + Math.floor(Math.random() * 50) : site.dataPoints,
        confidence: Math.max(60, Math.min(99, site.confidence + (Math.random() - 0.5) * 5)),
        lastSeen: site.status === "connected" ? new Date() : site.lastSeen
      })));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getSiteIcon = (type: string) => {
    switch (type) {
      case "gaming": return Monitor;
      case "betting": return Activity;
      case "trading": return Globe;
      default: return Eye;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "connected": return "text-green-400 border-green-400/30 bg-green-400/10";
      case "monitoring": return "text-yellow-400 border-yellow-400/30 bg-yellow-400/10";
      case "disconnected": return "text-red-400 border-red-400/30 bg-red-400/10";
      default: return "text-blue-400 border-blue-400/30 bg-blue-400/10";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "gaming": return "text-purple-400";
      case "betting": return "text-orange-400";
      case "trading": return "text-blue-400";
      default: return "text-gray-400";
    }
  };

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-600/20 border border-blue-500/30">
            <Eye className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Site Detection</h3>
            <p className="text-xs text-muted-foreground">Auto-detect gaming sites</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isScanning && (
            <div className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-blue-400 animate-spin" />
              <span className="text-xs text-blue-400">Scanning...</span>
            </div>
          )}
        </div>
      </div>

      {/* Current Active Site */}
      {currentSite && (
        <div className="glass rounded-lg p-6 border border-blue-500/20">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className={cn(
                "p-3 rounded-xl border",
                getStatusColor(currentSite.status)
              )}>
                {currentSite.status === "connected" ? (
                  <Wifi className="w-6 h-6" />
                ) : (
                  React.createElement(getSiteIcon(currentSite.type), { className: "w-6 h-6" })
                )}
              </div>
              <div>
                <h4 className="font-bold text-xl text-foreground">{currentSite.name}</h4>
                <p className="text-sm text-muted-foreground">{currentSite.url}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-foreground">
                {currentSite.confidence}%
              </div>
              <div className="text-xs text-muted-foreground">Detection Accuracy</div>
            </div>
          </div>

          <div className="space-y-4">
            {/* Site Details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Site Type:</span>
                  <span className={cn("font-medium capitalize", getTypeColor(currentSite.type))}>
                    {currentSite.type}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Status:</span>
                  <span className={cn(
                    "font-medium capitalize px-2 py-1 rounded-full text-xs border",
                    getStatusColor(currentSite.status)
                  )}>
                    {currentSite.status}
                  </span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Data Points:</span>
                  <span className="font-medium text-foreground">{currentSite.dataPoints.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Last Seen:</span>
                  <span className="font-medium text-foreground">
                    {Math.floor((Date.now() - currentSite.lastSeen.getTime()) / 1000)}s ago
                  </span>
                </div>
              </div>
            </div>

            {/* Detection Confidence */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Detection Confidence</span>
                <span className="text-foreground font-medium">{currentSite.confidence}%</span>
              </div>
              <div className="h-2 bg-muted/20 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-400 to-purple-500 rounded-full transition-all duration-500"
                  style={{ width: `${currentSite.confidence}%` }}
                />
              </div>
            </div>

            {/* Live Data Stream */}
            {currentSite.status === "connected" && (
              <div className="p-4 rounded-lg bg-gradient-to-r from-green-500/10 to-emerald-600/10 border border-green-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="w-4 h-4 text-green-400 animate-pulse" />
                  <span className="text-sm font-medium text-green-400">Live Data Stream Active</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Collecting real-time data from {currentSite.name}. 
                  {currentSite.type === "betting" && " Betting signals are being analyzed."}
                  {currentSite.type === "gaming" && " Game performance data is being tracked."}
                  {currentSite.type === "trading" && " Market data is being monitored."}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Detected Sites List */}
      <div className="space-y-3">
        <h4 className="font-medium text-foreground">Detected Sites</h4>
        {detectedSites.map((site, index) => {
          const Icon = getSiteIcon(site.type);
          return (
            <div
              key={index}
              className={cn(
                "glass-subtle rounded-lg p-3 cursor-pointer transition-all duration-200",
                site === currentSite && "ring-2 ring-primary/50 bg-card/60"
              )}
              onClick={() => setCurrentSite(site)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "p-2 rounded-lg border",
                    getStatusColor(site.status)
                  )}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground text-sm">
                      {site.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {site.url} • {site.type}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-foreground">
                    {site.confidence}%
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {site.dataPoints.toLocaleString()} points
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Scanning Status */}
      <div className="glass rounded-lg p-4 border border-blue-500/20">
        <div className="flex items-center gap-3">
          <Shield className="w-5 h-5 text-blue-400" />
          <div>
            <p className="font-medium text-foreground text-sm">Auto-Detection Active</p>
            <p className="text-xs text-muted-foreground">
              Continuously monitoring browser activity for gaming and betting sites. All data is processed locally and securely.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

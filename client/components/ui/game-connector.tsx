import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { 
  Gamepad2, 
  Wifi, 
  WifiOff, 
  Download, 
  Upload, 
  Activity,
  Settings,
  Play,
  Pause,
  Square,
  Database,
  Globe,
  Shield,
  Zap,
  Eye,
  RefreshCw
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface GameConnection {
  id: string;
  name: string;
  platform: string;
  status: "connected" | "disconnected" | "connecting" | "scraping";
  dataRate: number;
  lastSync: Date;
}

const mockConnections: GameConnection[] = [
  {
    id: "1",
    name: "Fortnite",
    platform: "Epic Games",
    status: "connected",
    dataRate: 1250,
    lastSync: new Date()
  },
  {
    id: "2", 
    name: "League of Legends",
    platform: "Riot Games",
    status: "scraping",
    dataRate: 850,
    lastSync: new Date(Date.now() - 30000)
  },
  {
    id: "3",
    name: "Valorant", 
    platform: "Riot Games",
    status: "disconnected",
    dataRate: 0,
    lastSync: new Date(Date.now() - 300000)
  }
];

export const GameConnector: React.FC<{ className?: string }> = ({ className }) => {
  const [connections, setConnections] = useState(mockConnections);
  const [isScrapingAll, setIsScrapingAll] = useState(false);
  const [totalDataScraped, setTotalDataScraped] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setConnections(prev => prev.map(conn => ({
        ...conn,
        dataRate: conn.status === "connected" || conn.status === "scraping" 
          ? Math.floor(Math.random() * 500) + 500 
          : 0,
        lastSync: conn.status === "connected" || conn.status === "scraping"
          ? new Date()
          : conn.lastSync
      })));
      
      setTotalDataScraped(prev => prev + Math.floor(Math.random() * 100) + 50);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "connected": return <Wifi className="w-4 h-4 text-green-400" />;
      case "disconnected": return <WifiOff className="w-4 h-4 text-red-400" />;
      case "connecting": return <RefreshCw className="w-4 h-4 text-yellow-400 animate-spin" />;
      case "scraping": return <Download className="w-4 h-4 text-blue-400 animate-pulse" />;
      default: return <WifiOff className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "connected": return "text-green-400 border-green-400/30 bg-green-400/10";
      case "disconnected": return "text-red-400 border-red-400/30 bg-red-400/10";
      case "connecting": return "text-yellow-400 border-yellow-400/30 bg-yellow-400/10";
      case "scraping": return "text-blue-400 border-blue-400/30 bg-blue-400/10";
      default: return "text-gray-400 border-gray-400/30 bg-gray-400/10";
    }
  };

  const toggleConnection = (id: string) => {
    setConnections(prev => prev.map(conn => 
      conn.id === id 
        ? { ...conn, status: conn.status === "connected" ? "disconnected" : "connecting" as any }
        : conn
    ));
    
    setTimeout(() => {
      setConnections(prev => prev.map(conn => 
        conn.id === id && conn.status === "connecting"
          ? { ...conn, status: "connected" as any }
          : conn
      ));
    }, 1500);
  };

  const startScraping = (id: string) => {
    setConnections(prev => prev.map(conn => 
      conn.id === id 
        ? { ...conn, status: "scraping" as any }
        : conn
    ));
  };

  const stopScraping = (id: string) => {
    setConnections(prev => prev.map(conn => 
      conn.id === id 
        ? { ...conn, status: "connected" as any }
        : conn
    ));
  };

  const toggleAllScraping = () => {
    setIsScrapingAll(!isScrapingAll);
    setConnections(prev => prev.map(conn => ({
      ...conn,
      status: !isScrapingAll && conn.status === "connected" ? "scraping" : 
             isScrapingAll && conn.status === "scraping" ? "connected" : conn.status
    } as any)));
  };

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30">
            <Gamepad2 className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Game Connections</h3>
            <p className="text-xs text-muted-foreground">Real-time data scraping</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleAllScraping}
            className="gap-2"
          >
            {isScrapingAll ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isScrapingAll ? "Stop All" : "Scrape All"}
          </Button>
        </div>
      </div>

      {/* Total Data Scraped */}
      <div className="glass rounded-lg p-4 border border-purple-500/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Database className="w-5 h-5 text-purple-400" />
            <div>
              <p className="text-sm font-medium text-foreground">Total Data Scraped</p>
              <p className="text-xs text-muted-foreground">Session lifetime</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xl font-bold text-purple-400">
              {totalDataScraped.toLocaleString()}
            </div>
            <div className="text-xs text-muted-foreground">data points</div>
          </div>
        </div>
      </div>

      {/* Game Connections */}
      <div className="space-y-3">
        {connections.map((connection) => (
          <div
            key={connection.id}
            className="glass-subtle rounded-lg p-4 border border-border/50 hover:bg-card/60 transition-all duration-200"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-card/50">
                  <Gamepad2 className="w-4 h-4 text-muted-foreground" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">{connection.name}</h4>
                  <p className="text-xs text-muted-foreground">{connection.platform}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {getStatusIcon(connection.status)}
                <span className={cn(
                  "px-2 py-1 text-xs rounded-full border capitalize",
                  getStatusColor(connection.status)
                )}>
                  {connection.status}
                </span>
              </div>
            </div>

            {/* Data Rate and Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Activity className="w-3 h-3 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    {connection.dataRate} pts/sec
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Globe className="w-3 h-3 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    {Math.floor((Date.now() - connection.lastSync.getTime()) / 1000)}s ago
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                {connection.status === "connected" && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => startScraping(connection.id)}
                    className="gap-1 text-xs"
                  >
                    <Download className="w-3 h-3" />
                    Scrape
                  </Button>
                )}
                {connection.status === "scraping" && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => stopScraping(connection.id)}
                    className="gap-1 text-xs"
                  >
                    <Square className="w-3 h-3" />
                    Stop
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleConnection(connection.id)}
                  className="gap-1 text-xs"
                >
                  {connection.status === "disconnected" ? (
                    <>
                      <Wifi className="w-3 h-3" />
                      Connect
                    </>
                  ) : (
                    <>
                      <WifiOff className="w-3 h-3" />
                      Disconnect
                    </>
                  )}
                </Button>
              </div>
            </div>

            {/* Data Rate Visualization */}
            {connection.status === "connected" || connection.status === "scraping" ? (
              <div className="mt-3 space-y-2">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Data Flow</span>
                  <span>{connection.dataRate} pts/sec</span>
                </div>
                <div className="h-1 bg-muted/20 rounded-full overflow-hidden">
                  <div 
                    className={cn(
                      "h-full rounded-full transition-all duration-500",
                      connection.status === "scraping" 
                        ? "bg-gradient-to-r from-blue-400 to-purple-400" 
                        : "bg-gradient-to-r from-green-400 to-emerald-400"
                    )}
                    style={{ width: `${Math.min(100, (connection.dataRate / 1500) * 100)}%` }}
                  />
                </div>
              </div>
            ) : null}
          </div>
        ))}
      </div>

      {/* Security Notice */}
      <div className="glass rounded-lg p-4 border-l-4 border-green-500 bg-green-500/5">
        <div className="flex items-center gap-3">
          <Shield className="w-5 h-5 text-green-400" />
          <div>
            <p className="font-medium text-foreground text-sm">Secure Connection</p>
            <p className="text-xs text-muted-foreground">
              All game data is encrypted and anonymized. No personal information is collected.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

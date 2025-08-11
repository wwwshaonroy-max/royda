import React, { useState, useEffect } from "react";
import {
  Gamepad2,
  Database,
  TrendingUp,
  Users,
  AlertTriangle,
  CheckCircle,
  Clock,
  Target,
  Activity,
  RefreshCw,
  Download,
  Settings,
  Trophy,
  Zap,
  Shield,
  Globe,
} from "lucide-react";
import { MetricCard, MetricGrid } from "@/components/ui/metric-card";
import {
  ChartContainer,
  ProgressBar,
  SimpleBarChart,
  StatList,
  PredictionMeter,
} from "@/components/ui/charts";
import { Button } from "@/components/ui/button";
import { AIInsights } from "@/components/ui/ai-insights";
import { RealTimeDataStream } from "@/components/ui/data-stream";
import { GameConnector } from "@/components/ui/game-connector";
import { InstallPrompt } from "@/components/ui/install-prompt";
import { BettingSignals } from "@/components/ui/betting-signals";
import { SiteDetector } from "@/components/ui/site-detector";
import { CurrencyConverter } from "@/components/ui/currency-converter";
import { NotificationControls } from "@/components/ui/notification-controls";

// Mock data for the game analytics dashboard
const mockMetrics = {
  totalSessions: 12847,
  winRate: 73.2,
  activePlayers: 1289,
  dataPoints: 4.7,
  sessions24h: 2156,
  averageScore: 8420,
  responseTime: 1.8,
  onlineUsers: 89,
};

const mockRecentGames = [
  {
    id: 1,
    player: "ProGamer_2024",
    game: "Battle Royale Arena",
    score: 15420,
    winRate: 78,
    status: "Victory",
    duration: "12:34",
  },
  {
    id: 2,
    player: "StrategyMaster",
    game: "Empire Builder",
    score: 24680,
    winRate: 92,
    status: "Victory",
    duration: "45:12",
  },
  {
    id: 3,
    player: "SpeedRunner",
    game: "Racing Challenge",
    score: 8900,
    winRate: 45,
    status: "Defeat",
    duration: "3:45",
  },
];

const mockGameData = [
  { label: "Battle Royale", value: 45623, color: "hsl(var(--chart-1))" },
  { label: "Strategy Games", value: 32104, color: "hsl(var(--chart-2))" },
  { label: "Racing", value: 18905, color: "hsl(var(--chart-3))" },
  { label: "Puzzle Games", value: 8240, color: "hsl(var(--chart-4))" },
];

const mockSystemMetrics = [
  {
    label: "Server Response",
    value: "45ms",
    trend: "up" as const,
    change: "+12%",
  },
  {
    label: "Data Accuracy",
    value: "99.8%",
    trend: "up" as const,
    change: "+0.5%",
  },
  { label: "Game Servers", value: "Online", trend: "neutral" as const },
  {
    label: "Sessions Today",
    value: "15.2k",
    trend: "up" as const,
    change: "+23%",
  },
];

export default function Dashboard() {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setLastUpdated(new Date());
    }, 2000);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-3 md:p-6 space-y-4 md:space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-xl md:text-3xl font-bold text-gradient flex items-center gap-2 md:gap-3 flex-wrap">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 flex items-center justify-center p-1 flex-shrink-0">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2F936443ff08cd4007a92eadc9b6c3a8e7%2Ff26614ed21bd401d85a9ed7c96331754?format=webp&width=800"
                alt="ROY Tech Logo"
                className="w-full h-full object-contain filter drop-shadow-lg"
              />
            </div>
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent min-w-0 truncate">
              ROY Gaming Analytics
            </span>
            <span className="px-2 py-1 text-xs rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 text-cyan-400 font-medium whitespace-nowrap">
              AI Powered
            </span>
          </h1>
          <p className="text-muted-foreground mt-1 flex items-center gap-2 text-sm md:text-base">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse flex-shrink-0"></span>
            <span className="min-w-0">
              Real-time AI-powered game analytics and advanced performance
              insights
            </span>
          </p>
        </div>
        <div className="flex items-center gap-2 md:gap-3 flex-wrap">
          <span className="text-xs md:text-sm text-muted-foreground whitespace-nowrap">
            Last updated: {lastUpdated.toLocaleTimeString()}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="gap-2"
          >
            <RefreshCw
              className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`}
            />
            <span className="hidden sm:inline">Refresh</span>
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export</span>
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <MetricGrid>
        <MetricCard
          title="Total Game Sessions"
          value={mockMetrics.totalSessions.toLocaleString()}
          change={{ value: 18, timeframe: "this month" }}
          icon={Gamepad2}
          variant="primary"
          trend="up"
        />
        <MetricCard
          title="Win Rate"
          value={`${mockMetrics.winRate}%`}
          change={{ value: 5.3, timeframe: "this week" }}
          icon={Trophy}
          variant="success"
          trend="up"
        />
        <MetricCard
          title="Active Players"
          value={mockMetrics.activePlayers.toLocaleString()}
          change={{ value: 12, timeframe: "today" }}
          icon={Users}
          variant="info"
          trend="up"
        />
        <MetricCard
          title="Data Points (M)"
          value={mockMetrics.dataPoints}
          change={{ value: 22, timeframe: "this month" }}
          icon={Database}
          variant="warning"
          trend="up"
        />
      </MetricGrid>

      {/* Site Detection Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
        <ChartContainer title="Auto Site Detection">
          <SiteDetector />
        </ChartContainer>
        <ChartContainer title="AI Betting Signals">
          <BettingSignals />
        </ChartContainer>
      </div>

      {/* Game Connector Section */}
      <ChartContainer title="Live Game Connections" className="mb-4 md:mb-6">
        <GameConnector />
      </ChartContainer>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
        {/* Recent Game Sessions */}
        <div className="xl:col-span-2 space-y-4 md:space-y-6">
          <ChartContainer
            title="Recent Game Sessions"
            actions={
              <Button variant="ghost" size="sm" className="gap-2">
                <Settings className="w-4 h-4" />
                <span className="hidden sm:inline">Configure</span>
              </Button>
            }
          >
            <div className="space-y-3 md:space-y-4">
              {mockRecentGames.map((session) => (
                <div
                  key={session.id}
                  className="glass-subtle rounded-lg p-3 md:p-4 hover:bg-card/60 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="min-w-0 flex-1">
                      <h4 className="font-medium text-foreground truncate">
                        {session.player}
                      </h4>
                      <p className="text-sm text-muted-foreground truncate">
                        {session.game}
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0 ml-3">
                      <div className="text-lg font-bold text-primary">
                        {session.score.toLocaleString()}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {session.winRate}% win rate
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <ProgressBar
                      value={session.winRate}
                      variant={
                        session.winRate >= 70
                          ? "success"
                          : session.winRate >= 50
                            ? "warning"
                            : "destructive"
                      }
                    />
                    <div className="flex items-center justify-between text-sm gap-2">
                      <span className="text-muted-foreground flex-shrink-0">
                        Status:{" "}
                        <span
                          className={`font-medium ${session.status === "Victory" ? "text-success" : "text-destructive"}`}
                        >
                          {session.status}
                        </span>
                      </span>
                      <span className="text-muted-foreground text-right">
                        Duration:{" "}
                        <span className="text-foreground">
                          {session.duration}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ChartContainer>

          {/* Game Types Distribution */}
          <ChartContainer title="Game Types Distribution">
            <SimpleBarChart data={mockGameData} />
          </ChartContainer>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-4 md:space-y-6">
          {/* Currency Converter */}
          <ChartContainer title="BDT ↔ USD Converter">
            <CurrencyConverter />
          </ChartContainer>

          {/* Notification Controls */}
          <ChartContainer title="Sound Notifications">
            <NotificationControls />
          </ChartContainer>

          {/* AI Insights */}
          <AIInsights />

          {/* Live Game Performance */}
          <ChartContainer title="Live Game Performance">
            <PredictionMeter
              title="Current Session Analysis"
              probability={84}
              confidence={89}
              outcome="High Performance"
            />
          </ChartContainer>

          {/* Real-time Data Stream */}
          <ChartContainer title="Data Pipeline">
            <RealTimeDataStream />
          </ChartContainer>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            <MetricCard
              title="24h Sessions"
              value={mockMetrics.sessions24h.toLocaleString()}
              icon={Clock}
              variant="info"
            />
            <MetricCard
              title="Avg Score"
              value={mockMetrics.averageScore.toLocaleString()}
              icon={Target}
              variant="success"
            />
            <MetricCard
              title="Response Time"
              value={`${mockMetrics.responseTime}s`}
              icon={Zap}
              variant="warning"
            />
            <MetricCard
              title="Online Now"
              value={mockMetrics.onlineUsers}
              icon={Globe}
              variant="primary"
            />
          </div>
        </div>
      </div>

      {/* Alert Section */}
      <div className="glass rounded-lg p-4 border-l-4 border-info bg-info/5">
        <div className="flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-info" />
          <div>
            <p className="font-medium text-foreground">
              Game Data Sync Complete
            </p>
            <p className="text-sm text-muted-foreground">
              Successfully processed 15,420 new game sessions. All systems
              operational.
            </p>
          </div>
        </div>
      </div>

      {/* Install Prompt */}
      <InstallPrompt />
    </div>
  );
}

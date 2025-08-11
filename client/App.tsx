import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import Dashboard from "./pages/Dashboard";
import PlaceholderPage from "./pages/PlaceholderPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <MainLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route
              path="/game-stats"
              element={
                <PlaceholderPage
                  title="Game Stats"
                  description="Detailed game statistics and player performance analytics with real-time insights."
                />
              }
            />
            <Route
              path="/data-sources"
              element={
                <PlaceholderPage
                  title="Data Sources"
                  description="Manage and configure game data sources, APIs, and streaming connections."
                />
              }
            />
            <Route
              path="/performance"
              element={
                <PlaceholderPage
                  title="Performance"
                  description="Advanced performance analytics and reporting for game optimization."
                />
              }
            />
            <Route
              path="/sessions"
              element={
                <PlaceholderPage
                  title="Game Sessions"
                  description="Browse and analyze game sessions with detailed player insights and statistics."
                />
              }
            />
            <Route
              path="/collectors"
              element={
                <PlaceholderPage
                  title="Data Collectors"
                  description="Monitor and configure data collection systems for game analytics."
                />
              }
            />
            <Route
              path="/health"
              element={
                <PlaceholderPage
                  title="System Health"
                  description="Real-time monitoring of game servers, data pipelines, and system performance."
                />
              }
            />
            <Route
              path="/players"
              element={
                <PlaceholderPage
                  title="Players"
                  description="Manage player accounts, statistics, and performance tracking."
                />
              }
            />
            <Route
              path="/security"
              element={
                <PlaceholderPage
                  title="Security"
                  description="Security monitoring, anti-cheat systems, and compliance management."
                />
              }
            />
            <Route
              path="/settings"
              element={
                <PlaceholderPage
                  title="Settings"
                  description="System configuration, game settings, and platform preferences."
                />
              }
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);

import * as React from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  BarChart3,
  Brain,
  Database,
  Settings,
  Shield,
  TrendingUp,
  Users,
  FileText,
  Activity,
  Globe,
  ChevronLeft,
  ChevronRight,
  Circle,
} from "lucide-react";

interface SidebarProps {
  className?: string;
  collapsed?: boolean;
  onToggle?: () => void;
}

interface NavigationItem {
  title: string;
  href: string;
  icon: React.ElementType;
  status?: "online" | "warning" | "error" | "info";
  badge?: string;
}

const navigation: NavigationItem[] = [
  {
    title: "Dashboard",
    href: "/",
    icon: BarChart3,
    status: "online",
  },
  {
    title: "Game Stats",
    href: "/game-stats",
    icon: Brain,
    status: "online",
    badge: "127",
  },
  {
    title: "Data Sources",
    href: "/data-sources",
    icon: Database,
    status: "warning",
  },
  {
    title: "Performance",
    href: "/performance",
    icon: TrendingUp,
    status: "online",
  },
  {
    title: "Game Sessions",
    href: "/sessions",
    icon: FileText,
    badge: "2.4k",
  },
  {
    title: "Data Collectors",
    href: "/collectors",
    icon: Globe,
    status: "online",
  },
  {
    title: "System Health",
    href: "/health",
    icon: Activity,
    status: "online",
  },
  {
    title: "Players",
    href: "/players",
    icon: Users,
  },
  {
    title: "Security",
    href: "/security",
    icon: Shield,
    status: "info",
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

const StatusIndicator: React.FC<{ status?: string }> = ({ status }) => {
  if (!status) return null;

  const statusClasses = {
    online: "status-online",
    warning: "status-warning",
    error: "status-error",
    info: "status-info",
  };

  return (
    <Circle
      className={cn(
        "w-2 h-2 rounded-full border",
        statusClasses[status as keyof typeof statusClasses],
      )}
    />
  );
};

export const Sidebar: React.FC<SidebarProps> = ({
  className,
  collapsed = false,
  onToggle,
}) => {
  const location = useLocation();

  return (
    <div
      className={cn(
        "relative flex flex-col h-screen bg-sidebar border-r border-sidebar-border transition-all duration-300",
        collapsed ? "w-16" : "w-64",
        className,
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/30">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2F936443ff08cd4007a92eadc9b6c3a8e7%2Ff26614ed21bd401d85a9ed7c96331754?format=webp&width=800"
                alt="ROY Tech Logo"
                className="w-full h-full object-contain filter drop-shadow-lg"
              />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-sidebar-foreground">
                ROY Gaming
              </h2>
              <p className="text-xs text-sidebar-foreground/60">
                Game Analytics Platform
              </p>
            </div>
          </div>
        )}

        {onToggle && (
          <button
            onClick={onToggle}
            className="p-1.5 rounded-md hover:bg-sidebar-accent transition-colors"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4 text-sidebar-foreground" />
            ) : (
              <ChevronLeft className="w-4 h-4 text-sidebar-foreground" />
            )}
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn("nav-item group relative", isActive && "active")}
              title={collapsed ? item.title : undefined}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && (
                  <span className="truncate text-sm font-medium">
                    {item.title}
                  </span>
                )}
              </div>

              {!collapsed && (
                <div className="flex items-center gap-2 ml-auto">
                  {item.badge && (
                    <span className="px-2 py-0.5 text-xs rounded-full bg-primary/20 text-primary border border-primary/30">
                      {item.badge}
                    </span>
                  )}
                  <StatusIndicator status={item.status} />
                </div>
              )}

              {/* Tooltip for collapsed state */}
              {collapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-popover text-popover-foreground text-sm rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 whitespace-nowrap">
                  {item.title}
                  {item.status && (
                    <div className="flex items-center gap-1 mt-1">
                      <StatusIndicator status={item.status} />
                      <span className="text-xs capitalize">{item.status}</span>
                    </div>
                  )}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* System Status Footer */}
      <div className="p-4 border-t border-sidebar-border">
        {!collapsed ? (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-sidebar-foreground/60">
              <span>System Status</span>
              <span className="text-success">Operational</span>
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-sidebar-foreground/60">Game Engines</span>
                <div className="flex items-center gap-1">
                  <Circle className="w-1.5 h-1.5 rounded-full bg-success" />
                  <span className="text-success">Online</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-sidebar-foreground/60">Data Stream</span>
                <div className="flex items-center gap-1">
                  <Circle className="w-1.5 h-1.5 rounded-full bg-warning" />
                  <span className="text-warning">Processing</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-sidebar-foreground/60">Collectors</span>
                <div className="flex items-center gap-1">
                  <Circle className="w-1.5 h-1.5 rounded-full bg-success" />
                  <span className="text-success">Active</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-1">
            <Circle className="w-3 h-3 rounded-full bg-success animate-pulse" />
            <Circle className="w-3 h-3 rounded-full bg-warning" />
            <Circle className="w-3 h-3 rounded-full bg-success" />
          </div>
        )}
      </div>
    </div>
  );
};

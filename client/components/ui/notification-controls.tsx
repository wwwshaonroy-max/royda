import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  Volume2,
  VolumeX,
  Bell,
  BellOff,
  Settings,
  TestTube,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNotificationSound } from "@/hooks/use-notification-sound";

export const NotificationControls: React.FC<{ className?: string }> = ({
  className,
}) => {
  const {
    playBettingSignal,
    playCurrencyUpdate,
    playGameEvent,
    playSuccess,
    playWarning,
    playError,
    playAchievement,
    isSoundEnabled,
    setEnabled,
  } = useNotificationSound();

  const [soundEnabled, setSoundEnabled] = useState(isSoundEnabled);

  const toggleSound = () => {
    const newState = !soundEnabled;
    setSoundEnabled(newState);
    setEnabled(newState);

    // Play test sound when enabling
    if (newState) {
      setTimeout(() => playSuccess(), 100);
    }
  };

  const testSounds = [
    {
      name: "Betting Signal",
      icon: TrendingUp,
      action: playBettingSignal,
      color: "text-green-400",
    },
    {
      name: "Currency Update",
      icon: DollarSign,
      action: playCurrencyUpdate,
      color: "text-emerald-400",
    },
    {
      name: "Game Event",
      icon: Trophy,
      action: playGameEvent,
      color: "text-purple-400",
    },
    {
      name: "Success",
      icon: CheckCircle,
      action: playSuccess,
      color: "text-green-400",
    },
    {
      name: "Warning",
      icon: AlertTriangle,
      action: playWarning,
      color: "text-yellow-400",
    },
    {
      name: "Error",
      icon: AlertTriangle,
      action: playError,
      color: "text-red-400",
    },
    {
      name: "Achievement",
      icon: Trophy,
      action: playAchievement,
      color: "text-orange-400",
    },
  ];

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-600/20 border border-blue-500/30">
            {soundEnabled ? (
              <Volume2 className="w-5 h-5 text-blue-400" />
            ) : (
              <VolumeX className="w-5 h-5 text-red-400" />
            )}
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Notifications</h3>
            <p className="text-xs text-muted-foreground">
              Sound alerts & controls
            </p>
          </div>
        </div>
        <Button
          variant={soundEnabled ? "default" : "outline"}
          size="sm"
          onClick={toggleSound}
          className={cn(
            "gap-2 transition-colors",
            soundEnabled
              ? "bg-green-600 hover:bg-green-700 text-white"
              : "border-red-500/50 text-red-400 hover:bg-red-500/10",
          )}
        >
          {soundEnabled ? (
            <>
              <Bell className="w-4 h-4" />
              <span className="hidden sm:inline">Enabled</span>
            </>
          ) : (
            <>
              <BellOff className="w-4 h-4" />
              <span className="hidden sm:inline">Disabled</span>
            </>
          )}
        </Button>
      </div>

      {/* Sound Status */}
      <div className="glass rounded-lg p-4 border border-blue-500/20">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Settings className="w-4 h-4 text-blue-400" />
            <span className="font-medium text-foreground">Sound Settings</span>
          </div>
          <div
            className={cn(
              "px-2 py-1 rounded-full text-xs border",
              soundEnabled
                ? "bg-green-400/10 text-green-400 border-green-400/30"
                : "bg-red-400/10 text-red-400 border-red-400/30",
            )}
          >
            {soundEnabled ? "Active" : "Muted"}
          </div>
        </div>

        <p className="text-sm text-muted-foreground">
          {soundEnabled
            ? "Sound notifications are active. You'll hear alerts for betting signals, currency updates, and important events."
            : "Sound notifications are disabled. Enable them to receive audio alerts for important events."}
        </p>
      </div>

      {/* Test Sounds */}
      {soundEnabled && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <TestTube className="w-4 h-4 text-muted-foreground" />
            <h4 className="font-medium text-foreground">
              Test Notification Sounds
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {testSounds.map((sound, index) => {
              const Icon = sound.icon;
              return (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={sound.action}
                  className="gap-2 justify-start h-auto py-2"
                >
                  <Icon className={cn("w-4 h-4", sound.color)} />
                  <span className="text-sm">{sound.name}</span>
                </Button>
              );
            })}
          </div>
        </div>
      )}

      {/* Auto-Notification Settings */}
      <div className="glass-subtle rounded-lg p-4 space-y-3">
        <h4 className="font-medium text-foreground">Auto-Notifications</h4>
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Betting Signals</span>
            <span className="text-green-400">Enabled</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Currency Updates</span>
            <span className="text-green-400">Enabled</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Game Events</span>
            <span className="text-green-400">Enabled</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">System Alerts</span>
            <span className="text-green-400">Enabled</span>
          </div>
        </div>
      </div>

      {/* Volume Info */}
      <div className="glass rounded-lg p-4 border-l-4 border-blue-500 bg-blue-500/5">
        <div className="flex items-center gap-3">
          <Volume2 className="w-5 h-5 text-blue-400" />
          <div>
            <p className="font-medium text-foreground text-sm">
              Volume Control
            </p>
            <p className="text-xs text-muted-foreground">
              Notification volume is automatically adjusted based on alert
              importance. Use your device's volume controls to adjust overall
              sound level.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

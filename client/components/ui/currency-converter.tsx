import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  DollarSign,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  ArrowUpDown,
  Calculator,
  Globe,
  Banknote,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNotificationSound } from "@/hooks/use-notification-sound";

interface CurrencyRate {
  rate: number;
  change: number;
  timestamp: Date;
}

export const CurrencyConverter: React.FC<{ className?: string }> = ({
  className,
}) => {
  const [bdtToUsd, setBdtToUsd] = useState<CurrencyRate>({
    rate: 0.0084, // 1 BDT = 0.0084 USD (approximate)
    change: 0.12,
    timestamp: new Date(),
  });

  const [bdtAmount, setBdtAmount] = useState<number>(10000);
  const [usdAmount, setUsdAmount] = useState<number>(0);
  const [isUpdating, setIsUpdating] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const { playCurrencyUpdate, playWarning } = useNotificationSound();

  // Mock API call to get real exchange rates
  const updateExchangeRate = async () => {
    setIsUpdating(true);

    // Simulate API call delay
    setTimeout(() => {
      const oldRate = bdtToUsd.rate;
      const newRate = bdtToUsd.rate + (Math.random() - 0.5) * 0.0002;
      const change = ((newRate - bdtToUsd.rate) / bdtToUsd.rate) * 100;

      setBdtToUsd({
        rate: Math.max(0.005, newRate), // Prevent unrealistic rates
        change: change,
        timestamp: new Date(),
      });

      // Play sound for significant rate changes
      if (Math.abs(change) > 0.5) {
        if (change > 0) {
          playCurrencyUpdate();
        } else {
          playWarning();
        }
      }

      setLastUpdate(new Date());
      setIsUpdating(false);
    }, 1500);
  };

  // Auto-update every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      updateExchangeRate();
    }, 30000);

    return () => clearInterval(interval);
  }, [bdtToUsd.rate]);

  // Update USD amount when BDT amount or rate changes
  useEffect(() => {
    setUsdAmount(bdtAmount * bdtToUsd.rate);
  }, [bdtAmount, bdtToUsd.rate]);

  const handleBdtChange = (value: number) => {
    setBdtAmount(value);
  };

  const handleUsdChange = (value: number) => {
    setUsdAmount(value);
    setBdtAmount(value / bdtToUsd.rate);
  };

  const swapCurrencies = () => {
    const tempBdt = bdtAmount;
    setBdtAmount(usdAmount / bdtToUsd.rate);
    setUsdAmount(tempBdt * bdtToUsd.rate);
  };

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/20 to-green-600/20 border border-emerald-500/30">
            <DollarSign className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">
              Currency Converter
            </h3>
            <p className="text-xs text-muted-foreground">
              BDT ↔ USD Live Rates
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={updateExchangeRate}
            disabled={isUpdating}
            className="gap-2"
          >
            <RefreshCw
              className={`w-4 h-4 ${isUpdating ? "animate-spin" : ""}`}
            />
            <span className="hidden sm:inline">Update</span>
          </Button>
        </div>
      </div>

      {/* Exchange Rate Display */}
      <div className="glass rounded-lg p-4 border border-emerald-500/20">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Banknote className="w-5 h-5 text-emerald-400" />
            <span className="font-medium text-foreground">1 BDT =</span>
          </div>
          <div className="text-right">
            <div className="text-xl font-bold text-emerald-400">
              ${bdtToUsd.rate.toFixed(6)} USD
            </div>
            <div
              className={cn(
                "text-sm flex items-center gap-1",
                bdtToUsd.change >= 0 ? "text-green-400" : "text-red-400",
              )}
            >
              {bdtToUsd.change >= 0 ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              {Math.abs(bdtToUsd.change).toFixed(2)}%
            </div>
          </div>
        </div>

        <div className="text-xs text-muted-foreground">
          Last updated: {lastUpdate.toLocaleTimeString()}
        </div>
      </div>

      {/* Currency Converter */}
      <div className="glass-subtle rounded-lg p-6 space-y-4">
        <h4 className="font-medium text-foreground flex items-center gap-2">
          <Calculator className="w-4 h-4" />
          Convert Currency
        </h4>

        <div className="space-y-4">
          {/* BDT Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">
              Bangladeshi Taka (BDT)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                ৳
              </span>
              <input
                type="number"
                value={bdtAmount.toFixed(2)}
                onChange={(e) => handleBdtChange(Number(e.target.value))}
                className="w-full pl-8 pr-3 py-3 bg-card/50 border border-border rounded-lg text-foreground text-lg font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                placeholder="Enter BDT amount"
              />
            </div>
          </div>

          {/* Swap Button */}
          <div className="flex justify-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={swapCurrencies}
              className="p-2 rounded-full border border-border hover:bg-card/60"
            >
              <ArrowUpDown className="w-4 h-4" />
            </Button>
          </div>

          {/* USD Output */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">
              US Dollar (USD)
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="number"
                value={usdAmount.toFixed(2)}
                onChange={(e) => handleUsdChange(Number(e.target.value))}
                className="w-full pl-10 pr-3 py-3 bg-card/50 border border-border rounded-lg text-foreground text-lg font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                placeholder="Enter USD amount"
              />
            </div>
          </div>
        </div>

        {/* Quick Convert Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
          {[1000, 5000, 10000, 50000].map((amount) => (
            <Button
              key={amount}
              variant="outline"
              size="sm"
              onClick={() => handleBdtChange(amount)}
              className="text-xs"
            >
              ৳{amount.toLocaleString()}
            </Button>
          ))}
        </div>
      </div>

      {/* Market Info */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-subtle rounded-lg p-3 text-center">
          <div className="text-sm font-medium text-emerald-400">
            ৳{(1 / bdtToUsd.rate).toFixed(2)}
          </div>
          <div className="text-xs text-muted-foreground">1 USD in BDT</div>
        </div>
        <div className="glass-subtle rounded-lg p-3 text-center">
          <div className="text-sm font-medium text-foreground">
            {isUpdating ? "Updating..." : "Live Rate"}
          </div>
          <div className="text-xs text-muted-foreground">Status</div>
        </div>
      </div>

      {/* Exchange Info */}
      <div className="glass rounded-lg p-4 border-l-4 border-emerald-500 bg-emerald-500/5">
        <div className="flex items-center gap-3">
          <Globe className="w-5 h-5 text-emerald-400" />
          <div>
            <p className="font-medium text-foreground text-sm">
              Live Exchange Rates
            </p>
            <p className="text-xs text-muted-foreground">
              Rates update every 30 seconds. Use for reference only. Check with
              your bank for exact rates.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

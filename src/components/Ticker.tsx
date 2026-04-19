import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { assets } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export const Ticker = () => {
  const items = [...assets, ...assets]; // duplicate for seamless scroll
  return (
    <div className="ticker-mask overflow-hidden border-y border-border/50 bg-card/30 backdrop-blur-sm">
      <div className="flex gap-8 py-2 animate-ticker whitespace-nowrap">
        {items.map((a, i) => {
          const positive = a.change >= 0;
          return (
            <div key={`${a.symbol}-${i}`} className="flex items-center gap-2 text-xs">
              <span className="font-mono font-bold">{a.symbol}</span>
              <span className="font-mono text-muted-foreground">
                ${a.price < 10 ? a.price.toFixed(4) : a.price.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </span>
              <span className={cn("font-mono font-semibold inline-flex items-center", positive ? "text-success" : "text-destructive")}>
                {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                {positive ? "+" : ""}{a.change.toFixed(2)}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

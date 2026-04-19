import { Activity, TrendingDown, TrendingUp, Zap } from "lucide-react";
import { SignalItem } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface SignalCardProps {
  signal: SignalItem;
}

const actionStyle = {
  buy: { badge: "bg-success/15 text-success border-success/30", glow: "hover:shadow-[0_0_30px_-5px_hsl(var(--success)/0.4)]" },
  hold: { badge: "bg-warning/15 text-warning border-warning/30", glow: "hover:shadow-[0_0_30px_-5px_hsl(var(--warning)/0.4)]" },
  sell: { badge: "bg-destructive/15 text-destructive border-destructive/30", glow: "hover:shadow-[0_0_30px_-5px_hsl(var(--destructive)/0.4)]" },
};

const iconFor = (type: SignalItem["type"]) => {
  if (type.includes("Oversold") || type.includes("Golden") || type.includes("Breakout")) return TrendingUp;
  if (type.includes("Overbought") || type.includes("Death")) return TrendingDown;
  if (type.includes("Volume")) return Zap;
  return Activity;
};

export const SignalCard = ({ signal }: SignalCardProps) => {
  const Icon = iconFor(signal.type);
  const style = actionStyle[signal.action];
  return (
    <div className={cn("glass rounded-xl p-5 transition-all border-border/50 hover:border-primary/30", style.glow)}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-gradient-primary flex items-center justify-center shadow-glow">
            <Icon className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <p className="font-bold font-mono">{signal.symbol}</p>
            <p className="text-xs text-muted-foreground">{signal.name}</p>
          </div>
        </div>
        <Badge variant="outline" className={cn("uppercase text-[10px] font-bold", style.badge)}>
          {signal.action}
        </Badge>
      </div>
      <p className="text-xs uppercase tracking-wider text-primary font-semibold mb-1">{signal.type}</p>
      <p className="text-sm text-muted-foreground mb-4">{signal.note}</p>
      <div className="flex items-center justify-between pt-3 border-t border-border/40">
        <div>
          <p className="text-[10px] uppercase text-muted-foreground">Confidence</p>
          <div className="flex items-center gap-2 mt-1">
            <div className="w-20 h-1.5 rounded-full bg-secondary overflow-hidden">
              <div
                className="h-full bg-gradient-primary"
                style={{ width: `${signal.confidence}%` }}
              />
            </div>
            <span className="text-xs font-mono font-bold">{signal.confidence}%</span>
          </div>
        </div>
        <div className="text-right">
          <p className="font-mono font-bold">${signal.price.toLocaleString(undefined, { maximumFractionDigits: 2 })}</p>
          <p className={cn("text-xs font-mono", signal.change >= 0 ? "text-success" : "text-destructive")}>
            {signal.change >= 0 ? "+" : ""}
            {signal.change.toFixed(2)}%
          </p>
        </div>
      </div>
    </div>
  );
};

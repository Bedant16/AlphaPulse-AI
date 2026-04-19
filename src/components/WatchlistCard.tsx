import { Bell, Trash2 } from "lucide-react";
import { Asset } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { MiniSparkline } from "./MiniSparkline";

export const WatchlistCard = ({ asset }: { asset: Asset }) => {
  const positive = asset.change >= 0;
  return (
    <div className="glass rounded-xl p-5 hover:border-primary/30 transition-all group">
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="font-mono font-bold text-lg">{asset.symbol}</p>
          <p className="text-xs text-muted-foreground">{asset.name}</p>
        </div>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button size="icon" variant="ghost" className="h-7 w-7"><Bell className="h-3.5 w-3.5" /></Button>
          <Button size="icon" variant="ghost" className="h-7 w-7 hover:text-destructive"><Trash2 className="h-3.5 w-3.5" /></Button>
        </div>
      </div>
      <div className="flex items-end justify-between mb-3">
        <p className="font-mono font-bold text-xl">
          ${asset.price.toLocaleString(undefined, { maximumFractionDigits: 2 })}
        </p>
        <p className={cn("text-sm font-mono font-semibold", positive ? "text-success" : "text-destructive")}>
          {positive ? "+" : ""}{asset.change.toFixed(2)}%
        </p>
      </div>
      <div className="-mx-2"><MiniSparkline data={asset.spark} positive={positive} height={50} /></div>
    </div>
  );
};

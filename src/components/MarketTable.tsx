import { ArrowDownRight, ArrowUpRight, Plus, Star } from "lucide-react";
import { Asset } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MiniSparkline } from "./MiniSparkline";

interface MarketTableProps {
  data: Asset[];
  showActions?: boolean;
}

const signalColor: Record<Asset["signal"], string> = {
  buy: "bg-success/15 text-success border-success/30",
  hold: "bg-warning/15 text-warning border-warning/30",
  sell: "bg-destructive/15 text-destructive border-destructive/30",
};

export const MarketTable = ({ data, showActions = true }: MarketTableProps) => {
  return (
    <div className="glass rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border/50 text-left text-xs uppercase text-muted-foreground tracking-wider">
              <th className="px-4 py-3 font-medium">Symbol</th>
              <th className="px-4 py-3 font-medium hidden sm:table-cell">Name</th>
              <th className="px-4 py-3 font-medium text-right">Price</th>
              <th className="px-4 py-3 font-medium text-right">24h</th>
              <th className="px-4 py-3 font-medium text-right hidden md:table-cell">Volume</th>
              <th className="px-4 py-3 font-medium text-right hidden lg:table-cell">Market Cap</th>
              <th className="px-4 py-3 font-medium hidden md:table-cell">Trend</th>
              <th className="px-4 py-3 font-medium text-center">Signal</th>
              {showActions && <th className="px-4 py-3 font-medium text-right">Action</th>}
            </tr>
          </thead>
          <tbody>
            {data.map((row) => {
              const positive = row.change >= 0;
              return (
                <tr key={row.symbol} className="border-b border-border/30 hover:bg-secondary/30 transition-colors">
                  <td className="px-4 py-3">
                    <span className="font-mono font-bold">{row.symbol}</span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">{row.name}</td>
                  <td className="px-4 py-3 text-right font-mono font-semibold">
                    {row.price < 10 ? row.price.toFixed(4) : row.price.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span
                      className={cn(
                        "inline-flex items-center gap-0.5 font-mono font-medium",
                        positive ? "text-success" : "text-destructive"
                      )}
                    >
                      {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                      {positive ? "+" : ""}
                      {row.change.toFixed(2)}%
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-muted-foreground hidden md:table-cell">{row.volume}</td>
                  <td className="px-4 py-3 text-right font-mono text-muted-foreground hidden lg:table-cell">{row.marketCap}</td>
                  <td className="px-4 py-3 hidden md:table-cell w-28">
                    <div className="w-24"><MiniSparkline data={row.spark} positive={positive} height={32} /></div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge variant="outline" className={cn("uppercase text-[10px] font-bold", signalColor[row.signal])}>
                      {row.signal}
                    </Badge>
                  </td>
                  {showActions && (
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex gap-1">
                        <Button size="icon" variant="ghost" className="h-8 w-8"><Star className="h-4 w-4" /></Button>
                        <Button size="icon" variant="ghost" className="h-8 w-8"><Plus className="h-4 w-4" /></Button>
                      </div>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

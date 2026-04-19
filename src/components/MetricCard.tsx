import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { MiniSparkline } from "./MiniSparkline";

interface MetricCardProps {
  label: string;
  value: string;
  change: number;
  spark?: number[];
  className?: string;
}

export const MetricCard = ({ label, value, change, spark, className }: MetricCardProps) => {
  const positive = change >= 0;
  return (
    <div className={cn("glass rounded-xl p-5 hover:border-primary/30 transition-all hover:shadow-glow group", className)}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">{label}</p>
          <p className="text-2xl font-bold font-mono mt-1">{value}</p>
        </div>
        <div
          className={cn(
            "inline-flex items-center gap-0.5 text-xs font-semibold px-2 py-1 rounded-md",
            positive ? "text-success bg-success/10" : "text-destructive bg-destructive/10"
          )}
        >
          {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
          {positive ? "+" : ""}
          {change.toFixed(2)}%
        </div>
      </div>
      {spark && (
        <div className="-mx-2 -mb-2">
          <MiniSparkline data={spark} positive={positive} height={48} />
        </div>
      )}
    </div>
  );
};

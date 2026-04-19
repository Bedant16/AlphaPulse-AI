import { useMemo, useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { generateChartData } from "@/lib/mockData";
import { cn } from "@/lib/utils";

const ranges = ["1D", "1W", "1M", "1Y"] as const;
type Range = (typeof ranges)[number];

const rangeConfig: Record<Range, { points: number; vol: number }> = {
  "1D": { points: 48, vol: 8 },
  "1W": { points: 84, vol: 18 },
  "1M": { points: 120, vol: 30 },
  "1Y": { points: 180, vol: 60 },
};

interface HeroChartProps {
  height?: number;
  showControls?: boolean;
  compact?: boolean;
}

export const HeroChart = ({ height = 360, showControls = true, compact = false }: HeroChartProps) => {
  const [range, setRange] = useState<Range>("1M");
  const data = useMemo(() => {
    const cfg = rangeConfig[range];
    return generateChartData(cfg.points, 5400, cfg.vol);
  }, [range]);

  return (
    <div className="w-full">
      {showControls && (
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">S&P 500 · Live</p>
            <p className="text-2xl font-bold font-mono">5,847.21 <span className="text-success text-sm">+1.24%</span></p>
          </div>
          <div className="inline-flex glass rounded-lg p-1">
            {ranges.map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={cn(
                  "px-3 py-1.5 text-xs font-semibold rounded-md transition-all",
                  range === r ? "bg-primary text-primary-foreground shadow-glow" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      )}
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="hero-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.45} />
              <stop offset="60%" stopColor="hsl(var(--primary))" stopOpacity={0.1} />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
            </linearGradient>
          </defs>
          {!compact && <CartesianGrid stroke="hsl(var(--border))" strokeOpacity={0.3} vertical={false} />}
          {!compact && <XAxis dataKey="time" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} axisLine={false} tickLine={false} interval="preserveStartEnd" />}
          {!compact && <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} axisLine={false} tickLine={false} domain={["dataMin - 20", "dataMax + 20"]} />}
          <Tooltip
            contentStyle={{
              background: "hsl(var(--popover))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
              fontSize: "12px",
            }}
            labelStyle={{ color: "hsl(var(--muted-foreground))" }}
            itemStyle={{ color: "hsl(var(--foreground))" }}
          />
          <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={2} fill="url(#hero-gradient)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

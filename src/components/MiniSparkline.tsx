import { Area, AreaChart, ResponsiveContainer } from "recharts";

interface MiniSparklineProps {
  data: number[];
  positive?: boolean;
  height?: number;
}

export const MiniSparkline = ({ data, positive = true, height = 40 }: MiniSparklineProps) => {
  const chartData = data.map((value, i) => ({ i, value }));
  const stroke = positive ? "hsl(var(--success))" : "hsl(var(--destructive))";
  const fillId = positive ? "spark-up" : "spark-down";

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={chartData} margin={{ top: 2, right: 0, left: 0, bottom: 2 }}>
        <defs>
          <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={stroke} stopOpacity={0.4} />
            <stop offset="100%" stopColor={stroke} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey="value" stroke={stroke} strokeWidth={1.75} fill={`url(#${fillId})`} isAnimationActive={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
};

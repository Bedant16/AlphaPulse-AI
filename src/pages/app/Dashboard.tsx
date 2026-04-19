import { Sparkles } from "lucide-react";
import { MetricCard } from "@/components/MetricCard";
import { HeroChart } from "@/components/HeroChart";
import { MarketTable } from "@/components/MarketTable";
import { NewsCard } from "@/components/NewsCard";
import { WatchlistCard } from "@/components/WatchlistCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { aiInsights, assets, kpis, news, watchlist } from "@/lib/mockData";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const Dashboard = () => {
  const gainers = [...assets].sort((a, b) => b.change - a.change).slice(0, 5);
  const losers = [...assets].sort((a, b) => a.change - b.change).slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">Your AI-powered market command center.</p>
        </div>
        <Badge variant="outline" className="bg-success/10 text-success border-success/30">
          <span className="h-1.5 w-1.5 rounded-full bg-success animate-glow-pulse mr-1.5" />
          Live · Updated 2s ago
        </Badge>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {kpis.map((k) => (
          <MetricCard key={k.label} label={k.label} value={k.value} change={k.change} spark={k.spark} />
        ))}
      </div>

      {/* Chart + AI Summary */}
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 glass rounded-xl p-5">
          <HeroChart height={340} />
        </div>
        <div className="glass rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-8 w-8 rounded-lg bg-gradient-primary flex items-center justify-center shadow-glow">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <div>
              <p className="font-semibold text-sm">AI Market Summary</p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Updated 2s ago</p>
            </div>
          </div>
          <div className="space-y-3">
            {aiInsights.map((insight, i) => (
              <div key={i} className="p-3 rounded-lg bg-secondary/40 hover:bg-secondary/70 transition-colors">
                <div className="flex items-center gap-2 mb-1.5">
                  <Badge
                    variant="outline"
                    className={cn(
                      "text-[10px]",
                      insight.tone === "bullish" && "bg-success/10 text-success border-success/30",
                      insight.tone === "bearish" && "bg-destructive/10 text-destructive border-destructive/30",
                      insight.tone === "neutral" && "bg-muted text-muted-foreground"
                    )}
                  >
                    {insight.tag}
                  </Badge>
                </div>
                <p className="text-xs leading-relaxed">{insight.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Gainers/Losers */}
      <div className="grid lg:grid-cols-2 gap-4">
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold">Top Gainers</h2>
            <Button variant="ghost" size="sm" className="text-xs" asChild><Link to="/app/markets">View all</Link></Button>
          </div>
          <MarketTable data={gainers} showActions={false} />
        </div>
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold">Top Losers</h2>
            <Button variant="ghost" size="sm" className="text-xs" asChild><Link to="/app/markets">View all</Link></Button>
          </div>
          <MarketTable data={losers} showActions={false} />
        </div>
      </div>

      {/* Watchlist preview + news */}
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-1">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold">Watchlist</h2>
            <Button variant="ghost" size="sm" className="text-xs" asChild><Link to="/app/watchlist">View all</Link></Button>
          </div>
          <div className="space-y-3">
            {watchlist.slice(0, 3).map((a) => <WatchlistCard key={a.symbol} asset={a} />)}
          </div>
        </div>
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold">Latest Headlines</h2>
            <Button variant="ghost" size="sm" className="text-xs" asChild><Link to="/app/news">View all</Link></Button>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {news.slice(0, 4).map((n) => <NewsCard key={n.id} item={n} />)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

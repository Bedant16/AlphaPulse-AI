import { SignalCard } from "@/components/SignalCard";
import { Badge } from "@/components/ui/badge";
import { signals } from "@/lib/mockData";

const Signals = () => {
  const groups = {
    "RSI Signals": signals.filter((s) => s.type.includes("RSI")),
    "Moving Average": signals.filter((s) => s.type.includes("Cross")),
    "Volume & Breakouts": signals.filter((s) => s.type.includes("Volume") || s.type.includes("Breakout")),
  };

  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">AI Signals</h1>
          <p className="text-sm text-muted-foreground mt-1">Quant-grade buy/sell/hold signals across your universe.</p>
        </div>
        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
          {signals.length} active signals
        </Badge>
      </div>

      {Object.entries(groups).map(([group, items]) => (
        <section key={group}>
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-glow" />
            {group}
            <span className="text-xs text-muted-foreground font-normal">({items.length})</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {items.map((s) => <SignalCard key={`${s.symbol}-${s.type}`} signal={s} />)}
          </div>
        </section>
      ))}
    </div>
  );
};

export default Signals;

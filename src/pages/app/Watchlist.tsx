import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WatchlistCard } from "@/components/WatchlistCard";
import { watchlist } from "@/lib/mockData";

const Watchlist = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">Watchlist</h1>
          <p className="text-sm text-muted-foreground mt-1">{watchlist.length} assets you're tracking.</p>
        </div>
        <Button className="bg-gradient-primary hover:opacity-90 shadow-glow">
          <Plus className="h-4 w-4 mr-1.5" /> Add Asset
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {watchlist.map((a) => <WatchlistCard key={a.symbol} asset={a} />)}
      </div>
    </div>
  );
};

export default Watchlist;

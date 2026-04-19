import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { MarketTable } from "@/components/MarketTable";
import { assets, AssetType } from "@/lib/mockData";

const tabs: { value: AssetType | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "stock", label: "Stocks" },
  { value: "crypto", label: "Crypto" },
  { value: "etf", label: "ETFs" },
  { value: "forex", label: "Forex" },
];

const Markets = () => {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState("");

  // Hydrate query from ?q= when navigated from global search
  useEffect(() => {
    const q = searchParams.get("q");
    if (q) setQuery(q);
  }, [searchParams]);

  const filterFor = (type: AssetType | "all") =>
    assets.filter((a) => (type === "all" || a.type === type) &&
      (a.symbol.toLowerCase().includes(query.toLowerCase()) || a.name.toLowerCase().includes(query.toLowerCase())));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">Markets</h1>
        <p className="text-sm text-muted-foreground mt-1">Scan stocks, crypto, ETFs, and forex in one place.</p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search symbol or name…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-9 bg-secondary/50 border-border/50"
        />
      </div>

      <Tabs defaultValue="all">
        <TabsList className="glass">
          {tabs.map((t) => (
            <TabsTrigger key={t.value} value={t.value} className="data-[state=active]:bg-gradient-primary data-[state=active]:text-primary-foreground">
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {tabs.map((t) => (
          <TabsContent key={t.value} value={t.value} className="mt-5">
            <MarketTable data={filterFor(t.value)} />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default Markets;

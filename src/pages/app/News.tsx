import { useState } from "react";
import { NewsCard } from "@/components/NewsCard";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { news, NewsItem } from "@/lib/mockData";

const categories: (NewsItem["category"] | "All")[] = ["All", "Markets", "Crypto", "Earnings", "Macro"];

const News = () => {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const filtered = active === "All" ? news : news.filter((n) => n.category === active);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">News & Sentiment</h1>
        <p className="text-sm text-muted-foreground mt-1">Real-time finance headlines with AI sentiment scoring.</p>
      </div>

      <Tabs value={active} onValueChange={(v) => setActive(v as typeof active)}>
        <TabsList className="glass">
          {categories.map((c) => (
            <TabsTrigger key={c} value={c} className="data-[state=active]:bg-gradient-primary data-[state=active]:text-primary-foreground">
              {c}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((n) => <NewsCard key={n.id} item={n} />)}
      </div>
    </div>
  );
};

export default News;

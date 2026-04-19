import { ArrowUpRight, Clock } from "lucide-react";
import { NewsItem } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface NewsCardProps { item: NewsItem }

const sentimentStyle = {
  bullish: "bg-success/15 text-success border-success/30",
  neutral: "bg-muted text-muted-foreground border-border",
  bearish: "bg-destructive/15 text-destructive border-destructive/30",
};

export const NewsCard = ({ item }: NewsCardProps) => {
  return (
    <article className="glass rounded-xl p-5 hover:border-primary/30 transition-all group cursor-pointer">
      <div className="flex items-center gap-2 mb-3">
        <Badge variant="outline" className={cn("uppercase text-[10px] font-bold", sentimentStyle[item.sentiment])}>
          {item.sentiment}
        </Badge>
        <Badge variant="outline" className="text-[10px] uppercase font-medium">{item.category}</Badge>
        <span className="text-xs text-muted-foreground flex items-center gap-1 ml-auto">
          <Clock className="h-3 w-3" />
          {item.time}
        </span>
      </div>
      <h3 className="font-semibold leading-snug mb-2 group-hover:text-primary transition-colors">{item.headline}</h3>
      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{item.summary}</p>
      <div className="flex items-center justify-between pt-3 border-t border-border/40">
        <span className="text-xs text-muted-foreground font-medium">{item.source}</span>
        <span className="text-xs font-semibold text-primary inline-flex items-center gap-1 group-hover:gap-2 transition-all">
          Read <ArrowUpRight className="h-3 w-3" />
        </span>
      </div>
    </article>
  );
};

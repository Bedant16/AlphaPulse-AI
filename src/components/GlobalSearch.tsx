import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowDownRight, ArrowUpRight, Newspaper, Search, TrendingUp, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { assets, news } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export const GlobalSearch = () => {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  // Close on outside click
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  // ⌘K / Ctrl+K to focus
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
      if (e.key === "Escape") {
        setOpen(false);
        inputRef.current?.blur();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const q = query.trim().toLowerCase();

  const assetResults = useMemo(() => {
    if (!q) return assets.slice(0, 5);
    return assets
      .filter((a) => a.symbol.toLowerCase().includes(q) || a.name.toLowerCase().includes(q))
      .slice(0, 6);
  }, [q]);

  const newsResults = useMemo(() => {
    if (!q) return [];
    return news.filter((n) => n.headline.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q)).slice(0, 4);
  }, [q]);

  const flatItems = useMemo(
    () => [
      ...assetResults.map((a) => ({ kind: "asset" as const, item: a })),
      ...newsResults.map((n) => ({ kind: "news" as const, item: n })),
    ],
    [assetResults, newsResults]
  );

  // Reset highlight when query changes
  useEffect(() => setActiveIndex(0), [query]);

  const goTo = (entry: (typeof flatItems)[number]) => {
    if (entry.kind === "asset") navigate(`/app/markets?q=${entry.item.symbol}`);
    else navigate(`/app/news`);
    setOpen(false);
    setQuery("");
  };

  const onKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (!open) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, flatItems.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && flatItems[activeIndex]) {
      e.preventDefault();
      goTo(flatItems[activeIndex]);
    }
  };

  const hasResults = flatItems.length > 0;

  return (
    <div ref={wrapperRef} className="relative flex-1 max-w-md hidden sm:block">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
      <Input
        ref={inputRef}
        placeholder="Search assets, tickers, news…"
        value={query}
        onFocus={() => setOpen(true)}
        onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
        onKeyDown={onKeyDown}
        className="pl-9 pr-16 bg-secondary/50 border-border/50 h-9"
      />
      {query ? (
        <button
          onClick={() => { setQuery(""); inputRef.current?.focus(); }}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          aria-label="Clear search"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      ) : (
        <kbd className="absolute right-3 top-1/2 -translate-y-1/2 hidden md:inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-mono bg-muted text-muted-foreground rounded border border-border">
          ⌘K
        </kbd>
      )}

      {open && (
        <div className="absolute top-full left-0 right-0 mt-2 glass-strong rounded-xl shadow-elegant overflow-hidden z-50 animate-fade-in">
          {!hasResults ? (
            <div className="p-6 text-center text-sm text-muted-foreground">
              No matches for <span className="font-mono text-foreground">"{query}"</span>
            </div>
          ) : (
            <div className="max-h-[60vh] overflow-y-auto">
              {assetResults.length > 0 && (
                <div className="p-2">
                  <p className="px-2 py-1.5 text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                    {q ? "Assets" : "Trending Assets"}
                  </p>
                  {assetResults.map((a, idx) => {
                    const positive = a.change >= 0;
                    const isActive = activeIndex === idx;
                    return (
                      <button
                        key={a.symbol}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => goTo({ kind: "asset", item: a })}
                        className={cn(
                          "w-full flex items-center gap-3 px-2 py-2 rounded-lg text-left transition-colors",
                          isActive ? "bg-secondary" : "hover:bg-secondary/50"
                        )}
                      >
                        <div className="h-8 w-8 rounded-md bg-gradient-primary/20 border border-primary/20 flex items-center justify-center">
                          <TrendingUp className="h-3.5 w-3.5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-sm">{a.symbol}</span>
                            <Badge variant="outline" className="text-[9px] uppercase h-4 px-1">{a.type}</Badge>
                          </div>
                          <p className="text-xs text-muted-foreground truncate">{a.name}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-mono text-sm font-semibold">
                            ${a.price < 10 ? a.price.toFixed(4) : a.price.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                          </p>
                          <span className={cn("inline-flex items-center text-xs font-mono", positive ? "text-success" : "text-destructive")}>
                            {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                            {positive ? "+" : ""}{a.change.toFixed(2)}%
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
              {newsResults.length > 0 && (
                <div className="p-2 border-t border-border/50">
                  <p className="px-2 py-1.5 text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">News</p>
                  {newsResults.map((n, idx) => {
                    const flatIdx = assetResults.length + idx;
                    const isActive = activeIndex === flatIdx;
                    return (
                      <button
                        key={n.id}
                        onMouseEnter={() => setActiveIndex(flatIdx)}
                        onClick={() => goTo({ kind: "news", item: n })}
                        className={cn(
                          "w-full flex items-start gap-3 px-2 py-2 rounded-lg text-left transition-colors",
                          isActive ? "bg-secondary" : "hover:bg-secondary/50"
                        )}
                      >
                        <div className="h-8 w-8 rounded-md bg-accent/15 border border-accent/20 flex items-center justify-center flex-shrink-0">
                          <Newspaper className="h-3.5 w-3.5 text-accent" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium leading-snug line-clamp-1">{n.headline}</p>
                          <p className="text-xs text-muted-foreground">{n.source} · {n.time}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
          <div className="px-3 py-2 border-t border-border/50 flex items-center justify-between text-[10px] text-muted-foreground">
            <span className="flex items-center gap-3">
              <span><kbd className="font-mono">↑↓</kbd> navigate</span>
              <span><kbd className="font-mono">↵</kbd> open</span>
              <span><kbd className="font-mono">esc</kbd> close</span>
            </span>
            <span>AlphaPulse Search</span>
          </div>
        </div>
      )}
    </div>
  );
};

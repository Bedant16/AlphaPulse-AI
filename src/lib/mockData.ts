// Typed mock data for AlphaPulse AI. Easy to swap for real API calls later.

export type AssetType = "stock" | "crypto" | "etf" | "forex";
export type Sentiment = "bullish" | "neutral" | "bearish";
export type SignalAction = "buy" | "hold" | "sell";

export interface Asset {
  symbol: string;
  name: string;
  type: AssetType;
  price: number;
  change: number; // %
  volume: string;
  marketCap: string;
  signal: SignalAction;
  spark: number[];
}

export interface KPI {
  label: string;
  value: string;
  change: number;
  spark: number[];
}

export interface NewsItem {
  id: string;
  headline: string;
  source: string;
  time: string;
  sentiment: Sentiment;
  category: "Markets" | "Crypto" | "Earnings" | "Macro";
  summary: string;
}

export interface SignalItem {
  symbol: string;
  name: string;
  type: "RSI Oversold" | "RSI Overbought" | "Golden Cross" | "Death Cross" | "Volume Spike" | "Breakout";
  action: SignalAction;
  confidence: number;
  price: number;
  change: number;
  note: string;
}

export interface AlertItem {
  id: string;
  symbol: string;
  condition: string;
  active: boolean;
  triggered?: boolean;
}

// Helpers --------------------------------------------------------------
const spark = (n = 24, base = 100, vol = 4): number[] => {
  const arr: number[] = [];
  let v = base;
  for (let i = 0; i < n; i++) {
    v += (Math.random() - 0.5) * vol;
    arr.push(+v.toFixed(2));
  }
  return arr;
};

// KPIs -----------------------------------------------------------------
export const kpis: KPI[] = [
  { label: "S&P 500", value: "5,847.21", change: 1.24, spark: spark(24, 100, 1.2) },
  { label: "Nasdaq", value: "18,932.40", change: 0.87, spark: spark(24, 100, 1.5) },
  { label: "Bitcoin", value: "$68,420", change: 2.4, spark: spark(24, 100, 2.5) },
  { label: "Ethereum", value: "$3,540", change: 1.7, spark: spark(24, 100, 2.0) },
  { label: "VIX", value: "14.2", change: -3.1, spark: spark(24, 100, 1.8) },
];

// Hero / dashboard chart series ---------------------------------------
export const generateChartData = (points = 90, base = 5400, vol = 25) => {
  const data: { time: string; value: number }[] = [];
  let v = base;
  for (let i = 0; i < points; i++) {
    v += (Math.random() - 0.45) * vol;
    data.push({ time: `T-${points - i}`, value: +v.toFixed(2) });
  }
  return data;
};

// Assets ---------------------------------------------------------------
export const assets: Asset[] = [
  { symbol: "AAPL", name: "Apple Inc.", type: "stock", price: 232.18, change: 1.42, volume: "48.2M", marketCap: "3.52T", signal: "buy", spark: spark(20, 100, 1.5) },
  { symbol: "NVDA", name: "NVIDIA Corp.", type: "stock", price: 142.86, change: 3.87, volume: "212.4M", marketCap: "3.51T", signal: "buy", spark: spark(20, 100, 2.5) },
  { symbol: "MSFT", name: "Microsoft Corp.", type: "stock", price: 421.30, change: 0.62, volume: "22.1M", marketCap: "3.13T", signal: "hold", spark: spark(20, 100, 1.2) },
  { symbol: "TSLA", name: "Tesla Inc.", type: "stock", price: 248.91, change: -2.14, volume: "98.7M", marketCap: "792B", signal: "sell", spark: spark(20, 100, 3) },
  { symbol: "META", name: "Meta Platforms", type: "stock", price: 564.22, change: 1.08, volume: "14.8M", marketCap: "1.43T", signal: "buy", spark: spark(20, 100, 1.8) },
  { symbol: "AMZN", name: "Amazon.com Inc.", type: "stock", price: 198.45, change: 0.94, volume: "38.5M", marketCap: "2.08T", signal: "hold", spark: spark(20, 100, 1.6) },
  { symbol: "AMD", name: "Adv. Micro Devices", type: "stock", price: 152.74, change: 2.31, volume: "62.3M", marketCap: "247B", signal: "buy", spark: spark(20, 100, 2.2) },
  { symbol: "BTC", name: "Bitcoin", type: "crypto", price: 68420.12, change: 2.4, volume: "32.1B", marketCap: "1.35T", signal: "buy", spark: spark(20, 100, 2.8) },
  { symbol: "ETH", name: "Ethereum", type: "crypto", price: 3540.66, change: 1.7, volume: "18.4B", marketCap: "425B", signal: "hold", spark: spark(20, 100, 2.5) },
  { symbol: "SOL", name: "Solana", type: "crypto", price: 184.22, change: 4.32, volume: "4.8B", marketCap: "86B", signal: "buy", spark: spark(20, 100, 3.5) },
  { symbol: "XRP", name: "Ripple", type: "crypto", price: 0.621, change: -1.24, volume: "2.1B", marketCap: "35B", signal: "sell", spark: spark(20, 100, 2.5) },
  { symbol: "SPY", name: "SPDR S&P 500 ETF", type: "etf", price: 583.12, change: 1.18, volume: "52.3M", marketCap: "590B", signal: "buy", spark: spark(20, 100, 1.0) },
  { symbol: "QQQ", name: "Invesco QQQ Trust", type: "etf", price: 491.82, change: 0.94, volume: "34.6M", marketCap: "298B", signal: "buy", spark: spark(20, 100, 1.3) },
  { symbol: "EUR/USD", name: "Euro / US Dollar", type: "forex", price: 1.0842, change: -0.21, volume: "—", marketCap: "—", signal: "hold", spark: spark(20, 100, 0.8) },
  { symbol: "GBP/USD", name: "British Pound / USD", type: "forex", price: 1.2654, change: 0.34, volume: "—", marketCap: "—", signal: "hold", spark: spark(20, 100, 0.9) },
];

export const watchlist: Asset[] = assets.filter((a) =>
  ["AAPL", "NVDA", "TSLA", "BTC", "ETH", "SOL"].includes(a.symbol)
);

// Signals --------------------------------------------------------------
export const signals: SignalItem[] = [
  { symbol: "TSLA", name: "Tesla Inc.", type: "RSI Oversold", action: "buy", confidence: 87, price: 248.91, change: -2.14, note: "RSI at 28 — historical reversal zone" },
  { symbol: "ETH", name: "Ethereum", type: "RSI Oversold", action: "buy", confidence: 79, price: 3540.66, change: 1.7, note: "Oversold on 4H, accumulation forming" },
  { symbol: "NVDA", name: "NVIDIA Corp.", type: "RSI Overbought", action: "hold", confidence: 72, price: 142.86, change: 3.87, note: "RSI 78 — momentum stretched" },
  { symbol: "SOL", name: "Solana", type: "RSI Overbought", action: "sell", confidence: 68, price: 184.22, change: 4.32, note: "Take profit zone reached" },
  { symbol: "AAPL", name: "Apple Inc.", type: "Golden Cross", action: "buy", confidence: 91, price: 232.18, change: 1.42, note: "50D crossed above 200D — bullish trend" },
  { symbol: "BTC", name: "Bitcoin", type: "Death Cross", action: "sell", confidence: 64, price: 68420.12, change: 2.4, note: "Watch 200D — short-term caution" },
  { symbol: "AMD", name: "Adv. Micro Devices", type: "Volume Spike", action: "buy", confidence: 82, price: 152.74, change: 2.31, note: "Volume 2.3× 30D avg" },
  { symbol: "META", name: "Meta Platforms", type: "Breakout", action: "buy", confidence: 88, price: 564.22, change: 1.08, note: "Broke key resistance at $560" },
];

// News -----------------------------------------------------------------
export const news: NewsItem[] = [
  { id: "n1", headline: "Fed signals patience on rate cuts as inflation cools to 2.4%", source: "Reuters", time: "12m ago", sentiment: "bullish", category: "Macro", summary: "Powell hints at measured approach; markets price in 2 cuts by year-end." },
  { id: "n2", headline: "NVIDIA beats Q3 earnings, AI chip demand 'still insatiable'", source: "Bloomberg", time: "34m ago", sentiment: "bullish", category: "Earnings", summary: "Revenue $35.1B vs $33.2B est. Data-center segment up 112% YoY." },
  { id: "n3", headline: "Bitcoin ETF inflows hit record $2.1B weekly as price targets $70K", source: "CoinDesk", time: "1h ago", sentiment: "bullish", category: "Crypto", summary: "BlackRock IBIT leads inflows; institutions accumulate ahead of breakout." },
  { id: "n4", headline: "Oil slips below $72 on demand concerns from China slowdown", source: "WSJ", time: "2h ago", sentiment: "bearish", category: "Markets", summary: "Brent crude down 1.8%; OPEC+ may delay output increase." },
  { id: "n5", headline: "Tesla deliveries miss estimates, stock down 4% pre-market", source: "CNBC", time: "3h ago", sentiment: "bearish", category: "Earnings", summary: "Q3 deliveries 462K vs 469K est. Margins under pressure." },
  { id: "n6", headline: "Ethereum staking yield rises to 4.1% post-merge anniversary", source: "The Block", time: "4h ago", sentiment: "neutral", category: "Crypto", summary: "Validators at all-time high; ETH supply continues deflationary trend." },
  { id: "n7", headline: "S&P 500 closes at fresh record as tech leads broad rally", source: "Financial Times", time: "5h ago", sentiment: "bullish", category: "Markets", summary: "Index gains 1.24%; 9 of 11 sectors positive. Breadth improving." },
  { id: "n8", headline: "Jobless claims tick up to 224K, labor market softens modestly", source: "MarketWatch", time: "6h ago", sentiment: "neutral", category: "Macro", summary: "Slightly above 220K consensus. Fed may welcome cooling." },
];

// Alerts ---------------------------------------------------------------
export const alerts: AlertItem[] = [
  { id: "a1", symbol: "BTC", condition: "Price > $70,000", active: true },
  { id: "a2", symbol: "TSLA", condition: "Drops 5% in a day", active: true, triggered: true },
  { id: "a3", symbol: "ETH", condition: "RSI Oversold (<30)", active: true },
  { id: "a4", symbol: "NVDA", condition: "Unusual volume spike (>2× avg)", active: true, triggered: true },
  { id: "a5", symbol: "AAPL", condition: "Golden Cross detected", active: false },
  { id: "a6", symbol: "SPY", condition: "Daily change > 2%", active: false },
];

// AI insights ----------------------------------------------------------
export const aiInsights: { tag: string; text: string; tone: Sentiment }[] = [
  { tag: "Tech", text: "Tech stocks leading on earnings momentum — NVDA, META, AAPL outperforming.", tone: "bullish" },
  { tag: "Crypto", text: "BTC breakout above $68K resistance — momentum favors continuation toward $72K.", tone: "bullish" },
  { tag: "Energy", text: "Energy sector weakening on oil demand concerns; XLE underperforming -1.4%.", tone: "bearish" },
  { tag: "Breadth", text: "Market breadth improving — 78% of S&P names above 50-day MA.", tone: "bullish" },
];

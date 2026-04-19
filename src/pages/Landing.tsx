import { Link } from "react-router-dom";
import { ArrowRight, Bell, Bot, Check, Compass, LineChart, Newspaper, ShieldCheck, Sparkles, Star, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Logo } from "@/components/Logo";
import { HeroChart } from "@/components/HeroChart";
import { Ticker } from "@/components/Ticker";
import { MetricCard } from "@/components/MetricCard";
import { kpis } from "@/lib/mockData";

const features = [
  { icon: Bot, title: "AI Market Insights", text: "Plain-English breakdowns of what's moving the market in real time, powered by LLM analysis." },
  { icon: LineChart, title: "Pro Charts & Signals", text: "Institutional-grade charts with RSI, MA crossovers, breakouts and volume surges — auto-detected." },
  { icon: Newspaper, title: "Sentiment-Tagged News", text: "Every headline scored Bullish, Neutral or Bearish so you read what matters first." },
  { icon: Bell, title: "Smart Alerts", text: "Price, RSI, volume, news — set conditions and get notified the second they trigger." },
  { icon: Compass, title: "Multi-Asset Scanner", text: "Stocks, crypto, ETFs and forex in one terminal. No more juggling tabs." },
  { icon: ShieldCheck, title: "Bank-Grade Security", text: "Read-only by default. Your data is encrypted in transit and at rest." },
];

const tiers = [
  {
    name: "Free", price: "$0", desc: "For curious investors",
    features: ["Real-time markets", "Basic AI insights", "5 watchlist items", "10 alerts"],
    cta: "Start Free", featured: false,
  },
  {
    name: "Pro", price: "$29", desc: "For serious traders",
    features: ["Everything in Free", "Unlimited watchlists", "Advanced signals", "Sentiment news feed", "Priority alerts"],
    cta: "Start Pro Trial", featured: true,
  },
  {
    name: "Institutional", price: "Custom", desc: "For funds & teams",
    features: ["Everything in Pro", "API access", "Custom signals", "Team seats", "Dedicated support"],
    cta: "Contact Sales", featured: false,
  },
];

const trusted = ["GoldmanX", "QuantumCap", "BlueRidge", "AlphaPath", "NorthCo", "MeridianFX"];

const Landing = () => {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-border/40 glass">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/"><Logo /></Link>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#preview" className="text-muted-foreground hover:text-foreground transition-colors">Product</a>
            <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild><Link to="/app">Sign In</Link></Button>
            <Button size="sm" className="bg-gradient-primary hover:opacity-90 shadow-glow" asChild>
              <Link to="/app">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg" aria-hidden />
        <div className="absolute inset-0 bg-gradient-hero" aria-hidden />
        <div className="container relative pt-20 pb-16 lg:pt-32 lg:pb-24">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <Badge variant="outline" className="bg-card/50 border-primary/30 mb-6 backdrop-blur-sm">
              <Sparkles className="h-3 w-3 mr-1.5 text-primary" />
              Now with GPT-powered market summaries
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
              AI Market Intelligence for the{" "}
              <span className="text-gradient">Modern Investor</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              Track markets, discover signals, monitor news, and make smarter decisions
              with AI-powered insights across stocks, crypto, and global trends.
            </p>
            <div className="mt-8 flex items-center justify-center gap-3 flex-wrap">
              <Button size="lg" className="bg-gradient-primary hover:opacity-90 shadow-glow text-base h-12 px-6" asChild>
                <Link to="/app">Get Started <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
              <Button size="lg" variant="outline" className="glass text-base h-12 px-6" asChild>
                <Link to="/app">View Demo</Link>
              </Button>
            </div>
            <div className="mt-6 flex items-center justify-center gap-6 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-success" /> No credit card required</span>
              <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-success" /> 14-day Pro trial</span>
            </div>
          </div>

          {/* Hero chart preview */}
          <div className="relative mt-16 max-w-6xl mx-auto animate-fade-in-up" style={{ animationDelay: "200ms" }}>
            <div className="absolute -inset-x-8 -inset-y-8 bg-gradient-glow opacity-50 blur-3xl -z-10" aria-hidden />
            <div className="glass-strong rounded-2xl p-3 lg:p-4 shadow-elegant">
              <div className="rounded-xl bg-card/70 p-5 lg:p-6">
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-5">
                  {kpis.map((k) => (
                    <MetricCard key={k.label} label={k.label} value={k.value} change={k.change} spark={k.spark} />
                  ))}
                </div>
                <HeroChart height={320} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Ticker />

      {/* Trusted */}
      <section className="container py-12">
        <p className="text-center text-xs uppercase tracking-widest text-muted-foreground mb-6">Trusted by traders at</p>
        <div className="flex items-center justify-center gap-8 lg:gap-14 flex-wrap opacity-60">
          {trusted.map((name) => (
            <span key={name} className="text-lg lg:text-xl font-bold tracking-tight text-muted-foreground hover:text-foreground transition-colors">{name}</span>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="container py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4">Features</Badge>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight">Everything you need to <span className="text-gradient-purple">trade smarter</span></h2>
          <p className="mt-4 text-muted-foreground">A modern terminal built for the AI era. No bloat, no clutter — just signal.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => (
            <div key={f.title} className="glass rounded-2xl p-6 hover:border-primary/30 transition-all hover:shadow-glow group">
              <div className="h-11 w-11 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow mb-4 group-hover:scale-110 transition-transform">
                <f.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Product preview */}
      <section id="preview" className="container py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge variant="outline" className="mb-4 bg-accent/10 border-accent/30 text-accent">AI Insights</Badge>
            <h2 className="text-3xl lg:text-5xl font-bold tracking-tight leading-[1.1]">
              From noise to <span className="text-gradient">signal</span> — in seconds
            </h2>
            <p className="mt-5 text-muted-foreground text-lg">
              Our AI digests thousands of data points, headlines and price actions to surface
              what actually matters for your portfolio. No more 14 open tabs.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Real-time AI market summaries",
                "Auto-detected breakouts and reversals",
                "Sentiment-scored news from 200+ sources",
                "Custom alerts that learn your style",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3 text-sm">
                  <span className="h-5 w-5 rounded-full bg-success/20 text-success flex items-center justify-center flex-shrink-0">
                    <Check className="h-3 w-3" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <Button className="mt-8 bg-gradient-primary hover:opacity-90 shadow-glow" asChild>
              <Link to="/app">Open Live Demo <ArrowRight className="ml-1.5 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="glass-strong rounded-2xl p-5 shadow-elegant">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="h-4 w-4 text-primary" />
              <p className="text-xs font-bold uppercase tracking-wider text-primary">AI Market Pulse</p>
            </div>
            <div className="space-y-3">
              {[
                { tag: "Tech", text: "NVDA & META leading rally on AI infrastructure spend." },
                { tag: "Crypto", text: "BTC breakout above $68K resistance — momentum bullish." },
                { tag: "Macro", text: "Fed signals patience; markets price in 2 cuts by Dec." },
                { tag: "Energy", text: "XLE weakening on China demand concerns." },
              ].map((item) => (
                <div key={item.tag} className="flex gap-3 p-3 rounded-lg bg-secondary/40 hover:bg-secondary/70 transition-colors">
                  <Badge variant="outline" className="bg-primary/10 border-primary/30 text-primary h-fit text-[10px]">{item.tag}</Badge>
                  <p className="text-sm">{item.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-border/40 flex items-center justify-between">
              <p className="text-xs text-muted-foreground">Updated 2s ago</p>
              <Button size="sm" variant="ghost" className="text-xs">Refresh</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="container py-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Badge variant="outline" className="mb-4">Pricing</Badge>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight">Simple plans, serious power</h2>
          <p className="mt-4 text-muted-foreground">Start free. Upgrade when you're ready.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`glass rounded-2xl p-7 relative ${t.featured ? "border-primary/50 shadow-glow scale-[1.02]" : ""}`}
            >
              {t.featured && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-primary text-primary-foreground border-0">
                  Most Popular
                </Badge>
              )}
              <h3 className="font-bold text-lg">{t.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{t.desc}</p>
              <div className="mt-5 mb-6">
                <span className="text-4xl font-bold">{t.price}</span>
                {t.price !== "Custom" && <span className="text-muted-foreground text-sm">/mo</span>}
              </div>
              <ul className="space-y-2.5 mb-7">
                {t.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-success flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                className={`w-full ${t.featured ? "bg-gradient-primary hover:opacity-90 shadow-glow" : ""}`}
                variant={t.featured ? "default" : "outline"}
                asChild
              >
                <Link to="/app">{t.cta}</Link>
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container py-20">
        <div className="relative glass-strong rounded-3xl p-10 lg:p-16 text-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-hero opacity-50" aria-hidden />
          <div className="relative">
            <Star className="h-10 w-10 text-primary mx-auto mb-4" />
            <h2 className="text-3xl lg:text-5xl font-bold tracking-tight">Ready to trade with an edge?</h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Join thousands of investors using AlphaPulse AI as their daily command center.</p>
            <Button size="lg" className="mt-7 bg-gradient-primary hover:opacity-90 shadow-glow h-12 px-8" asChild>
              <Link to="/app">Launch the App <ArrowRight className="ml-1.5 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 mt-10">
        <div className="container py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <Logo />
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} AlphaPulse AI. Demo data — not investment advice.</p>
          <div className="flex gap-5 text-xs text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;

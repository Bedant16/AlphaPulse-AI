import { useState } from "react";
import { Plus } from "lucide-react";
import { AlertCard } from "@/components/AlertCard";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { alerts as initial, AlertItem } from "@/lib/mockData";
import { toast } from "@/hooks/use-toast";

const Alerts = () => {
  const [list, setList] = useState<AlertItem[]>(initial);
  const [open, setOpen] = useState(false);
  const [symbol, setSymbol] = useState("");
  const [condition, setCondition] = useState("Price >");
  const [value, setValue] = useState("");

  const toggle = (id: string) => setList((l) => l.map((a) => a.id === id ? { ...a, active: !a.active } : a));
  const remove = (id: string) => setList((l) => l.filter((a) => a.id !== id));

  const create = () => {
    if (!symbol || !value) {
      toast({ title: "Missing fields", description: "Provide a symbol and value." });
      return;
    }
    setList((l) => [{ id: `a${Date.now()}`, symbol: symbol.toUpperCase(), condition: `${condition} ${value}`, active: true }, ...l]);
    setOpen(false); setSymbol(""); setValue("");
    toast({ title: "Alert created", description: `${symbol.toUpperCase()} ${condition} ${value}` });
  };

  const triggered = list.filter((a) => a.triggered);
  const active = list.filter((a) => a.active && !a.triggered);
  const inactive = list.filter((a) => !a.active);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">Alerts</h1>
          <p className="text-sm text-muted-foreground mt-1">Get notified the moment your conditions trigger.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary hover:opacity-90 shadow-glow">
              <Plus className="h-4 w-4 mr-1.5" /> New Alert
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-strong">
            <DialogHeader><DialogTitle>Create Alert</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Symbol</Label>
                <Input placeholder="e.g. BTC, AAPL" value={symbol} onChange={(e) => setSymbol(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Condition</Label>
                <Select value={condition} onValueChange={setCondition}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Price >">Price above</SelectItem>
                    <SelectItem value="Price <">Price below</SelectItem>
                    <SelectItem value="Change >">Daily change &gt;</SelectItem>
                    <SelectItem value="RSI <">RSI oversold &lt;</SelectItem>
                    <SelectItem value="Volume >">Volume spike &gt;×</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Value</Label>
                <Input placeholder="e.g. 70000" value={value} onChange={(e) => setValue(e.target.value)} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={create} className="bg-gradient-primary hover:opacity-90">Create Alert</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {triggered.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold mb-3 text-warning">🔔 Recently Triggered</h2>
          <div className="space-y-2">{triggered.map((a) => <AlertCard key={a.id} alert={a} onToggle={toggle} onDelete={remove} />)}</div>
        </section>
      )}

      <section>
        <h2 className="text-sm font-semibold mb-3">Active</h2>
        <div className="space-y-2">{active.map((a) => <AlertCard key={a.id} alert={a} onToggle={toggle} onDelete={remove} />)}</div>
      </section>

      {inactive.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold mb-3 text-muted-foreground">Paused</h2>
          <div className="space-y-2">{inactive.map((a) => <AlertCard key={a.id} alert={a} onToggle={toggle} onDelete={remove} />)}</div>
        </section>
      )}
    </div>
  );
};

export default Alerts;

import { Bell, Trash2 } from "lucide-react";
import { AlertItem } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

interface AlertCardProps {
  alert: AlertItem;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const AlertCard = ({ alert, onToggle, onDelete }: AlertCardProps) => {
  return (
    <div className={cn(
      "glass rounded-xl p-4 flex items-center gap-4 transition-all hover:border-primary/30",
      alert.triggered && "border-warning/40 bg-warning/5"
    )}>
      <div className={cn(
        "h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0",
        alert.active ? "bg-gradient-primary shadow-glow" : "bg-secondary"
      )}>
        <Bell className="h-5 w-5 text-primary-foreground" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <p className="font-mono font-bold">{alert.symbol}</p>
          {alert.triggered && <Badge variant="outline" className="bg-warning/15 text-warning border-warning/30 text-[10px] uppercase">Triggered</Badge>}
        </div>
        <p className="text-sm text-muted-foreground truncate">{alert.condition}</p>
      </div>
      <Switch checked={alert.active} onCheckedChange={() => onToggle(alert.id)} />
      <Button size="icon" variant="ghost" className="h-8 w-8 hover:text-destructive" onClick={() => onDelete(alert.id)}>
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
};

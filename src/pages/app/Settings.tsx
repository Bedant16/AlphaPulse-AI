import { Bell, CreditCard, Palette, Plug, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

const Section = ({ icon: Icon, title, desc, children }: any) => (
  <section className="glass rounded-xl p-6">
    <div className="flex items-start gap-3 mb-5">
      <div className="h-10 w-10 rounded-lg bg-gradient-primary flex items-center justify-center shadow-glow flex-shrink-0">
        <Icon className="h-5 w-5 text-primary-foreground" />
      </div>
      <div>
        <h2 className="font-semibold">{title}</h2>
        <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
      </div>
    </div>
    <div className="space-y-4">{children}</div>
  </section>
);

const Settings = () => {
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your profile, notifications and integrations.</p>
      </div>

      <Section icon={User} title="Profile" desc="How you appear in AlphaPulse.">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Full name</Label>
            <Input defaultValue="Alex Pulse" />
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input type="email" defaultValue="alex@alphapulse.ai" />
          </div>
        </div>
        <Button className="bg-gradient-primary hover:opacity-90">Save changes</Button>
      </Section>

      <Section icon={Palette} title="Theme" desc="Customize the look and feel.">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Dark mode</p>
            <p className="text-xs text-muted-foreground">Premium terminal aesthetic.</p>
          </div>
          <Switch defaultChecked />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Reduce motion</p>
            <p className="text-xs text-muted-foreground">Less animation across the app.</p>
          </div>
          <Switch />
        </div>
      </Section>

      <Section icon={Bell} title="Notifications" desc="Choose how and when we ping you.">
        {[
          { l: "Push alerts (web)", d: "Real-time browser notifications." },
          { l: "Email digests", d: "Daily AI market summary." },
          { l: "News breaking events", d: "Major macro & earnings." },
        ].map((i, idx) => (
          <div key={i.l} className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">{i.l}</p>
              <p className="text-xs text-muted-foreground">{i.d}</p>
            </div>
            <Switch defaultChecked={idx < 2} />
          </div>
        ))}
      </Section>

      <Section icon={CreditCard} title="Subscription" desc="Manage your AlphaPulse plan.">
        <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/40">
          <div>
            <div className="flex items-center gap-2">
              <p className="font-bold">Pro Plan</p>
              <Badge className="bg-gradient-primary border-0 text-primary-foreground">Active</Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-1">$29/mo · renews Dec 12, 2025</p>
          </div>
          <Button variant="outline">Manage</Button>
        </div>
      </Section>

      <Section icon={Plug} title="Integrations" desc="Connect your trading and data stack.">
        {[
          { l: "Broker integrations", d: "Connect Schwab, Fidelity, Robinhood." },
          { l: "API access", d: "Programmatic access to AlphaPulse data." },
          { l: "Webhook events", d: "Push alerts to Discord, Slack, Zapier." },
        ].map((i) => (
          <div key={i.l} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
            <div>
              <p className="text-sm font-medium">{i.l}</p>
              <p className="text-xs text-muted-foreground">{i.d}</p>
            </div>
            <Badge variant="outline" className="bg-warning/10 text-warning border-warning/30">Coming soon</Badge>
          </div>
        ))}
      </Section>
    </div>
  );
};

export default Settings;

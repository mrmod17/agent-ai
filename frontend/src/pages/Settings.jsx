import React from "react";
import { Moon, Sun, Crown, Check, User, Palette, Info, LogOut } from "lucide-react";
import { toast } from "sonner";
import { useChats } from "../lib/store";
import { Switch } from "../components/ui/switch";

const PLANS = [
  {
    name: "Free",
    price: "$0",
    period: "/mo",
    current: true,
    features: ["Access to standard bots", "Limited daily messages", "Create up to 3 bots"],
  },
  {
    name: "AgentAI Pro",
    price: "$19.99",
    period: "/mo",
    highlight: true,
    features: [
      "Unlimited access to all bots",
      "GPT-4o, Claude & Gemini priority",
      "Faster response speeds",
      "Unlimited custom bots",
    ],
  },
];

export default function Settings() {
  const { theme, toggleTheme } = useChats();

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-6 py-8 md:py-10">
      <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight animate-fade-up">
        Settings
      </h1>

      {/* Account */}
      <section className="mt-8">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-muted-foreground mb-3">
          <User className="w-4 h-4" /> Account
        </h2>
        <div className="bg-card border border-border rounded-2xl p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground grid place-items-center font-bold text-lg">
            JD
          </div>
          <div className="flex-1">
            <p className="font-semibold">Jordan Doe</p>
            <p className="text-sm text-muted-foreground">jordan@example.com</p>
          </div>
          <button
            onClick={() => toast("Signed out (prototype)")}
            className="inline-flex items-center gap-1.5 text-sm font-medium px-3 py-2 rounded-lg border border-border hover:bg-secondary transition-colors"
          >
            <LogOut className="w-4 h-4" /> Sign out
          </button>
        </div>
      </section>

      {/* Appearance */}
      <section className="mt-8">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-muted-foreground mb-3">
          <Palette className="w-4 h-4" /> Appearance
        </h2>
        <div className="bg-card border border-border rounded-2xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {theme === "dark" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            <div>
              <p className="font-medium">Dark mode</p>
              <p className="text-sm text-muted-foreground">
                Switch between light and dark themes
              </p>
            </div>
          </div>
          <Switch checked={theme === "dark"} onCheckedChange={toggleTheme} />
        </div>
      </section>

      {/* Subscription */}
      <section className="mt-8">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-muted-foreground mb-3">
          <Crown className="w-4 h-4" /> Subscription
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-5 border ${
                plan.highlight
                  ? "border-primary bg-accent/40"
                  : "border-border bg-card"
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg">{plan.name}</h3>
                {plan.current && (
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-secondary">
                    Current
                  </span>
                )}
              </div>
              <p className="mt-1">
                <span className="text-2xl font-extrabold">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </p>
              <ul className="mt-4 space-y-2">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              {!plan.current && (
                <button
                  onClick={() => toast.success("Upgrade flow is simulated in this prototype")}
                  className="mt-5 w-full py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
                >
                  Upgrade to Pro
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="mt-8 mb-6">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-muted-foreground mb-3">
          <Info className="w-4 h-4" /> About
        </h2>
        <div className="bg-card border border-border rounded-2xl p-4 text-sm text-muted-foreground">
          AgentAI is a prototype clone showcasing a unified AI chat experience.
          All bot responses and data are simulated for demonstration purposes.
        </div>
      </section>
    </div>
  );
}

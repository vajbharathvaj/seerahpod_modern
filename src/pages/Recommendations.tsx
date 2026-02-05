import { useState } from "react";
import {
  SlidersHorizontal,
  TrendingUp,
  Timer,
  GripVertical,
  ChevronDown,
  Sparkles,
  Clock,
  Layers,
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const kpis = [
  {
    label: "Active Rules",
    value: "12",
    change: "+2",
    icon: SlidersHorizontal,
    accent: "text-emerald-500",
  },
  {
    label: "CTR",
    value: "7.4%",
    change: "+1.1%",
    icon: TrendingUp,
    accent: "text-primary",
  },
  {
    label: "Avg Listen Time",
    value: "18m",
    change: "+0.6m",
    icon: Timer,
    accent: "text-indigo-400",
  },
];

const rules = [
  {
    id: "rule-1",
    name: "Top Played This Week",
    description: "Show most played tracks from the last 7 days",
    tag: "top-played",
    icon: Sparkles,
    enabled: true,
  },
  {
    id: "rule-2",
    name: "Recently Added",
    description: "Display newly uploaded content",
    tag: "recent",
    icon: Clock,
    enabled: true,
  },
  {
    id: "rule-3",
    name: "Category Based",
    description: "Recommend based on user listening history",
    tag: "category",
    icon: Layers,
    enabled: true,
  },
];

export default function Recommendations() {
  const [enabledRules, setEnabledRules] = useState(() =>
    rules.reduce<Record<string, boolean>>((acc, rule) => {
      acc[rule.id] = rule.enabled;
      return acc;
    }, {})
  );

  const toggleRule = (id: string) => {
    setEnabledRules((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Recommendations</h1>
          <p className="text-muted-foreground">
            Rule-based controls for prioritizing and monitoring recommendation logic.
          </p>
        </div>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="relative overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-sm glow-card"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{kpi.label}</p>
                  <p className="text-2xl font-semibold text-foreground">{kpi.value}</p>
                </div>
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 ${kpi.accent}`}>
                  <kpi.icon className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-3 text-xs text-emerald-500">{kpi.change} vs last period</p>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Recommendation Rules</h2>
            <p className="text-sm text-muted-foreground">
              Rules are applied in priority order. Drag to reorder.
            </p>
          </div>

          <div className="mt-5 space-y-3">
            {rules.map((rule, index) => (
              <div
                key={rule.id}
                className="group flex flex-col gap-3 rounded-xl border border-border bg-background/60 px-4 py-4 transition hover:border-primary/30 hover:bg-background/80 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3 sm:w-[120px]">
                  <Badge variant="outline" className="h-7 w-7 justify-center rounded-full border-primary/30 text-primary">
                    {index + 1}
                  </Badge>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <rule.icon className="h-4 w-4" />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-foreground">{rule.name}</p>
                    <Badge variant="outline" className="border-border text-xs text-muted-foreground">
                      {rule.tag}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{rule.description}</p>
                </div>

                <div className="flex items-center gap-4 sm:justify-end">
                  <GripVertical className="h-4 w-4 text-muted-foreground" />
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                  <button
                    type="button"
                    onClick={() => toggleRule(rule.id)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                      enabledRules[rule.id] ? "bg-emerald-500" : "bg-muted"
                    }`}
                    aria-pressed={enabledRules[rule.id]}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                        enabledRules[rule.id] ? "translate-x-5" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}

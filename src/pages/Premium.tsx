import { Crown, TrendingUp, DollarSign, Lock, Unlock, SlidersHorizontal } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ChartCard } from "@/components/dashboard/ChartCard";
import { ActivityChart } from "@/components/dashboard/ActivityChart";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";

const kpis = [
  { label: "Premium Users", value: "3,842", change: "+5.4%", icon: Crown },
  { label: "Conversion Rate", value: "6.8%", change: "+1.2%", icon: TrendingUp },
  { label: "Revenue Impact", value: "$24.7K", change: "+4.6%", icon: DollarSign },
];

const premiumContent = [
  {
    title: "Seerah Episode 12",
    category: "Seerah",
    rule: "Premium",
    locked: true,
  },
  {
    title: "Morning Dhikr",
    category: "Reflections",
    rule: "Free Preview",
    locked: false,
  },
  {
    title: "Ramadan Series 01",
    category: "Ramadan",
    rule: "Premium",
    locked: true,
  },
  {
    title: "Community Q&A",
    category: "Community",
    rule: "Members",
    locked: true,
  },
  {
    title: "Kids Story Hour",
    category: "Kids",
    rule: "Free Preview",
    locked: false,
  },
];

export default function Premium() {
  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Paywall & Premium</h1>
          <p className="text-muted-foreground">
            Monitor monetization performance and control premium access rules.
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
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <kpi.icon className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-3 text-xs text-emerald-600">{kpi.change} vs last period</p>
            </div>
          ))}
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-foreground">Premium Content</h2>
                <p className="text-sm text-muted-foreground">
                  Track locked items and optimize unlock rules.
                </p>
              </div>
              <Button variant="outline" className="gap-2">
                <SlidersHorizontal className="h-4 w-4" />
                Bulk Update
              </Button>
            </div>
            <Separator className="my-4" />
            <div className="space-y-3">
              {premiumContent.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center justify-between rounded-xl border border-border bg-background/60 px-4 py-3"
                >
                  <div>
                    <p className="font-medium text-foreground">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.category}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      variant="outline"
                      className={
                        item.locked
                          ? "border-rose-500/20 text-rose-600"
                          : "border-emerald-500/20 text-emerald-600"
                      }
                    >
                      {item.locked ? "Locked" : "Unlocked"}
                    </Badge>
                    <Badge variant="outline" className="border-primary/20 text-primary">
                      {item.rule}
                    </Badge>
                    {item.locked ? (
                      <Lock className="h-4 w-4 text-rose-500" />
                    ) : (
                      <Unlock className="h-4 w-4 text-emerald-500" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <h2 className="text-xl font-semibold text-foreground">Subscription Rules</h2>
            <p className="text-sm text-muted-foreground">
              Control access tiers and preview windows.
            </p>
            <Separator className="my-4" />
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Free preview length</label>
                <Input defaultValue="10 minutes" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Trial duration</label>
                <Input defaultValue="7 days" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Auto-upgrade prompt</label>
                <Input defaultValue="After 2 sessions" />
              </div>
              <Separator />
              <div className="flex justify-end gap-2">
                <Button variant="outline">Reset</Button>
                <Button>Save Rules</Button>
              </div>
            </div>
          </div>
        </section>

        <section>
          <ChartCard
            title="Revenue Trend"
            subtitle="Monthly premium revenue impact"
          >
            <ActivityChart />
          </ChartCard>
        </section>
      </div>
    </DashboardLayout>
  );
}

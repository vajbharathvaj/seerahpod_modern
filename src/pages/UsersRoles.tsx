import { useState } from "react";
import {
  Users,
  UserCheck,
  Crown,
  TrendingUp,
  Timer,
  CheckCircle2,
  Repeat,
  Heart,
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ChartCard } from "@/components/dashboard/ChartCard";
import { ActivityChart } from "@/components/dashboard/ActivityChart";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const kpis = [
  {
    label: "Total Users",
    value: "3,214",
    change: "+8.2%",
    icon: Users,
  },
  {
    label: "Active Users (30d)",
    value: "2,148",
    change: "+5.4%",
    icon: UserCheck,
  },
  {
    label: "Premium Users",
    value: "3,842",
    change: "+3.1%",
    icon: Crown,
  },
  {
    label: "Conversion Rate",
    value: "6.8%",
    change: "+1.2%",
    icon: TrendingUp,
  },
];

const engagement = [
  {
    label: "Avg Session Time",
    value: "18m",
    status: "Healthy",
    icon: Timer,
  },
  {
    label: "Completion Rate",
    value: "62%",
    status: "Rising",
    icon: CheckCircle2,
  },
  {
    label: "Repeat Listeners",
    value: "41%",
    status: "Healthy",
    icon: Repeat,
  },
  {
    label: "Save / Favorite Rate",
    value: "12.4%",
    status: "Monitor",
    icon: Heart,
  },
];

const breakdownRows = [
  {
    label: "New Users",
    detail: "Last 7 days",
    value: "412",
  },
  {
    label: "New Users",
    detail: "Last 30 days",
    value: "1,284",
  },
  {
    label: "Top Converting Content",
    detail: "Ramadan Series 01",
    value: "12.1%",
  },
  {
    label: "Churn Indicators",
    detail: "30d churn",
    value: "3.4%",
  },
  {
    label: "Region Split",
    detail: "US · UK · SEA",
    value: "38% / 22% / 14%",
  },
];

const insightCards = [
  "Premium users complete 2.3x more content.",
  "New releases drive highest conversion lift.",
  "Evening listening sessions convert best.",
];

export default function UsersRoles() {
  const [range, setRange] = useState("weekly");

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Users</h1>
          <p className="text-muted-foreground">
            Insights on growth, engagement, and premium conversion performance.
          </p>
        </div>

        <section className="grid grid-cols-1 gap-4 lg:grid-cols-4">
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
          <ChartCard
            title="Premium Conversions"
            subtitle="Track conversion trend and cadence"
          >
            <div className="flex flex-wrap gap-2 pb-4">
              {[
                { id: "daily", label: "Daily" },
                { id: "weekly", label: "Weekly" },
                { id: "monthly", label: "Monthly" },
              ].map((option) => (
                <Button
                  key={option.id}
                  size="sm"
                  variant={range === option.id ? "default" : "outline"}
                  onClick={() => setRange(option.id)}
                >
                  {option.label}
                </Button>
              ))}
            </div>
            <ActivityChart />
          </ChartCard>

          <ChartCard title="Conversion Funnel" subtitle="From free to premium">
            <div className="space-y-4">
              {[
                { label: "Free Users", value: "100%", width: "100%" },
                { label: "Trial Users", value: "18%", width: "70%" },
                { label: "Premium Users", value: "6.8%", width: "45%" },
              ].map((stage) => (
                <div key={stage.label} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-foreground">{stage.label}</span>
                    <span className="text-muted-foreground">{stage.value}</span>
                  </div>
                  <div className="h-3 rounded-full bg-muted/60">
                    <div
                      className="h-3 rounded-full gradient-primary"
                      style={{ width: stage.width }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </ChartCard>
        </section>

        <section>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {engagement.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-border bg-card p-4 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{metric.label}</p>
                    <p className="text-xl font-semibold text-foreground">{metric.value}</p>
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <metric.icon className="h-4 w-4" />
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className="mt-3 border-emerald-500/20 text-emerald-600"
                >
                  {metric.status}
                </Badge>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-border bg-card shadow-sm">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40">
                  <TableHead>Activity Breakdown</TableHead>
                  <TableHead>Detail</TableHead>
                  <TableHead className="text-right">Value</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {breakdownRows.map((row) => (
                  <TableRow key={row.label}>
                    <TableCell className="font-medium text-foreground">
                      {row.label}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {row.detail}
                    </TableCell>
                    <TableCell className="text-right text-sm text-foreground">
                      {row.value}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="grid gap-4">
            {insightCards.map((insight) => (
              <div
                key={insight}
                className="rounded-2xl border border-border bg-card p-4 shadow-sm"
              >
                <p className="text-sm text-muted-foreground">Insight</p>
                <p className="mt-2 text-base font-semibold text-foreground">
                  {insight}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}

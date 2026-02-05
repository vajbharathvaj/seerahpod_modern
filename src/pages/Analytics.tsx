import { BarChart3, TrendingUp, Users, Clock, ArrowDownRight } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { KPICard } from "@/components/dashboard/KPICard";
import { ChartCard } from "@/components/dashboard/ChartCard";
import { Button } from "@/components/ui/button";

const trafficSources = [
  { source: "Search", percent: 38 },
  { source: "Home Feed", percent: 27 },
  { source: "Playlists", percent: 18 },
  { source: "Shared Links", percent: 11 },
  { source: "Other", percent: 6 },
];

const retentionNotes = [
  { label: "Week 1 Retention", value: "62%", trend: "up" },
  { label: "Week 4 Retention", value: "41%", trend: "up" },
  { label: "Churn (30d)", value: "3.4%", trend: "down" },
];

export default function Analytics() {
  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
            <p className="text-muted-foreground">
              Monitor listener engagement and growth across the platform.
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2">
              <ArrowDownRight className="w-4 h-4" />
              Export Report
            </Button>
            <Button variant="gradient" className="gap-2">
              <TrendingUp className="w-4 h-4" />
              Run Analysis
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard title="Daily Plays" value="148K" change={7.2} icon={BarChart3} gradient />
          <KPICard title="Unique Listeners" value="52.4K" change={4.9} icon={Users} />
          <KPICard title="Avg Session" value="18m" change={2.7} icon={Clock} />
          <KPICard title="Churn" value="3.4%" change={-0.6} icon={ArrowDownRight} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard title="Traffic Sources" subtitle="Last 30 days">
            <div className="space-y-4">
              {trafficSources.map((item) => (
                <div key={item.source} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-foreground">{item.source}</p>
                    <span className="text-sm text-muted-foreground">{item.percent}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-sidebar-accent">
                    <div
                      className="h-2 rounded-full gradient-primary"
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </ChartCard>

          <ChartCard title="Retention" subtitle="User stickiness signals">
            <div className="space-y-4">
              {retentionNotes.map((item) => (
                <div key={item.label} className="flex items-center justify-between rounded-xl bg-background/60 px-4 py-3">
                  <p className="font-medium text-foreground">{item.label}</p>
                  <span className="text-sm font-semibold text-foreground">{item.value}</span>
                </div>
              ))}
            </div>
          </ChartCard>
        </div>
      </div>
    </DashboardLayout>
  );
}

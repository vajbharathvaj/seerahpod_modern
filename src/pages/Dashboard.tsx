import { Music, ListMusic, Users, Crown, Upload, Plus } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { KPICard } from "@/components/dashboard/KPICard";
import { ChartCard } from "@/components/dashboard/ChartCard";
import { ActivityChart } from "@/components/dashboard/ActivityChart";
import { UserActivityChart } from "@/components/dashboard/UserActivityChart";
import { RecentTracksTable } from "@/components/dashboard/RecentTracksTable";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground">
              Welcome back! Here's what's happening with seerahPod.
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2">
              <Upload className="w-4 h-4" />
              Upload Audio
            </Button>
            <Button variant="gradient" className="gap-2">
              <Plus className="w-4 h-4" />
              Create Playlist
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard
            title="Total Tracks"
            value="1,284"
            change={12.5}
            icon={Music}
            gradient
          />
          <KPICard
            title="Total Playlists"
            value="156"
            change={8.2}
            icon={ListMusic}
          />
          <KPICard
            title="Active Users"
            value="24.5K"
            change={23.1}
            icon={Users}
          />
          <KPICard
            title="Premium Users"
            value="3,842"
            change={-2.4}
            icon={Crown}
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard
            title="Audio Activity"
            subtitle="Uploads and plays over time"
          >
            <ActivityChart />
          </ChartCard>
          <ChartCard
            title="User Activity"
            subtitle="Weekly active and premium users"
          >
            <UserActivityChart />
          </ChartCard>
        </div>

        {/* Recent Tracks */}
        <ChartCard
          title="Recent Audio Uploads"
          subtitle="Latest content added to the platform"
          action={
            <Button variant="ghost" size="sm">
              View All
            </Button>
          }
        >
          <RecentTracksTable />
        </ChartCard>
      </div>
    </DashboardLayout>
  );
}

import { Settings as SettingsIcon, Bell, ShieldCheck, Palette, Plug, User } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ChartCard } from "@/components/dashboard/ChartCard";
import { Button } from "@/components/ui/button";

const settingsSections = [
  {
    title: "General",
    description: "Name, locale, and workspace defaults.",
    icon: User,
    action: "Edit",
  },
  {
    title: "Branding",
    description: "Logo, colors, and typography settings.",
    icon: Palette,
    action: "Customize",
  },
  {
    title: "Notifications",
    description: "Email, push, and admin alert rules.",
    icon: Bell,
    action: "Configure",
  },
  {
    title: "Integrations",
    description: "Connect analytics, storage, and CRM tools.",
    icon: Plug,
    action: "Manage",
  },
  {
    title: "Security",
    description: "SSO, MFA, and audit policies.",
    icon: ShieldCheck,
    action: "Review",
  },
];

export default function Settings() {
  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Settings</h1>
            <p className="text-muted-foreground">
              Configure workspace preferences and system integrations.
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2">
              <SettingsIcon className="w-4 h-4" />
              System Status
            </Button>
            <Button variant="gradient" className="gap-2">
              <ShieldCheck className="w-4 h-4" />
              Security Check
            </Button>
          </div>
        </div>

        <ChartCard title="Workspace Settings" subtitle="Manage core configuration">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {settingsSections.map((item) => (
              <div key={item.title} className="flex items-center justify-between rounded-xl bg-background/60 px-4 py-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-sidebar-accent flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-sidebar-accent-foreground" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
                <Button size="sm" variant="ghost">
                  {item.action}
                </Button>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>
    </DashboardLayout>
  );
}

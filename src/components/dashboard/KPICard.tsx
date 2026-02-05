import { cn } from "@/lib/utils";
import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: LucideIcon;
  gradient?: boolean;
}

export function KPICard({ title, value, change, icon: Icon, gradient }: KPICardProps) {
  const isPositive = change && change > 0;

  return (
    <div
      className={cn(
        "relative p-6 rounded-2xl transition-all duration-300 glow-card glow-card-hover overflow-hidden group",
        gradient
          ? "gradient-primary text-primary-foreground"
          : "bg-card"
      )}
    >
      {/* Background glow effect */}
      {!gradient && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/5 to-accent/5" />
      )}

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div
            className={cn(
              "p-3 rounded-xl",
              gradient
                ? "bg-primary-foreground/20"
                : "bg-primary/10"
            )}
          >
            <Icon
              className={cn(
                "w-6 h-6",
                gradient ? "text-primary-foreground" : "text-primary"
              )}
            />
          </div>
          {change !== undefined && (
            <div
              className={cn(
                "flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-lg",
                isPositive
                  ? "text-success bg-success/10"
                  : "text-destructive bg-destructive/10"
              )}
            >
              {isPositive ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              <span>{Math.abs(change)}%</span>
            </div>
          )}
        </div>

        <p
          className={cn(
            "text-sm mb-1",
            gradient ? "text-primary-foreground/80" : "text-muted-foreground"
          )}
        >
          {title}
        </p>
        <p
          className={cn(
            "text-3xl font-bold",
            gradient ? "text-primary-foreground" : "text-foreground"
          )}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

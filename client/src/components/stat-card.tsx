import { memo } from "preact/compat";
import { TrendingUp, TrendingDown, type LucideIcon } from "lucide-react";
import { cn } from "../lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  trend?: "up" | "down";
  icon: LucideIcon;
  glow?: "purple" | "cyan";
  delay?: number;
}

export const StatCard = memo(function StatCard({
  title,
  value,
  change,
  trend,
  icon: Icon,
  glow = "purple",
  delay = 0,
}: StatCardProps) {
  return (
    <div
      className={cn("glass group animate-fade-in-up rounded-2xl p-5 transition-all hover:scale-[1.02]", {
        "glow-purple hover:border-primary/30": glow === "purple",
        "glow-cyan hover:border-cyan/30": glow === "cyan",
      })}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm text-text-secondary">{title}</span>
        <div
          className={cn("rounded-lg p-2", {
            "bg-primary/10 text-primary-light": glow === "purple",
            "bg-cyan/10 text-cyan": glow === "cyan",
          })}
        >
          <Icon size={18} />
        </div>
      </div>
      <div className="text-2xl font-bold text-text-primary">{value}</div>
      {change && (
        <div className="mt-2 flex items-center gap-1.5 text-xs font-medium">
          {trend === "up" ? (
            <TrendingUp size={14} className="text-green" />
          ) : (
            <TrendingDown size={14} className="text-red" />
          )}
          <span className={trend === "up" ? "text-green" : "text-red"}>{change}</span>
          <span className="text-text-muted">vs last period</span>
        </div>
      )}
    </div>
  );
});

import { AlertTriangle, CheckCircle2, Layers, TrendingUp } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { DashboardStats } from "@/lib/types";

export function StatsCards({ stats }: { stats: DashboardStats }) {
  const items = [
    {
      label: "Total sections",
      value: stats.total_sections,
      hint: "SLFRS S1 & S2 disclosure areas",
      icon: Layers,
    },
    {
      label: "In progress",
      value: stats.sections_in_progress,
      hint: `${stats.sections_completed} completed`,
      icon: TrendingUp,
    },
    {
      label: "Open issues",
      value: stats.open_issues,
      hint: "Missing or incomplete rules",
      icon: AlertTriangle,
    },
    {
      label: "Avg. score",
      value: `${stats.average_score}/100`,
      hint: "Across validated sections",
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Card key={item.label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {item.label}
              </CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold">{item.value}</div>
              <p className="mt-1 text-xs text-muted-foreground">{item.hint}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

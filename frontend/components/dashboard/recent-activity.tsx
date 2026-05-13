import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { SectionIcon } from "@/components/section-icon";
import type { ActivityItem } from "@/lib/types";

export function RecentActivity({ items }: { items: ActivityItem[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent activity</CardTitle>
        <CardDescription>
          Latest edits, uploads and validations across your team.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-1">
        {items.map((item, idx) => {
          return (
            <div key={item.id}>
              {idx > 0 && <Separator />}
              <Link
                href={`/workspace/${item.section_id}`}
                className="flex items-start gap-3 rounded-md p-2 transition-colors hover:bg-muted"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-muted text-foreground">
                  <SectionIcon id={item.section_id} className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium leading-tight">
                    {item.action}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {item.actor} · {item.timestamp}
                  </p>
                </div>
              </Link>
            </div>
          );
        })}
        {items.length === 0 && (
          <p className="py-6 text-center text-sm text-muted-foreground">
            No activity yet.
          </p>
        )}
      </CardContent>
    </Card>
  );
}

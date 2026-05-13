"use client";

import { BookOpenCheck, CheckCircle2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import type { GuidanceResponse, Severity } from "@/lib/types";

const severityVariant: Record<Severity, "default" | "secondary" | "outline"> = {
  required: "default",
  recommended: "secondary",
  informational: "outline",
};

export function GuidanceViewer({
  guidance,
  loading,
}: {
  guidance: GuidanceResponse | null;
  loading: boolean;
}) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Skeleton className="h-64 lg:col-span-2" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (!guidance) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>No guidance available</CardTitle>
          <CardDescription>
            Could not load guidance for this section. Make sure the backend is
            running.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <div className="flex items-center gap-2">
            <BookOpenCheck className="h-4 w-4 text-muted-foreground" />
            <CardTitle>{guidance.title} — disclosure rules</CardTitle>
          </div>
          <CardDescription>{guidance.overview}</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="h-[420px] px-6 pb-6">
            <ul className="space-y-3">
              {guidance.rules.map((rule) => (
                <li
                  key={rule.id}
                  className="rounded-lg border bg-card p-4 transition-colors hover:bg-muted/40"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold">{rule.title}</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {rule.standard} · Rule {rule.id}
                      </p>
                    </div>
                    <Badge variant={severityVariant[rule.severity]}>
                      {rule.severity}
                    </Badge>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                    {rule.summary}
                  </p>
                </li>
              ))}
            </ul>
          </ScrollArea>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Disclosure checklist</CardTitle>
          <CardDescription>
            What this section should contain when complete.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {guidance.checklist.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

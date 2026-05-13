import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { SectionIcon } from "@/components/section-icon";
import type { Section } from "@/lib/types";
import { cn } from "@/lib/utils";

export function SectionProgress({ sections }: { sections: Section[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Section progress</CardTitle>
        <CardDescription>
          Progress towards a complete SLFRS S1 & S2 disclosure.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {sections.map((section) => {
          return (
            <div
              key={section.id}
              className="flex items-center gap-4 rounded-lg border bg-card p-4"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-muted text-foreground">
                <SectionIcon id={section.id} className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <p className="truncate text-sm font-medium">
                    {section.title}
                  </p>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {section.progress}%
                  </span>
                </div>
                <Progress value={section.progress} className="mt-2 h-2" />
              </div>
              <Link
                href={`/workspace/${section.id}`}
                className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }),
                  "shrink-0 hidden sm:inline-flex",
                )}
              >
                Open
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

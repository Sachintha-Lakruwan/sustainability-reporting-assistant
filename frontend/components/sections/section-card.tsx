import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { SectionIcon } from "@/components/section-icon";
import type { Section } from "@/lib/types";
import { cn } from "@/lib/utils";

export function SectionCard({ section }: { section: Section }) {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-muted text-foreground">
            <SectionIcon id={section.id} className="h-5 w-5" />
          </span>
          <Badge variant="secondary">{section.standard}</Badge>
        </div>
        <CardTitle className="mt-3">{section.title}</CardTitle>
        <CardDescription>{section.description}</CardDescription>
      </CardHeader>
      <CardContent className="mt-auto space-y-2">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Draft progress</span>
          <span>{section.progress}%</span>
        </div>
        <Progress value={section.progress} className="h-2" />
      </CardContent>
      <CardFooter>
        <Link
          href={`/workspace/${section.id}`}
          className={cn(buttonVariants(), "w-full")}
        >
          Open workspace
          <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
      </CardFooter>
    </Card>
  );
}

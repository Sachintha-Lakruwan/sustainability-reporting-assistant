import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { ChatPanel } from "@/components/chat/chat-panel";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SectionIcon } from "@/components/section-icon";
import { WorkspaceTabs } from "@/components/workspace/workspace-tabs";
import { getSection } from "@/lib/api";
import { SECTION_ORDER } from "@/lib/sections";
import type { Section, SectionId } from "@/lib/types";
import { cn } from "@/lib/utils";

function isSectionId(value: string): value is SectionId {
  return (SECTION_ORDER as string[]).includes(value);
}

async function loadSection(sectionId: SectionId): Promise<Section | null> {
  try {
    return await getSection(sectionId);
  } catch {
    return null;
  }
}

export default async function WorkspacePage({
  params,
}: {
  params: Promise<{ sectionId: string }>;
}) {
  const { sectionId } = await params;

  if (!isSectionId(sectionId)) {
    notFound();
  }

  const section = await loadSection(sectionId);

  if (!section) {
    return (
      <div className="space-y-4">
        <Link
          href="/sections"
          className={buttonVariants({ variant: "ghost", size: "sm" })}
        >
          <ArrowLeft className="mr-1 h-4 w-4" />
          All sections
        </Link>
        <Card>
          <CardHeader>
            <CardTitle>Section unavailable</CardTitle>
            <CardDescription>
              Could not load this section from the backend. Make sure the
              FastAPI server is running.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Link
          href="/sections"
          className={cn(
            buttonVariants({ variant: "ghost", size: "sm" }),
            "w-fit",
          )}
        >
          <ArrowLeft className="mr-1 h-4 w-4" />
          All sections
        </Link>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-muted text-foreground">
              <SectionIcon id={sectionId} className="h-5 w-5" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-semibold tracking-tight">
                  {section.title}
                </h1>
                <Badge variant="secondary">{section.standard}</Badge>
              </div>
              <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                {section.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0">
          <WorkspaceTabs key={sectionId} sectionId={sectionId} />
        </div>
        <aside className="xl:sticky xl:top-20 xl:self-start">
          <ChatPanel
            key={sectionId}
            sectionId={sectionId}
            sectionTitle={section.title}
          />
        </aside>
      </div>
    </div>
  );
}

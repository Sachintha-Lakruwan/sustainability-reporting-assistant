import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { RecentActivity } from "@/components/dashboard/recent-activity";
import { SectionProgress } from "@/components/dashboard/section-progress";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getDashboard } from "@/lib/api";
import type { DashboardResponse } from "@/lib/types";

async function loadDashboard(): Promise<DashboardResponse | null> {
  try {
    return await getDashboard();
  } catch {
    return null;
  }
}

export default async function DashboardPage() {
  const data = await loadDashboard();

  if (!data) {
    return (
      <div className="space-y-6">
        <PageHeading />
        <Card>
          <CardHeader>
            <CardTitle>Backend not reachable</CardTitle>
            <CardDescription>
              Could not connect to the API at{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                {process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000"}
              </code>
              . Start the FastAPI server with{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                uvicorn app.main:app --reload --port 8000
              </code>{" "}
              and refresh.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeading />
      <StatsCards stats={data.stats} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SectionProgress sections={data.section_progress} />
        </div>
        <div>
          <RecentActivity items={data.recent_activity} />
        </div>
      </div>
    </div>
  );
}

function PageHeading() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm font-medium text-muted-foreground">Dashboard</p>
        <h1 className="text-2xl font-semibold tracking-tight">
          SLFRS reporting overview
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
          Guidance, validation and sample disclosures for SLFRS S1 and S2.
          Select a section to upload data and get tailored support.
        </p>
      </div>
      <Link href="/sections" className={buttonVariants()}>
        Browse sections
        <ArrowRight className="ml-1 h-4 w-4" />
      </Link>
    </div>
  );
}

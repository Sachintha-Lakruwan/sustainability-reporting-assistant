import { SectionCard } from "@/components/sections/section-card";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getSections } from "@/lib/api";
import type { Section } from "@/lib/types";

async function loadSections(): Promise<Section[] | null> {
  try {
    return await getSections();
  } catch {
    return null;
  }
}

export default async function SectionsPage() {
  const sections = await loadSections();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-muted-foreground">Sections</p>
        <h1 className="text-2xl font-semibold tracking-tight">
          Choose a report section
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
          Each section maps to a core SLFRS S1 / S2 disclosure area. Open a
          workspace to view tailored guidance, upload supporting data, run
          validation and generate a sample disclosure.
        </p>
      </div>

      {sections === null ? (
        <Card>
          <CardHeader>
            <CardTitle>Backend not reachable</CardTitle>
            <CardDescription>
              Start the FastAPI server and refresh this page.
            </CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {sections.map((section) => (
            <SectionCard key={section.id} section={section} />
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";
import { Copy, Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { generateSample } from "@/lib/api";
import type { SampleResponse, SampleTone, SectionId } from "@/lib/types";

const TONES: { id: SampleTone; label: string }[] = [
  { id: "formal", label: "Formal" },
  { id: "concise", label: "Concise" },
  { id: "narrative", label: "Narrative" },
];

export function SampleContent({
  sectionId,
  fileIds,
  sample,
  onSample,
}: {
  sectionId: SectionId;
  fileIds: string[];
  sample: SampleResponse | null;
  onSample: (sample: SampleResponse) => void;
}) {
  const [tone, setTone] = useState<SampleTone>("formal");
  const [loading, setLoading] = useState(false);

  async function generate() {
    setLoading(true);
    try {
      const data = await generateSample(sectionId, fileIds, tone);
      onSample(data);
      toast.success("Sample disclosure generated");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Generation failed");
    } finally {
      setLoading(false);
    }
  }

  async function copyToClipboard() {
    if (!sample) return;
    try {
      await navigator.clipboard.writeText(sample.content);
      toast.success("Copied to clipboard");
    } catch {
      toast.error("Failed to copy");
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-muted-foreground" />
            <CardTitle>Sample disclosure</CardTitle>
          </div>
          <CardDescription>
            Generate a draft paragraph aligned to the rules for this section.
            Use it as a starting point.
          </CardDescription>
        </div>
        <Button onClick={generate} disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            "Generate sample"
          )}
        </Button>
      </CardHeader>

      <CardContent className="space-y-4">
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Tone
          </p>
          <div className="flex flex-wrap gap-2">
            {TONES.map((t) => (
              <Button
                key={t.id}
                size="sm"
                variant={tone === t.id ? "default" : "outline"}
                onClick={() => setTone(t.id)}
              >
                {t.label}
              </Button>
            ))}
          </div>
        </div>

        <Separator />

        {sample ? (
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold">{sample.title}</p>
                {sample.citations.length > 0 && (
                  <div className="mt-1 flex flex-wrap gap-1">
                    {sample.citations.map((cite) => (
                      <Badge
                        key={cite}
                        variant="outline"
                        className="text-[10px]"
                      >
                        {cite}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={copyToClipboard}
                className="shrink-0"
              >
                <Copy className="mr-2 h-4 w-4" />
                Copy
              </Button>
            </div>
            <article className="rounded-lg border bg-muted/30 p-5 text-sm leading-relaxed">
              {sample.content}
            </article>
          </div>
        ) : (
          <div className="rounded-lg border border-dashed bg-muted/20 p-8 text-center">
            <Sparkles className="mx-auto h-6 w-6 text-muted-foreground" />
            <p className="mt-2 text-sm font-medium">No sample yet</p>
            <p className="text-xs text-muted-foreground">
              Pick a tone above and click &ldquo;Generate sample&rdquo;.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

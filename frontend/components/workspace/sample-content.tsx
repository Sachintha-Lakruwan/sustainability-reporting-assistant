"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Copy, Loader2, Sparkles } from "lucide-react";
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
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import type { SampleResponse, SampleTone, SectionId } from "@/lib/types";

const TONES: { id: SampleTone; label: string }[] = [
  { id: "formal", label: "Formal" },
  { id: "concise", label: "Concise" },
  { id: "narrative", label: "Narrative" },
];

const SAMPLE_TITLES: Record<SampleTone, string> = {
  formal: "Formal sample disclosure",
  concise: "Concise sample disclosure",
  narrative: "Narrative sample disclosure",
};

const SAMPLE_CITATIONS = ["SLFRS S1 §27", "SLFRS S2 §6"];

const LOADING_STEPS = [
  "Reviewing section guidance",
  "Drafting sample language",
  "Polishing tone and structure",
  "Finalizing disclosure",
];

function markdownToBlocks(markdown: string) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: Array<
    | { type: "heading"; level: 1 | 2 | 3; text: string }
    | { type: "paragraph"; text: string }
    | { type: "list"; items: string[] }
    | { type: "table"; header: string[]; rows: string[][] }
    | { type: "blockquote"; text: string }
    | { type: "spacer" }
  > = [];

  let index = 0;
  while (index < lines.length) {
    const line = lines[index].trim();

    if (!line) {
      blocks.push({ type: "spacer" });
      index += 1;
      continue;
    }

    const headingMatch = /^(#{1,3})\s+(.*)$/.exec(line);
    if (headingMatch) {
      blocks.push({
        type: "heading",
        level: headingMatch[1].length as 1 | 2 | 3,
        text: headingMatch[2],
      });
      index += 1;
      continue;
    }

    if (line.startsWith("> ")) {
      blocks.push({ type: "blockquote", text: line.slice(2).trim() });
      index += 1;
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^[-*]\s+/.test(lines[index].trim())) {
        items.push(lines[index].trim().replace(/^[-*]\s+/, ""));
        index += 1;
      }
      blocks.push({ type: "list", items });
      continue;
    }

    const isTableRow = line.includes("|") && !line.startsWith("> ");
    const nextLine = lines[index + 1]?.trim() ?? "";
    const isSeparatorRow =
      isTableRow && /^\|?\s*[:\-]+(?:\s*\|\s*[:\-]+)+\s*\|?$/.test(nextLine);

    if (isTableRow && isSeparatorRow) {
      const splitRow = (row: string) =>
        row
          .trim()
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((cell) => cell.trim());

      const header = splitRow(line);
      index += 2;
      const rows: string[][] = [];
      while (index < lines.length) {
        const rowLine = lines[index].trim();
        if (!rowLine || !rowLine.includes("|") || rowLine.startsWith("> ")) {
          break;
        }
        rows.push(splitRow(rowLine));
        index += 1;
      }

      blocks.push({ type: "table", header, rows });
      continue;
    }

    const paragraphs: string[] = [line];
    index += 1;
    while (
      index < lines.length &&
      lines[index].trim() &&
      !/^(#{1,3})\s+/.test(lines[index].trim()) &&
      !/^[-*]\s+/.test(lines[index].trim()) &&
      !lines[index].trim().startsWith("> ")
    ) {
      paragraphs.push(lines[index].trim());
      index += 1;
    }
    blocks.push({ type: "paragraph", text: paragraphs.join(" ") });
  }

  return blocks;
}

function renderInlineMarkdown(text: string) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g);

  return parts.map((part, partIndex) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={partIndex} className="rounded bg-muted px-1 py-0.5 font-mono text-[0.85em]">
          {part.slice(1, -1)}
        </code>
      );
    }

    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={partIndex}>{part.slice(2, -2)}</strong>;
    }

    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={partIndex}>{part.slice(1, -1)}</em>;
    }

    return part;
  });
}

function MarkdownPreview({ markdown }: { markdown: string }) {
  const blocks = useMemo(() => markdownToBlocks(markdown), [markdown]);

  return (
    <div className="space-y-3">
      {blocks.map((block, blockIndex) => {
        if (block.type === "spacer") {
          return <div key={blockIndex} className="h-1" />;
        }

        if (block.type === "heading") {
          const HeadingTag = block.level === 1 ? "h1" : block.level === 2 ? "h2" : "h3";
          return (
            <HeadingTag
              key={blockIndex}
              className={
                block.level === 1
                  ? "text-lg font-semibold"
                  : block.level === 2
                    ? "text-base font-semibold"
                    : "text-sm font-semibold"
              }
            >
              {renderInlineMarkdown(block.text)}
            </HeadingTag>
          );
        }

        if (block.type === "blockquote") {
          return (
            <blockquote
              key={blockIndex}
              className="border-l-4 border-primary/40 pl-4 text-sm italic text-muted-foreground"
            >
              {renderInlineMarkdown(block.text)}
            </blockquote>
          );
        }

        if (block.type === "list") {
          return (
            <ul key={blockIndex} className="space-y-2 pl-5 text-sm">
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex} className="list-disc">
                  {renderInlineMarkdown(item)}
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === "table") {
          return (
            <div key={blockIndex} className="overflow-x-auto rounded-lg border bg-background">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    {block.header.map((cell, cellIndex) => (
                      <th key={cellIndex} className="border-b px-3 py-2 font-medium">
                        {renderInlineMarkdown(cell)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, rowIndex) => (
                    <tr key={rowIndex} className="odd:bg-muted/20">
                      {row.map((cell, cellIndex) => (
                        <td key={cellIndex} className="border-b px-3 py-2 align-top">
                          {renderInlineMarkdown(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        return (
          <p key={blockIndex} className="text-sm leading-relaxed text-foreground/90">
            {renderInlineMarkdown(block.text)}
          </p>
        );
      })}
    </div>
  );
}

async function loadSampleMarkdown(tone: SampleTone) {
  const response = await fetch(`/sample-content/${tone}.md`, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`Failed to load ${tone} sample content`);
  }

  return response.text();
}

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
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState(LOADING_STEPS[0]);
  const [stepIndex, setStepIndex] = useState(0);

  function sleep(milliseconds: number) {
    return new Promise<void>((resolve) => {
      window.setTimeout(resolve, milliseconds);
    });
  }

  async function generate() {
    setLoading(true);
    setProgress(8);
    setStatus(LOADING_STEPS[0]);
    setStepIndex(0);

    const markdownPromise = loadSampleMarkdown(tone);

    try {
      await sleep(450);
      setProgress(34);
      setStatus(LOADING_STEPS[1]);
      setStepIndex(1);

      await sleep(500);
      setProgress(64);
      setStatus(LOADING_STEPS[2]);
      setStepIndex(2);

      await sleep(500);
      setProgress(88);
      setStatus(LOADING_STEPS[3]);
      setStepIndex(3);

      const markdown = await markdownPromise;
      setProgress(100);
      setStatus("Sample ready");
      const data: SampleResponse = {
        section: sectionId,
        title: SAMPLE_TITLES[tone],
        content: markdown,
        citations: SAMPLE_CITATIONS,
      };
      onSample(data);
      toast.success("Sample disclosure generated");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Generation failed");
    } finally {
      await sleep(200);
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
              Generating…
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
          <p className="mt-2 text-xs text-muted-foreground">
            Preview mode uses hardcoded sample content and ignores the {fileIds.length} selected supporting file{fileIds.length === 1 ? "" : "s"}.
          </p>
        </div>

        <Separator />

        {loading && (
          <div className="rounded-lg border bg-muted/20 p-4">
            <div className="flex items-center justify-between gap-3 text-sm">
              <div className="flex items-center gap-2 font-medium">
                <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                <span>{status}</span>
              </div>
              <span className="tabular-nums text-muted-foreground">{progress}%</span>
            </div>
            <Progress value={progress} className="mt-3 h-2" />
            <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-muted-foreground">
              {LOADING_STEPS.map((item, index) => (
                <span
                  key={item}
                  className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 ${
                    index <= stepIndex
                      ? "border-primary/30 bg-primary/10 text-foreground"
                      : "border-border bg-background"
                  }`}
                >
                  {index <= stepIndex ? (
                    <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                  ) : (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  )}
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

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
            <article className="rounded-lg border bg-muted/30 p-5">
              <MarkdownPreview markdown={sample.content} />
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

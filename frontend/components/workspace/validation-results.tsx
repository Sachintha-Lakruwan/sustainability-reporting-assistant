"use client";

import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  ShieldCheck,
  XCircle,
} from "lucide-react";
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
import { validate } from "@/lib/api";
import type { SectionId, ValidationResult } from "@/lib/types";

export function ValidationResults({
  sectionId,
  fileIds,
  result,
  onResult,
}: {
  sectionId: SectionId;
  fileIds: string[];
  result: ValidationResult | null;
  onResult: (result: ValidationResult) => void;
}) {
  const [loading, setLoading] = useState(false);

  async function runValidation() {
    setLoading(true);
    try {
      const data = await validate(sectionId, fileIds);
      onResult(data);
      toast.success(`Validation complete — score ${data.score}/100`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Validation failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-muted-foreground" />
              <CardTitle>Validation</CardTitle>
            </div>
            <CardDescription>
              Run a compliance check of your uploaded data against the SLFRS
              rules for this section.
            </CardDescription>
          </div>
          <Button onClick={runValidation} disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Validating...
              </>
            ) : (
              "Run validation"
            )}
          </Button>
        </CardHeader>

        {result && (
          <CardContent className="space-y-4">
            <div className="rounded-lg border bg-muted/30 p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {result.passed ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  ) : (
                    <XCircle className="h-5 w-5 text-destructive" />
                  )}
                  <p className="text-sm font-semibold">
                    {result.passed
                      ? "Section passes validation"
                      : "Section is incomplete"}
                  </p>
                </div>
                <Badge variant={result.passed ? "default" : "destructive"}>
                  {result.score}/100
                </Badge>
              </div>
              <Progress value={result.score} className="mt-3 h-2" />
            </div>
          </CardContent>
        )}
      </Card>

      {result && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <IssueList
            title="Missing"
            description="Required rules with no evidence."
            icon={XCircle}
            tone="destructive"
            items={result.missing}
            emptyLabel="Nothing missing."
          />
          <IssueList
            title="Warnings"
            description="Information present but needs more detail."
            icon={AlertTriangle}
            tone="warning"
            items={result.warnings}
            emptyLabel="No warnings."
          />
          <IssueList
            title="Satisfied"
            description="Rules considered complete."
            icon={CheckCircle2}
            tone="success"
            items={result.satisfied}
            emptyLabel="None yet."
          />
        </div>
      )}

      {!result && (
        <Card>
          <CardHeader>
            <CardTitle>No results yet</CardTitle>
            <CardDescription>
              Upload at least one supporting file in the Upload tab, then run
              validation here.
            </CardDescription>
          </CardHeader>
        </Card>
      )}
    </div>
  );
}

function IssueList({
  title,
  description,
  icon: Icon,
  tone,
  items,
  emptyLabel,
}: {
  title: string;
  description: string;
  icon: typeof CheckCircle2;
  tone: "success" | "warning" | "destructive";
  items: { rule_id: string; message: string }[];
  emptyLabel: string;
}) {
  const toneClass =
    tone === "success"
      ? "text-emerald-600"
      : tone === "warning"
        ? "text-amber-600"
        : "text-destructive";

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Icon className={`h-4 w-4 ${toneClass}`} />
          <CardTitle className="text-base">
            {title}{" "}
            <span className="ml-1 text-xs font-normal text-muted-foreground">
              ({items.length})
            </span>
          </CardTitle>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground">{emptyLabel}</p>
        ) : (
          <ul className="space-y-2">
            {items.map((item) => (
              <li
                key={`${item.rule_id}-${item.message}`}
                className="rounded-md border bg-card p-3"
              >
                <p className="font-mono text-xs text-muted-foreground">
                  {item.rule_id}
                </p>
                <p className="mt-1 text-sm">{item.message}</p>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

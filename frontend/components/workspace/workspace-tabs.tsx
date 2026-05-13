"use client";

import { useEffect, useState } from "react";
import { BookOpenCheck, ShieldCheck, Sparkles, UploadCloud } from "lucide-react";
import { toast } from "sonner";

import { FileUpload } from "@/components/workspace/file-upload";
import { GuidanceViewer } from "@/components/workspace/guidance-viewer";
import { SampleContent } from "@/components/workspace/sample-content";
import { ValidationResults } from "@/components/workspace/validation-results";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { getGuidance } from "@/lib/api";
import type {
  GuidanceResponse,
  SampleResponse,
  SectionId,
  UploadedFile,
  ValidationResult,
} from "@/lib/types";

export function WorkspaceTabs({ sectionId }: { sectionId: SectionId }) {
  const [guidance, setGuidance] = useState<GuidanceResponse | null>(null);
  const [guidanceLoading, setGuidanceLoading] = useState(true);
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [validation, setValidation] = useState<ValidationResult | null>(null);
  const [sample, setSample] = useState<SampleResponse | null>(null);

  useEffect(() => {
    let cancelled = false;

    getGuidance(sectionId)
      .then((data) => {
        if (!cancelled) {
          setGuidance(data);
          setGuidanceLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setGuidanceLoading(false);
          toast.error(
            err instanceof Error ? err.message : "Failed to load guidance",
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [sectionId]);

  const fileIds = files.map((f) => f.file_id);

  return (
    <Tabs defaultValue="guidance" className="w-full">
      <TabsList className="grid w-full grid-cols-2 md:w-auto md:grid-cols-4">
        <TabsTrigger value="guidance">
          <BookOpenCheck className="mr-2 h-4 w-4" />
          Guidance
        </TabsTrigger>
        <TabsTrigger value="upload">
          <UploadCloud className="mr-2 h-4 w-4" />
          Upload
          {files.length > 0 && (
            <span className="ml-2 rounded-full bg-primary px-2 py-0.5 text-[10px] text-primary-foreground">
              {files.length}
            </span>
          )}
        </TabsTrigger>
        <TabsTrigger value="validation">
          <ShieldCheck className="mr-2 h-4 w-4" />
          Validation
        </TabsTrigger>
        <TabsTrigger value="sample">
          <Sparkles className="mr-2 h-4 w-4" />
          Sample
        </TabsTrigger>
      </TabsList>

      <TabsContent value="guidance" className="mt-4">
        <GuidanceViewer guidance={guidance} loading={guidanceLoading} />
      </TabsContent>

      <TabsContent value="upload" className="mt-4">
        <FileUpload
          sectionId={sectionId}
          files={files}
          onFilesChange={setFiles}
        />
      </TabsContent>

      <TabsContent value="validation" className="mt-4">
        <ValidationResults
          sectionId={sectionId}
          fileIds={fileIds}
          result={validation}
          onResult={setValidation}
        />
      </TabsContent>

      <TabsContent value="sample" className="mt-4">
        <SampleContent
          sectionId={sectionId}
          fileIds={fileIds}
          sample={sample}
          onSample={setSample}
        />
      </TabsContent>
    </Tabs>
  );
}

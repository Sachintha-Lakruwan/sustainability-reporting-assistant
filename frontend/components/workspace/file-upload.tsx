"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { FileText, Loader2, Trash2, UploadCloud } from "lucide-react";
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
import { uploadFile } from "@/lib/api";
import { cn } from "@/lib/utils";
import type { SectionId, UploadedFile } from "@/lib/types";

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${units[i]}`;
}

export function FileUpload({
  sectionId,
  files,
  onFilesChange,
}: {
  sectionId: SectionId;
  files: UploadedFile[];
  onFilesChange: (files: UploadedFile[]) => void;
}) {
  const [uploading, setUploading] = useState(false);

  const onDrop = useCallback(
    async (accepted: File[]) => {
      if (accepted.length === 0) return;
      setUploading(true);
      try {
        const uploaded: UploadedFile[] = [];
        for (const file of accepted) {
          const result = await uploadFile(sectionId, file);
          uploaded.push(result);
        }
        onFilesChange([...files, ...uploaded]);
        toast.success(
          `Uploaded ${uploaded.length} file${uploaded.length === 1 ? "" : "s"}`,
        );
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Upload failed");
      } finally {
        setUploading(false);
      }
    },
    [sectionId, files, onFilesChange],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    disabled: uploading,
    accept: {
      "application/pdf": [".pdf"],
      "text/csv": [".csv"],
      "application/vnd.ms-excel": [".xls"],
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [
        ".xlsx",
      ],
      "application/msword": [".doc"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        [".docx"],
      "text/plain": [".txt"],
    },
  });

  function removeFile(fileId: string) {
    onFilesChange(files.filter((f) => f.file_id !== fileId));
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload supporting data</CardTitle>
        <CardDescription>
          Add policies, reports, spreadsheets or extracts that contain the
          information for this section. PDFs, Word, Excel, CSV and plain text
          are accepted.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div
          {...getRootProps()}
          className={cn(
            "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed bg-muted/30 p-10 text-center transition-colors",
            isDragActive && "border-primary bg-primary/5",
            uploading && "cursor-not-allowed opacity-70",
          )}
        >
          <input {...getInputProps()} />
          {uploading ? (
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          ) : (
            <UploadCloud className="h-8 w-8 text-muted-foreground" />
          )}
          <p className="text-sm font-medium">
            {isDragActive
              ? "Drop the files here..."
              : "Drag and drop files here, or click to browse"}
          </p>
          <p className="text-xs text-muted-foreground">
            Files are sent to the API and a fake file_id is returned (no
            persistence in this dummy backend).
          </p>
        </div>

        {files.length > 0 && (
          <>
            <Separator />
            <div className="space-y-2">
              <p className="text-sm font-medium">
                Uploaded files ({files.length})
              </p>
              <ul className="space-y-2">
                {files.map((file) => (
                  <li
                    key={file.file_id}
                    className="flex items-start gap-3 rounded-md border bg-card p-3"
                  >
                    <FileText className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">
                        {file.filename}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatBytes(file.size_bytes)} ·{" "}
                        <span className="font-mono">{file.file_id}</span>
                      </p>
                      {file.extracted_fields.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {file.extracted_fields.map((field) => (
                            <Badge
                              key={field}
                              variant="outline"
                              className="font-mono text-[10px]"
                            >
                              {field}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeFile(file.file_id)}
                      aria-label={`Remove ${file.filename}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

import type {
  ChatMessage,
  ChatResponse,
  DashboardResponse,
  GuidanceResponse,
  SampleResponse,
  SampleTone,
  Section,
  SectionId,
  UploadedFile,
  ValidationResult,
} from "@/lib/types";

function getApiUrl(): string {
  if (typeof window === "undefined") {
    return (
      process.env.INTERNAL_API_URL ??
      process.env.NEXT_PUBLIC_API_URL ??
      "http://localhost:8000"
    );
  }
  return process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
}

const API_URL = getApiUrl();

async function request<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
    cache: "no-store",
    ...init,
  });

  if (!res.ok) {
    let detail: string | undefined;
    try {
      const body = (await res.json()) as { detail?: string };
      detail = body?.detail;
    } catch {
      detail = undefined;
    }
    throw new Error(
      detail ?? `Request to ${path} failed (${res.status} ${res.statusText})`,
    );
  }

  return (await res.json()) as T;
}

export function getSections(): Promise<Section[]> {
  return request<Section[]>("/sections");
}

export function getSection(sectionId: SectionId): Promise<Section> {
  return request<Section>(`/sections/${sectionId}`);
}

export function getDashboard(): Promise<DashboardResponse> {
  return request<DashboardResponse>("/dashboard");
}

export function getGuidance(sectionId: SectionId): Promise<GuidanceResponse> {
  return request<GuidanceResponse>(`/guidance/${sectionId}`);
}

export async function uploadFile(
  sectionId: SectionId,
  file: File,
): Promise<UploadedFile> {
  const formData = new FormData();
  formData.append("section_id", sectionId);
  formData.append("file", file);

  const res = await fetch(`${API_URL}/upload`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    let detail: string | undefined;
    try {
      const body = (await res.json()) as { detail?: string };
      detail = body?.detail;
    } catch {
      detail = undefined;
    }
    throw new Error(detail ?? `Upload failed (${res.status})`);
  }

  return (await res.json()) as UploadedFile;
}

export function validate(
  sectionId: SectionId,
  fileIds: string[],
): Promise<ValidationResult> {
  return request<ValidationResult>("/validate", {
    method: "POST",
    body: JSON.stringify({ section_id: sectionId, file_ids: fileIds }),
  });
}

export function generateSample(
  sectionId: SectionId,
  fileIds: string[],
  tone: SampleTone = "formal",
): Promise<SampleResponse> {
  return request<SampleResponse>("/samples", {
    method: "POST",
    body: JSON.stringify({
      section_id: sectionId,
      file_ids: fileIds,
      tone,
    }),
  });
}

export function sendChat(
  message: string,
  history: ChatMessage[],
  sectionId?: SectionId,
): Promise<ChatResponse> {
  return request<ChatResponse>("/chat", {
    method: "POST",
    body: JSON.stringify({
      section_id: sectionId,
      message,
      history,
    }),
  });
}

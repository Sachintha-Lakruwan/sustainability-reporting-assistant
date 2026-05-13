export type SectionId =
  | "governance"
  | "strategy"
  | "risk-management"
  | "metrics-targets";

export type Severity = "required" | "recommended" | "informational";

export type SampleTone = "formal" | "concise" | "narrative";

export interface Section {
  id: SectionId;
  title: string;
  description: string;
  standard: "SLFRS S1" | "SLFRS S2" | "SLFRS S1 & S2";
  progress: number;
  icon: string;
}

export interface GuidanceRule {
  id: string;
  title: string;
  summary: string;
  standard: string;
  severity: Severity;
}

export interface GuidanceResponse {
  section: SectionId;
  title: string;
  overview: string;
  rules: GuidanceRule[];
  checklist: string[];
}

export interface UploadedFile {
  file_id: string;
  filename: string;
  size_bytes: number;
  extracted_fields: string[];
}

export interface ValidationIssue {
  rule_id: string;
  message: string;
}

export interface ValidationResult {
  section: SectionId;
  passed: boolean;
  score: number;
  missing: ValidationIssue[];
  warnings: ValidationIssue[];
  satisfied: ValidationIssue[];
}

export interface SampleResponse {
  section: SectionId;
  title: string;
  content: string;
  citations: string[];
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ChatResponse {
  reply: ChatMessage;
  suggestions: string[];
}

export interface DashboardStats {
  total_sections: number;
  sections_in_progress: number;
  sections_completed: number;
  open_issues: number;
  average_score: number;
}

export interface ActivityItem {
  id: string;
  section_id: SectionId;
  action: string;
  timestamp: string;
  actor: string;
}

export interface DashboardResponse {
  stats: DashboardStats;
  section_progress: Section[];
  recent_activity: ActivityItem[];
}

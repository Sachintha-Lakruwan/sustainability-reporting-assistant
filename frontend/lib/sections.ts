import {
  Compass,
  Gauge,
  Landmark,
  ShieldAlert,
  type LucideIcon,
} from "lucide-react";

import type { SectionId } from "@/lib/types";

export const SECTION_ICONS: Record<SectionId, LucideIcon> = {
  governance: Landmark,
  strategy: Compass,
  "risk-management": ShieldAlert,
  "metrics-targets": Gauge,
};

export const SECTION_ORDER: SectionId[] = [
  "governance",
  "strategy",
  "risk-management",
  "metrics-targets",
];

export function getSectionIcon(id: SectionId): LucideIcon {
  return SECTION_ICONS[id] ?? Landmark;
}

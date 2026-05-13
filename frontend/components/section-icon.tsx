import { Compass, Gauge, Landmark, ShieldAlert } from "lucide-react";

import type { SectionId } from "@/lib/types";

export function SectionIcon({
  id,
  className,
}: {
  id: SectionId;
  className?: string;
}) {
  switch (id) {
    case "governance":
      return <Landmark className={className} />;
    case "strategy":
      return <Compass className={className} />;
    case "risk-management":
      return <ShieldAlert className={className} />;
    case "metrics-targets":
      return <Gauge className={className} />;
  }
}

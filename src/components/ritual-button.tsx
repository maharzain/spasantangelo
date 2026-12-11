"use client";

import type { ReactNode } from "react";
import type { ServiceId } from "@/lib/site";
import { startRitual } from "./prefill";

/** Opens the ritual builder with one session already chosen. */
export function RitualButton({ service, className, children }: { service: ServiceId; className?: string; children: ReactNode }) {
  return (
    <button type="button" onClick={() => startRitual(service)} className={className}>
      {children}
    </button>
  );
}

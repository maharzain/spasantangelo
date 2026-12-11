"use client";

import { openState, useMinute } from "./use-pacific-time";

/** Live appointment status in Pacific time. Neutral text until the client knows the time. */
export function OpenStatus({ className = "" }: { className?: string }) {
  const minute = useMinute();
  const state = minute === null ? null : openState(minute);

  return (
    <span
      className={`status ${state?.open ? "status-open" : ""} ${className}`}
      aria-live="polite"
    >
      <span className="status-dot" aria-hidden="true" />
      {state ? state.label : "By appointment, five days a week"}
    </span>
  );
}

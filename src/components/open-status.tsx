"use client";

import { hours } from "@/lib/site";
import { openState, useMinute } from "./use-pacific-time";

/** Live appointment status in Pacific time. Neutral text until the client knows the time. */
export function OpenStatus({ className = "" }: { className?: string }) {
  const minute = useMinute();
  const state = minute === null ? null : openState(minute);

  return (
    <span className={`status ${state?.open ? "status-open" : ""} ${className}`} aria-live="polite">
      <span className="status-dot" aria-hidden="true" />
      {state ? state.label : "By appointment, five days a week"}
    </span>
  );
}

/** Weekly hours with today highlighted. */
export function HoursTable() {
  const minute = useMinute();
  const today = minute === null ? -1 : openState(minute).today;

  return (
    <dl className="hours">
      {hours.map((h, i) => (
        <div key={h.day} className={`hours-row ${i === today ? "is-today" : ""} ${h.open === undefined ? "is-closed" : ""}`}>
          <dt>
            {h.day}
            {i === today && <span className="today-tag">Today</span>}
          </dt>
          <dd>{h.label}</dd>
        </div>
      ))}
    </dl>
  );
}

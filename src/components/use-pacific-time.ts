"use client";

import { useSyncExternalStore } from "react";
import { hours } from "@/lib/site";

// Felton runs on Pacific time, daylight saving included, so let Intl handle the offset.
const parts = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Los_Angeles",
  weekday: "short",
  hour: "numeric",
  minute: "numeric",
  hourCycle: "h23",
});

function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(timer);
}

const minuteNow = () => Math.floor(Date.now() / 60_000);

/** The current minute, updated every 30 seconds. Null while server rendering. */
export function useMinute() {
  return useSyncExternalStore(subscribe, minuteNow, () => null);
}

const week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** Index into `hours` (Monday first) and minutes past midnight, in Pacific time. */
export function pacificNow(minute: number) {
  const p = Object.fromEntries(parts.formatToParts(new Date(minute * 60_000)).map((x) => [x.type, x.value]));
  return { day: week.indexOf(p.weekday), time: Number(p.hour) * 60 + Number(p.minute) };
}

export const clock = (m: number) => {
  const h = Math.floor(m / 60);
  const min = m % 60;
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return min ? `${h12}:${String(min).padStart(2, "0")} ${suffix}` : `${h12} ${suffix}`;
};

export type OpenState = { open: boolean; label: string; today: number };

export function openState(minute: number): OpenState {
  const { day, time } = pacificNow(minute);
  const today = hours[day];

  if (today.open !== undefined && today.close !== undefined) {
    if (time >= today.open && time < today.close) {
      return { open: true, label: `Appointments now · until ${clock(today.close)}`, today: day };
    }
    if (time < today.open) return { open: false, label: `Appointments today from ${clock(today.open)}`, today: day };
  }

  for (let step = 1; step <= 7; step++) {
    const next = hours[(day + step) % 7];
    if (next.open === undefined) continue;
    const when = step === 1 ? "tomorrow" : next.day;
    return { open: false, label: `Next appointments ${when} from ${clock(next.open)}`, today: day };
  }
  return { open: false, label: "By appointment", today: day };
}

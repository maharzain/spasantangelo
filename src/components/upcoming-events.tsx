"use client";

import { CalendarDays, MessageCircleHeart } from "lucide-react";
import { useSyncExternalStore } from "react";
import { events, sms } from "@/lib/site";

const noop = () => () => {};
// Today's date in Felton, as YYYY-MM-DD.
const todayPacific = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(new Date());

const fmt = (date: string) =>
  new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
const clock = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h >= 12 ? "PM" : "AM"}`;
};

/** Special dates from their events page. Dates that have passed drop off on their own. */
export function UpcomingEvents() {
  const today = useSyncExternalStore(noop, todayPacific, () => null);
  const list = events.filter((e) => today === null || e.date >= today);
  if (list.length === 0) return null;

  return (
    <ul className="mt-6 grid gap-3">
      {list.map((e) => (
        <li key={e.id} className="event-row">
          <span className="event-date">
            <CalendarDays aria-hidden="true" className="size-4" />
            {fmt(e.date)}
          </span>
          <span className="event-text">
            <span className="block font-display text-[21px] leading-tight text-white">{e.name}</span>
            <span className="mt-1 block text-[14px] text-white/65">
              {clock(e.start)} – {clock(e.end)} · ${e.price} · {e.note}
            </span>
          </span>
          <a href={sms(`Hi Melissa, please save me a spot at the ${e.name} on ${fmt(e.date)}.`)} className="event-btn" aria-label={`Reserve a spot at ${e.name}`}>
            <MessageCircleHeart aria-hidden="true" className="size-4" /> Save a spot
          </a>
        </li>
      ))}
    </ul>
  );
}

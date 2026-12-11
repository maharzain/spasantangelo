"use client";

import type { AddOnId, ServiceId } from "@/lib/site";

export const RITUAL_EVENT = "ss:ritual";
export const BOOK_EVENT = "ss:book";

export type RitualDetail = { service: ServiceId };
export type BookDetail = { service?: ServiceId; addOns?: AddOnId[]; day?: string; total?: number };

function go(id: string, focus?: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add("in");
  el.querySelectorAll(".reveal").forEach((r) => r.classList.add("in"));
  const smooth = document.documentElement.classList.contains("motion");
  el.scrollIntoView({ behavior: smooth ? "smooth" : "instant", block: "start" });
  if (focus) window.setTimeout(() => document.getElementById(focus)?.focus({ preventScroll: true }), smooth ? 700 : 0);
}

/** Starts the ritual builder from a menu item. */
export function startRitual(service: ServiceId) {
  window.dispatchEvent(new CustomEvent<RitualDetail>(RITUAL_EVENT, { detail: { service } }));
  go("ritual");
}

/** Hands a choice to the booking form, then scrolls to it. */
export function requestBooking(detail: BookDetail) {
  window.dispatchEvent(new CustomEvent<BookDetail>(BOOK_EVENT, { detail }));
  go("book", "name");
}

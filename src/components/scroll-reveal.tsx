"use client";

import { useEffect } from "react";

/** Marks .reveal elements as they scroll into view. Each one animates once. */
export function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("motion")) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );

    // Anything already on screen waits for the loading screen to lift, or its animation plays unseen.
    const start = window.setTimeout(
      () => document.querySelectorAll(".reveal").forEach((item) => observer.observe(item)),
      root.classList.contains("intro-seen") ? 0 : 1150,
    );

    return () => {
      window.clearTimeout(start);
      observer.disconnect();
    };
  }, []);

  return null;
}

"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  ChevronDown,
  Clock3,
  MessageCircleHeart,
  Plus,
} from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { groupImages } from "@/lib/images";
import { groups, serviceUrl, services, sms, type GroupId } from "@/lib/site";
import { startRitual } from "./prefill";

/** Treatments shown per category before "See all". */
const SHOWN = 2;

export function ServiceTabs() {
  const [active, setActive] = useState<GroupId>("bodywork");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const group = groups.find((g) => g.id === active)!;
  const [expanded, setExpanded] = useState<GroupId[]>([]);
  const all = services.filter((s) => s.group === active);
  const showAll = expanded.includes(active) || all.length <= SHOWN;
  const list = showAll ? all : all.slice(0, SHOWN);
  const img = groupImages[active];

  const onKey = (e: KeyboardEvent, index: number) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (index + delta + groups.length) % groups.length;
    setActive(groups[next].id);
    tabs.current[next]?.focus();
  };

  return (
    <div className="mt-8 lg:mt-10">
      <div className="tab-row" role="tablist" aria-label="Spa menu categories">
        {groups.map((g, i) => (
          <button
            key={g.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            id={`tab-${g.id}`}
            role="tab"
            type="button"
            aria-selected={active === g.id}
            aria-controls="menu-panel"
            tabIndex={active === g.id ? 0 : -1}
            onClick={() => setActive(g.id)}
            onKeyDown={(e) => onKey(e, i)}
            className="tab"
          >
            {g.label}
            <span className="tab-count">
              {services.filter((s) => s.group === g.id).length}
            </span>
          </button>
        ))}
      </div>

      <div
        id="menu-panel"
        role="tabpanel"
        aria-labelledby={`tab-${active}`}
        className="panel"
        key={active}
      >
        <div className="panel-media">
          <Image
            src={img.src}
            alt={img.alt}
            placeholder="blur"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="h-full w-full object-cover"
          />
          <p className="panel-caption">
            <span className="heading text-[30px] leading-none text-white sm:text-[36px]">
              {group.title}
            </span>
            <span className="mt-2 block max-w-[38ch] text-[15px] leading-snug text-white/80">
              {group.intro}
            </span>
          </p>
        </div>
        <ul className="panel-list">
          {list.map((s) => (
            <li key={s.id} className="treat-row">
              <div className="min-w-0">
                <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="heading text-[25px] text-ink sm:text-[28px]">
                    {s.name}
                  </span>
                  {s.tag && <span className="tag">{s.tag}</span>}
                </h3>
                <p className="mt-1 flex items-center gap-3 text-[14.5px] font-semibold text-ink">
                  <span className="text-rose">${s.price}</span>
                  {s.minutes && (
                    <span className="flex items-center gap-1 text-body">
                      <Clock3 aria-hidden="true" className="size-3.5" />{" "}
                      {s.minutes} min
                    </span>
                  )}
                </p>
                <p className="mt-1.5 text-[16px] leading-relaxed text-body">
                  {s.blurb}
                </p>
                <a
                  href={serviceUrl(s)}
                  target="_blank"
                  rel="noopener"
                  className="mt-2 inline-flex items-center gap-1 text-[14px] font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                >
                  Buy now or as a gift{" "}
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </a>
              </div>
              {s.base ? (
                <button
                  type="button"
                  onClick={() => startRitual(s.id)}
                  className="ask-btn"
                  aria-label={`Build a ritual around ${s.name}`}
                >
                  <Plus aria-hidden="true" className="size-4" />
                  <span>Build my ritual</span>
                </button>
              ) : (
                <a
                  href={sms(`Hi Melissa, I'd like to ask about ${s.name}.`)}
                  className="ask-btn"
                  aria-label={`Text about ${s.name}`}
                >
                  <MessageCircleHeart aria-hidden="true" className="size-4" />
                  <span>Text to book</span>
                </a>
              )}
            </li>
          ))}
          {all.length > SHOWN && (
            <li className="pt-4">
              <button
                type="button"
                aria-expanded={showAll}
                onClick={() =>
                  setExpanded((cur) =>
                    cur.includes(active)
                      ? cur.filter((g) => g !== active)
                      : [...cur, active],
                  )
                }
                className="see-all"
              >
                {showAll
                  ? "Show fewer"
                  : `See all ${all.length} in ${group.label}`}
                <ChevronDown
                  aria-hidden="true"
                  className={`size-4 transition-transform ${showAll ? "rotate-180" : ""}`}
                />
              </button>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}

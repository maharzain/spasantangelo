"use client";

import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock3,
  MessageCircleHeart,
  Sparkles,
  Wand2,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  addOns,
  groups,
  hours,
  serviceUrl,
  services,
  sms,
  type AddOnId,
  type Service,
  type ServiceId,
} from "@/lib/site";
import { RITUAL_EVENT, requestBooking, type RitualDetail } from "./prefill";

const bases = services.filter((s) => s.base);
const baseGroups = groups.filter((g) => bases.some((s) => s.group === g.id));
const days = [...hours.slice(6), ...hours.slice(0, 6)].filter(
  (h) => h.open !== undefined,
);

/** Add-ons a session already includes, so they can't be added twice. */
const included: Partial<Record<ServiceId, AddOnId[]>> = {
  "reset-circuit": ["sauna", "halo", "sauna-salt", "red-light"],
  "salt-sauna-sound-bodywork": ["sauna", "halo", "sauna-salt"],
  "red-light": ["red-light"],
  "smoothie-facial": ["mask", "red-light"],
  "bodywork-facial": ["mask"],
  "anti-aging": ["mask"],
  birthday: ["mask"],
};

function allowed(addOn: AddOnId, s: Service) {
  if (included[s.id]?.includes(addOn)) return false;
  // Bio-Well goes with energy or bodywork sessions; the mask goes with bodywork.
  if (addOn === "biowell")
    return (
      s.group === "bodywork" || s.group === "energy" || s.id === "birthday"
    );
  if (addOn === "mask")
    return s.group === "bodywork" || s.id === "aura-cleanse";
  return true;
}

const money = (n: number) => (n === 0 ? "Free" : `$${n}`);

export function RitualBuilder() {
  const [serviceId, setServiceId] = useState<ServiceId>(
    "bodywork-energy-sound",
  );
  const [extras, setExtras] = useState<AddOnId[]>(["biowell"]);
  const [day, setDay] = useState<string>("");
  const [pulse, setPulse] = useState(0);
  const [openGroups, setOpenGroups] = useState<string[]>([baseGroups[0].id]);
  const [barOn, setBarOn] = useState(false);
  const [mounted, setMounted] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const result = useRef<HTMLDivElement>(null);

  const service = bases.find((s) => s.id === serviceId)!;
  const chosen = addOns.filter(
    (a) => extras.includes(a.id) && allowed(a.id, service),
  );
  const total = service.price + chosen.reduce((sum, a) => sum + a.price, 0);
  const saved = chosen.reduce(
    (sum, a) => sum + (a.was ? a.was - a.price : 0),
    0,
  );

  useEffect(() => {
    const onRitual = (e: Event) => {
      const { service: id } = (e as CustomEvent<RitualDetail>).detail;
      if (!bases.some((s) => s.id === id)) return;
      setServiceId(id);
      const g = bases.find((s) => s.id === id)?.group;
      if (g) setOpenGroups((cur) => (cur.includes(g) ? cur : [...cur, g]));
      setPulse((n) => n + 1);
    };
    window.addEventListener(RITUAL_EVENT, onRitual);
    return () => window.removeEventListener(RITUAL_EVENT, onRitual);
  }, []);

  // Below lg the choices and the total are stacked, so a bar keeps the total in view while choosing.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const narrow = window.matchMedia("(max-width: 1023px)");
    let inView = false;
    const update = () => {
      const on = inView && narrow.matches;
      setBarOn(on);
      document.documentElement.toggleAttribute("data-tool-bar", on);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        setMounted(true);
        update();
      },
      // Hide the bar once the full total card itself is on screen.
      { rootMargin: "-20% 0px -45% 0px" },
    );
    io.observe(el.querySelector(".ritual-pick")!);
    narrow.addEventListener("change", update);
    return () => {
      io.disconnect();
      narrow.removeEventListener("change", update);
      document.documentElement.removeAttribute("data-tool-bar");
    };
  }, []);

  const toggleGroup = (id: string) =>
    setOpenGroups((cur) =>
      cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id],
    );

  const toggle = (id: AddOnId) =>
    setExtras((cur) => {
      if (cur.includes(id)) return cur.filter((x) => x !== id);
      // Sauna-with-salt replaces the separate sauna and salt add-ons, and the other way round.
      const clash: AddOnId[] =
        id === "sauna-salt"
          ? ["sauna", "halo"]
          : id === "sauna" || id === "halo"
            ? ["sauna-salt"]
            : [];
      return [...cur.filter((x) => !clash.includes(x)), id];
    });

  const dayLabel = days.find((d) => d.day === day);
  const message = useMemo(() => {
    const parts = [
      `${service.name} (${money(service.price)})`,
      ...chosen.map((a) => `${a.name} (${money(a.price)})`),
    ];
    return [
      "Hi Melissa! I'd like to book a visit:",
      parts.join(" + "),
      dayLabel
        ? `Best day: ${dayLabel.day}, ${dayLabel.label}`
        : "My days are flexible.",
      `Estimated total: $${total}`,
    ].join("\n");
  }, [service, chosen, dayLabel, total]);

  return (
    <div ref={root} className="ritual reveal">
      <div className="ritual-pick">
        <p className="ritual-step">
          <span>1</span> Choose your main session
        </p>
        <div className="mt-3 lg:mt-5">
          {baseGroups.map((g) => {
            const open = openGroups.includes(g.id);
            const picked = service.group === g.id;
            return (
              <fieldset key={g.id} className="ritual-group">
                <legend className="ritual-legend hidden lg:block">
                  {g.label}
                </legend>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`grp-${g.id}`}
                  onClick={() => toggleGroup(g.id)}
                  className="ritual-acc lg:hidden"
                >
                  <span className="ritual-legend">{g.label}</span>
                  {picked && !open && (
                    <span className="ritual-acc-pick">{service.name}</span>
                  )}
                  <ChevronDown
                    aria-hidden="true"
                    className={`ml-auto size-5 flex-none transition-transform ${open ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  id={`grp-${g.id}`}
                  className={`mt-2 flex-wrap gap-2 lg:flex ${open ? "flex" : "hidden"}`}
                >
                  {bases
                    .filter((s) => s.group === g.id)
                    .map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        aria-pressed={s.id === serviceId}
                        onClick={() => setServiceId(s.id)}
                        className="chip"
                      >
                        {s.name}
                        <span className="chip-price">${s.price}</span>
                      </button>
                    ))}
                </div>
              </fieldset>
            );
          })}
        </div>

        <p className="ritual-step mt-9">
          <span>2</span> Add a little extra
        </p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {addOns.map((a) => {
            const ok = allowed(a.id, service);
            const on = ok && extras.includes(a.id);
            return (
              <button
                key={a.id}
                type="button"
                disabled={!ok}
                aria-pressed={on}
                onClick={() => toggle(a.id)}
                className="addon"
              >
                <span className="addon-box" aria-hidden="true">
                  {on && <Check className="size-3.5" strokeWidth={3} />}
                </span>
                <span className="min-w-0 flex-1 text-left">
                  <span className="block font-bold leading-snug">{a.name}</span>
                  <span className="block text-[13px] leading-snug opacity-75">
                    {ok
                      ? a.note
                      : included[service.id]?.includes(a.id)
                        ? "Already included"
                        : "Not with this session"}
                  </span>
                </span>
                <span className="addon-price">
                  {a.was !== undefined && (
                    <s className="mr-1 font-normal opacity-60">${a.was}</s>
                  )}
                  {money(a.price)}
                </span>
              </button>
            );
          })}
        </div>

        <p className="ritual-step mt-9">
          <span>3</span> Pick a day{" "}
          <span className="ml-1 font-sans text-[14px] text-body">
            (optional)
          </span>
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {days.map((d) => (
            <button
              key={d.day}
              type="button"
              aria-pressed={day === d.day}
              onClick={() => setDay(day === d.day ? "" : d.day)}
              className="chip"
            >
              {d.short}
              <span className="chip-price">{d.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div
        className="ritual-result"
        ref={result}
        id="ritual-total"
        tabIndex={-1}
      >
        <div className="ritual-sticky" aria-live="polite">
          <p className="ritual-step ritual-step-light">
            <Wand2 aria-hidden="true" className="size-5 text-petal" /> Your
            ritual
          </p>

          <ol key={pulse} className="receipt mt-6">
            <li className="receipt-row receipt-main">
              <span className="min-w-0">
                <span className="block font-display text-[24px] leading-tight text-white">
                  {service.name}
                </span>
                {service.minutes && (
                  <span className="mt-1 flex items-center gap-1.5 text-[13.5px] text-white/60">
                    <Clock3 aria-hidden="true" className="size-3.5" />{" "}
                    {service.minutes} min
                  </span>
                )}
              </span>
              <span className="receipt-price">${service.price}</span>
            </li>
            {chosen.map((a) => (
              <li key={a.id} className="receipt-row">
                <span className="flex items-center gap-2.5">
                  <Sparkles
                    aria-hidden="true"
                    className="size-4 flex-none text-petal"
                  />
                  {a.name}
                </span>
                <span className="receipt-price">{money(a.price)}</span>
              </li>
            ))}
            {dayLabel && (
              <li className="receipt-row text-white/70">
                <span>
                  {dayLabel.day}, {dayLabel.label}
                </span>
                <span className="text-[13px]">preferred</span>
              </li>
            )}
          </ol>

          <div className="mt-5 flex items-end justify-between gap-4 border-t border-white/15 pt-5">
            <div>
              <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-white/55">
                Estimated total
              </p>
              {saved > 0 && (
                <p className="mt-1 text-[14px] text-petal">
                  You save ${saved} with the free Bio-Well scan
                </p>
              )}
            </div>
            <p className="font-display text-[56px] leading-none text-white">
              ${total}
            </p>
          </div>

          <div className="mt-7 grid gap-3">
            <a href={sms(message)} className="btn btn-rose w-full">
              <MessageCircleHeart aria-hidden="true" className="size-5" /> Text
              this ritual to Melissa
            </a>
            <button
              type="button"
              onClick={() =>
                requestBooking({
                  service: service.id,
                  addOns: chosen.map((a) => a.id),
                  day: day || undefined,
                  total,
                })
              }
              className="btn btn-ghost-light w-full"
            >
              Send it as a booking request{" "}
              <ArrowRight aria-hidden="true" className="size-5" />
            </button>
          </div>
          <p className="mt-5 text-[14px] leading-relaxed text-white/60">
            Texting opens your messages app with this ritual written out. Prefer
            to pay first?{" "}
            <a
              href={serviceUrl(service)}
              target="_blank"
              rel="noopener"
              className="font-semibold text-white underline underline-offset-4"
            >
              Buy the session now and book later
            </a>
            .
          </p>
        </div>
      </div>

      {mounted &&
        createPortal(
          <div
            className={`tool-bar lg:hidden ${barOn ? "is-on" : ""}`}
            aria-hidden={!barOn}
            inert={!barOn}
          >
            <button
              type="button"
              onClick={() => {
                result.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
                result.current?.focus({ preventScroll: true });
              }}
              className="tool-bar-sum"
            >
              <span className="block text-[12px] font-bold uppercase tracking-[0.12em] text-white/60">
                Your ritual
              </span>
              <span className="block truncate font-display text-[22px] leading-tight text-white">
                ${total}{" "}
                <span className="font-sans text-[13px] text-white/70">
                  · {service.name}
                </span>
              </span>
            </button>
            <a href={sms(message)} className="btn btn-rose flex-none px-4">
              <MessageCircleHeart aria-hidden="true" className="size-5" /> Text
              it to Melissa
            </a>
          </div>,
          document.body,
        )}
    </div>
  );
}

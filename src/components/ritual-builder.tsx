"use client";

import { ArrowRight, Check, Clock3, MessageCircleHeart, Sparkles, Wand2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { addOns, groups, hours, serviceUrl, services, sms, type AddOnId, type Service, type ServiceId } from "@/lib/site";
import { RITUAL_EVENT, requestBooking, type RitualDetail } from "./prefill";

const bases = services.filter((s) => s.base);
const baseGroups = groups.filter((g) => bases.some((s) => s.group === g.id));
const days = [...hours.slice(6), ...hours.slice(0, 6)].filter((h) => h.open !== undefined);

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
  if (addOn === "biowell") return s.group === "bodywork" || s.group === "energy" || s.id === "birthday";
  if (addOn === "mask") return s.group === "bodywork" || s.id === "aura-cleanse";
  return true;
}

const money = (n: number) => (n === 0 ? "Free" : `$${n}`);

export function RitualBuilder() {
  const [serviceId, setServiceId] = useState<ServiceId>("bodywork-energy-sound");
  const [extras, setExtras] = useState<AddOnId[]>(["biowell"]);
  const [day, setDay] = useState<string>("");
  const [pulse, setPulse] = useState(0);

  const service = bases.find((s) => s.id === serviceId)!;
  const chosen = addOns.filter((a) => extras.includes(a.id) && allowed(a.id, service));
  const total = service.price + chosen.reduce((sum, a) => sum + a.price, 0);
  const saved = chosen.reduce((sum, a) => sum + (a.was ? a.was - a.price : 0), 0);

  useEffect(() => {
    const onRitual = (e: Event) => {
      const { service: id } = (e as CustomEvent<RitualDetail>).detail;
      if (!bases.some((s) => s.id === id)) return;
      setServiceId(id);
      setPulse((n) => n + 1);
    };
    window.addEventListener(RITUAL_EVENT, onRitual);
    return () => window.removeEventListener(RITUAL_EVENT, onRitual);
  }, []);

  const toggle = (id: AddOnId) =>
    setExtras((cur) => {
      if (cur.includes(id)) return cur.filter((x) => x !== id);
      // Sauna-with-salt replaces the separate sauna and salt add-ons, and the other way round.
      const clash: AddOnId[] = id === "sauna-salt" ? ["sauna", "halo"] : id === "sauna" || id === "halo" ? ["sauna-salt"] : [];
      return [...cur.filter((x) => !clash.includes(x)), id];
    });

  const dayLabel = days.find((d) => d.day === day);
  const message = useMemo(() => {
    const parts = [`${service.name} (${money(service.price)})`, ...chosen.map((a) => `${a.name} (${money(a.price)})`)];
    return [
      "Hi Melissa! I'd like to book a visit:",
      parts.join(" + "),
      dayLabel ? `Best day: ${dayLabel.day}, ${dayLabel.label}` : "My days are flexible.",
      `Estimated total: $${total}`,
    ].join("\n");
  }, [service, chosen, dayLabel, total]);

  return (
    <div className="ritual reveal">
      <div className="ritual-pick">
        <p className="ritual-step">
          <span>1</span> Choose your main session
        </p>
        <div className="mt-5 space-y-5">
          {baseGroups.map((g) => (
            <fieldset key={g.id}>
              <legend className="ritual-legend">{g.label}</legend>
              <div className="mt-2 flex flex-wrap gap-2">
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
          ))}
        </div>

        <p className="ritual-step mt-9">
          <span>2</span> Add a little extra
        </p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {addOns.map((a) => {
            const ok = allowed(a.id, service);
            const on = ok && extras.includes(a.id);
            return (
              <button key={a.id} type="button" disabled={!ok} aria-pressed={on} onClick={() => toggle(a.id)} className="addon">
                <span className="addon-box" aria-hidden="true">
                  {on && <Check className="size-3.5" strokeWidth={3} />}
                </span>
                <span className="min-w-0 flex-1 text-left">
                  <span className="block font-bold leading-snug">{a.name}</span>
                  <span className="block text-[13px] leading-snug opacity-75">
                    {ok ? a.note : included[service.id]?.includes(a.id) ? "Already included" : "Not with this session"}
                  </span>
                </span>
                <span className="addon-price">
                  {a.was !== undefined && <s className="mr-1 font-normal opacity-60">${a.was}</s>}
                  {money(a.price)}
                </span>
              </button>
            );
          })}
        </div>

        <p className="ritual-step mt-9">
          <span>3</span> Pick a day <span className="ml-1 font-sans text-[14px] text-body">(optional)</span>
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

      <div className="ritual-result">
        <div className="ritual-sticky" aria-live="polite">
          <p className="ritual-step ritual-step-light">
            <Wand2 aria-hidden="true" className="size-5 text-petal" /> Your ritual
          </p>

          <ol key={pulse} className="receipt mt-6">
            <li className="receipt-row receipt-main">
              <span className="min-w-0">
                <span className="block font-display text-[24px] leading-tight text-white">{service.name}</span>
                {service.minutes && (
                  <span className="mt-1 flex items-center gap-1.5 text-[13.5px] text-white/60">
                    <Clock3 aria-hidden="true" className="size-3.5" /> {service.minutes} min
                  </span>
                )}
              </span>
              <span className="receipt-price">${service.price}</span>
            </li>
            {chosen.map((a) => (
              <li key={a.id} className="receipt-row">
                <span className="flex items-center gap-2.5">
                  <Sparkles aria-hidden="true" className="size-4 flex-none text-petal" />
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
              <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-white/55">Estimated total</p>
              {saved > 0 && <p className="mt-1 text-[14px] text-petal">You save ${saved} with the free Bio-Well scan</p>}
            </div>
            <p className="font-display text-[56px] leading-none text-white">${total}</p>
          </div>

          <div className="mt-7 grid gap-3">
            <a href={sms(message)} className="btn btn-rose w-full">
              <MessageCircleHeart aria-hidden="true" className="size-5" /> Text this ritual to Melissa
            </a>
            <button
              type="button"
              onClick={() =>
                requestBooking({ service: service.id, addOns: chosen.map((a) => a.id), day: day || undefined, total })
              }
              className="btn btn-ghost-light w-full"
            >
              Send it as a booking request <ArrowRight aria-hidden="true" className="size-5" />
            </button>
          </div>
          <p className="mt-5 text-[14px] leading-relaxed text-white/60">
            Texting opens your messages app with this ritual written out. Prefer to pay first?{" "}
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
    </div>
  );
}

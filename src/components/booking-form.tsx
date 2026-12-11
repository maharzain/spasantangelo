"use client";

import { ArrowRight, CircleCheck, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { addOns, hours, services, site, sms, type AddOnId, type ServiceId } from "@/lib/site";
import { BOOK_EVENT, type BookDetail } from "./prefill";

const days = [...hours.slice(6), ...hours.slice(0, 6)].filter((h) => h.open !== undefined).map((h) => h.day);

export function BookingForm() {
  const [service, setService] = useState<ServiceId | "">("");
  const [extras, setExtras] = useState<AddOnId[]>([]);
  const [day, setDay] = useState("Any day");
  const [from, setFrom] = useState<number | null>(null);
  const [flash, setFlash] = useState(0);
  const [sent, setSent] = useState<string | null>(null);

  useEffect(() => {
    const onBook = (e: Event) => {
      const d = (e as CustomEvent<BookDetail>).detail;
      setSent(null);
      if (d.service) setService(d.service);
      setExtras(d.addOns ?? []);
      setDay(d.day ?? "Any day");
      setFrom(d.total ?? null);
      setFlash((n) => n + 1);
    };
    window.addEventListener(BOOK_EVENT, onBook);
    return () => window.removeEventListener(BOOK_EVENT, onBook);
  }, []);

  const toggle = (id: AddOnId) => setExtras((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  if (sent) {
    return (
      <div className="form-card flex min-h-[560px] flex-col items-start justify-center" role="status">
        <CircleCheck aria-hidden="true" className="size-12 text-rose" />
        <p className="heading mt-5 text-[44px] text-ink">Thank you, {sent}.</p>
        <p className="mt-3 max-w-[44ch] text-body">
          Melissa will text you back to confirm a time. Breathe, relax, enjoy: the hard part is done.
        </p>
        <p className="mt-6 max-w-[48ch] text-[14px] text-body/85">
          Demo form: nothing was sent. To book today, text{" "}
          <a href={sms()} className="font-semibold text-ink underline underline-offset-4">
            {site.phone.display}
          </a>{" "}
          or email{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-ink underline underline-offset-4">
            {site.email}
          </a>
          .
        </p>
        <button type="button" onClick={() => setSent(null)} className="btn btn-outline mt-7">
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      className="form-card"
      onSubmit={(e) => {
        e.preventDefault();
        const name = String(new FormData(e.currentTarget).get("name") || "").trim().split(" ")[0];
        setSent(name || "friend");
      }}
    >
      <p className="heading text-[34px] leading-tight text-ink sm:text-[38px]">Request your visit</p>
      <p className="mt-2 text-[15.5px] text-body">Two details are enough. Melissa texts you back with a time.</p>

      {from !== null && (
        <p key={flash} className="prefill-note mt-5">
          <Sparkles aria-hidden="true" className="size-4 flex-none" />
          <span>
            Your ritual is filled in below: <strong>${from} estimated</strong>.
          </span>
        </p>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="field-label">
            Name
          </label>
          <input id="name" name="name" className="field" autoComplete="name" required />
        </div>
        <div>
          <label htmlFor="phone" className="field-label">
            Mobile <span className="font-normal text-body">(for texts)</span>
          </label>
          <input id="phone" name="phone" type="tel" className="field" autoComplete="tel" inputMode="tel" required />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="service" className="field-label">
            Treatment
          </label>
          <select
            id="service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value as ServiceId | "")}
            className={`field ${flash ? "chips-flash" : ""}`}
            key={`s${flash}`}
          >
            <option value="">Not sure yet, help me choose</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} (${s.price})
              </option>
            ))}
          </select>
        </div>

        <fieldset className="sm:col-span-2">
          <legend className="field-label">
            Add-ons <span className="font-normal text-body">(optional)</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {addOns.map((a) => (
              <label key={a.id} className="pill-check">
                <input type="checkbox" name="addons" value={a.name} checked={extras.includes(a.id)} onChange={() => toggle(a.id)} />
                <span>{a.name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="sm:col-span-2">
          <legend className="field-label">Best day for you</legend>
          <div className="flex flex-wrap gap-2">
            {[...days, "Any day"].map((d) => (
              <label key={d} className="pill-check">
                <input type="radio" name="day" value={d} checked={day === d} onChange={() => setDay(d)} />
                <span>{d}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="email" className="field-label">
            Email <span className="font-normal text-body">(optional)</span>
          </label>
          <input id="email" name="email" type="email" className="field" autoComplete="email" />
        </div>
        <div>
          <label htmlFor="guests" className="field-label">
            Guests
          </label>
          <select id="guests" name="guests" className="field" defaultValue="Just me">
            {["Just me", "Two of us", "3 to 6 (Spartie)", "More than 6"].map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="field-label">
            Anything Melissa should know? <span className="font-normal text-body">(optional)</span>
          </label>
          <textarea id="message" name="message" rows={3} className="field resize-y" placeholder="Areas of tension, a celebration, a gift…" />
        </div>

        <label className="check-row sm:col-span-2">
          <input type="checkbox" name="consent" required />
          <span>I agree to be contacted by text or email about my visit.</span>
        </label>
      </div>

      <button type="submit" className="btn btn-rose mt-7 w-full">
        Send my request <ArrowRight aria-hidden="true" className="size-5" />
      </button>
      <p className="mt-4 text-center text-[14px] text-body">
        Faster on your phone?{" "}
        <a href={sms("Hi Melissa, I'd like to book a spa visit.")} className="font-semibold text-ink underline underline-offset-4">
          Text {site.phone.display}
        </a>
      </p>
    </form>
  );
}

"use client";

import { ArrowLeft, ArrowRight, CircleCheck, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  addOns,
  hours,
  services,
  site,
  sms,
  type AddOnId,
  type ServiceId,
} from "@/lib/site";
import { BOOK_EVENT, type BookDetail } from "./prefill";

const days = [...hours.slice(6), ...hours.slice(0, 6)]
  .filter((h) => h.open !== undefined)
  .map((h) => h.day);
const guestOptions = [
  "Just me",
  "Two of us",
  "3 to 6 (Spartie)",
  "More than 6",
];

/** Two short steps: the details Melissa needs to text back, then the optional extras. */
export function BookingForm() {
  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<ServiceId | "">("");
  const [extras, setExtras] = useState<AddOnId[]>([]);
  const [day, setDay] = useState("Any day");
  const [guests, setGuests] = useState(guestOptions[0]);
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [from, setFrom] = useState<number | null>(null);
  const [flash, setFlash] = useState(0);
  const [sent, setSent] = useState<string | null>(null);
  const stepOne = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    const onBook = (e: Event) => {
      const d = (e as CustomEvent<BookDetail>).detail;
      setSent(null);
      setStep(1);
      if (d.service) setService(d.service);
      setExtras(d.addOns ?? []);
      setDay(d.day ?? "Any day");
      setFrom(d.total ?? null);
      setFlash((n) => n + 1);
    };
    window.addEventListener(BOOK_EVENT, onBook);
    return () => window.removeEventListener(BOOK_EVENT, onBook);
  }, []);

  // Move focus to the first field of a step, but only after the visitor changed steps themselves.
  useEffect(() => {
    if (!moved.current) return;
    document.getElementById(step === 1 ? "name" : "addon-first")?.focus();
  }, [step]);

  const toggle = (id: AddOnId) =>
    setExtras((cur) =>
      cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id],
    );

  /** Checks name and mobile with the browser's own messages. */
  const stepOneValid = () => {
    const fields =
      stepOne.current?.querySelectorAll<HTMLInputElement>("input[required]") ??
      [];
    for (const f of fields) {
      if (!f.checkValidity()) {
        f.reportValidity();
        return false;
      }
    }
    return true;
  };

  const finish = () => setSent(name.trim().split(" ")[0] || "friend");

  const reset = () => {
    moved.current = false;
    setSent(null);
    setStep(1);
    setName("");
    setPhone("");
    setService("");
    setExtras([]);
    setDay("Any day");
    setGuests(guestOptions[0]);
    setEmail("");
    setNote("");
    setFrom(null);
  };

  if (sent) {
    return (
      <div
        className="form-card flex min-h-[420px] flex-col items-start justify-center"
        role="status"
      >
        <CircleCheck aria-hidden="true" className="size-12 text-rose" />
        <p className="heading mt-5 text-[44px] text-ink">Thank you, {sent}.</p>
        <p className="mt-3 max-w-[44ch] text-body">
          Melissa will text you back to confirm a time. Breathe, relax, enjoy:
          the hard part is done.
        </p>
        <p className="mt-6 max-w-[48ch] text-[14px] text-body/85">
          Demo form: nothing was sent. To book today, text{" "}
          <a
            href={sms()}
            className="font-semibold text-ink underline underline-offset-4"
          >
            {site.phone.display}
          </a>{" "}
          or email{" "}
          <a
            href={`mailto:${site.email}`}
            className="font-semibold text-ink underline underline-offset-4"
          >
            {site.email}
          </a>
          .
        </p>
        <button type="button" onClick={reset} className="btn btn-outline mt-7">
          Send another request
        </button>
      </div>
    );
  }

  const textLink = (
    <p className="mt-4 text-center text-[14px] text-body">
      Faster on your phone?{" "}
      <a
        href={sms("Hi Melissa, I'd like to book a spa visit.")}
        className="font-semibold text-ink underline underline-offset-4"
      >
        Text {site.phone.display}
      </a>
    </p>
  );

  return (
    <form
      className="form-card"
      noValidate={step === 1}
      onSubmit={(e) => {
        e.preventDefault();
        if (step === 1) {
          if (!stepOneValid()) return;
          moved.current = true;
          setStep(2);
          return;
        }
        if (!e.currentTarget.reportValidity()) return;
        finish();
      }}
    >
      <div className="flex items-baseline justify-between gap-4">
        <p className="heading text-[32px] leading-tight text-ink sm:text-[36px]">
          Request your visit
        </p>
        <p
          className="flex-none text-[13px] font-bold uppercase tracking-[0.12em] text-mute"
          aria-live="polite"
        >
          Step {step} of 2
        </p>
      </div>

      {step === 1 ? (
        <div ref={stepOne}>
          <p className="mt-2 text-[15.5px] text-body">
            Two details are enough. Melissa texts you back with a time.
          </p>

          {from !== null && (
            <p key={flash} className="prefill-note mt-5">
              <Sparkles aria-hidden="true" className="size-4 flex-none" />
              <span>
                Your ritual is filled in: <strong>${from} estimated</strong>.
              </span>
            </p>
          )}

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="field-label">
                Name
              </label>
              <input
                id="name"
                name="name"
                className="field"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="phone" className="field-label">
                Mobile{" "}
                <span className="font-normal text-body">(for texts)</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                className="field"
                autoComplete="tel"
                inputMode="tel"
                required
                pattern="[0-9()+\-\s.]{7,}"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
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
          </div>

          <button type="submit" className="btn btn-rose mt-7 w-full">
            Next <ArrowRight aria-hidden="true" className="size-5" />
          </button>
          <p className="mt-3 text-center text-[14px] text-body">
            <button
              type="button"
              onClick={() => {
                if (stepOneValid()) finish();
              }}
              className="font-semibold text-ink underline underline-offset-4"
            >
              Skip and send
            </button>
            <span className="mt-1 block text-[13px] text-mute">
              Sending means Melissa may text or email you about your visit.
            </span>
          </p>
          {textLink}
        </div>
      ) : (
        <div>
          <p className="mt-2 text-[15.5px] text-body">
            All optional. Anything here helps Melissa plan your visit.
          </p>

          <div className="mt-6 grid gap-5">
            <fieldset>
              <legend className="field-label">Add-ons</legend>
              <div className="flex flex-wrap gap-2">
                {addOns.map((a, i) => (
                  <label key={a.id} className="pill-check">
                    <input
                      id={i === 0 ? "addon-first" : undefined}
                      type="checkbox"
                      name="addons"
                      value={a.name}
                      checked={extras.includes(a.id)}
                      onChange={() => toggle(a.id)}
                    />
                    <span>{a.name}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="field-label">Best day for you</legend>
              <div className="flex flex-wrap gap-2">
                {[...days, "Any day"].map((d) => (
                  <label key={d} className="pill-check">
                    <input
                      type="radio"
                      name="day"
                      value={d}
                      checked={day === d}
                      onChange={() => setDay(d)}
                    />
                    <span>{d}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="guests" className="field-label">
                  Guests
                </label>
                <select
                  id="guests"
                  name="guests"
                  className="field"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                >
                  {guestOptions.map((g) => (
                    <option key={g}>{g}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="email" className="field-label">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="field"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="field-label">
                Note for Melissa
              </label>
              <textarea
                id="message"
                name="message"
                rows={2}
                className="field resize-y"
                placeholder="Areas of tension, a celebration, a gift…"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>

            <label className="check-row">
              <input type="checkbox" name="consent" required />
              <span>
                I agree to be contacted by text or email about my visit.
              </span>
            </label>
          </div>

          <button type="submit" className="btn btn-rose mt-7 w-full">
            Send my request <ArrowRight aria-hidden="true" className="size-5" />
          </button>
          <p className="mt-3 text-center">
            <button
              type="button"
              onClick={() => {
                moved.current = true;
                setStep(1);
              }}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink underline underline-offset-4"
            >
              <ArrowLeft aria-hidden="true" className="size-4" /> Back
            </button>
          </p>
          {textLink}
        </div>
      )}
    </form>
  );
}

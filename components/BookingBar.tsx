"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Users } from "lucide-react";
import { site } from "@/content/site";

const iso = (d: Date) => {
  const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return z.toISOString().slice(0, 10);
};
const addDays = (s: string, n: number) => {
  const d = new Date(`${s}T00:00:00`);
  d.setDate(d.getDate() + n);
  return iso(d);
};

const field =
  "peer h-12 w-full cursor-pointer appearance-none rounded-lg border border-line bg-white min-w-0 pl-3 pr-2 text-[14px] sm:pl-10 sm:pr-3 sm:text-[15px] text-night outline-none transition-colors hover:border-stone focus:border-saffron";
const label = "mb-1.5 block font-ui text-[12px] font-semibold uppercase tracking-[0.14em] text-night";

/** Submits the same GET params the original Avada form sent to reserveonline.id. */
export function BookingBar({ className = "" }: { className?: string }) {
  const [today, setToday] = useState("");
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");

  useEffect(() => {
    const t = iso(new Date());
    setToday(t);
    setCheckin(t);
    setCheckout(addDays(t, 1));
  }, []);

  return (
    <form
      action={site.bookingUrl}
      method="get"
      target="_blank"
      aria-label="Check availability"
      className={`grid grid-cols-2 gap-3 rounded-2xl bg-white p-4 shadow-[0_30px_60px_-24px_rgba(33,41,52,0.35)] sm:gap-4 sm:p-6 lg:grid-cols-[1fr_1fr_0.8fr_0.8fr_auto] lg:items-end ${className}`}
    >
      <div>
        <label htmlFor="checkin" className={label}>Check-in</label>
        <div className="relative">
          <CalendarDays aria-hidden className="pointer-events-none absolute left-3 top-1/2 hidden sm:block size-4 -translate-y-1/2 text-saffron-ink" />
          <input
            id="checkin" name="checkin" type="date" required min={today} value={checkin}
            onChange={(e) => {
              setCheckin(e.target.value);
              if (checkout <= e.target.value) setCheckout(addDays(e.target.value, 1));
            }}
            className={field}
          />
        </div>
      </div>
      <div>
        <label htmlFor="checkout" className={label}>Check-out</label>
        <div className="relative">
          <CalendarDays aria-hidden className="pointer-events-none absolute left-3 top-1/2 hidden sm:block size-4 -translate-y-1/2 text-saffron-ink" />
          <input
            id="checkout" name="checkout" type="date" required min={checkin ? addDays(checkin, 1) : today} value={checkout}
            onChange={(e) => setCheckout(e.target.value)}
            className={field}
          />
        </div>
      </div>
      <div>
        <label htmlFor="adult" className={label}>Adults</label>
        <div className="relative">
          <Users aria-hidden className="pointer-events-none absolute left-3 top-1/2 hidden sm:block size-4 -translate-y-1/2 text-saffron-ink" />
          <select id="adult" name="adult" defaultValue="2" className={field}>
            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? "Adult" : "Adults"}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="child" className={label}>Children</label>
        <div className="relative">
          <Users aria-hidden className="pointer-events-none absolute left-3 top-1/2 hidden sm:block size-4 -translate-y-1/2 text-saffron-ink" />
          <select id="child" name="child" defaultValue="0" className={field}>
            {Array.from({ length: 6 }, (_, i) => i).map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? "Child" : "Children"}</option>
            ))}
          </select>
        </div>
      </div>
      <button
        type="submit"
        className="h-12 cursor-pointer rounded-lg bg-saffron px-7 font-ui text-[14px] font-medium uppercase tracking-[0.14em] text-night transition-colors hover:bg-[#ffb81f] col-span-2 lg:col-span-1"
      >
        Check Availability
      </button>
    </form>
  );
}

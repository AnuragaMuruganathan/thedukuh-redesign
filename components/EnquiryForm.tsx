"use client";

import type { FormEvent } from "react";
import { Mail } from "lucide-react";
import { site } from "@/content/site";
import { Whatsapp } from "./BrandIcons";

const field =
  "h-11 w-full rounded-lg border border-line bg-white px-3.5 text-[15px] text-night outline-none transition-colors hover:border-stone focus:border-saffron";
const label = "mb-1.5 block font-ui text-[12px] font-semibold uppercase tracking-[0.14em] text-night";

/**
 * No backend needed: the enquiry is composed into an email (mailto:) or a WhatsApp message,
 * so it reaches the same inboxes the team already uses.
 */
export function EnquiryForm() {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Which of the two submit buttons was pressed (Enter in a field counts as email).
    const via = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value ?? "email";
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const lines = [
      `Name: ${name}`,
      `Email: ${f.get("email")}`,
      f.get("dates") ? `Preferred dates: ${f.get("dates")}` : "",
      `Guests: ${f.get("guests")}`,
      "",
      String(f.get("message") ?? "").trim(),
    ].filter((l, i) => l !== "" || i === 4);
    const body = lines.join("\n");
    if (via === "whatsapp") {
      window.open(`${site.whatsapp}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
    } else {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Enquiry from ${name}`)}&body=${encodeURIComponent(body)}`;
    }
  };

  return (
    <form onSubmit={onSubmit} className="flex-1 rounded-2xl border border-line bg-white p-6 shadow-[0_30px_60px_-36px_rgba(33,41,52,0.45)] sm:p-7">
      <h2 className="text-[1.5rem] font-semibold">Send us an enquiry</h2>

      <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-name" className={label}>Name</label>
          <input id="enq-name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="enq-email" className={label}>Email</label>
          <input id="enq-email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor="enq-dates" className={label}>Preferred dates <span className="font-normal normal-case tracking-normal text-text/60">(optional)</span></label>
          <input id="enq-dates" name="dates" placeholder="e.g. 12–18 March" className={field} />
        </div>
        <div>
          <label htmlFor="enq-guests" className={label}>Guests</label>
          <select id="enq-guests" name="guests" defaultValue="2" className={`${field} cursor-pointer`}>
            {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="enq-message" className={label}>Message</label>
          <textarea id="enq-message" name="message" required rows={4} className={`${field} h-auto py-3 leading-relaxed`} placeholder="Which room or retreat are you interested in?" />
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <button
          type="submit"
          value="email"
          className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-saffron px-6 font-ui text-[14px] font-medium uppercase tracking-[0.14em] text-night transition-colors hover:bg-[#ffb81f]"
        >
          <Mail aria-hidden className="size-[18px]" /> Send by email
        </button>
        <button
          type="submit"
          value="whatsapp"
          className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-night/25 px-6 font-ui text-[14px] font-medium uppercase tracking-[0.14em] text-night transition-colors hover:border-night hover:bg-night hover:text-white"
        >
          <Whatsapp className="size-[18px]" /> Send on WhatsApp
        </button>
      </div>
      <p className="mt-3 text-[13px] text-text/65">Opens your email app or WhatsApp with the message filled in, ready to send.</p>
    </form>
  );
}

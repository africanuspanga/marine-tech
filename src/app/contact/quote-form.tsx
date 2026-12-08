"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, CheckCircle2, PencilLine } from "lucide-react";
import { site, whatsappLink } from "@/content/site";

// Every quote request is delivered on WhatsApp to the company number (site.whatsappNumber).
// Nothing is stored or emailed by the website.

export const SERVICES = [
  "Coal storage & port services (Mtwara)",
  "Clearing & forwarding",
  "Warehousing",
  "Buy commodities",
  "Sell crops to Marine Tech",
  "Consultation",
  "Document copies",
  "Something else",
];

type Errors = Partial<Record<"name" | "service" | "details" | "email", string>>;

const inputClass =
  // 16px text on phones stops iOS Safari from zooming in when a field is focused.
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink placeholder:text-muted/70 transition-colors focus:border-blue focus:outline-none focus:ring-4 focus:ring-blue/10 aria-[invalid=true]:border-red-500";

/** Reads ?service= and ?commodity= so links from other pages pre-fill the form. */
export function QuoteFormFromParams() {
  const params = useSearchParams();
  const service = params.get("service") ?? "";
  const commodity = params.get("commodity") ?? "";
  return (
    <QuoteForm
      defaultService={SERVICES.includes(service) ? service : ""}
      defaultCargo={commodity ? `${commodity}, quantity: ` : ""}
    />
  );
}

export function QuoteForm({ defaultService = "", defaultCargo = "" }: { defaultService?: string; defaultCargo?: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [sentLink, setSentLink] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();

    const next: Errors = {};
    if (!get("name")) next.name = "Please tell us your name.";
    if (!get("service")) next.service = "Choose what you need help with.";
    if (!get("cargo") && !get("message")) next.details = "Tell us a little about the cargo or what you need.";
    if (get("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get("email"))) next.email = "That email address doesn't look right.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0] === "details" ? "cargo" : Object.keys(next)[0];
      e.currentTarget.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }

    const opt = (label: string, k: string) => (get(k) ? `${label}: ${get(k)}` : null);
    const lines = [
      "Hello Marine Tech, I'd like a quote.",
      "",
      `Service: ${get("service")}`,
      opt("Cargo / quantity", "cargo"),
      opt("Port", "port"),
      opt("Timing", "timing"),
      opt("Details", "message"),
      "",
      `Name: ${get("name")}`,
      opt("Company", "company"),
      opt("Country", "country"),
      opt("Email", "email"),
    ].filter((l): l is string => l !== null);

    const link = whatsappLink(lines.join("\n"));
    // Open inside the click so pop-up blockers allow it. ("noopener" would make window.open
    // return null, so cut the opener by hand.) If it is blocked, go there in this tab.
    const win = window.open(link, "_blank");
    if (win) win.opener = null;
    else window.location.href = link;
    setSentLink(link);
  }

  if (sentLink) {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-[var(--radius-card)] bg-white p-8 ring-1 ring-line md:p-10">
        <CheckCircle2 className="size-10 text-[#25a35a]" aria-hidden />
        <h2 className="text-2xl font-semibold">Your request is ready in WhatsApp.</h2>
        <p className="text-[15px] leading-relaxed">
          Press <strong className="text-ink">Send</strong> in WhatsApp to deliver it to our team on {site.phone}. If
          WhatsApp didn&apos;t open, use the button below.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={sentLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2.5 rounded-full bg-ink pl-1.5 pr-5 font-semibold text-white transition-colors hover:bg-ink-2"
          >
            <WhatsAppGlyph /> Open WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSentLink(null)}
            className="inline-flex h-12 items-center gap-2 rounded-full px-5 text-[15px] font-semibold text-ink ring-1 ring-inset ring-line transition-colors hover:bg-mist"
          >
            <PencilLine className="size-4" aria-hidden /> Edit request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col gap-5 rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-line sm:p-6 md:p-8"
    >
      <div>
        <h2 className="text-2xl font-semibold">Request a quote</h2>
        <p className="mt-1.5 text-[15px]">
          Fill this in and it opens WhatsApp with your request ready to send to {site.phone}. Fields marked * are
          required.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Your name *" htmlFor="name" error={errors.name}>
          <input id="name" name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} className={inputClass} />
        </Field>
        <Field label="Company" htmlFor="company">
          <input id="company" name="company" autoComplete="organization" className={inputClass} />
        </Field>
        <Field label="What do you need? *" htmlFor="service" error={errors.service}>
          <select id="service" name="service" required defaultValue={defaultService} aria-invalid={!!errors.service} aria-describedby={errors.service ? "service-error" : undefined} className={`${inputClass} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 fill=%22none%22 stroke=%22%236e7390%22 stroke-width=%222%22><path d=%22M2 4l4 4 4-4%22/></svg>')] bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10`}>
            <option value="" disabled>
              Choose a service
            </option>
            {SERVICES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Country" htmlFor="country">
          <input id="country" name="country" autoComplete="country-name" className={inputClass} />
        </Field>
        <Field label="Cargo or commodity, and quantity *" htmlFor="cargo" error={errors.details} className="md:col-span-2">
          <input id="cargo" name="cargo" defaultValue={defaultCargo} placeholder="e.g. 60,000 t coal, or 2 × 40ft of pigeon peas" aria-invalid={!!errors.details} aria-describedby={errors.details ? "cargo-error" : undefined} className={inputClass} />
        </Field>
        <Field label="Port" htmlFor="port">
          <select id="port" name="port" defaultValue="" className={`${inputClass} appearance-none`}>
            <option value="">Not sure yet</option>
            <option>Mtwara</option>
            <option>Dar es Salaam</option>
            <option>Tanga</option>
            <option>Other</option>
          </select>
        </Field>
        <Field label="Timing" htmlFor="timing">
          <input id="timing" name="timing" placeholder="e.g. vessel due 14 March" className={inputClass} />
        </Field>
        <Field label="Email (optional, for documents)" htmlFor="email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" inputMode="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} className={inputClass} />
        </Field>
        <Field label="Anything else we should know?" htmlFor="message" className="md:col-span-2">
          <textarea id="message" name="message" rows={4} className={`${inputClass} resize-y`} />
        </Field>
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex h-13 items-center justify-center gap-3 rounded-full bg-ink pl-2 pr-6 text-[15px] font-semibold text-white transition-colors hover:bg-ink-2"
        >
          <WhatsAppGlyph />
          Send request on WhatsApp
          <ArrowUpRight className="size-4" aria-hidden />
        </button>
        <p className="text-[13px] text-muted">Goes straight to our team on {site.phone}.</p>
      </div>
    </form>
  );
}

function WhatsAppGlyph() {
  // eslint-disable-next-line @next/next/no-img-element -- small static icon
  return <img src="/brand/whatsapp.png" alt="" width={36} height={36} className="size-9" />;
}

function Field({
  label,
  htmlFor,
  error,
  className = "",
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={htmlFor} className="text-[14px] font-semibold text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} className="text-[13px] font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

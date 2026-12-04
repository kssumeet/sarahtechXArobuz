"use client";
/**
 * Contact form (INTERACTION_SPECIFICATION §8).
 * Visible labels, inline errors tied with aria-describedby, an error summary
 * that receives focus, and a success state that only appears after real delivery.
 */
import { useActionState, useEffect, useRef, useState } from "react";
import { submitEnquiry } from "./actions";
import { budgetOptions, enquiryTypes, marketOptions, serviceOptions, type ContactState } from "./schema";
import { ArrowRight } from "@/components/ui/Icons";

type Defaults = { market?: string; service?: string; industry?: string; enquiry?: string };

const fieldBase =
  "w-full border border-[var(--line-strong)] rounded-[var(--radius-md)] bg-[var(--color-card)] px-4 py-3.5 text-base text-[var(--text)] transition-colors placeholder:text-[var(--text-muted)] hover:border-[var(--text-muted)] focus:border-[var(--signal)] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 aria-[invalid=true]:border-[#b3261e]";

function Field({
  id,
  label,
  error,
  hint,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="flex items-baseline justify-between gap-4 text-[0.9375rem] font-medium">
        {label}
        {optional && <span className="t-label muted">Optional</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="t-small muted -mt-1">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="t-small font-medium text-[#ff8a8a]">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm({ defaults, email, source = "website-contact" }: { defaults: Defaults; email: string | null; source?: string }) {
  const [state, formAction, pending] = useActionState<ContactState, FormData>(submitEnquiry, { status: "idle" });
  const [market, setMarket] = useState(defaults.market ?? "");
  const startedRef = useRef<HTMLInputElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (startedRef.current && !startedRef.current.value) startedRef.current.value = String(Date.now());
    // Website handed over by the homepage "free growth plan" box (kept out of the URL).
    const handed = sessionStorage.getItem("sarahtech-website");
    const field = document.getElementById("website") as HTMLInputElement | null;
    if (handed && field && !field.value) field.value = handed;
    sessionStorage.removeItem("sarahtech-website");
  }, []);
  useEffect(() => {
    if (state.status === "invalid" || state.status === "error" || state.status === "not_configured") summaryRef.current?.focus();
    if (state.status === "sent") successRef.current?.focus();
  }, [state]);

  if (state.status === "sent") {
    return (
      <div className="border-t border-[var(--plasma)] pt-10" role="status">
        <p className="t-label signal-text flex items-center gap-3">
          <span className="node" data-active="true" aria-hidden /> Received
        </p>
        <h2 ref={successRef} tabIndex={-1} className="t-display-m mt-6 outline-none">
          Thank you — your enquiry is with the Sarahtech team.
        </h2>
        <p className="t-body-l muted mt-6 max-w-[48ch]">We’ll reply by email. If it’s urgent, write to us directly.</p>
      </div>
    );
  }

  const values = "values" in state ? state.values : {};
  const errors = state.status === "invalid" ? state.errors : {};
  const v = (k: string, fallback = "") => values[k] ?? fallback;
  const describedBy = (id: string, hint = false) =>
    [hint ? `${id}-hint` : "", errors[id as keyof typeof errors] ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined;
  const budgets = budgetOptions[market || "other"];

  return (
    <form action={formAction} noValidate className="flex flex-col gap-8">
      {(state.status === "invalid" || state.status === "error" || state.status === "not_configured") && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className={`rounded-[var(--radius-md)] border p-5 outline-none ${state.status === "not_configured" ? "border-[var(--line-strong)] bg-[rgb(74_107_255/0.12)]" : "border-[rgb(255_107_107/0.5)] bg-[rgb(255_107_107/0.08)]"}`}
        >
          {state.status === "invalid" && (
            <>
              <p className="font-medium">Please check {Object.keys(errors).length} field{Object.keys(errors).length > 1 ? "s" : ""}:</p>
              <ul className="mt-2 list-disc pl-5">
                {Object.entries(errors).map(([k, msg]) => (
                  <li key={k}>
                    <a href={`#${k}`} className="link-underline">
                      {msg}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
          {state.status === "error" && <p className="font-medium">{state.message}</p>}
          {state.status === "not_configured" && (
            <>
              <p className="font-medium">Your message has not been sent.</p>
              <p className="mt-2 text-[0.9375rem]">
                This form isn’t connected to a delivery service yet (development state).{" "}
                {email ? (
                  <>
                    Please email{" "}
                    <a className="link-underline font-medium" href={`mailto:${email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(values.message ?? "")}`}>
                      {email}
                    </a>{" "}
                    — your message is kept below so you can copy it.
                  </>
                ) : (
                  "Please try again later."
                )}
              </p>
            </>
          )}
        </div>
      )}

      {/* Spam traps */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="fax">Leave this field empty</label>
        <input id="fax" name="fax" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input ref={startedRef} type="hidden" name="started" defaultValue="" />
      <input type="hidden" name="source" value={source} />

      <fieldset className="flex flex-col gap-4">
        <legend className="mb-4 text-[0.9375rem] font-medium">What would you like to discuss?</legend>
        <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-describedby={describedBy("enquiry")}>
          {enquiryTypes.map((t) => (
            <label key={t.value} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-[var(--radius-md)] border border-[var(--line-strong)] bg-[var(--color-card)] px-4 py-3 has-[:checked]:border-[var(--signal)] has-[:checked]:bg-[var(--color-clay-100)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[var(--focus)]">
              <input type="radio" name="enquiry" value={t.value} defaultChecked={v("enquiry", defaults.enquiry ?? "project") === t.value} className="accent-[#b84a21]" id={t.value === "project" ? "enquiry" : undefined} />
              <span>{t.label}</span>
            </label>
          ))}
        </div>
        {errors.enquiry && <p id="enquiry-error" className="t-small font-medium text-[#ff8a8a]">{errors.enquiry}</p>}
      </fieldset>

      <div className="grid gap-8 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name}>
          <input id="name" name="name" autoComplete="name" defaultValue={v("name")} aria-invalid={!!errors.name} aria-describedby={describedBy("name")} className={fieldBase} required />
        </Field>
        <Field id="email" label="Business email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" defaultValue={v("email")} aria-invalid={!!errors.email} aria-describedby={describedBy("email")} className={fieldBase} required />
        </Field>
        <Field id="company" label="Company" error={errors.company}>
          <input id="company" name="company" autoComplete="organization" defaultValue={v("company")} aria-invalid={!!errors.company} aria-describedby={describedBy("company")} className={fieldBase} required />
        </Field>
        <Field id="market" label="Where are you based?" error={errors.market}>
          <select id="market" name="market" value={market} onChange={(e) => setMarket(e.target.value)} aria-invalid={!!errors.market} aria-describedby={describedBy("market")} className={fieldBase} required>
            <option value="" disabled>
              Choose a market
            </option>
            {marketOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>
        <Field id="website" label="Website" optional error={errors.website}>
          <input id="website" name="website" inputMode="url" autoComplete="url" placeholder="example.com" defaultValue={v("website")} aria-invalid={!!errors.website} aria-describedby={describedBy("website")} className={fieldBase} />
        </Field>
        <Field id="service" label="Service of interest" optional>
          <select id="service" name="service" defaultValue={v("service", defaults.service ?? "")} className={fieldBase}>
            <option value="">Not sure / several</option>
            {serviceOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>
        <Field id="budget" label="Project budget" optional>
          <select id="budget" name="budget" defaultValue={v("budget")} className={fieldBase}>
            <option value="">Prefer not to say</option>
            {budgets.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field id="message" label="Tell us about the project" hint="Where are you now, where do you want to be, and by when?" error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={6}
          defaultValue={v("message", defaults.industry ? `Industry: ${defaults.industry}\n\n` : "")}
          aria-invalid={!!errors.message}
          aria-describedby={describedBy("message", true)}
          className={`${fieldBase} resize-y`}
          required
        />
      </Field>

      <div className="flex flex-col items-start gap-4 border-t border-[var(--line)] pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="t-small muted max-w-[44ch]">
          We use your details only to reply to this enquiry.
        </p>
        <button type="submit" className="btn btn-primary" disabled={pending} aria-disabled={pending}>
          <span>{pending ? "Sending…" : "Send enquiry"}</span>
          {pending ? <span className="node animate-pulse" data-active="true" aria-hidden /> : <ArrowRight className="btn-arrow" size={18} />}
        </button>
      </div>
    </form>
  );
}

"use client";

import { FormEvent, useState } from "react";
import { whatsappHref } from "@/lib/content";

type Errors = {
  name?: string;
  phone?: string;
  need?: string;
};

export function EnquiryForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [fallback, setFallback] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const place = String(data.get("place") ?? "").trim();
    const need = String(data.get("need") ?? "").trim();
    const nextErrors: Errors = {};
    if (name.length < 2) nextErrors.name = "Enter your name.";
    if (phone.replace(/\D/g, "").length < 10) nextErrors.phone = "Enter a phone number with at least 10 digits.";
    if (need.length < 4) nextErrors.need = "Tell us what the project needs.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setFallback("");
      return;
    }
    const message = [
      "Hello LUXLAY, I would like guidance on a project.",
      `Name: ${name}`,
      `Phone: ${phone}`,
      place ? `Place: ${place}` : "",
      `Need: ${need}`,
    ]
      .filter(Boolean)
      .join("\n");
    const url = whatsappHref(message);
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    setFallback(opened ? "" : url);
  }

  return (
    <form id="enquiry" onSubmit={onSubmit} noValidate className="scroll-mt-28 space-y-5">
      <Field label="Your name" name="name" autoComplete="name" error={errors.name} />
      <Field label="Phone number" name="phone" autoComplete="tel" inputMode="tel" error={errors.phone} />
      <Field label="Town or district" name="place" autoComplete="address-level2" />
      <label className="block">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-sand">What do you need?</span>
        <textarea
          name="need"
          rows={4}
          className="mt-2 w-full rounded-2xl border border-line bg-field px-4 py-3 text-paper outline-none"
        />
        {errors.need ? (
          <span role="alert" className="mt-2 block text-sm text-sand">
            {errors.need}
          </span>
        ) : null}
      </label>
      <button
        type="submit"
        className="inline-flex min-h-11 items-center justify-center rounded-full bg-sand px-6 text-sm font-semibold text-ink transition-colors hover:bg-paper"
      >
        Send on WhatsApp
      </button>
      <p className="text-sm leading-relaxed text-muted">
        This opens WhatsApp with your message to Dhanish. Shameem is listed below if you prefer to call him.
      </p>
      {fallback ? (
        <p role="status" className="text-sm">
          WhatsApp did not open.{" "}
          <a className="text-sand underline" href={fallback}>
            Continue the chat
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  name,
  error,
  autoComplete,
  inputMode,
}: {
  label: string;
  name: string;
  error?: string;
  autoComplete?: string;
  inputMode?: "tel" | "text";
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-sand">{label}</span>
      <input
        name={name}
        autoComplete={autoComplete}
        inputMode={inputMode}
        className="mt-2 min-h-12 w-full rounded-full border border-line bg-field px-4 text-paper outline-none"
      />
      {error ? (
        <span role="alert" className="mt-2 block text-sm text-sand">
          {error}
        </span>
      ) : null}
    </label>
  );
}

"use client";

import { FormEvent, ReactNode, useState } from "react";
import {
  OCCUPANCY_OPTIONS,
  PROPERTY_CONDITIONS,
  REASONS_FOR_SELLING,
  SITE,
  TIMELINE_OPTIONS,
} from "@/lib/constants";

type LeadFormProps = {
  sourcePage?: string;
  compact?: boolean;
};

type FormState = {
  fullName: string;
  phone: string;
  email: string;
  propertyAddress: string;
  city: string;
  propertyCondition: string;
  occupied: string;
  estimatedMortgageBalance: string;
  reasonForSelling: string;
  timeline: string;
  notes: string;
};

const initialState: FormState = {
  fullName: "",
  phone: "",
  email: "",
  propertyAddress: "",
  city: "",
  propertyCondition: "",
  occupied: "",
  estimatedMortgageBalance: "",
  reasonForSelling: "",
  timeline: "",
  notes: "",
};

export function LeadForm({ sourcePage = "home", compact = false }: LeadFormProps) {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, sourcePage }),
      });

      const data = (await response.json()) as { message?: string; error?: string };

      if (!response.ok) {
        setStatus("error");
        setMessage(data.error ?? "Unable to submit right now. Please try again.");
        return;
      }

      setStatus("success");
      setMessage(
        data.message ??
          "Thank you. Your property details were received and will be reviewed.",
      );
      setForm(initialState);
    } catch {
      setStatus("error");
      setMessage("Unable to submit right now. Please try again.");
    }
  }

  return (
    <div
      id="lead-form"
      className={`lead-form-panel scroll-mt-24 ${compact ? "p-5 sm:p-6" : "p-6 sm:p-8"}`}
    >
      <div className="mb-5">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
          Free property review
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl text-[var(--ink)] sm:text-3xl">
          {SITE.cta}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
          Tell us about the property. Submissions are not binding. Any offer
          depends on property review, title review, and signed agreements.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" htmlFor="fullName" required>
          <input
            id="fullName"
            name="fullName"
            required
            autoComplete="name"
            className="field-input"
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
          />
        </Field>

        <Field label="Phone number" htmlFor="phone" required>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className="field-input"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
          />
        </Field>

        <Field label="Email" htmlFor="email" required className="sm:col-span-2">
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="field-input"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
          />
        </Field>

        <Field
          label="Property address"
          htmlFor="propertyAddress"
          required
          className="sm:col-span-2"
        >
          <input
            id="propertyAddress"
            name="propertyAddress"
            required
            autoComplete="street-address"
            className="field-input"
            value={form.propertyAddress}
            onChange={(e) => updateField("propertyAddress", e.target.value)}
          />
        </Field>

        <Field label="City" htmlFor="city" required>
          <input
            id="city"
            name="city"
            required
            autoComplete="address-level2"
            className="field-input"
            value={form.city}
            onChange={(e) => updateField("city", e.target.value)}
          />
        </Field>

        <Field label="Property condition" htmlFor="propertyCondition" required>
          <select
            id="propertyCondition"
            name="propertyCondition"
            required
            className="field-input"
            value={form.propertyCondition}
            onChange={(e) => updateField("propertyCondition", e.target.value)}
          >
            <option value="">Select condition</option>
            {PROPERTY_CONDITIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Is the property occupied?" htmlFor="occupied" required>
          <select
            id="occupied"
            name="occupied"
            required
            className="field-input"
            value={form.occupied}
            onChange={(e) => updateField("occupied", e.target.value)}
          >
            <option value="">Select occupancy</option>
            {OCCUPANCY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>

        <Field
          label="Estimated mortgage balance"
          htmlFor="estimatedMortgageBalance"
        >
          <input
            id="estimatedMortgageBalance"
            name="estimatedMortgageBalance"
            className="field-input"
            placeholder="Optional"
            value={form.estimatedMortgageBalance}
            onChange={(e) =>
              updateField("estimatedMortgageBalance", e.target.value)
            }
          />
        </Field>

        <Field label="Reason for selling" htmlFor="reasonForSelling" required>
          <select
            id="reasonForSelling"
            name="reasonForSelling"
            required
            className="field-input"
            value={form.reasonForSelling}
            onChange={(e) => updateField("reasonForSelling", e.target.value)}
          >
            <option value="">Select a reason</option>
            {REASONS_FOR_SELLING.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>

        <Field
          label="How soon do you want to sell?"
          htmlFor="timeline"
          required
        >
          <select
            id="timeline"
            name="timeline"
            required
            className="field-input"
            value={form.timeline}
            onChange={(e) => updateField("timeline", e.target.value)}
          >
            <option value="">Select a timeline</option>
            {TIMELINE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Notes" htmlFor="notes" className="sm:col-span-2">
          <textarea
            id="notes"
            name="notes"
            rows={compact ? 3 : 4}
            className="field-input resize-y"
            placeholder="Anything else we should know?"
            value={form.notes}
            onChange={(e) => updateField("notes", e.target.value)}
          />
        </Field>

        <div className="sm:col-span-2">
          <button
            type="submit"
            className="btn-primary w-full sm:w-auto"
            disabled={status === "loading"}
          >
            {status === "loading" ? "Submitting…" : SITE.cta}
          </button>
          <p className="mt-3 text-xs leading-relaxed text-[var(--muted)]">
            By submitting, you agree we may contact you about your property
            review request. See our{" "}
            <a href="/privacy" className="underline underline-offset-2">
              Privacy Policy
            </a>
            .
          </p>
          {message ? (
            <p
              className={`mt-3 text-sm ${
                status === "success" ? "text-[var(--success)]" : "text-[var(--danger)]"
              }`}
              role="status"
            >
              {message}
            </p>
          ) : null}
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  required,
  className = "",
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-medium text-[var(--ink-soft)]">
        {label}
        {required ? <span className="text-[var(--accent)]"> *</span> : null}
      </span>
      {children}
    </label>
  );
}

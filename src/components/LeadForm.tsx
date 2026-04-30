"use client";

import { type ChangeEvent, type FormEvent, useState } from "react";

import { site } from "@/config/site";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  postalCode: "",
  serviceType: site.serviceTypes[0].value,
  message: "",
};

type FormState = typeof initialForm;

type SubmitState = "idle" | "submitting" | "success" | "error";
type FieldErrors = Partial<Record<keyof FormState, string[]>>;

type LeadResponse = {
  error?: string;
  issues?: FieldErrors;
};

export default function LeadForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  function updateField(
    event:
      | ChangeEvent<HTMLInputElement>
      | ChangeEvent<HTMLTextAreaElement>
      | ChangeEvent<HTMLSelectElement>,
  ) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: undefined }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitState("submitting");
    setErrorMessage("");
    setFieldErrors({});

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as LeadResponse;

      if (!response.ok) {
        if (payload.issues) {
          setFieldErrors(payload.issues);
        }

        throw new Error(payload.error ?? "Versturen mislukt.");
      }

      setForm(initialForm);
      setSubmitState("success");
    } catch (error) {
      setSubmitState("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Er ging iets mis. Probeer het opnieuw.",
      );
    }
  }

  function getFieldError(field: keyof FormState) {
    return fieldErrors[field]?.[0];
  }

  function inputClassName(field: keyof FormState) {
    const hasError = Boolean(getFieldError(field));

    return [
      "h-12 rounded-md border bg-white px-4 text-base font-normal text-zinc-950 outline-none transition focus:ring-2",
      hasError
        ? "border-red-500 focus:border-red-600 focus:ring-red-100"
        : "border-zinc-300 focus:border-teal-600 focus:ring-teal-100",
    ].join(" ");
  }

  function renderFieldError(field: keyof FormState) {
    const message = getFieldError(field);

    if (!message) {
      return null;
    }

    return <span className="text-sm font-semibold text-red-700">{message}</span>;
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-zinc-800">
          Naam
          <input
            className={inputClassName("name")}
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={updateField}
            aria-invalid={Boolean(getFieldError("name"))}
            aria-describedby={getFieldError("name") ? "name-error" : undefined}
            required
          />
          <span id="name-error">
            {renderFieldError("name")}
          </span>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-zinc-800">
          Telefoon
          <input
            className={inputClassName("phone")}
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={updateField}
            aria-invalid={Boolean(getFieldError("phone"))}
            aria-describedby={getFieldError("phone") ? "phone-error" : undefined}
            required
          />
          <span id="phone-error">
            {renderFieldError("phone")}
          </span>
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-zinc-800">
          E-mail
          <input
            className={inputClassName("email")}
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={updateField}
            aria-invalid={Boolean(getFieldError("email"))}
            aria-describedby={getFieldError("email") ? "email-error" : undefined}
            required
          />
          <span id="email-error">
            {renderFieldError("email")}
          </span>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-zinc-800">
          Postcode
          <input
            className={`${inputClassName("postalCode")} uppercase`}
            name="postalCode"
            autoComplete="postal-code"
            placeholder="3011 AA"
            value={form.postalCode}
            onChange={updateField}
            aria-invalid={Boolean(getFieldError("postalCode"))}
            aria-describedby={
              getFieldError("postalCode") ? "postalCode-error" : undefined
            }
            required
          />
          <span id="postalCode-error">
            {renderFieldError("postalCode")}
          </span>
        </label>
      </div>

      <label className="grid gap-2 text-sm font-semibold text-zinc-800">
        Waarmee kunnen we helpen?
        <select
          className={inputClassName("serviceType")}
          name="serviceType"
          value={form.serviceType}
          onChange={updateField}
          aria-invalid={Boolean(getFieldError("serviceType"))}
          aria-describedby={
            getFieldError("serviceType") ? "serviceType-error" : undefined
          }
          required
        >
          {site.serviceTypes.map((service) => (
            <option key={service.value} value={service.value}>
              {service.label}
            </option>
          ))}
        </select>
        <span id="serviceType-error">
          {renderFieldError("serviceType")}
        </span>
      </label>

      <label className="grid gap-2 text-sm font-semibold text-zinc-800">
        Bericht
        <textarea
          className={[
            "min-h-32 rounded-md border bg-white px-4 py-3 text-base font-normal text-zinc-950 outline-none transition focus:ring-2",
            getFieldError("message")
              ? "border-red-500 focus:border-red-600 focus:ring-red-100"
              : "border-zinc-300 focus:border-teal-600 focus:ring-teal-100",
          ].join(" ")}
          name="message"
          value={form.message}
          onChange={updateField}
          aria-invalid={Boolean(getFieldError("message"))}
          aria-describedby={
            getFieldError("message") ? "message-error" : undefined
          }
          required
        />
        <span id="message-error">
          {renderFieldError("message")}
        </span>
      </label>

      <button
        className="h-12 rounded-md bg-red-600 px-5 text-base font-bold text-white shadow-sm transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-200 disabled:cursor-not-allowed disabled:bg-zinc-400"
        type="submit"
        disabled={submitState === "submitting"}
      >
        {submitState === "submitting"
          ? "Aanvraag versturen..."
          : "Vraag hulp aan"}
      </button>

      <p className="text-sm text-zinc-600">
        Spoed? Bel direct{" "}
        <a className="font-bold text-zinc-950" href={`tel:${site.phone}`}>
          {site.phone}
        </a>
        . We reageren op formulieren meestal binnen 15 minuten.
      </p>

      {submitState === "success" ? (
        <p className="rounded-md border border-teal-200 bg-teal-50 px-4 py-3 text-sm font-semibold text-teal-900">
          Bedankt, uw aanvraag is ontvangen. We nemen snel contact op.
        </p>
      ) : null}

      {submitState === "error" ? (
        <p className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-900">
          {errorMessage}
        </p>
      ) : null}
    </form>
  );
}

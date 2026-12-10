"use client";

import Link from "next/link";
import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { SubmitButton } from "@/components/ui/Button";
import { Field, FieldError, TextInput } from "@/components/ui/Field";
import { APPLY_CONVERSION_EVENTS, GA_MEASUREMENT_ID } from "@/lib/analytics";
import {
  DEFAULT_SURVEY_STATE,
  EMAIL_MAX_LENGTH,
  NAME_MAX_LENGTH,
  formatPhone,
  surveyRegisterUrl,
  validateEvaluationLead,
  type EvaluationErrors,
} from "@/lib/survey-handoff";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  state: string;
  terms: boolean;
  promotion: boolean;
};

const INITIAL_FORM_STATE: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  state: DEFAULT_SURVEY_STATE,
  terms: false,
  promotion: false,
};

/**
 * Confidential telehealth pre-intake form aligned with the Colorado/Texas
 * survey architecture: validates contact details and hands off via HTTPS
 * redirect to survey.myesatherapist.com/v1?state=Texas. Resets & refreshes
 * cleanly if the user navigates back so no personal data lingers.
 */
export function AssessmentForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const startedRef = useRef(false);
  const submittedAwayRef = useRef(false);
  const [formData, setFormData] = useState<FormState>(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState<EvaluationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const resetFormState = useCallback(() => {
    startedRef.current = false;
    setFormData(INITIAL_FORM_STATE);
    setErrors({});
    setIsSubmitting(false);
    formRef.current?.reset();
  }, []);

  function track(eventName: string) {
    if (!GA_MEASUREMENT_ID || typeof window.gtag !== "function") return;
    window.gtag("event", eventName, {
      event_category: "conversion",
      event_label: "apply_now",
    });
  }

  useEffect(() => {
    const form = formRef.current;
    const onFocus = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      track(APPLY_CONVERSION_EVENTS.formStart);
    };
    form?.addEventListener("focusin", onFocus, { once: true });

    const onPageHide = () => {
      if (submittedAwayRef.current) {
        resetFormState();
      }
    };

    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted || submittedAwayRef.current) {
        submittedAwayRef.current = false;
        resetFormState();
        window.location.reload();
      }
    };

    window.addEventListener("pagehide", onPageHide);
    window.addEventListener("pageshow", onPageShow);

    return () => {
      form?.removeEventListener("focusin", onFocus);
      window.removeEventListener("pagehide", onPageHide);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [resetFormState]);

  function updateField(partial: Partial<FormState>) {
    const next = { ...formData, ...partial };
    setFormData(next);
    if (Object.keys(errors).length === 0) return;
    const validated = validateEvaluationLead(
      {
        firstName: next.firstName,
        lastName: next.lastName,
        email: next.email,
        phone: next.phone,
        stateName: next.state,
      },
      next.terms,
    );
    setErrors((current) => {
      const updated: EvaluationErrors = { ...current };
      let changed = false;
      (Object.keys(partial) as (keyof FormState)[]).forEach((key) => {
        if (key === "promotion") return;
        const errKey = key as keyof EvaluationErrors;
        if (updated[errKey] && !validated[errKey]) {
          delete updated[errKey];
          changed = true;
        }
      });
      return changed ? updated : current;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const lead = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      stateName: formData.state,
    };
    const nextErrors = validateEvaluationLead(lead, formData.terms);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    track(APPLY_CONVERSION_EVENTS.formSubmit);
    submittedAwayRef.current = true;
    setIsSubmitting(true);

    const destination = surveyRegisterUrl({
      firstName: lead.firstName,
      lastName: lead.lastName,
      email: lead.email,
      phone: lead.phone,
      state: lead.stateName,
    });

    resetFormState();
    window.location.assign(destination);
  }

  return (
    <form
      ref={formRef}
      id="assessment-form-inner"
      noValidate
      className="space-y-5 rounded-[20px] border border-brand-200 border-b-[3px] border-b-brand-600 bg-white p-6 shadow-card sm:p-8"
      autoComplete="off"
      onSubmit={handleSubmit}
    >
      <div className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 font-ui text-xs font-semibold text-brand-700">
          Confidential Texas Intake
        </span>
        <h2 className="mt-3 font-heading text-2xl font-bold text-neutral-900">
          Begin Your Online Evaluation
        </h2>
        <p className="mt-1.5 text-sm text-neutral-500">
          Complete your contact details below to proceed directly to the secure telehealth
          questionnaire.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="First name"
          htmlFor="assessment-first-name"
          error={Boolean(errors.firstName)}
          errorMessage={errors.firstName}
        >
          <TextInput
            id="assessment-first-name"
            type="text"
            name="firstName"
            required
            maxLength={NAME_MAX_LENGTH}
            autoComplete="off"
            placeholder="First name"
            error={Boolean(errors.firstName)}
            value={formData.firstName}
            onChange={(e) => updateField({ firstName: e.target.value.slice(0, NAME_MAX_LENGTH) })}
          />
        </Field>

        <Field
          label="Last name"
          htmlFor="assessment-last-name"
          error={Boolean(errors.lastName)}
          errorMessage={errors.lastName}
        >
          <TextInput
            id="assessment-last-name"
            type="text"
            name="lastName"
            required
            maxLength={NAME_MAX_LENGTH}
            autoComplete="off"
            placeholder="Last name"
            error={Boolean(errors.lastName)}
            value={formData.lastName}
            onChange={(e) => updateField({ lastName: e.target.value.slice(0, NAME_MAX_LENGTH) })}
          />
        </Field>
      </div>

      <Field
        label="Email address"
        htmlFor="assessment-email"
        error={Boolean(errors.email)}
        errorMessage={errors.email}
      >
        <TextInput
          id="assessment-email"
          type="email"
          name="email"
          required
          maxLength={EMAIL_MAX_LENGTH}
          autoComplete="off"
          placeholder="you@example.com"
          error={Boolean(errors.email)}
          value={formData.email}
          onChange={(e) => updateField({ email: e.target.value.slice(0, EMAIL_MAX_LENGTH) })}
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Phone number"
          htmlFor="assessment-phone"
          error={Boolean(errors.phone)}
          errorMessage={errors.phone}
        >
          <TextInput
            id="assessment-phone"
            type="tel"
            name="phone"
            required
            inputMode="numeric"
            autoComplete="off"
            placeholder="(555) 123-4567"
            error={Boolean(errors.phone)}
            value={formData.phone}
            onChange={(e) => updateField({ phone: formatPhone(e.target.value) })}
          />
        </Field>

        <Field
          label="State of residence"
          htmlFor="assessment-state"
          error={Boolean(errors.state)}
          errorMessage={errors.state}
        >
          <TextInput
            id="assessment-state"
            type="text"
            name="state"
            required
            autoComplete="off"
            error={Boolean(errors.state)}
            value={formData.state}
            onChange={(e) => updateField({ state: e.target.value })}
          />
        </Field>
      </div>

      <div className="space-y-2.5 pt-1">
        <label className="flex cursor-pointer items-start gap-2.5 text-sm text-neutral-600">
          <input
            type="checkbox"
            checked={formData.terms}
            onChange={(e) => updateField({ terms: e.target.checked })}
            className="mt-1 h-4 w-4 shrink-0 rounded accent-brand-600"
          />
          <span>
            I agree to the{" "}
            <Link href="/terms/" className="font-semibold text-brand-600 hover:underline">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy-policy/" className="font-semibold text-brand-600 hover:underline">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.terms && <FieldError>{errors.terms}</FieldError>}

        <label className="flex cursor-pointer items-start gap-2.5 text-sm text-neutral-500">
          <input
            type="checkbox"
            checked={formData.promotion}
            onChange={(e) => updateField({ promotion: e.target.checked })}
            className="mt-1 h-4 w-4 shrink-0 rounded accent-brand-600"
          />
          <span>
            Send me helpful Texas housing rights guides and annual renewal reminders.
          </span>
        </label>
      </div>

      <SubmitButton disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Redirecting to Survey..." : "Continue to Clinical Survey →"}
      </SubmitButton>

      <p className="text-center text-xs font-medium text-neutral-400">
        HIPAA-Aligned Encrypted Intake · 100% Money-Back Guarantee If Not Approved
      </p>
    </form>
  );
}

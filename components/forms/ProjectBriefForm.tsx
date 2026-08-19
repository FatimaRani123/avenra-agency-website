"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { budgetOptions, serviceOptions, timelineOptions } from "@/data/site";
import { projectBriefSchema, type ProjectBriefInput } from "@/lib/validations/project-brief";

const defaultValues: ProjectBriefInput = {
  name: "",
  email: "",
  company: "",
  service: "",
  budget: "",
  timeline: "",
  message: "",
  website: "",
};

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? <p className="field-error" id={id} role="alert">{message}</p> : null;
}

const visibleFields = ["name", "email", "company", "service", "budget", "timeline", "message"] as const;

type SubmissionError = {
  message?: string;
  fieldErrors?: Partial<Record<(typeof visibleFields)[number], string[] | undefined>>;
};

export function ProjectBriefForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ProjectBriefInput>({
    resolver: zodResolver(projectBriefSchema),
    defaultValues,
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  const onSubmit = async (data: ProjectBriefInput) => {
    if (data.website) return;

    setServerError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await response.json().catch(() => ({}))) as SubmissionError;

      if (!response.ok) {
        visibleFields.forEach((field) => {
          const message = result.fieldErrors?.[field]?.[0];
          if (message) setError(field, { type: "server", message });
        });

        setServerError(result.message ?? "We could not send your brief. Please try again.");
        return;
      }

      reset(defaultValues);
      setIsSubmitted(true);
    } catch {
      setServerError("We could not reach the server. Check your connection and try again.");
    }
  };

  if (isSubmitted) {
    return (
      <div className="form-success" role="status">
        <CheckCircle2 aria-hidden="true" />
        <p>
          <strong>Your brief has landed.</strong>
          <br />
          It is safely stored in the Avenra lead inbox. Our team will be in touch shortly.
        </p>
        <button className="form-reset" type="button" onClick={() => setIsSubmitted(false)}>Send another brief</button>
      </div>
    );
  }

  return (
    <form className="project-form" noValidate onSubmit={handleSubmit(onSubmit)}>
      {serverError ? <p className="form-server-error" role="alert">{serverError}</p> : null}
      <div className="form-grid two-columns">
        <label htmlFor="name">
          Your name
          <input
            aria-describedby={errors.name ? "name-error" : undefined}
            aria-invalid={Boolean(errors.name)}
            autoComplete="name"
            id="name"
            placeholder="Ayesha Khan"
            {...register("name")}
          />
          <FieldError id="name-error" message={errors.name?.message} />
        </label>
        <label htmlFor="email">
          Work email
          <input
            aria-describedby={errors.email ? "email-error" : undefined}
            aria-invalid={Boolean(errors.email)}
            autoComplete="email"
            id="email"
            placeholder="you@company.com"
            type="email"
            {...register("email")}
          />
          <FieldError id="email-error" message={errors.email?.message} />
        </label>
      </div>

      <label htmlFor="company">
        Company or team
        <input
          aria-describedby={errors.company ? "company-error" : undefined}
          aria-invalid={Boolean(errors.company)}
          autoComplete="organization"
          id="company"
          placeholder="Northstar Labs"
          {...register("company")}
        />
        <FieldError id="company-error" message={errors.company?.message} />
      </label>

      <div className="form-grid three-columns">
        <label htmlFor="service">
          What needs to move?
          <select aria-describedby={errors.service ? "service-error" : undefined} aria-invalid={Boolean(errors.service)} id="service" {...register("service")}>
            <option value="">Choose a focus</option>
            {serviceOptions.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <FieldError id="service-error" message={errors.service?.message} />
        </label>
        <label htmlFor="budget">
          Planned investment
          <select aria-describedby={errors.budget ? "budget-error" : undefined} aria-invalid={Boolean(errors.budget)} id="budget" {...register("budget")}>
            <option value="">Choose a range</option>
            {budgetOptions.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <FieldError id="budget-error" message={errors.budget?.message} />
        </label>
        <label htmlFor="timeline">
          Desired timeline
          <select aria-describedby={errors.timeline ? "timeline-error" : undefined} aria-invalid={Boolean(errors.timeline)} id="timeline" {...register("timeline")}>
            <option value="">Choose timing</option>
            {timelineOptions.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <FieldError id="timeline-error" message={errors.timeline?.message} />
        </label>
      </div>

      <label htmlFor="message">
        The outcome you&apos;re after
        <textarea
          aria-describedby={errors.message ? "message-error" : undefined}
          aria-invalid={Boolean(errors.message)}
          id="message"
          placeholder="We need a sharper story and a site that gives our next launch real momentum."
          rows={6}
          {...register("message")}
        />
        <FieldError id="message-error" message={errors.message?.message} />
      </label>

      <input className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" {...register("website")} />

      <div className="form-submit-row">
        <p>Your details stay private and are only used to respond to this enquiry.</p>
        <button className="button button-lime" disabled={isSubmitting} type="submit">
          {isSubmitting ? <><LoaderCircle className="spin" aria-hidden="true" /> Sending brief…</> : <>Send project brief <ArrowUpRight aria-hidden="true" /></>}
        </button>
      </div>
    </form>
  );
}

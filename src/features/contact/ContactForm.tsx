"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import styles from "./ContactForm.module.css";
import { buildMailto } from "./mailto";
import { contactSchema, topics, type ContactMessage } from "./schema";

interface FieldProps {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: ReactNode;
}

function Field({ id, label, optional, error, children }: FieldProps) {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label} {optional && <span className={styles.optional}>(optional)</span>}
      </label>
      {children}
      <FieldError id={id} error={error} />
    </div>
  );
}

function FieldError({ id, error }: { id: string; error?: string }) {
  return error ? (
    <p id={`${id}-error`} className={styles.error}>
      {error}
    </p>
  ) : null;
}

/** Without an email address the form is a preview: it validates but sends nothing. */
export function ContactForm({ email }: { email: string | null }) {
  const [status, setStatus] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactMessage>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", phone: "", business: "", message: "" },
  });

  const onSubmit = (message: ContactMessage) => {
    if (!email) {
      setStatus("Preview only: nothing was sent. Set formEmail in src/data/contact.ts.");
      return;
    }
    setStatus("Your email app should open with the message ready. Press send there to reach us.");
    window.location.assign(buildMailto(email, message));
  };

  const invalid = (id: keyof ContactMessage) => ({
    "aria-invalid": Boolean(errors[id]),
    "aria-describedby": errors[id] ? `${id}-error` : undefined,
  });

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit, () => setStatus(""))} className={styles.form}>
      <fieldset
        className={styles.topics}
        aria-describedby={errors.topic ? "topic-error" : undefined}
      >
        <legend className={styles.label}>What do you need?</legend>
        <div className={styles.options}>
          {topics.map((topic) => (
            <label key={topic} className={styles.option}>
              <input type="radio" value={topic} className={styles.radio} {...register("topic")} />
              {topic}
            </label>
          ))}
        </div>
        <FieldError id="topic" error={errors.topic?.message} />
      </fieldset>
      <Field id="name" label="Your name" error={errors.name?.message}>
        <input
          id="name"
          autoComplete="name"
          className={styles.input}
          {...invalid("name")}
          {...register("name")}
        />
      </Field>
      <Field id="phone" label="Phone / WhatsApp" error={errors.phone?.message}>
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          className={styles.input}
          {...invalid("phone")}
          {...register("phone")}
        />
      </Field>
      <Field id="business" label="Business name" optional error={errors.business?.message}>
        <input
          id="business"
          autoComplete="organization"
          className={styles.input}
          {...invalid("business")}
          {...register("business")}
        />
      </Field>
      <Field id="message" label="Your message" error={errors.message?.message}>
        <textarea
          id="message"
          rows={4}
          className={styles.input}
          {...invalid("message")}
          {...register("message")}
        />
      </Field>
      <button type="submit" className={styles.submit}>
        Write the email <ArrowRight size={18} aria-hidden />
      </button>
      <p role="status" className={styles.status}>
        {status}
      </p>
    </form>
  );
}

import { useState, type FormEvent, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Loader2 } from 'lucide-react';
import type { ContactFormData } from '../types';
import { api } from '../services/mockApi';

type Errors = Partial<Record<keyof ContactFormData, string>>;

const initialData: ContactFormData = { fullName: '', email: '', phone: '', message: '' };

export function ContactForm() {
  const [data, setData] = useState<ContactFormData>(initialData);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const next: Errors = {};
    if (!data.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!/^\S+@\S+\.\S+$/.test(data.email)) next.email = 'Please enter a valid email address.';
    if (!/^[0-9+\-\s]{7,15}$/.test(data.phone)) next.phone = 'Please enter a valid phone number.';
    if (!data.message.trim()) next.message = 'Please enter a message.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await api.submitContactForm(data);
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center gap-3 border border-accent bg-bg-card px-6 py-14 text-center"
      >
        <CheckCircle2 className="h-10 w-10 text-accent" aria-hidden="true" />
        <h3 className="font-heading text-xl font-semibold text-text-primary">Message sent</h3>
        <p className="max-w-sm text-sm text-text-secondary">
          Thanks for reaching out. Our team will get back to you shortly.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <Field label="Full Name" id="fullName" error={errors.fullName}>
        <input
          id="fullName"
          type="text"
          value={data.fullName}
          onChange={(e) => setData({ ...data, fullName: e.target.value })}
          className={inputClass(!!errors.fullName)}
          aria-invalid={!!errors.fullName}
        />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email" id="email" error={errors.email}>
          <input
            id="email"
            type="email"
            value={data.email}
            onChange={(e) => setData({ ...data, email: e.target.value })}
            className={inputClass(!!errors.email)}
            aria-invalid={!!errors.email}
          />
        </Field>
        <Field label="Phone" id="phone" error={errors.phone}>
          <input
            id="phone"
            type="tel"
            value={data.phone}
            onChange={(e) => setData({ ...data, phone: e.target.value })}
            className={inputClass(!!errors.phone)}
            aria-invalid={!!errors.phone}
          />
        </Field>
      </div>
      <Field label="Message" id="message" error={errors.message}>
        <textarea
          id="message"
          rows={5}
          value={data.message}
          onChange={(e) => setData({ ...data, message: e.target.value })}
          className={inputClass(!!errors.message)}
          aria-invalid={!!errors.message}
        />
      </Field>
      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 bg-accent px-6 py-3.5 font-heading text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-accent-hover disabled:opacity-60 sm:w-auto"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {submitting ? 'Sending…' : 'Send Message'}
      </button>
    </form>
  );
}

function Field({
  label,
  id,
  error,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-heading text-xs font-semibold uppercase tracking-wider text-text-secondary">
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1.5 text-xs text-accent">
          {error}
        </p>
      )}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return `w-full border bg-bg-secondary px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none ${
    hasError ? 'border-accent' : 'border-border-strong'
  }`;
}

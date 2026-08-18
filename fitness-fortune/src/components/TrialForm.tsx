import { useState, type FormEvent, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Loader2 } from 'lucide-react';
import type { TrialFormData } from '../types';
import { api } from '../services/mockApi';
import { programs } from '../data/programs';

type Errors = Partial<Record<keyof TrialFormData, string>>;

const initialData: TrialFormData = {
  fullName: '',
  phone: '',
  email: '',
  preferredDate: '',
  preferredTime: '',
  fitnessGoal: '',
  trainingExperience: '',
  preferredProgram: '',
  message: '',
};

const experienceOptions = ['Beginner', 'Some experience', 'Intermediate', 'Advanced'];

export function TrialForm() {
  const [data, setData] = useState<TrialFormData>(initialData);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ referenceId: string } | null>(null);

  const set = (key: keyof TrialFormData, value: string) => setData((d) => ({ ...d, [key]: value }));

  const validate = (): boolean => {
    const next: Errors = {};
    if (!data.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!/^[0-9+\-\s]{7,15}$/.test(data.phone)) next.phone = 'Please enter a valid phone number.';
    if (!/^\S+@\S+\.\S+$/.test(data.email)) next.email = 'Please enter a valid email address.';
    if (!data.preferredDate) next.preferredDate = 'Please choose a preferred date.';
    if (!data.preferredTime) next.preferredTime = 'Please choose a preferred time.';
    if (!data.fitnessGoal.trim()) next.fitnessGoal = 'Please tell us your fitness goal.';
    if (!data.trainingExperience) next.trainingExperience = 'Please select your training experience.';
    if (!data.preferredProgram) next.preferredProgram = 'Please select a preferred program.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const res = await api.submitTrialForm(data);
      setResult({ referenceId: res.referenceId });
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center gap-4 border border-accent bg-bg-card px-6 py-16 text-center"
      >
        <CheckCircle2 className="h-12 w-12 text-accent" aria-hidden="true" />
        <h3 className="font-display text-3xl text-text-primary">Your trial is booked</h3>
        <p className="max-w-md text-sm text-text-secondary">
          We've received your request. A team member will confirm your slot by phone or email shortly.
        </p>
        <p className="font-heading text-xs uppercase tracking-widest text-text-muted">
          Reference: {result.referenceId}
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" id="fullName" error={errors.fullName}>
          <input id="fullName" className={inputClass(!!errors.fullName)} value={data.fullName} onChange={(e) => set('fullName', e.target.value)} />
        </Field>
        <Field label="Phone" id="phone" error={errors.phone}>
          <input id="phone" type="tel" className={inputClass(!!errors.phone)} value={data.phone} onChange={(e) => set('phone', e.target.value)} />
        </Field>
      </div>

      <Field label="Email" id="email" error={errors.email}>
        <input id="email" type="email" className={inputClass(!!errors.email)} value={data.email} onChange={(e) => set('email', e.target.value)} />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Preferred Date" id="preferredDate" error={errors.preferredDate}>
          <input id="preferredDate" type="date" className={inputClass(!!errors.preferredDate)} value={data.preferredDate} onChange={(e) => set('preferredDate', e.target.value)} />
        </Field>
        <Field label="Preferred Time" id="preferredTime" error={errors.preferredTime}>
          <input id="preferredTime" type="time" className={inputClass(!!errors.preferredTime)} value={data.preferredTime} onChange={(e) => set('preferredTime', e.target.value)} />
        </Field>
      </div>

      <Field label="Fitness Goal" id="fitnessGoal" error={errors.fitnessGoal}>
        <input
          id="fitnessGoal"
          placeholder="e.g. Build strength, lose fat, general fitness"
          className={inputClass(!!errors.fitnessGoal)}
          value={data.fitnessGoal}
          onChange={(e) => set('fitnessGoal', e.target.value)}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Training Experience" id="trainingExperience" error={errors.trainingExperience}>
          <select
            id="trainingExperience"
            className={inputClass(!!errors.trainingExperience)}
            value={data.trainingExperience}
            onChange={(e) => set('trainingExperience', e.target.value)}
          >
            <option value="">Select…</option>
            {experienceOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Preferred Program" id="preferredProgram" error={errors.preferredProgram}>
          <select
            id="preferredProgram"
            className={inputClass(!!errors.preferredProgram)}
            value={data.preferredProgram}
            onChange={(e) => set('preferredProgram', e.target.value)}
          >
            <option value="">Select…</option>
            {programs.map((p) => (
              <option key={p.id} value={p.title}>
                {p.title}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Message (optional)" id="message">
        <textarea
          id="message"
          rows={4}
          className={inputClass(false)}
          value={data.message}
          onChange={(e) => set('message', e.target.value)}
        />
      </Field>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 bg-accent px-6 py-4 font-heading text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {submitting ? 'Booking your trial…' : 'Book Free Trial'}
      </button>
    </form>
  );
}

function Field({ label, id, error, children }: { label: string; id: string; error?: string; children: ReactNode }) {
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

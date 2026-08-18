import { useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { icons, type LucideIcon } from 'lucide-react';
import { SEO } from '../components/SEO';
import { CTASection } from '../components/CTASection';
import { LoadingState, ErrorState } from '../components/States';
import { useAsync } from '../hooks/useAsync';
import { api } from '../services/mockApi';
import { Button } from '../components/Button';

export function ProgramDetail() {
  const { slug = '' } = useParams();
  const programQ = useAsync(() => api.getProgramBySlug(slug), [slug]);

  if (programQ.status === 'loading') {
    return (
      <div className="container-page py-32">
        <LoadingState rows={1} className="sm:grid-cols-1" />
      </div>
    );
  }

  if (programQ.status === 'error') {
    return (
      <div className="container-page py-32">
        <ErrorState onRetry={programQ.retry} />
      </div>
    );
  }

  if (programQ.status === 'success' && !programQ.data) {
    return <Navigate to="/programs" replace />;
  }

  const program = programQ.data!;
  const Icon = (icons[program.icon as keyof typeof icons] as LucideIcon) ?? icons.Dumbbell;

  return (
    <>
      <SEO title={program.title} description={program.shortDescription} canonicalPath={`/programs/${program.slug}`} />

      <section className="container-page py-24 md:py-32">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-sm bg-bg-card text-accent">
            <Icon className="h-7 w-7" aria-hidden="true" />
          </div>
          <span className="mb-2 inline-block font-heading text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            Program
          </span>
          <h1 className="font-display text-5xl leading-[0.95] text-text-primary sm:text-6xl">{program.title}</h1>
          <p className="mt-6 text-lg leading-relaxed text-text-secondary">{program.description}</p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          <InfoBlock title="Who It's For" items={program.whoItIsFor} />
          <InfoBlock title="Benefits" items={program.benefits} />
          <InfoBlock title="Training Approach" items={program.trainingApproach} />
        </div>

        <div className="mt-14 flex flex-wrap gap-4">
          <Button to="/free-trial" size="lg">
            Book Free Trial
          </Button>
          <Button to="/trainers" variant="secondary" size="lg">
            Talk To A Trainer
          </Button>
        </div>
      </section>

      <CTASection
        title="Ready To Begin?"
        description={`Start your ${program.title.toLowerCase()} journey with a free trial session at FITNESS FORTUNE.`}
        primaryLabel="Book Free Trial"
        primaryTo="/free-trial"
        secondaryLabel="View All Programs"
        secondaryTo="/programs"
      />
    </>
  );
}

function InfoBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="border border-border bg-bg-card p-6">
      <h2 className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-accent">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="text-sm leading-relaxed text-text-secondary">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

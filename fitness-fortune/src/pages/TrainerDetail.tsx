import { useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Camera, ThumbsUp, Briefcase, BadgeCheck } from 'lucide-react';
import { SEO } from '../components/SEO';
import { CTASection } from '../components/CTASection';
import { LoadingState, ErrorState } from '../components/States';
import { useAsync } from '../hooks/useAsync';
import { api } from '../services/mockApi';
import { Button } from '../components/Button';

export function TrainerDetail() {
  const { slug = '' } = useParams();
  const trainerQ = useAsync(() => api.getTrainerBySlug(slug), [slug]);

  if (trainerQ.status === 'loading') {
    return (
      <div className="container-page py-32">
        <LoadingState rows={1} className="sm:grid-cols-1" />
      </div>
    );
  }

  if (trainerQ.status === 'error') {
    return (
      <div className="container-page py-32">
        <ErrorState message="Trainer profile is currently being updated. Please contact us for trainer availability." onRetry={trainerQ.retry} />
      </div>
    );
  }

  if (trainerQ.status === 'success' && !trainerQ.data) {
    return <Navigate to="/trainers" replace />;
  }

  const trainer = trainerQ.data!;

  return (
    <>
      <SEO title={trainer.name} description={trainer.bio} canonicalPath={`/trainers/${trainer.slug}`} />

      <section className="container-page grid gap-12 py-24 md:grid-cols-[380px_1fr] md:py-32">
        <motion.img
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          src={trainer.image}
          alt={`Portrait of ${trainer.name}`}
          className="aspect-[4/5] w-full object-cover"
        />
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
          <span className="mb-2 inline-block font-heading text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            {trainer.role}
          </span>
          <h1 className="font-display text-5xl leading-[0.95] text-text-primary sm:text-6xl">{trainer.name}</h1>
          <p className="mt-3 text-sm uppercase tracking-wide text-text-secondary">
            {trainer.specializations.join(' · ')} · {trainer.experienceYears}+ years experience
          </p>
          <p className="mt-6 max-w-2xl text-text-secondary leading-relaxed">{trainer.bio}</p>

          <div className="mt-8">
            <h2 className="mb-3 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">
              Certifications
            </h2>
            <ul className="space-y-2">
              {trainer.certifications.map((c) => (
                <li key={c} className="flex items-center gap-2 text-sm text-text-secondary">
                  <BadgeCheck className="h-4 w-4 text-accent" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex gap-4 text-text-secondary">
            {trainer.social?.instagram && <Camera className="h-5 w-5" aria-hidden="true" />}
            {trainer.social?.facebook && <ThumbsUp className="h-5 w-5" aria-hidden="true" />}
            {trainer.social?.linkedin && <Briefcase className="h-5 w-5" aria-hidden="true" />}
          </div>

          <div className="mt-10">
            <Button to="/free-trial" size="lg">
              Book A Session
            </Button>
          </div>
        </motion.div>
      </section>

      <CTASection
        title={`Train With ${trainer.name.split(' ')[0]}`}
        description="Book a free trial session to experience a coached workout firsthand."
        primaryLabel="Book Free Trial"
        primaryTo="/free-trial"
        secondaryLabel="Meet All Trainers"
        secondaryTo="/trainers"
      />
    </>
  );
}

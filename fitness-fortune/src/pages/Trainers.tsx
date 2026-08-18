import { SEO } from '../components/SEO';
import { SectionHeading } from '../components/SectionHeading';
import { TrainerCard } from '../components/TrainerCard';
import { CTASection } from '../components/CTASection';
import { LoadingState, ErrorState, EmptyState } from '../components/States';
import { useAsync } from '../hooks/useAsync';
import { api } from '../services/mockApi';

export function Trainers() {
  const trainersQ = useAsync(api.getTrainers, []);

  return (
    <>
      <SEO
        title="Our Trainers"
        description="Meet the coaching team at FITNESS FORTUNE Saharanpur — experienced trainers specialising in strength, personal training and more."
        canonicalPath="/trainers"
      />

      <section className="container-page py-24 md:py-32">
        <SectionHeading
          eyebrow="Our Team"
          title="Train With Experienced Coaches"
          description="Trainer profiles below use placeholder demo content and are structured to be replaced with verified trainer information."
        />

        <div className="mt-14">
          {trainersQ.status === 'loading' && <LoadingState rows={6} className="sm:grid-cols-2 lg:grid-cols-3" />}
          {trainersQ.status === 'error' && (
            <ErrorState message="Trainers are currently being updated. Please contact us for trainer availability." onRetry={trainersQ.retry} />
          )}
          {trainersQ.status === 'success' && trainersQ.data && trainersQ.data.length === 0 && (
            <EmptyState title="Trainers are currently being updated" description="Please contact us for trainer availability." />
          )}
          {trainersQ.status === 'success' && trainersQ.data && trainersQ.data.length > 0 && (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {trainersQ.data.map((t, i) => (
                <TrainerCard key={t.id} trainer={t} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      <CTASection
        title="Want To Train One-On-One?"
        description="Book a personal training consultation with one of our coaches."
        primaryLabel="Book Free Trial"
        primaryTo="/free-trial"
        secondaryLabel="View Personal Training"
        secondaryTo="/programs/personal-training"
      />
    </>
  );
}

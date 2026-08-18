import { SEO } from '../components/SEO';
import { SectionHeading } from '../components/SectionHeading';
import { ProgramCard } from '../components/ProgramCard';
import { CTASection } from '../components/CTASection';
import { LoadingState, ErrorState, EmptyState } from '../components/States';
import { useAsync } from '../hooks/useAsync';
import { api } from '../services/mockApi';

export function Programs() {
  const programsQ = useAsync(api.getPrograms, []);

  return (
    <>
      <SEO
        title="Training Programs"
        description="Explore FITNESS FORTUNE Saharanpur's training programs — strength training, muscle building, fat loss, personal training and more."
        canonicalPath="/programs"
      />

      <section className="container-page py-24 md:py-32">
        <SectionHeading
          eyebrow="Programs"
          title="Training Programs For Every Goal"
          description="Structured programs designed around real training outcomes — choose the path that matches where you are and where you want to go."
        />

        <div className="mt-14">
          {programsQ.status === 'loading' && <LoadingState rows={9} className="sm:grid-cols-2 lg:grid-cols-3" />}
          {programsQ.status === 'error' && <ErrorState onRetry={programsQ.retry} />}
          {programsQ.status === 'success' && programsQ.data && programsQ.data.length === 0 && (
            <EmptyState title="Programs are currently being updated" description="Please contact us directly for current program availability." />
          )}
          {programsQ.status === 'success' && programsQ.data && programsQ.data.length > 0 && (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {programsQ.data.map((p, i) => (
                <ProgramCard key={p.id} program={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      <CTASection
        title="Not Sure Which Program Fits You?"
        description="Talk to our coaching team and get a recommendation based on your goals and experience."
        primaryLabel="Book Free Trial"
        primaryTo="/free-trial"
        secondaryLabel="Talk To A Trainer"
        secondaryTo="/trainers"
      />
    </>
  );
}

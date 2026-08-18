import { motion } from 'framer-motion';
import { SEO } from '../components/SEO';
import { SectionHeading } from '../components/SectionHeading';
import { CTASection } from '../components/CTASection';
import { LoadingState, ErrorState, EmptyState } from '../components/States';
import { useAsync } from '../hooks/useAsync';
import { api } from '../services/mockApi';

export function Transformations() {
  const transformationsQ = useAsync(api.getTransformations, []);

  return (
    <>
      <SEO
        title="Member Transformations"
        description="Demo transformation showcase for FITNESS FORTUNE Saharanpur. Placeholder content pending real, consented member stories."
        canonicalPath="/transformations"
      />

      <section className="container-page py-24 md:py-32">
        <SectionHeading
          eyebrow="Transformations"
          title="Real Progress, Real Discipline"
          description="The stories below are demo/placeholder content used for design purposes and are not real member results. They will be replaced with actual, consented member transformations."
        />

        <div className="mt-14">
          {transformationsQ.status === 'loading' && <LoadingState rows={3} className="sm:grid-cols-1 lg:grid-cols-1" />}
          {transformationsQ.status === 'error' && <ErrorState onRetry={transformationsQ.retry} />}
          {transformationsQ.status === 'success' && transformationsQ.data && transformationsQ.data.length === 0 && (
            <EmptyState title="Transformations coming soon" description="Real member transformations will be added here once available." />
          )}
          {transformationsQ.status === 'success' && transformationsQ.data && transformationsQ.data.length > 0 && (
            <div className="space-y-6">
              {transformationsQ.data.map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="grid gap-0 border border-border bg-bg-card sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.2fr]"
                >
                  <img src={t.beforeImage} alt={`${t.memberName} before`} className="aspect-[3/4] w-full object-cover" loading="lazy" />
                  <img src={t.afterImage} alt={`${t.memberName} after`} className="aspect-[3/4] w-full object-cover" loading="lazy" />
                  <div className="flex flex-col justify-center p-6">
                    <span className="mb-2 inline-block w-fit rounded-sm border border-border-strong px-2 py-0.5 text-[10px] font-heading uppercase tracking-wider text-text-muted">
                      Demo content
                    </span>
                    <h3 className="font-heading text-xl font-semibold text-text-primary">{t.memberName}</h3>
                    <p className="mt-1 text-xs uppercase tracking-wide text-accent">
                      {t.program} · {t.duration}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary">{t.story}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <CTASection
        title="Your Transformation Starts Here"
        description="Book a free trial session and start building your own progress story."
        primaryLabel="Book Free Trial"
        primaryTo="/free-trial"
      />
    </>
  );
}

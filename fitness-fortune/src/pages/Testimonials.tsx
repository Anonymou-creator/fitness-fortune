import { SEO } from '../components/SEO';
import { SectionHeading } from '../components/SectionHeading';
import { TestimonialCard } from '../components/TestimonialCard';
import { CTASection } from '../components/CTASection';
import { LoadingState, ErrorState, EmptyState } from '../components/States';
import { useAsync } from '../hooks/useAsync';
import { api } from '../services/mockApi';
import { siteConfig } from '../data/siteConfig';
import { Button } from '../components/Button';
import { Star } from 'lucide-react';

export function Testimonials() {
  const testimonialsQ = useAsync(api.getTestimonials, []);

  return (
    <>
      <SEO
        title="Testimonials"
        description="Read member testimonials for FITNESS FORTUNE Saharanpur. Demo reviews shown pending real, verified Google reviews."
        canonicalPath="/testimonials"
      />

      <section className="container-page py-24 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Testimonials"
            title="What Our Members Say"
            description="The reviews below are clearly labelled demo content. Real reviews will be pulled in via the Google Business integration."
          />
          <div className="flex items-center gap-2 border border-border bg-bg-card px-5 py-3">
            <Star className="h-5 w-5 fill-accent text-accent" aria-hidden="true" />
            <span className="font-display text-2xl text-text-primary">{siteConfig.rating.value}</span>
            <span className="text-xs text-text-secondary">on {siteConfig.rating.source}</span>
          </div>
        </div>

        <div className="mt-14">
          {testimonialsQ.status === 'loading' && <LoadingState rows={6} className="sm:grid-cols-2 lg:grid-cols-3" />}
          {testimonialsQ.status === 'error' && <ErrorState onRetry={testimonialsQ.retry} />}
          {testimonialsQ.status === 'success' && testimonialsQ.data && testimonialsQ.data.length === 0 && (
            <EmptyState title="Reviews are currently being updated" description="Please check our Google Business listing for current reviews." />
          )}
          {testimonialsQ.status === 'success' && testimonialsQ.data && testimonialsQ.data.length > 0 && (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {testimonialsQ.data.map((t, i) => (
                <TestimonialCard key={t.id} testimonial={t} index={i} />
              ))}
            </div>
          )}
        </div>

        <div className="mt-10">
          <Button href="https://www.google.com/maps" target="_blank" rel="noreferrer noopener" variant="secondary">
            Read Reviews On Google
          </Button>
        </div>
      </section>

      <CTASection
        title="Experience It Yourself"
        description="Book a free trial session and see why members train at FITNESS FORTUNE."
        primaryLabel="Book Free Trial"
        primaryTo="/free-trial"
      />
    </>
  );
}

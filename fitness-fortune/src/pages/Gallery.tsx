import { SEO } from '../components/SEO';
import { SectionHeading } from '../components/SectionHeading';
import { GalleryGrid } from '../components/GalleryGrid';
import { CTASection } from '../components/CTASection';
import { LoadingState, ErrorState, EmptyState } from '../components/States';
import { useAsync } from '../hooks/useAsync';
import { api } from '../services/mockApi';

export function Gallery() {
  const galleryQ = useAsync(api.getGalleryImages, []);

  return (
    <>
      <SEO
        title="Gallery"
        description="Browse photos of FITNESS FORTUNE Saharanpur — gym, equipment, training sessions, trainers, members and transformations."
        canonicalPath="/gallery"
      />

      <section className="container-page py-24 md:py-32">
        <SectionHeading eyebrow="Gallery" title="A Look Inside FITNESS FORTUNE" description="Images shown are temporary placeholders pending real gym photography." />

        <div className="mt-12">
          {galleryQ.status === 'loading' && <LoadingState rows={8} className="sm:grid-cols-3 lg:grid-cols-4" />}
          {galleryQ.status === 'error' && <ErrorState onRetry={galleryQ.retry} />}
          {galleryQ.status === 'success' && galleryQ.data && galleryQ.data.length === 0 && (
            <EmptyState title="Gallery is currently being updated" description="Please check back soon or contact us for photos of the facility." />
          )}
          {galleryQ.status === 'success' && galleryQ.data && galleryQ.data.length > 0 && (
            <GalleryGrid images={galleryQ.data} />
          )}
        </div>
      </section>

      <CTASection
        title="See It In Person"
        description="Photos only tell half the story. Book a free trial and experience the gym firsthand."
        primaryLabel="Book Free Trial"
        primaryTo="/free-trial"
      />
    </>
  );
}

import { SEO } from '../components/SEO';
import { Button } from '../components/Button';

export function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" description="The page you're looking for doesn't exist." />
      <section className="container-page flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
        <p className="font-display text-[9rem] leading-none text-accent sm:text-[12rem]">404</p>
        <h1 className="mt-2 font-heading text-2xl font-semibold text-text-primary sm:text-3xl">
          This page doesn't exist
        </h1>
        <p className="mt-4 max-w-md text-text-secondary">
          The page you're looking for may have been moved or removed. Let's get you back on track.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button to="/">Back to Home</Button>
          <Button to="/contact" variant="secondary">
            Contact Us
          </Button>
        </div>
      </section>
    </>
  );
}

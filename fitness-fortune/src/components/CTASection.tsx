import { motion } from 'framer-motion';
import { Button } from './Button';
import { images } from '../data/images';

interface CTASectionProps {
  eyebrow?: string;
  title: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
  withImage?: boolean;
}

export function CTASection({
  eyebrow = 'Get Started',
  title,
  description,
  primaryLabel = 'Start Your Journey',
  primaryTo = '/free-trial',
  secondaryLabel,
  secondaryTo,
  withImage = true,
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden bg-bg-secondary">
      {withImage && (
        <div className="absolute inset-0">
          <img src={images.ctaBackground} alt="" className="h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-bg-secondary via-bg-secondary/90 to-bg-secondary/60" />
        </div>
      )}
      <div className="container-page relative z-10 py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="mb-3 inline-block font-heading text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            {eyebrow}
          </span>
          <h2 className="font-display text-4xl leading-[0.95] text-text-primary sm:text-5xl md:text-6xl">
            {title}
          </h2>
          {description && <p className="mt-4 text-base text-text-secondary md:text-lg">{description}</p>}
          <div className="mt-8 flex flex-wrap gap-4">
            <Button to={primaryTo} size="lg">
              {primaryLabel}
            </Button>
            {secondaryLabel && secondaryTo && (
              <Button to={secondaryTo} variant="secondary" size="lg">
                {secondaryLabel}
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

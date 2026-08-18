import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import type { Testimonial } from '../types';

export function TestimonialCard({ testimonial, index = 0 }: { testimonial: Testimonial; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="flex h-full flex-col border border-border bg-bg-card p-6"
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex gap-0.5" aria-label={`${testimonial.rating} out of 5 stars`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className="h-4 w-4"
              fill={i < testimonial.rating ? 'var(--color-accent)' : 'none'}
              stroke={i < testimonial.rating ? 'var(--color-accent)' : 'var(--color-text-muted)'}
              aria-hidden="true"
            />
          ))}
        </div>
        {testimonial.isDemo && (
          <span className="rounded-sm border border-border-strong px-2 py-0.5 text-[10px] font-heading uppercase tracking-wider text-text-muted">
            Demo review
          </span>
        )}
      </div>
      <p className="flex-1 text-sm leading-relaxed text-text-secondary">"{testimonial.quote}"</p>
      <div className="mt-5 border-t border-border pt-4">
        <p className="font-heading text-sm font-semibold text-text-primary">{testimonial.name}</p>
        {testimonial.program && <p className="text-xs text-text-muted">{testimonial.program}</p>}
      </div>
    </motion.div>
  );
}

import { motion } from 'framer-motion';
import { Check, Minus } from 'lucide-react';
import type { MembershipPlan } from '../types';
import { Button } from './Button';
import { cn } from '../utils/cn';

export function MembershipCard({ plan, index = 0 }: { plan: MembershipPlan; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className={cn(
        'relative flex h-full flex-col border bg-bg-card p-7',
        plan.popular ? 'border-accent shadow-[0_0_40px_-12px_rgba(228,33,45,0.35)]' : 'border-border'
      )}
    >
      {plan.popular && (
        <span className="absolute -top-3 left-7 rounded-sm bg-accent px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-wider text-white">
          Most Popular
        </span>
      )}
      <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-text-secondary">
        {plan.name}
      </h3>
      <p className="mt-3 font-display text-4xl text-text-primary">{plan.price}</p>
      <p className="mb-6 text-xs text-text-muted">{plan.priceNote}</p>

      <ul className="mb-8 flex-1 space-y-3">
        {plan.features.map((f) => (
          <li key={f.label} className="flex items-start gap-3 text-sm">
            {f.included ? (
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            ) : (
              <Minus className="mt-0.5 h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
            )}
            <span className={f.included ? 'text-text-primary' : 'text-text-muted'}>{f.label}</span>
          </li>
        ))}
      </ul>

      {plan.addOns && (
        <p className="mb-6 text-xs text-text-muted">{plan.addOns.join(' · ')}</p>
      )}

      <Button to="/free-trial" variant={plan.popular ? 'primary' : 'secondary'} className="w-full">
        Join Now
      </Button>
    </motion.div>
  );
}

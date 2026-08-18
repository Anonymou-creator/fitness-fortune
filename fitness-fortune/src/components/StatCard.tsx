import { motion } from 'framer-motion';
import type { Stat } from '../types';

export function StatCard({ stat, index = 0 }: { stat: Stat; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="relative overflow-hidden border-l-2 border-accent bg-bg-card px-6 py-8"
    >
      <p className="font-display text-4xl leading-none text-text-primary sm:text-5xl">
        {stat.value}
        {stat.suffix && <span className="text-accent">{stat.suffix}</span>}
      </p>
      <p className="mt-3 font-heading text-xs font-medium uppercase tracking-[0.2em] text-text-secondary">
        {stat.label}
      </p>
    </motion.div>
  );
}

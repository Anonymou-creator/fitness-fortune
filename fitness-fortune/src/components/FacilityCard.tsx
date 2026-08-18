import { motion } from 'framer-motion';
import { icons, type LucideIcon } from 'lucide-react';
import type { Facility } from '../types';

export function FacilityCard({ facility, index = 0 }: { facility: Facility; index?: number }) {
  const Icon = (icons[facility.icon as keyof typeof icons] as LucideIcon) ?? icons.LayoutGrid;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group relative overflow-hidden border border-border"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={facility.image}
          alt={facility.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/30 to-transparent" />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5">
        <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-sm bg-accent text-white">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </div>
        <h3 className="font-heading text-base font-semibold text-text-primary">{facility.name}</h3>
        <p className="mt-1 text-xs leading-relaxed text-text-secondary">{facility.description}</p>
      </div>
    </motion.div>
  );
}

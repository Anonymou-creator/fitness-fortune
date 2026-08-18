import { motion } from 'framer-motion';
import { ArrowUpRight, type LucideIcon, icons } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Program } from '../types';

export function ProgramCard({ program, index = 0 }: { program: Program; index?: number }) {
  const Icon = (icons[program.icon as keyof typeof icons] as LucideIcon) ?? icons.Dumbbell;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
    >
      <Link
        to={`/programs/${program.slug}`}
        className="group flex h-full flex-col justify-between border border-border bg-bg-card p-6 transition-colors duration-300 hover:border-accent"
      >
        <div>
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-sm bg-bg-secondary text-accent transition-colors group-hover:bg-accent group-hover:text-white">
            <Icon className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="font-heading text-xl font-semibold text-text-primary">{program.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">{program.shortDescription}</p>
        </div>
        <span className="mt-6 inline-flex items-center gap-1 font-heading text-xs font-semibold uppercase tracking-wider text-accent">
          Explore Program
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </span>
      </Link>
    </motion.div>
  );
}

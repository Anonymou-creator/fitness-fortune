import { motion } from 'framer-motion';
import { Camera, ThumbsUp, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Trainer } from '../types';

export function TrainerCard({ trainer, index = 0 }: { trainer: Trainer; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="group relative overflow-hidden border border-border bg-bg-card"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={trainer.image}
          alt={`Portrait of ${trainer.name}, ${trainer.role} at FITNESS FORTUNE`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-transparent opacity-80" />
        <div className="absolute left-0 right-0 top-3 flex justify-between px-3">
          <span className="rounded-sm bg-bg-primary/70 px-2 py-1 font-heading text-[10px] font-semibold uppercase tracking-wider text-text-secondary backdrop-blur">
            {trainer.experienceYears}+ yrs experience
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-heading text-lg font-semibold text-text-primary">{trainer.name}</h3>
        <p className="text-sm font-medium text-accent">{trainer.role}</p>
        <p className="mt-2 text-xs uppercase tracking-wide text-text-secondary">
          {trainer.specializations.join(' · ')}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex gap-3 text-text-muted">
            {trainer.social?.instagram && <Camera className="h-4 w-4" aria-hidden="true" />}
            {trainer.social?.facebook && <ThumbsUp className="h-4 w-4" aria-hidden="true" />}
            {trainer.social?.linkedin && <Briefcase className="h-4 w-4" aria-hidden="true" />}
          </div>
          <Link
            to={`/trainers/${trainer.slug}`}
            className="font-heading text-xs font-semibold uppercase tracking-wider text-text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
          >
            Book a Session
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

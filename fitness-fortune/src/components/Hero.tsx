import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Button } from './Button';
import { images } from '../data/images';
import { siteConfig } from '../data/siteConfig';

export function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-bg-primary">
      <div className="absolute inset-0">
        <img
          src={images.heroBackground}
          alt=""
          className="h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/70 to-bg-primary/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-primary/60 via-transparent to-transparent" />
      </div>

      <div className="container-page relative z-10 pb-24 pt-40 sm:pb-28">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-5 inline-block font-heading text-xs font-semibold uppercase tracking-[0.3em] text-accent"
        >
          {siteConfig.category} · {siteConfig.location}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-4xl font-display text-6xl leading-[0.92] tracking-wide text-text-primary sm:text-7xl md:text-8xl lg:text-[7.5rem]"
        >
          BUILD YOUR <span className="text-accent">STRONGER</span> SELF.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
        >
          Train with purpose. Build strength. Improve your fitness. Become your best version at{' '}
          {siteConfig.fullName}.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-9 flex flex-wrap gap-4"
        >
          <Button to="/free-trial" size="lg">
            Start Your Journey
          </Button>
          <Button to="/about" variant="secondary" size="lg">
            Explore The Gym
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-6 w-6 text-text-secondary" />
        </motion.div>
      </motion.div>
    </section>
  );
}

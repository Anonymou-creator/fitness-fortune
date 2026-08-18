import { motion } from 'framer-motion';
import { SEO } from '../components/SEO';
import { SectionHeading } from '../components/SectionHeading';
import { StatCard } from '../components/StatCard';
import { CTASection } from '../components/CTASection';
import { LoadingState, ErrorState } from '../components/States';
import { useAsync } from '../hooks/useAsync';
import { api } from '../services/mockApi';
import { images } from '../data/images';
import { siteConfig } from '../data/siteConfig';

const pillars = [
  { title: 'Mission', text: 'To help every member train with structure, consistency and purpose — not guesswork.' },
  { title: 'Vision', text: 'To be Saharanpur\u2019s benchmark for premium, results-focused fitness training.' },
  { title: 'Training Philosophy', text: 'Progress comes from structured programming, correct technique and consistency over time — not shortcuts.' },
];

const standards = [
  'Clean, well-maintained training floor and equipment',
  'Coaching-led approach rather than unsupervised training',
  'Structured program design for every training goal',
  'A facility environment built for focus and discipline',
];

export function About() {
  const statsQ = useAsync(api.getStats, []);

  return (
    <>
      <SEO
        title="About Us"
        description="Learn about FITNESS FORTUNE Saharanpur — our mission, training philosophy and commitment to premium, results-focused fitness."
        canonicalPath="/about"
      />

      <section className="relative flex min-h-[50vh] items-end overflow-hidden">
        <img src={images.aboutStory} alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/60 to-bg-primary/20" />
        <div className="container-page relative z-10 pb-16 pt-32">
          <span className="mb-3 inline-block font-heading text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            About Us
          </span>
          <h1 className="max-w-3xl font-display text-5xl leading-[0.95] text-text-primary sm:text-6xl md:text-7xl">
            THE STORY BEHIND {siteConfig.name}
          </h1>
        </div>
      </section>

      <section className="container-page grid gap-12 py-20 md:grid-cols-2 md:py-28">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <SectionHeading eyebrow="Our Story" title="Built For Members Who Train Seriously" />
          <p className="mt-6 text-text-secondary leading-relaxed">
            {siteConfig.fullName} was built as a {siteConfig.category.toLowerCase()} in {siteConfig.location},
            with a simple goal: give members a facility, coaching team and program structure that matches
            a serious approach to fitness — while remaining approachable for anyone starting out.
          </p>
          <p className="mt-4 text-text-secondary leading-relaxed">
            Full detailed history to be confirmed and added by the gym team.
          </p>
        </motion.div>
        <motion.img
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          src={images.aboutFacility}
          alt="Training floor at FITNESS FORTUNE"
          className="aspect-[4/3] w-full object-cover"
          loading="lazy"
        />
      </section>

      <section className="bg-bg-secondary py-20 md:py-28">
        <div className="container-page grid gap-6 sm:grid-cols-3">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="border border-border bg-bg-card p-7"
            >
              <h3 className="font-display text-2xl text-accent">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">{p.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container-page py-20 md:py-28">
        <SectionHeading eyebrow="Professional Standards" title="What You Can Expect" />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {standards.map((s) => (
            <li key={s} className="flex items-start gap-3 border-l-2 border-accent bg-bg-card px-5 py-4 text-sm text-text-secondary">
              {s}
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-bg-secondary py-20 md:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="By The Numbers" title="Gym Statistics" align="center" className="mx-auto" />
          <div className="mt-12">
            {statsQ.status === 'loading' && <LoadingState rows={4} className="sm:grid-cols-2 lg:grid-cols-4" />}
            {statsQ.status === 'error' && <ErrorState onRetry={statsQ.retry} />}
            {statsQ.status === 'success' && statsQ.data && (
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {statsQ.data.map((s, i) => (
                  <StatCard key={s.id} stat={s} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <CTASection
        title="Come See It For Yourself"
        description="The best way to understand FITNESS FORTUNE is to train here. Book a free trial session."
        primaryLabel="Book Free Trial"
        primaryTo="/free-trial"
        secondaryLabel="Explore Programs"
        secondaryTo="/programs"
      />
    </>
  );
}

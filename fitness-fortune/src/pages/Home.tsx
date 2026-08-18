import { motion } from 'framer-motion';
import { CheckCircle2, ShieldCheck, Target, Users } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Hero } from '../components/Hero';
import { SectionHeading } from '../components/SectionHeading';
import { StatCard } from '../components/StatCard';
import { ProgramCard } from '../components/ProgramCard';
import { TrainerCard } from '../components/TrainerCard';
import { TestimonialCard } from '../components/TestimonialCard';
import { MembershipCard } from '../components/MembershipCard';
import { FacilityCard } from '../components/FacilityCard';
import { FAQAccordion } from '../components/FAQAccordion';
import { CTASection } from '../components/CTASection';
import { Button } from '../components/Button';
import { LoadingState, ErrorState } from '../components/States';
import { useAsync } from '../hooks/useAsync';
import { api } from '../services/mockApi';
import { images } from '../data/images';
import { siteConfig } from '../data/siteConfig';
import { homeFAQs } from '../data/stats';

const whyChooseUs = [
  { icon: Target, title: 'Structured Programs', text: 'Clear, goal-based training programs instead of generic routines.' },
  { icon: Users, title: 'Experienced Coaching', text: 'Trainers who guide form, progression and consistency.' },
  { icon: ShieldCheck, title: 'Premium Standards', text: 'A clean, well-maintained facility built for serious training.' },
  { icon: CheckCircle2, title: 'Real Results Focus', text: 'Programs designed around measurable, honest progress.' },
];

export function Home() {
  const statsQ = useAsync(api.getStats, []);
  const programsQ = useAsync(api.getPrograms, []);
  const trainersQ = useAsync(api.getTrainers, []);
  const testimonialsQ = useAsync(api.getTestimonials, []);
  const membershipQ = useAsync(api.getMembershipPlans, []);
  const facilitiesQ = useAsync(api.getFacilities, []);

  return (
    <>
      <SEO
        title="Premium Gym in Saharanpur"
        description="FITNESS FORTUNE Saharanpur — a premium fitness centre for strength training, personal training and structured fitness programs. Book a free trial today."
        canonicalPath="/"
      />

      <Hero />

      {/* Trust / Statistics */}
      <section className="border-b border-border bg-bg-primary py-16">
        <div className="container-page">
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
      </section>

      {/* About */}
      <section className="container-page grid gap-12 py-20 md:grid-cols-2 md:items-center md:py-28">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="order-2 md:order-1">
          <SectionHeading eyebrow="About Us" title="A Premium Fitness Brand Built On Discipline" />
          <p className="mt-6 text-text-secondary leading-relaxed">
            {siteConfig.fullName} is a {siteConfig.category.toLowerCase()} built around structured training,
            experienced coaching, and a facility that takes fitness seriously — while staying welcoming to
            beginners taking their first step.
          </p>
          <div className="mt-8">
            <Button to="/about" variant="secondary">
              Read Our Story
            </Button>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="order-1 md:order-2">
          <img src={images.aboutStory} alt="Inside FITNESS FORTUNE Saharanpur" className="aspect-[4/3] w-full object-cover" loading="lazy" />
        </motion.div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-bg-secondary py-20 md:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="Why Choose Us" title="Training That Actually Delivers" align="center" className="mx-auto" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="border border-border bg-bg-card p-6 text-center"
              >
                <item.icon className="mx-auto h-8 w-8 text-accent" aria-hidden="true" />
                <h3 className="mt-4 font-heading text-base font-semibold text-text-primary">{item.title}</h3>
                <p className="mt-2 text-sm text-text-secondary">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="container-page py-20 md:py-28">
        <SectionHeading eyebrow="Facilities" title="A Facility Built For Serious Training" />
        <div className="mt-12">
          {facilitiesQ.status === 'loading' && <LoadingState rows={4} className="sm:grid-cols-2 lg:grid-cols-4" />}
          {facilitiesQ.status === 'error' && <ErrorState onRetry={facilitiesQ.retry} />}
          {facilitiesQ.status === 'success' && facilitiesQ.data && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {facilitiesQ.data.slice(0, 4).map((f, i) => (
                <FacilityCard key={f.id} facility={f} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Training Programs */}
      <section className="bg-bg-secondary py-20 md:py-28">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Programs" title="Training Programs For Every Goal" />
            <Button to="/programs" variant="secondary">
              View All Programs
            </Button>
          </div>
          <div className="mt-12">
            {programsQ.status === 'loading' && <LoadingState rows={6} />}
            {programsQ.status === 'error' && <ErrorState onRetry={programsQ.retry} />}
            {programsQ.status === 'success' && programsQ.data && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {programsQ.data.slice(0, 6).map((p, i) => (
                  <ProgramCard key={p.id} program={p} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Personal Training */}
      <section className="container-page grid gap-12 py-20 md:grid-cols-2 md:items-center md:py-28">
        <img src={images.aboutFacility} alt="Personal training session at FITNESS FORTUNE" className="aspect-[4/3] w-full object-cover" loading="lazy" />
        <div>
          <SectionHeading eyebrow="Personal Training" title="One-On-One Coaching Built Around You" />
          <p className="mt-6 text-text-secondary leading-relaxed">
            Get a fully individualised training plan, direct technique correction, and a coach who keeps
            you accountable every session.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button to="/programs/personal-training">Explore Personal Training</Button>
            <Button to="/trainers" variant="secondary">
              Talk To A Trainer
            </Button>
          </div>
        </div>
      </section>

      {/* Trainers Preview */}
      <section className="bg-bg-secondary py-20 md:py-28">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Our Team" title="Train With Experienced Coaches" />
            <Button to="/trainers" variant="secondary">
              Meet All Trainers
            </Button>
          </div>
          <div className="mt-12">
            {trainersQ.status === 'loading' && <LoadingState rows={3} />}
            {trainersQ.status === 'error' && <ErrorState onRetry={trainersQ.retry} />}
            {trainersQ.status === 'success' && trainersQ.data && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {trainersQ.data.slice(0, 3).map((t, i) => (
                  <TrainerCard key={t.id} trainer={t} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container-page py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Testimonials" title="What Our Members Say" />
          <Button to="/testimonials" variant="secondary">
            View All Reviews
          </Button>
        </div>
        <div className="mt-12">
          {testimonialsQ.status === 'loading' && <LoadingState rows={3} />}
          {testimonialsQ.status === 'error' && <ErrorState onRetry={testimonialsQ.retry} />}
          {testimonialsQ.status === 'success' && testimonialsQ.data && (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {testimonialsQ.data.slice(0, 3).map((t, i) => (
                <TestimonialCard key={t.id} testimonial={t} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Membership Preview */}
      <section className="bg-bg-secondary py-20 md:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="Membership" title="Simple, Flexible Membership Plans" align="center" className="mx-auto" />
          <div className="mt-12">
            {membershipQ.status === 'loading' && <LoadingState rows={4} className="sm:grid-cols-2 lg:grid-cols-4" />}
            {membershipQ.status === 'error' && <ErrorState onRetry={membershipQ.retry} />}
            {membershipQ.status === 'success' && membershipQ.data && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {membershipQ.data.map((p, i) => (
                  <MembershipCard key={p.id} plan={p} index={i} />
                ))}
              </div>
            )}
          </div>
          <div className="mt-10 text-center">
            <Button to="/membership" variant="secondary">
              Compare All Plans
            </Button>
          </div>
        </div>
      </section>

      {/* Gallery teaser */}
      <section className="container-page py-20 md:py-28">
        <SectionHeading eyebrow="Gallery" title="A Look Inside FITNESS FORTUNE" />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {images.gallery.slice(0, 8).map((src, i) => (
            <motion.img
              key={src}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              src={src}
              alt="FITNESS FORTUNE gallery preview"
              loading="lazy"
              className="aspect-square w-full object-cover"
            />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button to="/gallery" variant="secondary">
            View Full Gallery
          </Button>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-bg-secondary py-20 md:py-28">
        <div className="container-page max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Common Questions" />
          <div className="mt-10">
            <FAQAccordion items={homeFAQs} />
          </div>
        </div>
      </section>

      {/* Location / Contact CTA */}
      <CTASection
        eyebrow="Visit Us"
        title="Ready To Start Training?"
        description={`Visit us at ${siteConfig.address.full}, or book a free trial session online.`}
        primaryLabel="Book Free Trial"
        primaryTo="/free-trial"
        secondaryLabel="Get Directions"
        secondaryTo="/contact"
      />
    </>
  );
}

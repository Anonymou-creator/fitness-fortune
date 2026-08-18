import { CheckCircle2 } from 'lucide-react';
import { SEO } from '../components/SEO';
import { SectionHeading } from '../components/SectionHeading';
import { TrialForm } from '../components/TrialForm';
import { images } from '../data/images';

const whatToExpect = [
  'A guided walkthrough of the facility and equipment',
  'A short consultation on your goals and experience level',
  'A sample training session with a coach',
  'No obligation to join afterward',
];

export function FreeTrial() {
  return (
    <>
      <SEO
        title="Book A Free Trial"
        description="Book a free trial session at FITNESS FORTUNE Saharanpur. Experience the gym, meet our trainers, and try a session before joining."
        canonicalPath="/free-trial"
      />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={images.trialBackground} alt="" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-primary/95 to-bg-primary" />
        </div>

        <div className="container-page relative z-10 grid gap-12 py-24 md:grid-cols-[1fr_1.1fr] md:py-32">
          <div>
            <SectionHeading
              eyebrow="Free Trial"
              title="Try FITNESS FORTUNE — On Us"
              description="Fill out the form and our team will confirm your free trial slot. No commitment required."
            />

            <ul className="mt-10 space-y-4">
              {whatToExpect.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-text-secondary">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-border bg-bg-card p-6 sm:p-8">
            <TrialForm />
          </div>
        </div>
      </section>
    </>
  );
}

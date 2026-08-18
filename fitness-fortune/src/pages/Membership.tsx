import { SEO } from '../components/SEO';
import { SectionHeading } from '../components/SectionHeading';
import { MembershipCard } from '../components/MembershipCard';
import { FAQAccordion } from '../components/FAQAccordion';
import { CTASection } from '../components/CTASection';
import { LoadingState, ErrorState } from '../components/States';
import { useAsync } from '../hooks/useAsync';
import { api } from '../services/mockApi';
import { membershipFAQs } from '../data/stats';
import { Button } from '../components/Button';

export function Membership() {
  const membershipQ = useAsync(api.getMembershipPlans, []);

  return (
    <>
      <SEO
        title="Membership Plans"
        description="Explore FITNESS FORTUNE Saharanpur membership plans — monthly, quarterly, half-yearly and yearly options with personal training add-ons."
        canonicalPath="/membership"
      />

      <section className="container-page py-24 md:py-32">
        <SectionHeading
          eyebrow="Membership"
          title="Choose The Plan That Fits Your Goals"
          description="All prices shown are placeholders and will be confirmed at enquiry. Structured for real-time pricing once connected to our backend."
        />

        <div className="mt-14">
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

        <div className="mt-10 flex flex-wrap gap-4">
          <Button to="/free-trial">Book Free Consultation</Button>
          <Button to="/contact" variant="secondary">
            Contact Us
          </Button>
        </div>
      </section>

      <section className="bg-bg-secondary py-20 md:py-28">
        <div className="container-page max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Membership Questions" />
          <div className="mt-10">
            <FAQAccordion items={membershipFAQs} />
          </div>
        </div>
      </section>

      <CTASection
        title="Still Deciding?"
        description="Book a free trial session and experience the gym before committing to a plan."
        primaryLabel="Book Free Trial"
        primaryTo="/free-trial"
      />
    </>
  );
}

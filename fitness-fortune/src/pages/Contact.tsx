import { MapPin, Clock, Phone, Mail } from 'lucide-react';
import { SEO } from '../components/SEO';
import { SectionHeading } from '../components/SectionHeading';
import { ContactForm } from '../components/ContactForm';
import { siteConfig } from '../data/siteConfig';

export function Contact() {
  const mapsEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(siteConfig.address.mapsQuery)}&output=embed`;

  return (
    <>
      <SEO
        title="Contact Us"
        description="Get in touch with FITNESS FORTUNE Saharanpur. Visit us, call us, or send a message using the contact form."
        canonicalPath="/contact"
      />

      <section className="container-page py-24 md:py-32">
        <SectionHeading
          eyebrow="Contact"
          title="Get In Touch"
          description="Have a question about programs, membership or trainers? Reach out and our team will get back to you."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <div className="space-y-6">
              <InfoRow icon={MapPin} label="Address" value={siteConfig.address.full} />
              <InfoRow icon={Clock} label="Hours" value={siteConfig.hours.display} />
              <InfoRow icon={Phone} label="Phone" value={siteConfig.contact.phone} />
              <InfoRow icon={Mail} label="Email" value={siteConfig.contact.email} />
            </div>

            <div className="mt-8 aspect-video w-full overflow-hidden border border-border">
              <iframe
                title="FITNESS FORTUNE Saharanpur location map"
                src={mapsEmbedSrc}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="border border-border bg-bg-card p-6 sm:p-8">
            <h2 className="mb-6 font-heading text-lg font-semibold text-text-primary">Send Us A Message</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: typeof MapPin; label: string; value: string }) {
  return (
    <div className="flex gap-4 border-l-2 border-accent bg-bg-card px-5 py-4">
      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
      <div>
        <p className="font-heading text-xs font-semibold uppercase tracking-wider text-text-secondary">{label}</p>
        <p className="mt-1 text-sm text-text-primary">{value}</p>
      </div>
    </div>
  );
}

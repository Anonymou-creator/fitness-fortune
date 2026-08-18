import { Link } from 'react-router-dom';
import { MapPin, Clock, Camera, ThumbsUp, PlayCircle } from 'lucide-react';
import { siteConfig, footerNavGroups } from '../data/siteConfig';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg-secondary">
      <div className="container-page grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <Link to="/" className="font-display text-2xl tracking-wide text-text-primary">
            FITNESS <span className="text-accent">FORTUNE</span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-text-secondary">
            A premium fitness centre in {siteConfig.location} built around strength, discipline and
            measurable progress.
          </p>
          <div className="mt-5 flex gap-4 text-text-secondary">
            <a href="#" aria-label="Instagram" className="hover:text-accent">
              <Camera className="h-5 w-5" aria-hidden="true" />
            </a>
            <a href="#" aria-label="Facebook" className="hover:text-accent">
              <ThumbsUp className="h-5 w-5" aria-hidden="true" />
            </a>
            <a href="#" aria-label="YouTube" className="hover:text-accent">
              <PlayCircle className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-2 text-xs text-text-muted">Social links: placeholder — to be confirmed</p>
        </div>

        {footerNavGroups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-4 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">
              {group.title}
            </h3>
            <ul className="space-y-2.5">
              {group.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-text-secondary hover:text-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="mb-4 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">
            Visit Us
          </h3>
          <div className="flex gap-3 text-sm text-text-secondary">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <span>{siteConfig.address.full}</span>
          </div>
          <div className="mt-4 flex gap-3 text-sm text-text-secondary">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <span>{siteConfig.hours.display}</span>
          </div>
          <p className="mt-4 text-sm text-text-secondary">
            Phone: <span className="text-text-muted">{siteConfig.contact.phone}</span>
          </p>
          <p className="mt-1 text-sm text-text-secondary">
            Email: <span className="text-text-muted">{siteConfig.contact.email}</span>
          </p>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-text-muted sm:flex-row">
          <p>© {year} {siteConfig.fullName}. All rights reserved.</p>
          <div className="flex gap-5">
            <Link to="/privacy-policy" className="hover:text-text-secondary">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-text-secondary">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

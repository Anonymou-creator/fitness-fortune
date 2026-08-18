import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { navLinks, siteConfig } from '../data/siteConfig';
import { Button } from './Button';
import { MobileMenu } from './MobileMenu';
import { AnnouncementBar } from './AnnouncementBar';
import { cn } from '../utils/cn';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50">
        <div className={cn('overflow-hidden transition-all duration-300', scrolled ? 'max-h-0' : 'max-h-9')}>
          <AnnouncementBar />
        </div>
        <header
          className={cn(
            'transition-all duration-300',
            scrolled ? 'bg-bg-primary/90 backdrop-blur border-b border-border' : 'bg-bg-primary/40 backdrop-blur-sm'
          )}
        >
        <div className="container-page flex h-20 items-center justify-between py-4">
          <Link to="/" className="font-display text-2xl tracking-wide text-text-primary">
            FITNESS <span className="text-accent">FORTUNE</span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'font-heading text-xs font-semibold uppercase tracking-wider transition-colors',
                    isActive ? 'text-accent' : 'text-text-secondary hover:text-text-primary'
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button to="/free-trial" size="md">
              Join Now
            </Button>
          </div>

          <button
            onClick={() => setMobileOpen(true)}
            className="text-text-primary lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-7 w-7" aria-hidden="true" />
          </button>
        </div>
        </header>
      </div>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />

      {/* Spacer to offset the fixed header height so page content isn't hidden behind it */}
      <div aria-hidden="true" className={cn('transition-all duration-300', scrolled ? 'h-20' : 'h-[6.75rem]')} />
      <span className="sr-only">{siteConfig.fullName}</span>
    </>
  );
}

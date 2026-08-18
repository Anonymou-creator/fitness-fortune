import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import { navLinks } from '../data/siteConfig';
import { Button } from './Button';
import { cn } from '../utils/cn';

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] bg-black/70 lg:hidden"
          onClick={onClose}
        >
          <motion.nav
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Mobile"
            className="ml-auto flex h-full w-[86%] max-w-sm flex-col bg-bg-secondary p-6"
          >
            <div className="mb-10 flex items-center justify-between">
              <span className="font-display text-xl tracking-wide text-text-primary">
                FITNESS <span className="text-accent">FORTUNE</span>
              </span>
              <button onClick={onClose} aria-label="Close menu" className="text-text-primary">
                <X className="h-7 w-7" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-1 flex-col gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cn(
                      'border-b border-border py-4 font-heading text-lg uppercase tracking-wide',
                      isActive ? 'text-accent' : 'text-text-primary'
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            <Button to="/free-trial" size="lg" className="mt-8 w-full" onClick={onClose}>
              Join Now
            </Button>
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

import { useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { GalleryImage } from '../types';

interface LightboxProps {
  images: GalleryImage[];
  activeIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function Lightbox({ images, activeIndex, onClose, onNavigate }: LightboxProps) {
  const goNext = useCallback(
    () => onNavigate((activeIndex + 1) % images.length),
    [activeIndex, images.length, onNavigate]
  );
  const goPrev = useCallback(
    () => onNavigate((activeIndex - 1 + images.length) % images.length),
    [activeIndex, images.length, onNavigate]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, goNext, goPrev]);

  const image = images[activeIndex];
  if (!image) return null;

  return createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 p-4"
        role="dialog"
        aria-modal="true"
        aria-label="Image gallery viewer"
        onClick={onClose}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full border border-border-strong bg-bg-card p-2 text-text-primary hover:border-accent hover:text-accent"
          aria-label="Close gallery viewer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          className="absolute left-2 z-10 rounded-full border border-border-strong bg-bg-card p-2 text-text-primary hover:border-accent hover:text-accent sm:left-6"
          aria-label="Previous image"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <motion.img
          key={image.id}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
          src={image.src}
          alt={image.alt}
          onClick={(e) => e.stopPropagation()}
          className="max-h-[85vh] max-w-[90vw] rounded-sm object-contain"
        />

        <button
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
          className="absolute right-2 z-10 rounded-full border border-border-strong bg-bg-card p-2 text-text-primary hover:border-accent hover:text-accent sm:right-6"
          aria-label="Next image"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>

        <p className="absolute bottom-6 left-1/2 -translate-x-1/2 font-heading text-xs uppercase tracking-widest text-text-secondary">
          {activeIndex + 1} / {images.length} — {image.category}
        </p>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}

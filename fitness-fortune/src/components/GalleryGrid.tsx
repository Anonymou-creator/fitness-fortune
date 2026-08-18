import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import type { GalleryImage } from '../types';
import { Lightbox } from './Lightbox';
import { cn } from '../utils/cn';

const categories: Array<GalleryImage['category'] | 'All'> = [
  'All',
  'Gym',
  'Equipment',
  'Training',
  'Trainers',
  'Members',
  'Transformations',
];

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (activeCategory === 'All' ? images : images.filter((img) => img.category === activeCategory)),
    [images, activeCategory]
  );

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter gallery by category">
        {categories.map((cat) => (
          <button
            key={cat}
            role="tab"
            aria-selected={activeCategory === cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              'rounded-sm border px-4 py-2 font-heading text-xs font-semibold uppercase tracking-wider transition-colors',
              activeCategory === cat
                ? 'border-accent bg-accent text-white'
                : 'border-border-strong text-text-secondary hover:border-accent hover:text-accent'
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="columns-2 gap-3 sm:columns-3 md:gap-4 lg:columns-4 [&>*]:mb-3 md:[&>*]:mb-4">
        {filtered.map((img, i) => (
          <motion.button
            key={img.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: (i % 8) * 0.05 }}
            onClick={() => setLightboxIndex(i)}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-sm border border-border focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            aria-label={`View ${img.alt}`}
          >
            <img src={img.src} alt={img.alt} loading="lazy" className="w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/40 group-hover:opacity-100">
              <Expand className="h-6 w-6 text-white" aria-hidden="true" />
            </div>
          </motion.button>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-16 text-center text-text-secondary">No images in this category yet.</p>
      )}

      {lightboxIndex !== null && (
        <Lightbox
          images={filtered}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  );
}

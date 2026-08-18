import type { GalleryImage } from '../types';
import { images } from './images';

const categories: GalleryImage['category'][] = ['Gym', 'Equipment', 'Training', 'Trainers', 'Members', 'Transformations'];

export const galleryImages: GalleryImage[] = images.gallery.map((src, i) => ({
  id: `g${i + 1}`,
  category: categories[i % categories.length],
  src,
  alt: `${categories[i % categories.length]} at FITNESS FORTUNE Saharanpur — placeholder image`,
}));

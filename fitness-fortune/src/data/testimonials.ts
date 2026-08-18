import type { Testimonial } from '../types';

// Clearly labelled demo/placeholder testimonials only. isDemo flag drives a
// visible "Demo review" badge in the UI until real Google reviews are wired
// up via the backend.
export const testimonials: Testimonial[] = [
  { id: 'te1', name: 'Demo Reviewer 1', rating: 5, quote: 'Placeholder testimonial text — to be replaced with a real, verified member review.', program: 'Strength Training', isDemo: true },
  { id: 'te2', name: 'Demo Reviewer 2', rating: 5, quote: 'Placeholder testimonial text — to be replaced with a real, verified member review.', program: 'Personal Training', isDemo: true },
  { id: 'te3', name: 'Demo Reviewer 3', rating: 4, quote: 'Placeholder testimonial text — to be replaced with a real, verified member review.', program: 'Fat Loss', isDemo: true },
  { id: 'te4', name: 'Demo Reviewer 4', rating: 5, quote: 'Placeholder testimonial text — to be replaced with a real, verified member review.', program: 'Functional Training', isDemo: true },
  { id: 'te5', name: 'Demo Reviewer 5', rating: 5, quote: 'Placeholder testimonial text — to be replaced with a real, verified member review.', program: 'General Fitness', isDemo: true },
];

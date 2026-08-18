// Shared entity types. These are intentionally shaped to match the future
// backend/database models so the mock service layer can be swapped for
// real API calls without changing any UI component.

export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error';

export interface Program {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  whoItIsFor: string[];
  benefits: string[];
  trainingApproach: string[];
  icon: string; // lucide-react icon name
  featured?: boolean;
}

export interface Trainer {
  id: string;
  slug: string;
  name: string;
  role: string;
  specializations: string[];
  experienceYears: number;
  bio: string;
  certifications: string[];
  image: string;
  social?: {
    instagram?: string;
    facebook?: string;
    linkedin?: string;
  };
  availability?: 'PLACEHOLDER — TO BE CONFIRMED' | string;
}

export interface MembershipFeature {
  label: string;
  included: boolean;
}

export interface MembershipPlan {
  id: string;
  name: string;
  duration: 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Yearly';
  price: string; // placeholder, e.g. "₹X,XXX"
  priceNote: string;
  popular?: boolean;
  features: MembershipFeature[];
  addOns?: string[];
}

export interface Facility {
  id: string;
  name: string;
  description: string;
  image: string;
  icon: string;
}

export interface GalleryImage {
  id: string;
  category: 'Gym' | 'Equipment' | 'Training' | 'Trainers' | 'Members' | 'Transformations';
  src: string;
  alt: string;
}

export interface Transformation {
  id: string;
  memberName: string; // demo data, clearly labelled
  duration: string;
  program: string;
  story: string;
  beforeImage: string;
  afterImage: string;
  isDemo: true;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number; // 1-5
  quote: string;
  program?: string;
  isDemo: true;
}

export interface Stat {
  id: string;
  label: string;
  value: string;
  suffix?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface TrialFormData {
  fullName: string;
  phone: string;
  email: string;
  preferredDate: string;
  preferredTime: string;
  fitnessGoal: string;
  trainingExperience: string;
  preferredProgram: string;
  message: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  message: string;
}

// Real API service layer - connects to Fitness Fortune Backend
//
// All functions make actual HTTP requests to the backend API running on localhost:3001
// This replaces the previous mock service that simulated data locally.

import type {
  Program,
  Trainer,
  MembershipPlan,
  Facility,
  GalleryImage,
  Transformation,
  Testimonial,
  Stat,
  TrialFormData,
  ContactFormData,
} from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  } catch (error) {
    console.error(`Failed to fetch ${url}:`, error);
    throw error;
  }
}

export const api = {
  getPrograms: (): Promise<Program[]> =>
    fetchApi<Program[]>('/programs'),

  getProgramBySlug: (slug: string): Promise<Program | undefined> =>
    fetchApi<Program>(`/programs/${slug}`).catch(() => undefined),

  getTrainers: (): Promise<Trainer[]> =>
    fetchApi<Trainer[]>('/trainers'),

  getTrainerBySlug: (slug: string): Promise<Trainer | undefined> =>
    fetchApi<Trainer>(`/trainers/${slug}`).catch(() => undefined),

  getMembershipPlans: (): Promise<MembershipPlan[]> =>
    fetchApi<MembershipPlan[]>('/memberships'),

  getFacilities: (): Promise<Facility[]> =>
    fetchApi<Facility[]>('/facilities'),

  getGalleryImages: (): Promise<GalleryImage[]> =>
    fetchApi<GalleryImage[]>('/gallery'),

  getTransformations: (): Promise<Transformation[]> =>
    fetchApi<Transformation[]>('/transformations'),

  getTestimonials: (): Promise<Testimonial[]> =>
    fetchApi<Testimonial[]>('/testimonials'),

  getStats: (): Promise<Stat[]> =>
    fetchApi<Stat[]>('/stats'),

  submitTrialForm: (data: TrialFormData): Promise<{ success: true; referenceId: string }> => {
    const payload = {
      name: data.name,
      email: data.email,
      phone: data.phone,
      age: data.age,
      fitnessGoal: data.fitnessGoal,
      experienceLevel: data.experienceLevel,
      preferredSchedule: data.preferredSchedule,
      message: data.message,
    };
    return fetchApi<{ success: true; referenceId: string }>('/trial-form', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  submitContactForm: (data: ContactFormData): Promise<{ success: true }> => {
    return fetchApi<{ success: true }>('/contact-form', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};

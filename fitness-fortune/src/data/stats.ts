import type { Stat, FAQItem } from '../types';
import { siteConfig } from './siteConfig';

// Only verified, non-fabricated statistics. Structured so real-time figures
// (e.g. member count, review count) can be sourced from the backend later.
export const stats: Stat[] = [
  { id: 's1', label: 'Training Programs', value: '10', suffix: '+' },
  { id: 's2', label: 'Opening Hours', value: siteConfig.hours.display },
  { id: 's3', label: 'Public Rating', value: siteConfig.rating.value.toFixed(1), suffix: '★' },
  { id: 's4', label: 'Google Reviews', value: '100', suffix: '+' },
];

export const homeFAQs: FAQItem[] = [
  {
    id: 'f1',
    question: 'Do I need prior gym experience to join?',
    answer: 'No. We offer a dedicated Beginner Program with guided, form-first coaching, so members with no prior experience can start confidently.',
  },
  {
    id: 'f2',
    question: 'Can I try a session before joining a membership?',
    answer: 'Yes — you can book a free trial session through our Free Trial page and experience the gym before committing to a plan.',
  },
  {
    id: 'f3',
    question: 'Do you offer personal training?',
    answer: 'Yes, personal training is available both as a standalone program and as an add-on to select membership plans.',
  },
  {
    id: 'f4',
    question: 'What are your opening hours?',
    answer: `We are open daily from ${siteConfig.hours.display}.`,
  },
  {
    id: 'f5',
    question: 'How do I find current membership pricing?',
    answer: 'Please visit our Membership page or contact us directly — verified current pricing is confirmed at enquiry.',
  },
];

export const membershipFAQs: FAQItem[] = [
  { id: 'mf1', question: 'Can I upgrade my membership later?', answer: 'Yes, memberships can typically be upgraded — please confirm the process with our front desk team.' },
  { id: 'mf2', question: 'Is personal training included in every plan?', answer: 'Personal training is included in select plans and available as an add-on for others. See each plan for details.' },
  { id: 'mf3', question: 'Are there any joining or registration fees?', answer: 'Any additional fees will be confirmed at the time of enquiry — pricing shown here is a placeholder pending confirmation.' },
  { id: 'mf4', question: 'Can I pause or freeze my membership?', answer: 'Membership pause/freeze policies will be confirmed directly with the gym — please contact us for details.' },
];

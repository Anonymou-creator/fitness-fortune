import type { MembershipPlan } from '../types';

// IMPORTANT: prices are clearly marked placeholders (₹X,XXX pattern) and
// must never be presented as real FITNESS FORTUNE pricing. Replace via API.
export const membershipPlans: MembershipPlan[] = [
  {
    id: 'm1',
    name: 'Monthly',
    duration: 'Monthly',
    price: '₹X,XXX',
    priceNote: 'per month · placeholder price',
    features: [
      { label: 'Full gym floor access', included: true },
      { label: 'Locker & changing room access', included: true },
      { label: 'Group session access', included: true },
      { label: 'Personal training sessions', included: false },
      { label: 'Nutrition guidance', included: false },
    ],
  },
  {
    id: 'm2',
    name: 'Quarterly',
    duration: 'Quarterly',
    price: '₹X,XXX',
    priceNote: 'per quarter · placeholder price',
    popular: true,
    features: [
      { label: 'Full gym floor access', included: true },
      { label: 'Locker & changing room access', included: true },
      { label: 'Group session access', included: true },
      { label: '2 personal training sessions', included: true },
      { label: 'Nutrition guidance', included: false },
    ],
    addOns: ['Additional personal training sessions available'],
  },
  {
    id: 'm3',
    name: 'Half-Yearly',
    duration: 'Half-Yearly',
    price: '₹X,XXX',
    priceNote: 'per 6 months · placeholder price',
    features: [
      { label: 'Full gym floor access', included: true },
      { label: 'Locker & changing room access', included: true },
      { label: 'Group session access', included: true },
      { label: '4 personal training sessions', included: true },
      { label: 'Nutrition guidance', included: true },
    ],
    addOns: ['Additional personal training sessions available'],
  },
  {
    id: 'm4',
    name: 'Yearly',
    duration: 'Yearly',
    price: '₹X,XXX',
    priceNote: 'per year · placeholder price',
    features: [
      { label: 'Full gym floor access', included: true },
      { label: 'Locker & changing room access', included: true },
      { label: 'Group session access', included: true },
      { label: 'Unlimited personal training add-on', included: true },
      { label: 'Nutrition guidance', included: true },
    ],
    addOns: ['Priority booking for personal training slots'],
  },
];

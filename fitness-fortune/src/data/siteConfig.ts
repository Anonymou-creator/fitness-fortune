// Verified business information stays here. Anything not verifiable is
// explicitly marked as a placeholder rather than invented, per content rules.

export const siteConfig = {
  name: 'FITNESS FORTUNE',
  location: 'Saharanpur',
  fullName: 'FITNESS FORTUNE Saharanpur',
  tagline: 'BUILD YOUR STRONGER SELF.',
  address: {
    line1: '2/2633, Court Road, Gill Colony',
    line2: 'Saharanpur, Uttar Pradesh 247001, India',
    full: '2/2633, Court Road, Gill Colony, Saharanpur, Uttar Pradesh 247001, India',
    mapsQuery: '2/2633, Court Road, Gill Colony, Saharanpur, Uttar Pradesh 247001, India',
  },
  category: 'Premium Gym / Fitness Centre',
  rating: {
    value: 4.7,
    source: 'Google Maps reviews',
  },
  hours: {
    display: '6:00 AM – 10:30 PM',
    open: '06:00',
    close: '22:30',
    days: 'Open all week',
  },
  contact: {
    phone: 'PLACEHOLDER — TO BE CONFIRMED',
    whatsapp: 'PLACEHOLDER — TO BE CONFIRMED',
    email: 'PLACEHOLDER — TO BE CONFIRMED',
  },
  social: {
    instagram: 'PLACEHOLDER — TO BE CONFIRMED',
    facebook: 'PLACEHOLDER — TO BE CONFIRMED',
    youtube: 'PLACEHOLDER — TO BE CONFIRMED',
  },
} as const;

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Programs', to: '/programs' },
  { label: 'Trainers', to: '/trainers' },
  { label: 'Membership', to: '/membership' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Transformations', to: '/transformations' },
  { label: 'Contact', to: '/contact' },
];

export const footerNavGroups = [
  {
    title: 'Explore',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Programs', to: '/programs' },
      { label: 'Trainers', to: '/trainers' },
      { label: 'Gallery', to: '/gallery' },
      { label: 'Transformations', to: '/transformations' },
      { label: 'Testimonials', to: '/testimonials' },
    ],
  },
  {
    title: 'Membership',
    links: [
      { label: 'Plans & Pricing', to: '/membership' },
      { label: 'Free Trial', to: '/free-trial' },
      { label: 'Personal Training', to: '/programs/personal-training' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
];

import type { Transformation } from '../types';
import { images } from './images';

// Demo data only — NOT real member results. Must be replaced with actual,
// consented member content before launch. isDemo flag drives the UI badge.
export const transformations: Transformation[] = [
  {
    id: 'tr1',
    memberName: 'Demo Member A',
    duration: '4 months (demo timeframe)',
    program: 'Fat Loss',
    story: 'Demo story placeholder — to be replaced with a real, consented member transformation story.',
    beforeImage: images.transformations.before1,
    afterImage: images.transformations.after1,
    isDemo: true,
  },
  {
    id: 'tr2',
    memberName: 'Demo Member B',
    duration: '6 months (demo timeframe)',
    program: 'Muscle Building',
    story: 'Demo story placeholder — to be replaced with a real, consented member transformation story.',
    beforeImage: images.transformations.before2,
    afterImage: images.transformations.after2,
    isDemo: true,
  },
  {
    id: 'tr3',
    memberName: 'Demo Member C',
    duration: '3 months (demo timeframe)',
    program: 'Strength Training',
    story: 'Demo story placeholder — to be replaced with a real, consented member transformation story.',
    beforeImage: images.transformations.before3,
    afterImage: images.transformations.after3,
    isDemo: true,
  },
];

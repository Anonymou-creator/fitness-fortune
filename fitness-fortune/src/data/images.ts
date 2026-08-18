// Central image configuration layer.
//
// All imagery in the app is resolved through this file so that, once real
// FITNESS FORTUNE photography is available, only this file needs to change —
// no component needs to be touched.
//
// Placeholder images are sourced from Picsum Photos (picsum.photos), a free
// placeholder image service, seeded per-key so each placeholder stays stable
// across reloads. Replace each entry with a real, licensed photograph.

const placeholder = (seed: string, w = 1200, h = 800) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const images = {
  heroBackground: placeholder('ff-hero', 1920, 1080),
  aboutStory: placeholder('ff-about-story', 1200, 900),
  aboutFacility: placeholder('ff-about-facility', 1200, 900),
  ctaBackground: placeholder('ff-cta-bg', 1920, 800),
  trialBackground: placeholder('ff-trial-bg', 1600, 1000),

  facilities: {
    strength: placeholder('ff-facility-strength', 900, 700),
    cardio: placeholder('ff-facility-cardio', 900, 700),
    freeWeights: placeholder('ff-facility-freeweights', 900, 700),
    functional: placeholder('ff-facility-functional', 900, 700),
    personalTraining: placeholder('ff-facility-pt', 900, 700),
    changingArea: placeholder('ff-facility-changing', 900, 700),
    reception: placeholder('ff-facility-reception', 900, 700),
    trainingFloor: placeholder('ff-facility-floor', 900, 700),
  },

  trainers: {
    t1: placeholder('ff-trainer-1', 800, 1000),
    t2: placeholder('ff-trainer-2', 800, 1000),
    t3: placeholder('ff-trainer-3', 800, 1000),
    t4: placeholder('ff-trainer-4', 800, 1000),
    t5: placeholder('ff-trainer-5', 800, 1000),
    t6: placeholder('ff-trainer-6', 800, 1000),
  },

  transformations: {
    before1: placeholder('ff-before-1', 700, 900),
    after1: placeholder('ff-after-1', 700, 900),
    before2: placeholder('ff-before-2', 700, 900),
    after2: placeholder('ff-after-2', 700, 900),
    before3: placeholder('ff-before-3', 700, 900),
    after3: placeholder('ff-after-3', 700, 900),
  },

  gallery: Array.from({ length: 18 }, (_, i) => placeholder(`ff-gallery-${i + 1}`, 900, 900)),
};

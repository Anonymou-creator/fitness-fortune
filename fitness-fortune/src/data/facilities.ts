import type { Facility } from '../types';
import { images } from './images';

export const facilities: Facility[] = [
  { id: 'f1', name: 'Strength Equipment', description: 'A dedicated zone for barbell and machine-based strength work.', image: images.facilities.strength, icon: 'Dumbbell' },
  { id: 'f2', name: 'Cardio Zone', description: 'A cardio section for conditioning and endurance training.', image: images.facilities.cardio, icon: 'HeartPulse' },
  { id: 'f3', name: 'Free Weights', description: 'An open free-weights area for compound and accessory lifts.', image: images.facilities.freeWeights, icon: 'Weight' },
  { id: 'f4', name: 'Functional Training', description: 'Space built for movement-based, multi-planar training.', image: images.facilities.functional, icon: 'Move' },
  { id: 'f5', name: 'Personal Training Area', description: 'A focused area for one-on-one coaching sessions.', image: images.facilities.personalTraining, icon: 'UserCheck' },
  { id: 'f6', name: 'Changing Area', description: 'Clean, private changing facilities for members.', image: images.facilities.changingArea, icon: 'DoorOpen' },
  { id: 'f7', name: 'Reception', description: 'A welcoming front-of-house reception and enquiry point.', image: images.facilities.reception, icon: 'Building2' },
  { id: 'f8', name: 'Training Floor', description: 'The main training floor for structured program sessions.', image: images.facilities.trainingFloor, icon: 'LayoutGrid' },
];

import type { Program } from '../types';

export const programs: Program[] = [
  {
    id: 'p1',
    slug: 'strength-training',
    title: 'Strength Training',
    shortDescription: 'Build raw, functional strength with structured progressive overload.',
    description:
      'A structured strength program built around compound barbell and machine movements, progressive overload, and disciplined tracking so your numbers move up consistently, not randomly.',
    whoItIsFor: ['Members who want measurable strength progress', 'Lifters returning after a break', 'Anyone tired of unstructured gym sessions'],
    benefits: ['Progressive, trackable strength gains', 'Improved bone and joint resilience', 'Better posture and movement control', 'A clear weekly training structure'],
    trainingApproach: ['Compound-lift foundation (squat, hinge, push, pull)', 'Progressive overload tracked session to session', 'Form-first coaching before load is added', 'Structured deload and recovery weeks'],
    icon: 'Dumbbell',
    featured: true,
  },
  {
    id: 'p2',
    slug: 'muscle-building',
    title: 'Muscle Building',
    shortDescription: 'Hypertrophy-focused training to add lean, structured muscle.',
    description:
      'A hypertrophy-oriented program combining volume, tempo control, and muscle-group targeting to help you build a more developed, proportionate physique over time.',
    whoItIsFor: ['Members focused on physique development', 'Intermediate lifters plateauing on generic splits', 'Anyone training for aesthetic goals'],
    benefits: ['Structured muscle-group split routines', 'Volume and tempo progression', 'Guidance on training-to-recovery balance'],
    trainingApproach: ['Body-part or push/pull/legs split options', 'Controlled tempo and time-under-tension work', 'Periodic program review and adjustment'],
    icon: 'Flame',
  },
  {
    id: 'p3',
    slug: 'fat-loss',
    title: 'Fat Loss',
    shortDescription: 'Metabolic-focused training designed to support fat loss goals.',
    description:
      'A combination of resistance training and conditioning work designed to help preserve lean muscle while supporting a calorie-deficit lifestyle. Paired with general nutrition guidance, not medical advice.',
    whoItIsFor: ['Members working toward a leaner physique', 'Beginners wanting structured full-body sessions', 'Anyone combining training with a nutrition plan'],
    benefits: ['Full-body resistance and conditioning blend', 'Muscle-preserving approach during a deficit', 'Consistent session structure to build a habit'],
    trainingApproach: ['Full-body resistance circuits', 'Conditioning finishers each session', 'General nutrition and habit guidance (not medical advice)'],
    icon: 'Zap',
  },
  {
    id: 'p4',
    slug: 'weight-management',
    title: 'Weight Management',
    shortDescription: 'Sustainable, long-term training built around consistency.',
    description:
      'A balanced, sustainable training structure for members who want steady, long-term weight management rather than short-term extremes — built around consistency and realistic habits.',
    whoItIsFor: ['Members prioritising long-term consistency', 'Those returning to fitness after time away', 'Anyone who wants a sustainable routine, not a crash plan'],
    benefits: ['Sustainable weekly training rhythm', 'Balanced strength and cardio mix', 'Habit-building approach over quick fixes'],
    trainingApproach: ['Balanced resistance and cardio split', 'Gradual, sustainable progression', 'Regular check-ins on consistency, not just numbers'],
    icon: 'Activity',
  },
  {
    id: 'p5',
    slug: 'functional-training',
    title: 'Functional Training',
    shortDescription: 'Movement-based training that carries over into everyday life.',
    description:
      'Multi-joint, movement-pattern based training that improves balance, coordination, and everyday strength — built for how your body actually moves, not just isolated muscles.',
    whoItIsFor: ['Members wanting real-world strength and mobility', 'Athletes needing movement variety', 'Anyone recovering general fitness after inactivity'],
    benefits: ['Improved balance and coordination', 'Better mobility across major joints', 'Training that supports daily movement, not just the gym'],
    trainingApproach: ['Multi-planar, multi-joint movement patterns', 'Bodyweight, kettlebell and cable-based work', 'Mobility and stability integrated into every session'],
    icon: 'Move',
  },
  {
    id: 'p6',
    slug: 'personal-training',
    title: 'Personal Training',
    shortDescription: 'One-on-one coaching built entirely around your goals.',
    description:
      'Fully individualised, one-on-one coaching with a dedicated trainer — program design, technique correction, and accountability built around your specific goals and schedule.',
    whoItIsFor: ['Members who want individual attention', 'Beginners needing technique-first coaching', 'Anyone chasing a specific, time-bound goal'],
    benefits: ['A fully customised training plan', 'Direct technique correction every session', 'Higher accountability and consistency'],
    trainingApproach: ['1:1 goal-setting and assessment', 'Individually programmed sessions', 'Ongoing plan adjustments based on progress'],
    icon: 'UserCheck',
    featured: true,
  },
  {
    id: 'p7',
    slug: 'beginner-program',
    title: 'Beginner Program',
    shortDescription: 'A confident, guided start for first-time gym members.',
    description:
      'A guided introduction to training for members who are new to the gym — focused on form, confidence, and building a foundation before progressing to more advanced programs.',
    whoItIsFor: ['First-time gym members', 'Anyone nervous about the gym floor', 'Members rebuilding a habit from zero'],
    benefits: ['Judgement-free, guided introduction', 'Form and safety-first coaching', 'A clear on-ramp to other programs'],
    trainingApproach: ['Equipment orientation and safety basics', 'Simple, repeatable full-body routines', 'Gradual introduction of load and complexity'],
    icon: 'Footprints',
  },
  {
    id: 'p8',
    slug: 'advanced-training',
    title: 'Advanced Training',
    shortDescription: 'High-intensity programming for experienced lifters.',
    description:
      'Advanced periodisation and higher-intensity programming for experienced members who have outgrown general routines and want structured progression toward specific performance goals.',
    whoItIsFor: ['Experienced lifters with a training history', 'Members chasing specific strength or physique targets', 'Anyone ready for structured periodisation'],
    benefits: ['Periodised, goal-specific programming', 'Advanced technique refinement', 'Performance-focused progress tracking'],
    trainingApproach: ['Periodised training blocks', 'Higher-intensity and higher-volume phases', 'Regular performance testing and plan revision'],
    icon: 'TrendingUp',
  },
  {
    id: 'p9',
    slug: 'general-fitness',
    title: 'General Fitness',
    shortDescription: 'Balanced, well-rounded training for overall health.',
    description:
      'A well-rounded training structure that blends strength, cardio, and mobility for members whose goal is simply to stay fit, active, and consistent — without chasing a single specific outcome.',
    whoItIsFor: ['Members with general health and fitness goals', 'Anyone wanting variety over specialisation', 'Members who train for wellbeing, not competition'],
    benefits: ['Well-rounded weekly training mix', 'Improved overall fitness and energy', 'Flexible, sustainable structure'],
    trainingApproach: ['Rotating strength, cardio and mobility sessions', 'Flexible session structure week to week', 'Focus on consistency over intensity'],
    icon: 'HeartPulse',
  },
];

/**
 * Canonical exercise taxonomy, muscle groups, equipment categories,
 * tracking types, and beginner glossary for IronGuide.
 */

export const CATEGORIES = [
  { id: 'free_weights', label: 'Free Weights', shortLabel: 'Free Wt', icon: 'dumbbell' },
  { id: 'machines', label: 'Machines', shortLabel: 'Machine', icon: 'cog' },
  { id: 'cables', label: 'Cables', shortLabel: 'Cable', icon: 'cable' },
  { id: 'bodyweight', label: 'Bodyweight', shortLabel: 'Bodywt', icon: 'user' },
  { id: 'cardio', label: 'Cardio', shortLabel: 'Cardio', icon: 'heart' },
  { id: 'stretching', label: 'Stretching & Mobility', shortLabel: 'Stretch', icon: 'stretch' },
];

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

export const MUSCLES = [
  { id: 'chest', label: 'Chest', region: 'upper_push' },
  { id: 'front_delts', label: 'Front Shoulders', region: 'upper_push' },
  { id: 'side_delts', label: 'Side Shoulders', region: 'upper_push' },
  { id: 'rear_delts', label: 'Rear Shoulders', region: 'upper_pull' },
  { id: 'triceps', label: 'Triceps', region: 'upper_push' },
  { id: 'lats', label: 'Lats', region: 'upper_pull' },
  { id: 'upper_back', label: 'Upper Back', region: 'upper_pull' },
  { id: 'traps', label: 'Traps', region: 'upper_pull' },
  { id: 'lower_back', label: 'Lower Back', region: 'core' },
  { id: 'biceps', label: 'Biceps', region: 'upper_pull' },
  { id: 'forearms', label: 'Forearms', region: 'upper_pull' },
  { id: 'quads', label: 'Quads', region: 'lower' },
  { id: 'hamstrings', label: 'Hamstrings', region: 'lower' },
  { id: 'glutes', label: 'Glutes', region: 'lower' },
  { id: 'calves', label: 'Calves', region: 'lower' },
  { id: 'adductors', label: 'Inner Thighs (Adductors)', region: 'lower' },
  { id: 'abductors', label: 'Outer Hips (Abductors)', region: 'lower' },
  { id: 'hip_flexors', label: 'Hip Flexors', region: 'lower' },
  { id: 'abs', label: 'Abs', region: 'core' },
  { id: 'obliques', label: 'Obliques', region: 'core' },
  { id: 'cardiovascular', label: 'Cardio / Heart', region: 'cardio' },
  { id: 'full_body', label: 'Full Body', region: 'full' },
];

export const MUSCLE_MAP = Object.fromEntries(MUSCLES.map((m) => [m.id, m]));

export const MUSCLE_FILTER_GROUPS = [
  { id: 'chest', label: 'Chest', muscles: ['chest'] },
  { id: 'back', label: 'Back', muscles: ['lats', 'upper_back', 'traps', 'lower_back'] },
  { id: 'shoulders', label: 'Shoulders', muscles: ['front_delts', 'side_delts', 'rear_delts'] },
  { id: 'arms', label: 'Arms', muscles: ['biceps', 'triceps', 'forearms'] },
  { id: 'legs', label: 'Legs & Glutes', muscles: ['quads', 'hamstrings', 'glutes', 'calves', 'adductors', 'abductors', 'hip_flexors'] },
  { id: 'core', label: 'Core', muscles: ['abs', 'obliques', 'lower_back'] },
  { id: 'cardio', label: 'Cardio', muscles: ['cardiovascular', 'full_body'] },
];

export const DIFFICULTIES = [
  { id: 'beginner', label: 'Beginner', color: 'var(--success)' },
  { id: 'intermediate', label: 'Intermediate', color: 'var(--warning)' },
  { id: 'advanced', label: 'Advanced', color: 'var(--danger)' },
];

export const DIFFICULTY_MAP = Object.fromEntries(DIFFICULTIES.map((d) => [d.id, d]));

/**
 * Tracking types control which input columns appear during workout logging.
 */
export const TRACKING_TYPES = [
  { id: 'weight_reps', label: 'Weight & Reps', fields: ['weight', 'reps'] },
  { id: 'bodyweight_reps', label: 'Bodyweight Reps (+ optional weight)', fields: ['weight', 'reps'], weightOptional: true },
  { id: 'assisted_bodyweight', label: 'Assisted Weight & Reps', fields: ['weight', 'reps'], assisted: true },
  { id: 'reps_only', label: 'Reps Only', fields: ['reps'] },
  { id: 'time', label: 'Time (Duration)', fields: ['duration'] },
  { id: 'distance_time', label: 'Distance & Time', fields: ['distance', 'duration'] },
  { id: 'weight_distance', label: 'Weight & Distance', fields: ['weight', 'distance'] },
];

export const TRACKING_TYPE_MAP = Object.fromEntries(TRACKING_TYPES.map((t) => [t.id, t]));

export const SET_TYPES = [
  { id: 'normal', badge: '', label: 'Normal Set', short: 'N', description: 'Standard working set.' },
  { id: 'warmup', badge: 'W', label: 'Warm-up Set', short: 'W', description: 'Light preparation set to wake up muscles and joints. Does not count toward PRs.' },
  { id: 'dropset', badge: 'D', label: 'Drop Set', short: 'D', description: 'Immediately lower the weight and keep going with minimal rest.' },
  { id: 'failure', badge: 'F', label: 'To Failure', short: 'F', description: 'Pushed until you cannot complete another rep with safe form.' },
];

export const SET_TYPE_MAP = Object.fromEntries(SET_TYPES.map((s) => [s.id, s]));

export const BEGINNER_GLOSSARY = [
  {
    term: 'Rep (Repetition)',
    short: 'One complete movement of an exercise.',
    detail: 'For example, lowering a dumbbell and curling it back up once equals 1 rep.',
  },
  {
    term: 'Set',
    short: 'A group of reps done back-to-back before resting.',
    detail: 'Writing "3 × 10" means do 10 reps, rest, do 10 more reps, rest, and finish a 3rd group of 10 reps.',
  },
  {
    term: 'Rest Timer',
    short: 'Recovery time between sets so your muscles regain strength.',
    detail: 'Usually 60–90 seconds for smaller/machine exercises and 2–3 minutes for big compound lifts like squats.',
  },
  {
    term: 'Warm-up Set (W)',
    short: '1–2 very light sets before your real working weight.',
    detail: 'Use 40–60% of your working weight to lubricate joints and practice the movement safely.',
  },
  {
    term: 'Progressive Overload',
    short: 'Gradually doing a little more over time.',
    detail: 'Add 1 extra rep or 1–2.5 kg when all your target sets feel solid with clean form. Small jumps beat ego lifting!',
  },
  {
    term: 'Compound vs. Isolation',
    short: 'Multi-joint vs. single-joint exercises.',
    detail: 'Compound lifts (squat, bench press, rows) train several muscles at once. Isolation lifts (bicep curl, leg extension) focus on one muscle.',
  },
  {
    term: 'Estimated 1RM',
    short: 'Calculated estimate of the heaviest weight you could lift once.',
    detail: 'Calculated automatically from your weight and reps so you can track strength safely without ever testing a risky max lift.',
  },
  {
    term: 'Drop Set (D)',
    short: 'Immediately lower the weight and keep doing reps with no rest.',
    detail: 'An optional intensity technique for experienced lifters — beginners can stick to Normal sets.',
  },
  {
    term: 'To Failure (F)',
    short: 'Performing reps until you cannot complete another rep with safe form.',
    detail: 'Always stop 1–2 reps short of breakdown on free-weight compounds unless you have safety bars or a spotter.',
  },
  {
    term: 'RPE (Rate of Perceived Exertion)',
    short: 'A 6–10 effort score for how hard a set felt.',
    detail: 'RPE 8 means you had ~2 good reps left in the tank; RPE 9 means ~1 rep left; RPE 10 means max effort. Optional for intermediate/advanced lifters.',
  },
  {
    term: 'Superset',
    short: 'Two exercises done back-to-back with little rest between them.',
    detail: 'Great for saving time — for instance, pairing a chest press with a row or bicep curls with tricep pushdowns.',
  },
];

export const BODY_MEASUREMENT_FIELDS = [
  { id: 'weight', label: 'Body Weight', unitType: 'weight', primary: true },
  { id: 'bodyFat', label: 'Body Fat', unitType: 'percent', primary: true },
  { id: 'chest', label: 'Chest', unitType: 'length' },
  { id: 'waist', label: 'Waist', unitType: 'length', primary: true },
  { id: 'hips', label: 'Hips', unitType: 'length' },
  { id: 'shoulders', label: 'Shoulders', unitType: 'length' },
  { id: 'neck', label: 'Neck', unitType: 'length' },
  { id: 'leftArm', label: 'Left Arm', unitType: 'length' },
  { id: 'rightArm', label: 'Right Arm', unitType: 'length' },
  { id: 'leftThigh', label: 'Left Thigh', unitType: 'length' },
  { id: 'rightThigh', label: 'Right Thigh', unitType: 'length' },
  { id: 'leftCalf', label: 'Left Calf', unitType: 'length' },
  { id: 'rightCalf', label: 'Right Calf', unitType: 'length' },
];

/**
 * Curated Beginner & Intermediate Workout Plans ready to start in one tap
 * or copy into My Routines for full customization.
 */

export const CURATED_PLANS = [
  {
    id: 'plan-first-timer-machines',
    name: 'First-Timer Machine Circuit',
    level: 'beginner',
    daysPerWeek: '3 days / week',
    duration: '35–40 min',
    audience: 'Absolute beginners — zero barbell intimidation, guided machines only.',
    description:
      'A friendly full-body circuit using safe, pin-loaded gym machines so you can build strength and confidence in your first 4 weeks.',
    workouts: [
      {
        id: 'ftm-full-body',
        name: 'Full Body Machine Starter',
        exercises: [
          { exerciseId: 'horizontal-leg-press', sets: 3, targetReps: '10–12', restSeconds: 90 },
          { exerciseId: 'seated-chest-press-machine', sets: 3, targetReps: '10–12', restSeconds: 90 },
          { exerciseId: 'wide-grip-lat-pulldown', sets: 3, targetReps: '10–12', restSeconds: 90 },
          { exerciseId: 'seated-shoulder-press-machine', sets: 2, targetReps: '10–12', restSeconds: 75 },
          { exerciseId: 'seated-machine-row', sets: 3, targetReps: '10–12', restSeconds: 75 },
          { exerciseId: 'seated-leg-curl-machine', sets: 2, targetReps: '12–15', restSeconds: 60 },
          { exerciseId: 'forearm-plank', sets: 2, targetReps: '30s', restSeconds: 45 },
        ],
      },
    ],
  },
  {
    id: 'plan-full-body-foundations',
    name: 'Full Body Foundations (A / B)',
    level: 'beginner',
    daysPerWeek: '3 days / week',
    duration: '45–50 min',
    audience: 'Beginners ready to combine dumbbells, cables, and classic compounds.',
    description:
      'Alternate Workout A and Workout B on non-consecutive days (e.g., Mon / Wed / Fri). Covers every major movement pattern with balanced push, pull, squat, and hinge.',
    workouts: [
      {
        id: 'fbf-day-a',
        name: 'Full Body A',
        exercises: [
          { exerciseId: 'goblet-squat', sets: 3, targetReps: '8–10', restSeconds: 120 },
          { exerciseId: 'dumbbell-bench-press', sets: 3, targetReps: '8–12', restSeconds: 90 },
          { exerciseId: 'single-arm-dumbbell-row', sets: 3, targetReps: '10–12', restSeconds: 90 },
          { exerciseId: 'dumbbell-lateral-raise', sets: 3, targetReps: '12–15', restSeconds: 60 },
          { exerciseId: 'cable-tricep-pushdown-rope', sets: 2, targetReps: '10–15', restSeconds: 60 },
          { exerciseId: 'dead-bug', sets: 3, targetReps: '10 / side', restSeconds: 45 },
        ],
      },
      {
        id: 'fbf-day-b',
        name: 'Full Body B',
        exercises: [
          { exerciseId: 'romanian-deadlift-dumbbell', sets: 3, targetReps: '8–10', restSeconds: 120 },
          { exerciseId: 'seated-dumbbell-shoulder-press', sets: 3, targetReps: '8–12', restSeconds: 90 },
          { exerciseId: 'wide-grip-lat-pulldown', sets: 3, targetReps: '8–12', restSeconds: 90 },
          { exerciseId: 'leg-press-45-degree', sets: 3, targetReps: '10–12', restSeconds: 90 },
          { exerciseId: 'dumbbell-bicep-curl', sets: 2, targetReps: '10–12', restSeconds: 60 },
          { exerciseId: 'face-pull', sets: 2, targetReps: '15', restSeconds: 60 },
        ],
      },
    ],
  },
  {
    id: 'plan-upper-lower',
    name: 'Upper / Lower Strength & Hypertrophy',
    level: 'intermediate',
    daysPerWeek: '4 days / week',
    duration: '50–60 min',
    audience: 'Lifters training 4 days/week who want balanced muscle & strength growth.',
    description:
      'Classic 4-day split hitting every muscle twice weekly with compound lifts first and focused isolation work to finish.',
    workouts: [
      {
        id: 'ul-upper-a',
        name: 'Upper Body A (Push Focus)',
        exercises: [
          { exerciseId: 'barbell-bench-press', sets: 4, targetReps: '6–8', restSeconds: 150 },
          { exerciseId: 'seated-cable-row', sets: 3, targetReps: '8–12', restSeconds: 90 },
          { exerciseId: 'incline-dumbbell-bench-press', sets: 3, targetReps: '8–12', restSeconds: 90 },
          { exerciseId: 'wide-grip-lat-pulldown', sets: 3, targetReps: '10–12', restSeconds: 90 },
          { exerciseId: 'cable-lateral-raise', sets: 3, targetReps: '12–15', restSeconds: 60 },
          { exerciseId: 'ez-bar-curl', sets: 3, targetReps: '10–12', restSeconds: 60 },
          { exerciseId: 'overhead-cable-tricep-extension', sets: 3, targetReps: '10–12', restSeconds: 60 },
        ],
      },
      {
        id: 'ul-lower-a',
        name: 'Lower Body A (Quad Focus)',
        exercises: [
          { exerciseId: 'barbell-back-squat', sets: 4, targetReps: '6–8', restSeconds: 180 },
          { exerciseId: 'romanian-deadlift-barbell', sets: 3, targetReps: '8–10', restSeconds: 120 },
          { exerciseId: 'bulgarian-split-squat', sets: 3, targetReps: '8–10', restSeconds: 90 },
          { exerciseId: 'lying-leg-curl-machine', sets: 3, targetReps: '10–12', restSeconds: 60 },
          { exerciseId: 'standing-calf-raise-machine', sets: 3, targetReps: '12–15', restSeconds: 60 },
          { exerciseId: 'hanging-knee-raise', sets: 3, targetReps: '10–15', restSeconds: 60 },
        ],
      },
    ],
  },
  {
    id: 'plan-ppl',
    name: 'Push / Pull / Legs (PPL)',
    level: 'intermediate',
    daysPerWeek: '3 or 6 days / week',
    duration: '50–60 min',
    audience: 'Gym-goers who love clean muscle-group days (chest/shoulders/tris, back/bis, legs).',
    description:
      'The most popular hypertrophy split in modern strength training. Run once per week (3 days) or twice per week (6 days).',
    workouts: [
      {
        id: 'ppl-push',
        name: 'Push Day (Chest, Shoulders, Triceps)',
        exercises: [
          { exerciseId: 'barbell-bench-press', sets: 3, targetReps: '6–8', restSeconds: 150 },
          { exerciseId: 'incline-dumbbell-bench-press', sets: 3, targetReps: '8–12', restSeconds: 90 },
          { exerciseId: 'seated-dumbbell-shoulder-press', sets: 3, targetReps: '8–12', restSeconds: 90 },
          { exerciseId: 'cable-chest-fly', sets: 3, targetReps: '12–15', restSeconds: 60 },
          { exerciseId: 'dumbbell-lateral-raise', sets: 3, targetReps: '12–15', restSeconds: 60 },
          { exerciseId: 'cable-tricep-pushdown-rope', sets: 3, targetReps: '10–12', restSeconds: 60 },
        ],
      },
      {
        id: 'ppl-pull',
        name: 'Pull Day (Back, Rear Delts, Biceps)',
        exercises: [
          { exerciseId: 'barbell-bent-over-row', sets: 3, targetReps: '6–10', restSeconds: 120 },
          { exerciseId: 'wide-grip-lat-pulldown', sets: 3, targetReps: '8–12', restSeconds: 90 },
          { exerciseId: 'seated-cable-row', sets: 3, targetReps: '10–12', restSeconds: 90 },
          { exerciseId: 'face-pull', sets: 3, targetReps: '15', restSeconds: 60 },
          { exerciseId: 'hammer-curl', sets: 3, targetReps: '10–12', restSeconds: 60 },
          { exerciseId: 'incline-dumbbell-curl', sets: 2, targetReps: '10–12', restSeconds: 60 },
        ],
      },
      {
        id: 'ppl-legs',
        name: 'Leg Day (Quads, Hamstrings, Glutes, Calves)',
        exercises: [
          { exerciseId: 'leg-press-45-degree', sets: 4, targetReps: '8–12', restSeconds: 120 },
          { exerciseId: 'romanian-deadlift-dumbbell', sets: 3, targetReps: '8–10', restSeconds: 120 },
          { exerciseId: 'leg-extension-machine', sets: 3, targetReps: '12–15', restSeconds: 60 },
          { exerciseId: 'seated-leg-curl-machine', sets: 3, targetReps: '10–12', restSeconds: 60 },
          { exerciseId: 'barbell-hip-thrust', sets: 3, targetReps: '8–12', restSeconds: 90 },
          { exerciseId: 'seated-calf-raise-machine', sets: 3, targetReps: '12–15', restSeconds: 60 },
        ],
      },
    ],
  },
  {
    id: 'plan-home-bodyweight',
    name: 'Zero-Equipment Bodyweight Starter',
    level: 'beginner',
    daysPerWeek: '3 days / week',
    duration: '25–30 min',
    audience: 'Home workouts, travel days, or building a baseline before joining a gym.',
    description: 'Effective full-body strength session requiring zero equipment and minimal floor space.',
    workouts: [
      {
        id: 'bw-full-body',
        name: 'Home Full Body Circuit',
        exercises: [
          { exerciseId: 'bodyweight-squat', sets: 3, targetReps: '12–15', restSeconds: 60 },
          { exerciseId: 'incline-push-up', sets: 3, targetReps: '8–12', restSeconds: 60 },
          { exerciseId: 'glute-bridge', sets: 3, targetReps: '12–15', restSeconds: 60 },
          { exerciseId: 'bodyweight-lunge', sets: 3, targetReps: '10 / leg', restSeconds: 60 },
          { exerciseId: 'bird-dog', sets: 3, targetReps: '10 / side', restSeconds: 45 },
          { exerciseId: 'forearm-plank', sets: 3, targetReps: '30–45s', restSeconds: 45 },
        ],
      },
    ],
  },
  {
    id: 'plan-cardio-mobility',
    name: 'Cardio & Full-Body Mobility Reset',
    level: 'beginner',
    daysPerWeek: '1–2 days / week',
    duration: '25–35 min',
    audience: 'Active recovery days to boost heart health and reduce post-lifting stiffness.',
    description: 'Gentle zone-2 cardio paired with dynamic hip, thoracic, and shoulder mobility stretches.',
    workouts: [
      {
        id: 'cm-recovery',
        name: 'Active Recovery & Stretch Flow',
        exercises: [
          { exerciseId: 'treadmill-incline-walk', sets: 1, targetReps: '15–20 min', restSeconds: 30 },
          { exerciseId: 'cat-cow-stretch', sets: 2, targetReps: '10 reps', restSeconds: 30 },
          { exerciseId: 'worlds-greatest-stretch', sets: 2, targetReps: '6 / side', restSeconds: 30 },
          { exerciseId: 'doorway-chest-stretch', sets: 2, targetReps: '45s', restSeconds: 30 },
          { exerciseId: 'kneeling-hip-flexor-stretch', sets: 2, targetReps: '45s', restSeconds: 30 },
          { exerciseId: 'figure-four-glute-stretch', sets: 2, targetReps: '45s', restSeconds: 30 },
        ],
      },
    ],
  },
  {
    id: 'plan-dumbbell-only',
    name: 'Dumbbell-Only Gym / Hotel Split',
    level: 'beginner',
    daysPerWeek: '3–4 days / week',
    duration: '35–45 min',
    audience: 'Home gyms, apartment fitness rooms, or travel gyms with only dumbbells and a bench.',
    description: 'Complete Upper/Lower split requiring nothing more than a pair of dumbbells and an adjustable bench.',
    workouts: [
      {
        id: 'db-upper',
        name: 'Dumbbell Upper Body',
        exercises: [
          { exerciseId: 'dumbbell-bench-press', sets: 3, targetReps: '8–12', restSeconds: 90 },
          { exerciseId: 'single-arm-dumbbell-row', sets: 3, targetReps: '10–12', restSeconds: 90 },
          { exerciseId: 'seated-dumbbell-shoulder-press', sets: 3, targetReps: '8–12', restSeconds: 90 },
          { exerciseId: 'dumbbell-lateral-raise', sets: 3, targetReps: '12–15', restSeconds: 60 },
          { exerciseId: 'hammer-curl', sets: 2, targetReps: '10–12', restSeconds: 60 },
          { exerciseId: 'overhead-dumbbell-tricep-extension', sets: 2, targetReps: '10–12', restSeconds: 60 },
        ],
      },
      {
        id: 'db-lower',
        name: 'Dumbbell Lower & Core',
        exercises: [
          { exerciseId: 'goblet-squat', sets: 3, targetReps: '10–12', restSeconds: 90 },
          { exerciseId: 'romanian-deadlift-dumbbell', sets: 3, targetReps: '10–12', restSeconds: 90 },
          { exerciseId: 'dumbbell-reverse-lunge', sets: 3, targetReps: '10 / leg', restSeconds: 90 },
          { exerciseId: 'dumbbell-hip-thrust', sets: 3, targetReps: '12–15', restSeconds: 75 },
          { exerciseId: 'dumbbell-standing-calf-raise', sets: 3, targetReps: '15', restSeconds: 45 },
          { exerciseId: 'dead-bug', sets: 3, targetReps: '10 / side', restSeconds: 45 },
        ],
      },
    ],
  },
  {
    id: 'plan-glutes-lower',
    name: 'Glutes & Lower Body Sculpt',
    level: 'beginner',
    daysPerWeek: '2–3 days / week',
    duration: '45–50 min',
    audience: 'Lifters prioritizing glute strength, hip stability, and balanced leg development.',
    description: 'Combines heavy hip extension, unilateral stability, and targeted glute isolation with beginner-friendly cues.',
    workouts: [
      {
        id: 'gl-day-a',
        name: 'Glutes & Hamstrings Focus',
        exercises: [
          { exerciseId: 'barbell-hip-thrust', sets: 4, targetReps: '8–12', restSeconds: 120 },
          { exerciseId: 'romanian-deadlift-dumbbell', sets: 3, targetReps: '8–12', restSeconds: 90 },
          { exerciseId: 'bulgarian-split-squat', sets: 3, targetReps: '8–10 / leg', restSeconds: 90 },
          { exerciseId: 'hip-abduction-machine', sets: 3, targetReps: '15–20', restSeconds: 60 },
          { exerciseId: 'cable-glute-kickback', sets: 3, targetReps: '12–15', restSeconds: 60 },
          { exerciseId: 'forearm-plank', sets: 2, targetReps: '45s', restSeconds: 45 },
        ],
      },
    ],
  },
];

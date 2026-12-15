/**
 * Arabic exercise guide content (steps, common mistakes, safety tips,
 * beginner tip) for all 347 built-in exercises, keyed by exercise id.
 * Split per category file to keep modules manageable; merged here.
 */

import { GUIDE_AR_CHEST_SHOULDERS } from './guide_ar_chest_shoulders.js';
import { GUIDE_AR_BACK_ARMS } from './guide_ar_back_arms.js';
import { GUIDE_AR_LEGS_GLUTES } from './guide_ar_legs_glutes.js';
import { GUIDE_AR_CORE_BODYWEIGHT } from './guide_ar_core_bodyweight.js';
import { GUIDE_AR_CARDIO_CONDITIONING } from './guide_ar_cardio_conditioning.js';
import { GUIDE_AR_STRETCHING_MOBILITY } from './guide_ar_stretching_mobility.js';

export const EXERCISE_GUIDE_AR = {
  ...GUIDE_AR_CHEST_SHOULDERS,
  ...GUIDE_AR_BACK_ARMS,
  ...GUIDE_AR_LEGS_GLUTES,
  ...GUIDE_AR_CORE_BODYWEIGHT,
  ...GUIDE_AR_CARDIO_CONDITIONING,
  ...GUIDE_AR_STRETCHING_MOBILITY,
};

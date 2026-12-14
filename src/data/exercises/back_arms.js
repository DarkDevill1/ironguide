export const BACK_ARMS_EXERCISES = [
  // =========================================================================
  // BACK - FREE WEIGHTS (14)
  // =========================================================================
  {
    id: 'conventional-deadlift',
    name: 'Conventional Barbell Deadlift',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['hamstrings', 'glutes', 'lower_back'],
    secondaryMuscles: ['quads', 'upper_back', 'traps', 'forearms'],
    trackingType: 'weight_reps',
    difficulty: 'advanced',
    defaultRestSeconds: 180,
    steps: [
      'Stand with feet hip-width apart so the barbell sits directly over the middle of your shoelaces.',
      'Hinge at the hips and bend your knees to grip the bar just outside your shins with a double overhand or mixed grip.',
      'Drop your hips until your shins touch the bar, lift your chest, and pull your shoulder blades down to tighten your lats.',
      'Take a deep bracing breath into your abdomen, push the floor away with your legs, and keep the bar dragging close to your shins and thighs.',
      'Stand tall by driving your hips forward to lock out without leaning back, then hinge your hips back to lower the bar under control.'
    ],
    commonMistakes: [
      'Rounding the lower back during the pull, which increases spinal disc shear; brace harder and reduce load until your spine stays neutral.',
      'Letting the bar drift forward away from the shins, shifting load into the lumbar spine; engage your lats to sweep the bar toward your legs.',
      'Jerking the bar off the floor with loose arms; pull the slack out of the bar until you hear the plates click before driving with your legs.'
    ],
    safetyTips: [
      'Use full-foot contact in flat, non-compressible shoes or socks for a stable base of support.',
      'Brace your core with a 360-degree breath before each rep and reset your posture on the floor between repetitions.',
      'Avoid hyperextending your lower back at lockout; squeeze your glutes to finish upright.'
    ],
    alternatives: ['trap-bar-deadlift', 'sumo-deadlift', 'romanian-deadlift-barbell', 'rack-pull'],
    beginnerTip: 'Start with bumper plates or elevated blocks so the bar sits at mid-shin height, and focus on pushing the floor away rather than yanking with your back.'
  },
  {
    id: 'barbell-bent-over-row',
    name: 'Barbell Bent-Over Row',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['upper_back', 'lats'],
    secondaryMuscles: ['rear_delts', 'biceps', 'lower_back', 'forearms'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 120,
    steps: [
      'Hold a barbell with an overhand grip slightly wider than shoulder-width and stand with feet hip-width apart.',
      'Unlock your knees and hinge forward at the hips until your torso is angled roughly 45 degrees to the floor with a flat back.',
      'Let the bar hang directly below your shoulders while keeping your core braced and neck neutral.',
      'Drive your elbows back toward your hips to pull the barbell into your lower chest or upper abdomen, squeezing your shoulder blades together.',
      'Lower the bar under control to full arm extension without letting your torso bob up and down.'
    ],
    commonMistakes: [
      'Standing too upright and shrugging the weight up, which shifts tension from the lats to the upper traps; maintain a steady hip hinge.',
      'Using excessive torso momentum to heave the bar; lower the weight so your torso angle stays locked throughout the set.',
      'Flaring the elbows out to 90 degrees with heavy weight, irritating the shoulders; keep elbows tucked at about 45 degrees.'
    ],
    safetyTips: [
      'Brace your abs and glutes tightly to protect your lumbar spine during the sustained hip hinge.',
      'Keep your gaze angled toward the floor a few feet ahead of you rather than craning your neck toward a mirror.',
      'Return the barbell to a rack or hinge down cleanly when finishing your set instead of rounding your back.'
    ],
    alternatives: ['pendlay-row', 't-bar-row', 'chest-supported-dumbbell-row'],
    beginnerTip: 'Practice holding the 45-degree hinge with an empty barbell first and imagine pulling your elbows into your back pockets.'
  },
  {
    id: 'pendlay-row',
    name: 'Pendlay Row',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['upper_back', 'lats'],
    secondaryMuscles: ['rear_delts', 'biceps', 'lower_back', 'traps'],
    trackingType: 'weight_reps',
    difficulty: 'advanced',
    defaultRestSeconds: 120,
    steps: [
      'Set a loaded barbell with full-size plates on the floor and stand with feet slightly wider than hip-width over the midfoot.',
      'Hinge down until your torso is nearly parallel to the floor, maintaining a neutral spine and slight knee bend.',
      'Grip the bar just outside shoulder width, brace your core hard, and pull the slack out of your arms.',
      'Explosively row the barbell straight up into your lower sternum while keeping your torso fixed parallel to the ground.',
      'Lower the bar under control back to a complete dead stop on the floor, reset your brace, and begin the next rep.'
    ],
    commonMistakes: [
      'Raising the torso during the pull to turn it into a half-deadlift; keep your back angle parallel to the floor throughout.',
      'Bouncing the plates off the floor between reps, which removes the dead-stop power stimulus; pause briefly on the ground each rep.',
      'Rounding the upper and lower back to reach the bar; widen your stance slightly or soften your knees to maintain a flat spine.'
    ],
    safetyTips: [
      'Use standard 45 cm diameter bumper plates or elevate smaller plates on blocks so you do not have to round your back to reach the bar.',
      'Re-brace your diaphragm at the floor before every repetition to protect the lumbar spine during explosive pulls.',
      'Avoid using excessive weight that forces you to jerk through your lower back.'
    ],
    alternatives: ['barbell-bent-over-row', 'seal-row', 't-bar-row'],
    beginnerTip: 'Pause for one full second on the floor between every rep so you can reset your flat back before pulling explosively.'
  },
  {
    id: 't-bar-row',
    name: 'T-Bar Row',
    category: 'free_weights',
    equipment: 'Landmine',
    primaryMuscles: ['upper_back', 'lats'],
    secondaryMuscles: ['rear_delts', 'biceps', 'lower_back', 'traps'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 120,
    steps: [
      'Anchor one end of a barbell in a landmine sleeve, load plates on the opposite end, and hook a V-grip handle beneath the bar just behind the plates.',
      'Straddle the bar with feet shoulder-width apart, bend your knees slightly, and hinge forward to roughly a 45-degree torso angle.',
      'Grasp the neutral V-grip handle firmly, brace your core, and lift the plates just clear of the floor with arms extended.',
      'Pull the handle smoothly toward your sternum by driving your elbows back and pinching your shoulder blades together.',
      'Lower the weight with control until your lats feel a full stretch without letting your back round.'
    ],
    commonMistakes: [
      'Using 45-pound plates that hit the chest early and cut off range of motion; stack 25-pound plates instead for a deeper contraction.',
      'Letting the torso rise vertically as reps get tough; lock your hip hinge angle from start to finish.',
      'Pulling mostly with the biceps by curling the wrists; keep wrists neutral and initiate every rep by retracting your shoulder blades.'
    ],
    safetyTips: [
      'Keep your lower back flat and braced throughout the set, especially when lifting the bar off the floor on rep one.',
      'Check that the barbell collar is secure so loaded plates cannot slide toward your shins.',
      'Stand far enough forward that the handle pulls directly toward your lower chest rather than your throat.'
    ],
    alternatives: ['chest-supported-t-bar-machine', 'barbell-bent-over-row', 'seated-cable-row'],
    beginnerTip: 'Load smaller diameter plates like 10 kg or 25 lb plates so you can pull the bar all the way to your chest for a full squeeze.'
  },
  {
    id: 'single-arm-dumbbell-row',
    name: 'Single-Arm Dumbbell Row',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['lats', 'upper_back'],
    secondaryMuscles: ['rear_delts', 'biceps', 'forearms', 'obliques'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Place your left hand and left knee on a flat bench while planting your right foot firmly on the floor slightly back for stability.',
      'Hold a dumbbell in your right hand with a neutral palm-in grip and square your hips and shoulders parallel to the floor.',
      'Let the dumbbell hang straight down to stretch your lat while keeping your spine flat and abs lightly braced.',
      'Pull the dumbbell back in a slight arc toward your right hip pocket, driving your elbow close to your ribcage.',
      'Pause briefly to squeeze your lat at the top, then lower the dumbbell slowly under control before completing all reps and switching sides.'
    ],
    commonMistakes: [
      'Twisting the torso sharply upward to heave heavy weight; keep your shoulders level to isolate the working lat.',
      'Pulling the dumbbell straight up toward the armpit, which over-recruits the biceps and upper traps; sweep it back toward the hip.',
      'Rounding the upper back or letting the shoulder collapse forward excessively at the bottom without control.'
    ],
    safetyTips: [
      'Press your supporting hand firmly into the bench to keep your non-working shoulder packed and stable.',
      'Keep your neck neutral by looking down at the bench rather than craning forward.',
      'Train your weaker arm first and match that rep count on your stronger side to prevent imbalances.'
    ],
    alternatives: ['single-arm-cable-row', 'meadows-row', 'chest-supported-dumbbell-row'],
    beginnerTip: 'Think of sweeping the dumbbell back toward your hip pocket in a J-curve rather than pulling it straight up to your shoulder.'
  },
  {
    id: 'chest-supported-dumbbell-row',
    name: 'Chest-Supported Dumbbell Row',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['upper_back', 'lats'],
    secondaryMuscles: ['rear_delts', 'biceps', 'traps', 'forearms'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Set an incline bench to a 30- to 45-degree angle and lie face down with your chest resting near the top pad and feet braced firmly on the floor.',
      'Hold a dumbbell in each hand with arms hanging vertically beneath your shoulders and palms facing each other.',
      'Take a breath, keep your sternum glued to the bench, and initiate the pull by drawing your shoulder blades back and down.',
      'Row both dumbbells smoothly toward your lower ribs until your elbows pass your torso, pausing for one second to squeeze your mid-back.',
      'Lower the weights slowly to full arm extension to achieve a controlled stretch across your upper back.'
    ],
    commonMistakes: [
      'Lifting the chest off the bench pad to use momentum; keep constant ribcage contact with the pad.',
      'Shrugging the shoulders toward the ears at the top of the rep; keep your traps relaxed and depress your scapulae.',
      'Dropping the dumbbells too quickly on the eccentric phase, losing tension in the rhomboids and lats.'
    ],
    safetyTips: [
      'Plant the balls of your feet solidly on the floor or bench footrests so you do not slide down the incline.',
      'Keep your chin tucked gently rather than jamming your throat against the top edge of the bench pad.',
      'Choose a manageable load since removing lower-back momentum makes this variation strictly harder than bent-over rows.'
    ],
    alternatives: ['seal-row', 'chest-supported-t-bar-machine', 'seated-machine-row'],
    beginnerTip: 'Because the bench supports your torso, you do not have to worry about lower-back strain—just focus on squeezing your shoulder blades together.'
  },
  {
    id: 'seal-row',
    name: 'Barbell Seal Row',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['upper_back', 'lats'],
    secondaryMuscles: ['rear_delts', 'biceps', 'traps', 'forearms'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 120,
    steps: [
      'Set a flat seal-row bench high enough that your arms hang completely straight without the barbell plates touching the floor.',
      'Lie face down on the bench with your chest and hips flat on the pad and reach down to grip the barbell slightly wider than shoulder width.',
      'Brace your glutes and core to keep your torso anchored smoothly to the bench without arching your lower back.',
      'Pull the barbell straight up until it touches the underside of the bench, driving your elbows back and squeezing your mid-back hard.',
      'Lower the bar under full control until your elbows lock out and your shoulder blades protract slightly.'
    ],
    commonMistakes: [
      'Popping the chest off the bench to meet the bar; keep your torso glued down for strict upper-back isolation.',
      'Using a standard low bench that cuts off the bottom stretch; elevate the bench securely on blocks or use a dedicated seal-row station.',
      'Slamming the bar violently into the underside of the bench instead of rowing with controlled intent.'
    ],
    safetyTips: [
      'Verify that elevated bench blocks or boxes are completely level and stable before lying on the setup.',
      'Have a partner hand you the bar or set it on low J-hooks so you do not strain your shoulders reaching far below the bench.',
      'Keep your neck neutral by hovering your forehead comfortably off the end of the pad.'
    ],
    alternatives: ['chest-supported-dumbbell-row', 'pendlay-row', 'chest-supported-t-bar-machine'],
    beginnerTip: 'Use lighter weight than your standing barbell row because lying flat removes all leg and hip momentum.'
  },
  {
    id: 'meadows-row',
    name: 'Meadows Row',
    category: 'free_weights',
    equipment: 'Landmine',
    primaryMuscles: ['lats', 'upper_back'],
    secondaryMuscles: ['rear_delts', 'biceps', 'forearms', 'obliques'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Anchor a barbell in a landmine attachment and load the free end with 25-pound plates to maximize range of motion.',
      'Stand perpendicular to the loaded end of the bar with your inside foot forward and hinge at the hips, resting your non-working forearm on your front thigh.',
      'Grip the thick sleeve of the barbell overhand with your outside hand and allow your shoulder to stretch forward toward the floor.',
      'Pull the sleeve forcefully up and slightly back toward your hip, driving your elbow high and behind your torso.',
      'Lower the bar slowly back into a deep lat stretch while keeping your hips and spine stable, then switch sides.'
    ],
    commonMistakes: [
      'Standing too close to the sleeve, which cramps the elbow path; step slightly away so the arm pulls cleanly along a diagonal arc.',
      'Using oversized 45-pound plates that hit your torso early and shorten the contraction.',
      'Twisting violently through the lumbar spine instead of keeping your torso braced against your front thigh.'
    ],
    safetyTips: [
      'Use lifting straps if the thick barbell sleeve fatigues your grip before your lats reach true fatigue.',
      'Ensure the landmine base is weighted down or bolted so it does not lift off the floor mid-set.',
      'Maintain a flat back and steady knee bend throughout all repetitions.'
    ],
    alternatives: ['single-arm-dumbbell-row', 't-bar-row', 'single-arm-cable-row'],
    beginnerTip: 'Rest your free elbow firmly on your front knee for balance and focus on stretching your working shoulder forward at the bottom of every rep.'
  },
  {
    id: 'barbell-shrug',
    name: 'Barbell Shrug',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['traps'],
    secondaryMuscles: ['forearms', 'upper_back'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Stand upright with feet shoulder-width apart and grip a barbell just outside thigh width using an overhand grip.',
      'Keep your arms straight, chest proud, core lightly braced, and head aligned naturally over your spine.',
      'Elevate your shoulders straight up toward your ears without bending your elbows or jerking through your legs.',
      'Hold the peak contraction at the top for a full second to fully engage the upper trapezius fibers.',
      'Lower the barbell slowly back down until your shoulders feel a gentle downward stretch.'
    ],
    commonMistakes: [
      'Rolling the shoulders in circles at the top, which adds awkward rotator cuff shear without increasing trap stimulus; shrug straight up and down.',
      'Jutting the chin forward like a turtle on heavy reps, straining the cervical spine; keep your chin slightly tucked.',
      'Bending the elbows to bounce the bar upward instead of keeping the arms acting as straight hooks.'
    ],
    safetyTips: [
      'Unrack the barbell from waist-high rack pins rather than deadlifting heavy shrug loads from the floor unnecessarily.',
      'Use lifting straps on heavier sets if grip failure occurs before your traps are sufficiently challenged.',
      'Avoid leaning forward excessively, which shifts unnecessary tension onto the lower back.'
    ],
    alternatives: ['dumbbell-shrug', 'cable-shrug', 'rack-pull'],
    beginnerTip: 'Pause for one full second at the very top of every shrug instead of bouncing heavy weight quickly.'
  },
  {
    id: 'dumbbell-shrug',
    name: 'Dumbbell Shrug',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['traps'],
    secondaryMuscles: ['forearms', 'upper_back'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Hold a pair of dumbbells at your sides with palms facing inward and stand tall with feet hip-width apart.',
      'Lean forward by just 5 to 10 degrees if desired to align the pull smoothly with the upper trap fibers while keeping your spine neutral.',
      'With arms straight and elbows soft, elevate your shoulders straight up toward the back of your ears.',
      'Squeeze your upper traps firmly at the top for one to two seconds without letting your head drop forward.',
      'Lower the dumbbells smoothly under control until your shoulder blades fully depress.'
    ],
    commonMistakes: [
      'Using knee bounce to launch heavy dumbbells upward, reducing actual trap time under tension.',
      'Shrugging the shoulders forward in a hunched posture instead of straight upward.',
      'Rushing the eccentric phase and cutting off the bottom stretch between reps.'
    ],
    safetyTips: [
      'Pick heavy dumbbells off the rack or floor by bending your knees and keeping a neutral back.',
      'Keep your arms clear of your thighs so the dumbbells move in a clean vertical line.',
      'Maintain steady breathing—exhale as you shrug up and inhale as you lower slowly.'
    ],
    alternatives: ['barbell-shrug', 'cable-shrug', 'rack-pull'],
    beginnerTip: 'Holding dumbbells at your sides feels more natural on the shoulders than a bar—focus on lifting your shoulders straight toward your ears.'
  },
  {
    id: 'dumbbell-renegade-row',
    name: 'Dumbbell Renegade Row',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['lats', 'upper_back'],
    secondaryMuscles: ['abs', 'obliques', 'triceps', 'front_delts'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Place two hexagonal dumbbells on the floor shoulder-width apart and assume a high plank position gripping the handles.',
      'Widen your feet wider than hip-width to create a stable base and brace your abs and glutes tightly so your hips do not sag or rotate.',
      'Press your left hand firmly down into the floor while rowing the right dumbbell smoothly up toward your right hip.',
      'Lower the right dumbbell back to the floor with control, re-stabilize your plank, and row the left dumbbell.',
      'Continue alternating sides while keeping your hips and shoulders level throughout the entire set.'
    ],
    commonMistakes: [
      'Rotating the hips open toward the ceiling on every row; widen your foot stance and lighten the dumbbells to keep your pelvis square.',
      'Letting the lower back sag into hyperextension due to core fatigue; squeeze your glutes and ribs down.',
      'Placing the hands too far forward of the shoulders, making balance unstable and straining the wrists.'
    ],
    safetyTips: [
      'Always use flat-sided hex dumbbells rather than round dumbbells that can roll suddenly and injure your wrists.',
      'Keep your wrists straight and stacked directly beneath your shoulders on the supporting arm.',
      'Stop the set once your core can no longer prevent your hips from twisting.'
    ],
    alternatives: ['single-arm-dumbbell-row', 'kettlebell-gorilla-row', 'inverted-row'],
    beginnerTip: 'Start with a wide foot stance and light hex dumbbells—the wider your feet, the easier it is to keep your hips from wobbling.'
  },
  {
    id: 'rack-pull',
    name: 'Barbell Rack Pull',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['upper_back', 'lower_back'],
    secondaryMuscles: ['traps', 'glutes', 'hamstrings', 'forearms'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 150,
    steps: [
      'Set the safety bars inside a power rack just below knee height and place a loaded barbell across them.',
      'Stand close to the bar with feet hip-width apart and hinge your hips back to grip the bar just outside your thighs.',
      'Pull your chest tall, lock your lats down tightly, and brace your core before initiating the lift.',
      'Drive your hips forward and pull the barbell straight up your thighs to an upright lockout while squeezing your glutes and upper back.',
      'Hinge your hips back to lower the barbell gently onto the safety pins, pause briefly, and reset your brace before the next rep.'
    ],
    commonMistakes: [
      'Bouncing the barbell off the rack pins, which risks bending the bar and removes tension from the starting position.',
      'Leaning far backward at lockout, compressing the lumbar spine; stand strictly upright with glutes squeezed.',
      'Setting the pins too high above the knees, turning the movement into a tiny ego lift with minimal training benefit.'
    ],
    safetyTips: [
      'Use an older utility barbell if possible, as heavy drops onto steel safety pins can damage precision barbells.',
      'Avoid letting your lower back round off the pins; brace thoroughly just as you would for a floor deadlift.',
      'Use lifting straps on heavy top sets if you want to overload your traps and upper back without grip fatigue.'
    ],
    alternatives: ['conventional-deadlift', 'barbell-shrug', 'barbell-good-morning'],
    beginnerTip: 'Set the safety pins right below your kneecaps and focus on pulling your shoulder blades back as you drive your hips through.'
  },
  {
    id: 'barbell-good-morning',
    name: 'Barbell Good Morning',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['lower_back', 'hamstrings'],
    secondaryMuscles: ['glutes', 'upper_back'],
    trackingType: 'weight_reps',
    difficulty: 'advanced',
    defaultRestSeconds: 120,
    steps: [
      'Position a barbell across your upper back and rear delts just as you would for a back squat, unracking inside a power rack.',
      'Stand with feet hip- to shoulder-width apart, brace your abs firmly, and unlock your knees with a slight soft bend.',
      'Push your hips straight backward while lowering your torso forward until your back is near parallel or you feel a firm hamstring stretch.',
      'Keep your spine strictly neutral and your elbows pulled down to lock the barbell securely against your upper back.',
      'Drive your hips forward by contracting your glutes and hamstrings to return smoothly to an upright standing posture.'
    ],
    commonMistakes: [
      'Allowing the barbell to roll up onto the neck at the bottom of the hinge; keep your upper back tight and bar positioned lower on the rear delts.',
      'Bending the knees excessively and turning the lift into a shallow squat instead of a hip hinge.',
      'Hinging deeper than hamstring flexibility allows, causing the lower back to round under load.'
    ],
    safetyTips: [
      'Always perform barbell good mornings inside a power rack with safety pins set just below your lowest hinge depth.',
      'Start with very light weight—often just the empty barbell—and progress load gradually over weeks.',
      'Maintain continuous intra-abdominal bracing throughout the entire range of motion.'
    ],
    alternatives: ['hyperextension-back-extension', 'back-extension-machine', 'conventional-deadlift'],
    beginnerTip: 'Master this movement with just an empty barbell inside a squat rack first, stopping the descent as soon as your hamstrings feel tight.'
  },
  {
    id: 'kettlebell-gorilla-row',
    name: 'Kettlebell Gorilla Row',
    category: 'free_weights',
    equipment: 'Kettlebell',
    primaryMuscles: ['lats', 'upper_back'],
    secondaryMuscles: ['rear_delts', 'biceps', 'lower_back', 'glutes'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Place two matching kettlebells side by side on the floor between your feet and take a wide sumo-style stance.',
      'Push your hips back and bend your knees to drop into a strong, flat-backed hip hinge so both hands grip the handles comfortably.',
      'Press your left kettlebell firmly down into the floor to create tension through your core and opposite shoulder.',
      'Row the right kettlebell forcefully toward your right hip, keeping your elbow close to your body and spine neutral.',
      'Set the right kettlebell firmly back on the ground and immediately alternate by pressing down with the right arm while rowing the left.'
    ],
    commonMistakes: [
      'Rounding the lower back because the stance is too narrow or the hips sit too high; widen your feet and sink your hips slightly.',
      'Twisting the torso side to side as you alternate arms; brace your abs to resist rotation.',
      'Pulling the kettlebell straight up toward the chin instead of driving the elbow back toward the hip.'
    ],
    safetyTips: [
      'Keep your weight distributed evenly across your entire foot so your glutes and hamstrings share the isometric load.',
      'Stand up cleanly between sets to give your lumbar spine a break rather than hanging over the bells.',
      'Use matching kettlebell weights to maintain symmetrical posture and core stability.'
    ],
    alternatives: ['single-arm-dumbbell-row', 'dumbbell-renegade-row', 'pendlay-row'],
    beginnerTip: 'Push the grounded kettlebell actively into the floor as you pull the other one up—this stabilizes your back automatically.'
  },

  // =========================================================================
  // BACK - MACHINES (9)
  // =========================================================================
  {
    id: 'seated-machine-row',
    name: 'Seated Machine Row',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['upper_back', 'lats'],
    secondaryMuscles: ['rear_delts', 'biceps', 'traps'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Adjust the seat height so the machine handles align with your mid-to-lower chest and set the chest pad distance so your arms extend fully when reaching the grips.',
      'Sit upright with your sternum pressed firmly against the chest pad and feet planted solidly on the floor or footrests.',
      'Grip the neutral handles for lat emphasis or wide overhand handles for upper-back focus.',
      'Pull the handles back smoothly by driving your elbows behind your torso and squeezing your shoulder blades together for one second.',
      'Control the weight back forward until your arms straighten and your shoulder blades protract slightly without letting the stack slam.'
    ],
    commonMistakes: [
      'Pulling the chest away from the pad to lean back and heave heavier weight; stay anchored to the pad.',
      'Shrugging the shoulders upward toward the ears as the handles come back; keep your traps relaxed and shoulders depressed.',
      'Using a shortened range of motion at the front instead of allowing a controlled scapular stretch.'
    ],
    safetyTips: [
      'Double-check that the weight pin is pushed fully into the stack before starting your set.',
      'Keep your wrists straight and aligned with your forearms throughout the pull.',
      'Adjust the chest pad so you do not have to round forward awkwardly just to unrack the handles.'
    ],
    alternatives: ['chest-supported-dumbbell-row', 'seated-cable-row', 'plate-loaded-low-row'],
    beginnerTip: 'Keep your chest glued to the front pad the entire time and focus on pulling your elbows straight behind you.'
  },
  {
    id: 'plate-loaded-high-row',
    name: 'Plate-Loaded High Row',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['lats', 'upper_back'],
    secondaryMuscles: ['rear_delts', 'biceps', 'traps'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Load equal plates onto both independent lever arms and adjust the seat so the overhead handles are reachable with a tall stretch.',
      'Sit facing the machine with your chest pressed firmly against the support pad and feet braced securely.',
      'Grasp both handles with an overhand or semi-supinated grip and depress your shoulder blades to initiate the pull.',
      'Pull the handles down and back in an arc toward your lower chest, driving your elbows close to your ribs and squeezing your lats hard.',
      'Return the levers slowly upward along the machine arc until your lats achieve a full overhead stretch.'
    ],
    commonMistakes: [
      'Leaning away from the chest pad at the bottom of the pull, which turns the high row into a momentum heave.',
      'Pulling only halfway down and rushing the top stretch where lats are strongly loaded.',
      'Letting one arm dominate the pull; drive both independent levers evenly through the same tempo.'
    ],
    safetyTips: [
      'Ensure weight plates are balanced evenly on both sides and pushed flush against the sleeve stoppers.',
      'Avoid snapping the elbows to a hyperextended lock at the top of the stretch; stay controlled under load.',
      'Try performing single-arm reps if you feel one side lagging behind.'
    ],
    alternatives: ['machine-lat-pulldown', 'wide-grip-lat-pulldown', 'plate-loaded-low-row'],
    beginnerTip: 'Reach all the way up into a comfortable stretch at the top of every rep, then pull your elbows down toward your sides.'
  },
  {
    id: 'plate-loaded-low-row',
    name: 'Plate-Loaded Low Row',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['lats', 'upper_back'],
    secondaryMuscles: ['rear_delts', 'biceps', 'forearms'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Load plates onto the independent lever arms and adjust the seat height so the handles pull directly toward your lower ribs and waist.',
      'Sit tall with your chest anchored firmly against the pad and grab the lower handles with a neutral palm-in grip.',
      'Allow your arms to straighten forward into a controlled stretch while keeping your torso upright.',
      'Drive your elbows straight back close to your ribcage, pulling the handles toward your hips and squeezing your lower lats.',
      'Pause briefly at full contraction, then slowly resist the lever arms back to the extended starting position.'
    ],
    commonMistakes: [
      'Sitting too low on the seat so the handles pull high into the armpits, recruiting traps instead of lats.',
      'Flaring the elbows wide instead of keeping them tucked close to the torso along the low-row arc.',
      'Dropping the weight quickly on the return instead of controlling the eccentric phase.'
    ],
    safetyTips: [
      'Use the foot pedal if equipped to ease into and out of the starting stretch safely on heavy sets.',
      'Keep your chin neutral and ribs pressed against the pad to avoid arching your lower back.',
      'Check plate collars if the lever arms swing steeply during the movement.'
    ],
    alternatives: ['seated-machine-row', 'plate-loaded-high-row', 'seated-cable-row'],
    beginnerTip: 'Set the seat high enough that the handles finish near your belly button—that angle targets the lower lats best.'
  },
  {
    id: 'chest-supported-t-bar-machine',
    name: 'Chest-Supported T-Bar Row Machine',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['upper_back', 'lats'],
    secondaryMuscles: ['rear_delts', 'biceps', 'traps', 'forearms'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Load weight plates onto the lever peg and lie face down on the angled chest pad with your feet planted squarely on the platform.',
      'Position your sternum just below the top edge of the pad so you can breathe comfortably without choking your throat.',
      'Grip either the wide overhand handles for upper-back thickness or the narrow neutral handles for lat focus, then lift the arm off the safety catch.',
      'Row the handles smoothly toward your chest, driving your elbows back and squeezing your shoulder blades together tightly.',
      'Lower the lever under control until your arms fully extend, then carefully re-hook the safety catch when finished.'
    ],
    commonMistakes: [
      'Forgetting to swing the safety stopper arm out of the way, cutting off the bottom half of the range of motion.',
      'Lifting the torso off the pad and thrusting the hips to yank heavy weight upward.',
      'Gripping too tightly and curling the wrists inward rather than pulling smoothly through the elbows.'
    ],
    safetyTips: [
      'Always verify the catch lever is securely engaged before letting go of the handles at the end of a set.',
      'Keep your feet firmly braced against the platform so your chest does not slide upward under heavy load.',
      'Exhale during the pull to prevent excessive pressure against your ribcage on the pad.'
    ],
    alternatives: ['t-bar-row', 'chest-supported-dumbbell-row', 'seal-row'],
    beginnerTip: 'Choose the narrow neutral handles if you want more lats, or the wider overhand handles if you want to feel your mid-upper back.'
  },
  {
    id: 'machine-lat-pulldown',
    name: 'Machine Lat Pulldown',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['lats'],
    secondaryMuscles: ['upper_back', 'biceps', 'rear_delts', 'forearms'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Adjust the thigh pads snug against the tops of your thighs and select an appropriate load on the weight stack or plate sleeves.',
      'Grip the overhead handles with your palms facing forward or slightly inward and sit tall with your chest lifted.',
      'Initiate the rep by pulling your shoulder blades down away from your ears before bending your elbows.',
      'Drive your elbows downward toward your hips along the fixed machine arc until the handles reach upper-chest or collarbone level.',
      'Hold the contraction briefly, then allow the handles to rise smoothly back overhead to a full lat stretch.'
    ],
    commonMistakes: [
      'Leaning far backward to turn the vertical pull into a horizontal row; keep only a slight 10-degree torso lean.',
      'Rolling the shoulders forward at the bottom of the pull, shifting load into the front delts instead of the lats.',
      'Letting the weight yank the arms up rapidly at the top instead of controlling the ascent.'
    ],
    safetyTips: [
      'Lock the knee pad snugly enough that heavy loads cannot pull your hips off the seat.',
      'Keep your wrists straight and avoid gripping so wide that your shoulders feel pinched at the top.',
      'Control the first inch out of the stretched position smoothly to protect the shoulder capsule.'
    ],
    alternatives: ['wide-grip-lat-pulldown', 'neutral-grip-lat-pulldown', 'assisted-pull-up-machine'],
    beginnerTip: 'Start every rep by pulling your shoulders down away from your ears—that simple cue turns on your lats right away.'
  },
  {
    id: 'assisted-pull-up-machine',
    name: 'Assisted Pull-Up Machine',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['lats'],
    secondaryMuscles: ['upper_back', 'biceps', 'rear_delts', 'forearms'],
    trackingType: 'assisted_bodyweight',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Select an assistance weight on the stack—remember that a heavier pin setting makes the exercise easier by pushing upward more.',
      'Step onto the side steps, grip the overhead handles slightly wider than shoulder width, and carefully place both knees or feet onto the assisted pad.',
      'Lower yourself smoothly into a full hang with straight arms while keeping your core lightly braced and chest proud.',
      'Pull your elbows down toward your sides to lift your chin cleanly above handle level, squeezing your lats at the top.',
      'Lower yourself under complete control back to the extended bottom hang before starting the next repetition.'
    ],
    commonMistakes: [
      'Using too little assistance and swinging or stopping halfway up; pick enough counterweight to achieve full chin-over-bar range.',
      'Shrugging the shoulders up around the ears throughout the pull instead of depressing the scapulae.',
      'Jumping off the knee pad suddenly at the end of a set, causing the counterweight pad to slam violently upward.'
    ],
    safetyTips: [
      'Always hold the handles firmly while stepping one foot off onto the side platform and letting the knee pad rise gently.',
      'Keep your torso steady directly under the bar rather than arching your lower back excessively.',
      'Gradually decrease the assistance weight by 5 to 10 pounds over time as you progress toward unassisted pull-ups.'
    ],
    alternatives: ['pull-up', 'neutral-grip-pull-up', 'machine-lat-pulldown'],
    beginnerTip: 'On this machine, adding more weight to the stack gives you more help—decrease the pin weight as you get stronger.'
  },
  {
    id: 'back-extension-machine',
    name: 'Seated Back Extension Machine',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['lower_back'],
    secondaryMuscles: ['glutes', 'hamstrings'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Sit in the machine and align your hip joint with the machine pivot axis, fastening the lap belt securely across your upper thighs.',
      'Adjust the rear roller pad so it rests comfortably across your mid-to-upper back beneath your shoulder blades.',
      'Place your feet firmly on the footrests, cross your arms over your chest or hold the side handles, and lean forward to the starting stretch.',
      'Extend your torso smoothly backward against the roller by contracting your spinal erectors and glutes until your body is upright.',
      'Pause briefly in neutral alignment, then control the weight slowly forward into the starting position without letting the stack slam.'
    ],
    commonMistakes: [
      'Hyperextending far past upright into a deep backward arch, which jams the lumbar facet joints; stop at a neutral upright spine.',
      'Jerking backward rapidly with heavy weight instead of using a slow, controlled tempo.',
      'Setting the back pad too high on the neck or too low on the lumbar spine.'
    ],
    safetyTips: [
      'Use light to moderate loads and high control, as the spinal erectors respond best to smooth tension rather than explosive jerks.',
      'Fasten the thigh restraint snugly so your pelvis stays anchored throughout the extension.',
      'Stop immediately if you feel sharp pinching pain in your lower back rather than muscular fatigue.'
    ],
    alternatives: ['hyperextension-back-extension', 'superman-hold', 'barbell-good-morning'],
    beginnerTip: 'Move slowly and stop as soon as your torso sits tall and straight—there is no need to lean far backward.'
  },
  {
    id: 'smith-machine-row',
    name: 'Smith Machine Bent-Over Row',
    category: 'machines',
    equipment: 'Smith Machine',
    primaryMuscles: ['upper_back', 'lats'],
    secondaryMuscles: ['rear_delts', 'biceps', 'lower_back', 'traps'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Set the Smith machine safety catches near mid-shin height and position the bar just below knee level.',
      'Stand facing the bar with feet hip-width apart, grip it slightly wider than shoulder width, and rotate the bar to unhook it from the pegs.',
      'Unlock your knees and hinge forward at the hips to roughly a 45-degree torso angle with a flat, braced back.',
      'Pull the bar straight up the fixed guide rails into your lower chest or upper stomach while driving your elbows back and squeezing your shoulder blades.',
      'Lower the bar slowly back to straight arms without letting your spine round, and rotate the wrists cleanly to re-hook the bar when finished.'
    ],
    commonMistakes: [
      'Standing too far forward or backward from the fixed vertical rail, forcing an awkward wrist or shoulder angle; align the bar over your midfoot.',
      'Bouncing the torso upright on each rep to cheat the weight up; stay locked in your hip hinge.',
      'Using an angled Smith machine in the wrong direction so the bar tracks away from your body.'
    ],
    safetyTips: [
      'If your Smith machine has angled rails, face the direction where the bar angles slightly toward your hips as it rises.',
      'Set the lower safety stops so the bar cannot drag your torso down if you lose your grip.',
      'Keep your lower back braced and stand up between sets if your lumbar muscles fatigue.'
    ],
    alternatives: ['barbell-bent-over-row', 'pendlay-row', 't-bar-row'],
    beginnerTip: 'Because the guide rails control balance for you, focus completely on keeping your back flat and pulling smoothly to your belly button.'
  },
  {
    id: 'pullover-machine',
    name: 'Machine Pullover',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['lats'],
    secondaryMuscles: ['chest', 'triceps', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Adjust the seat height so your shoulder joints align directly with the machine cams or pivot points, and fasten the seat belt.',
      'Use the foot pedal to bring the overhead lever arm forward, then rest the backs of your upper arms and elbows against the elbow pads while lightly holding the handles.',
      'Release the foot pedal slowly so the weight settles into a deep, controlled overhead stretch through your lats.',
      'Drive your elbows downward in a smooth arc toward your hips until the bar reaches your lower abdomen, squeezing your lats hard.',
      'Resist the pad slowly back overhead along the full arc without letting your ribcage flare excessively.'
    ],
    commonMistakes: [
      'Pushing with the hands and triceps instead of driving strictly through the elbows against the pads.',
      'Setting the seat too high or too low so the shoulders feel jammed at the top of the arc.',
      'Letting the weight wrench the shoulders violently backward beyond comfortable mobility.'
    ],
    safetyTips: [
      'Always use the foot pedal when getting into and out of the starting position to protect your rotator cuffs.',
      'Keep your lower back gently pressed into the seat pad by bracing your abs during the overhead stretch.',
      'Limit the top range slightly if you have a history of anterior shoulder instability.'
    ],
    alternatives: ['straight-arm-cable-pulldown', 'machine-lat-pulldown', 'single-arm-lat-pulldown'],
    beginnerTip: 'Think of pushing your elbows down toward your pockets rather than pressing with your hands—this completely isolates your lats.'
  },

  // =========================================================================
  // BACK - CABLES (10)
  // =========================================================================
  {
    id: 'wide-grip-lat-pulldown',
    name: 'Wide-Grip Lat Pulldown',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['lats'],
    secondaryMuscles: ['upper_back', 'biceps', 'rear_delts', 'forearms'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Attach a long lat pulldown bar to the high pulley and adjust the thigh pad snugly across your upper legs.',
      'Grip the bar overhand about 1.5 times shoulder width, sit down, and lock your knees under the pad with your arms fully extended overhead.',
      'Lean back very slightly by 10 to 15 degrees, lift your chest, and pull your shoulder blades downward to start the rep.',
      'Drive your elbows down and slightly forward to bring the bar to your upper chest or collarbone, pausing briefly to squeeze your lats.',
      'Extend your arms slowly back overhead under control until your lats reach a full, comfortable stretch.'
    ],
    commonMistakes: [
      'Pulling the bar behind the neck, which places extreme external rotation stress on the shoulder joint; always pull to the front.',
      'Gripping excessively wide at the very ends of the bar, which cuts off range of motion and reduces lat engagement.',
      'Swinging the entire torso parallel to the floor to yank heavy weight down.'
    ],
    safetyTips: [
      'Keep your wrists neutral rather than bent backward under the bar.',
      'Avoid shrugging your shoulders tightly around your neck during the pull.',
      'Stand up slowly when racking heavy loads so the weight stack does not slam.'
    ],
    alternatives: ['neutral-grip-lat-pulldown', 'machine-lat-pulldown', 'pull-up'],
    beginnerTip: 'Grip just outside the bend of the bar—not at the very tips—and imagine pulling your elbows down into your sides.'
  },
  {
    id: 'neutral-grip-lat-pulldown',
    name: 'Neutral-Grip Lat Pulldown',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['lats'],
    secondaryMuscles: ['upper_back', 'biceps', 'forearms'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Attach a close V-bar or medium-width parallel neutral-grip handle to the high cable pulley and secure the thigh pads.',
      'Grasp the handles with palms facing each other, sit tall beneath the cable, and let your arms extend completely overhead.',
      'Keep your chest proud with a slight natural lean back and draw your shoulder blades down away from your ears.',
      'Pull your elbows straight down in front of your torso toward your hips until the handle touches your upper chest.',
      'Hold the squeeze at the bottom for one second, then slowly return the handle overhead into a full lat stretch.'
    ],
    commonMistakes: [
      'Curling the wrists and pulling primarily with the biceps instead of driving through the elbows.',
      'Hunching the chest forward at the bottom of the rep, which cuts off full lat contraction.',
      'Using momentum from the lower back to heave the handle down on the final reps.'
    ],
    safetyTips: [
      'The neutral palm-facing grip is shoulder-friendly, making it ideal if wide overhand grips cause joint discomfort.',
      'Keep your core lightly braced so your ribcage does not flare excessively at the top.',
      'Control the upward return so the weight plates do not crash together.'
    ],
    alternatives: ['wide-grip-lat-pulldown', 'neutral-grip-pull-up', 'single-arm-lat-pulldown'],
    beginnerTip: 'Many people feel their lats better with palms facing each other—keep your elbows tucked in front of you as you pull down.'
  },
  {
    id: 'underhand-lat-pulldown',
    name: 'Underhand Lat Pulldown',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['lats'],
    secondaryMuscles: ['biceps', 'upper_back', 'forearms'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Attach a straight bar to the high pulley and lock your thighs snugly under the knee pad.',
      'Grip the bar with an underhand (supinated) grip at shoulder width so your palms face directly toward you.',
      'Sit upright with a proud chest and extend your arms overhead to feel a long stretch through your lats.',
      'Pull your elbows straight down and close to your ribcage until the bar reaches your upper chest, squeezing your lower lats and biceps.',
      'Extend your arms smoothly back to the top without letting your shoulders slump uncontrollably.'
    ],
    commonMistakes: [
      'Gripping wider than shoulder width with palms up, which places painful twisting torque on the wrists and elbows.',
      'Leaning far back and turning the movement into a horizontal row.',
      'Stopping the bar at chin level instead of finishing all the way to the upper chest.'
    ],
    safetyTips: [
      'Keep your hands strictly at or slightly inside shoulder width to protect your wrists in the supinated position.',
      'Avoid snapping the elbows sharply at the top of the stretch to keep biceps tendons healthy.',
      'Maintain steady breathing—exhale as you pull down and inhale on the controlled return.'
    ],
    alternatives: ['chin-up', 'neutral-grip-lat-pulldown', 'wide-grip-lat-pulldown'],
    beginnerTip: 'Keep your hands right at shoulder width with palms facing you; this angle lets your biceps help while giving your lower lats a huge stretch.'
  },
  {
    id: 'single-arm-lat-pulldown',
    name: 'Single-Arm Cable Lat Pulldown',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['lats'],
    secondaryMuscles: ['upper_back', 'biceps', 'obliques', 'forearms'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Attach a single D-handle to a high cable pulley and either kneel on one knee or sit at a lat pulldown station.',
      'Grip the handle with one hand, starting with your palm facing forward or neutral at the top overhead stretch.',
      'Brace your core and place your free hand on your hip or bench for stability without leaning sideways.',
      'Drive your working elbow down toward your hip pocket, rotating your wrist smoothly to neutral or slightly supinated as you pull down.',
      'Squeeze your lat firmly at your side, then control the handle all the way back overhead before switching arms.'
    ],
    commonMistakes: [
      'Crunching the torso heavily sideways on every rep to drag the handle lower; stay tall with only a subtle natural rib tilt.',
      'Pulling the elbow behind the back instead of keeping it slightly in front of the torso along the lat fiber line.',
      'Rushing the top stretch and missing the full overhead elongation.'
    ],
    safetyTips: [
      'Position yourself directly in line with the cable pulley so the cable tracks cleanly across your shoulder.',
      'Start with your weaker arm first to build balanced left-to-right lat strength.',
      'Keep your neck relaxed and avoid elevating your trap during the pull.'
    ],
    alternatives: ['neutral-grip-lat-pulldown', 'straight-arm-cable-pulldown', 'machine-lat-pulldown'],
    beginnerTip: 'Try kneeling on the floor in front of a cable stack and imagine tucking your working elbow right into your side pocket.'
  },
  {
    id: 'seated-cable-row',
    name: 'Seated Cable Row',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['upper_back', 'lats'],
    secondaryMuscles: ['rear_delts', 'biceps', 'lower_back', 'forearms'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Attach a close V-grip handle to a low cable pulley, sit on the bench, and brace your feet against the footrests with knees slightly bent.',
      'Sit tall with a flat back and chest lifted, holding the handle with arms extended straight in front of you.',
      'Pull the handle smoothly toward your belly button by driving your elbows straight back close to your sides.',
      'Pinch your shoulder blades together and hold the peak contraction for one second while keeping your torso upright.',
      'Extend your arms slowly forward to let your shoulder blades glide open into a controlled stretch without rounding your lower back.'
    ],
    commonMistakes: [
      'Rocking back and forth aggressively like a rowing boat, which uses lower-back momentum instead of back muscle strength.',
      'Rounding the lumbar spine at the front of the rep; allow the shoulder blades to protract while keeping your lower back neutral.',
      'Pulling the handle up toward the neck with shrugged shoulders.'
    ],
    safetyTips: [
      'Keep a slight bend in your knees throughout the set to avoid locking out the joints and straining your hamstrings.',
      'Initiate lifting the stack off the rest by driving gently through your legs with a flat spine.',
      'Stop your torso upright at vertical rather than leaning far backward.'
    ],
    alternatives: ['wide-grip-seated-cable-row', 'seated-machine-row', 'single-arm-cable-row'],
    beginnerTip: 'Stay tall like a statue from the waist up and pull the handle right to your belly button while keeping your elbows close to your sides.'
  },
  {
    id: 'wide-grip-seated-cable-row',
    name: 'Wide-Grip Seated Cable Row',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['upper_back', 'rear_delts'],
    secondaryMuscles: ['traps', 'lats', 'biceps'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Attach a wide lat bar or wide neutral-grip bar to the low cable pulley and brace your feet securely on the footplates.',
      'Grip the bar overhand wider than shoulder width and sit upright with your chest proud and knees softly bent.',
      'Pull the bar directly toward your lower chest or sternum while letting your elbows flare outward at roughly 45 to 60 degrees.',
      'Squeeze your rhomboids, middle traps, and rear delts hard at the end of the pull for a full second.',
      'Return the bar slowly forward until your arms straighten and your upper back stretches without collapsing your posture.'
    ],
    commonMistakes: [
      'Shrugging the shoulders up toward the ears when pulling high; keep your neck long and upper traps relaxed.',
      'Leaning back past vertical to drag heavy weight to the chest.',
      'Pulling low toward the waist, which turns the exercise back into a standard lat row instead of an upper-back row.'
    ],
    safetyTips: [
      'Use lighter weight than your narrow V-grip row since the wide upper-back leverage is mechanically stricter.',
      'Keep your wrists flat and aligned with your forearms throughout the movement.',
      'Maintain a braced core to prevent your lower back from rounding under tension.'
    ],
    alternatives: ['seated-cable-row', 'chest-supported-t-bar-machine', 'kneeling-high-cable-row'],
    beginnerTip: 'Pull the wide bar toward the middle of your chest with elbows angled out—you should feel an intense squeeze between your shoulder blades.'
  },
  {
    id: 'single-arm-cable-row',
    name: 'Single-Arm Cable Row',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['lats', 'upper_back'],
    secondaryMuscles: ['rear_delts', 'biceps', 'obliques', 'forearms'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Set a cable pulley to chest or waist height with a single D-handle and either sit on a bench or take a staggered standing stance facing the stack.',
      'Grasp the handle with one hand, step back to create tension, and brace your core so your shoulders stay square.',
      'Allow your working arm to extend forward smoothly for a full stretch across your lat and upper back.',
      'Pull the handle back toward your hip, driving your elbow past your ribcage while keeping your torso stable and resisting rotation.',
      'Control the handle slowly forward on the eccentric phase, complete all reps, and switch sides.'
    ],
    commonMistakes: [
      'Twisting the entire torso violently open to jerk the weight backward; keep your hips and sternum facing forward.',
      'Standing too close to the stack so the plates rest down at the end of every rep, losing continuous cable tension.',
      'Shrugging the working shoulder upward instead of keeping it down and packed.'
    ],
    safetyTips: [
      'Step forward with the opposite foot of your working arm when standing for maximum anti-rotation balance.',
      'Avoid gripping so tightly that your forearm burns out before your back muscles.',
      'Match reps evenly across both arms, always starting with your non-dominant side.'
    ],
    alternatives: ['single-arm-dumbbell-row', 'seated-cable-row', 'meadows-row'],
    beginnerTip: 'Stand in a split stance with your opposite foot forward and pull the handle toward your hip while keeping your chest facing straight ahead.'
  },
  {
    id: 'straight-arm-cable-pulldown',
    name: 'Straight-Arm Cable Pulldown',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['lats'],
    secondaryMuscles: ['triceps', 'abs', 'rear_delts'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Attach a straight bar or rope to the highest cable pulley and stand two to three feet back facing the machine.',
      'Grip the attachment at shoulder width, hinge slightly forward at the hips with soft knees, and extend your arms overhead with a slight unlocked bend in the elbows.',
      'Depress your shoulder blades and brace your abs so your torso stays completely still.',
      'Sweep the attachment down in a wide arc toward your upper thighs using your lats while keeping your elbow angle fixed.',
      'Pause briefly to squeeze your lats tightly against your sides, then slowly raise the bar back overhead to shoulder or eye level.'
    ],
    commonMistakes: [
      'Bending and straightening the elbows on each rep, turning the lat isolation into a tricep pushdown.',
      'Bobbing the torso up and down to push heavy weight through the bottom of the arc.',
      'Letting the arms rise so high overhead that the lower back arches excessively.'
    ],
    safetyTips: [
      'Keep a slight 10- to 15-degree locked bend in your elbows to reduce joint strain while isolating shoulder extension.',
      'Choose light to moderate weight so you can maintain strict form and feel the lats contract directly.',
      'Exhale forcefully as you sweep the bar to your thighs to engage your core and stabilize your ribcage.'
    ],
    alternatives: ['pullover-machine', 'single-arm-lat-pulldown', 'wide-grip-lat-pulldown'],
    beginnerTip: 'Lock a tiny bend into your elbows and keep them frozen like stiff levers so your lats do all the work instead of your triceps.'
  },
  {
    id: 'cable-shrug',
    name: 'Cable Shrug',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['traps'],
    secondaryMuscles: ['forearms', 'upper_back'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Attach a straight bar to a low cable pulley or use two low single handles on a dual-pulley cable crossover machine.',
      'Stand tall just in front of the pulley with feet hip-width apart, arms straight, and core lightly braced.',
      'Step back slightly if using a single low bar so the cable angles subtly forward, creating smooth tension along the upper traps.',
      'Shrug your shoulders straight upward toward your ears without bending your elbows or leaning back.',
      'Hold the top squeeze for one full second, then slowly let the cable pull your shoulders back down into a stretch.'
    ],
    commonMistakes: [
      'Rolling the shoulders in circles instead of elevating straight up and lowering straight down.',
      'Bending the arms to curl the bar slightly upward on heavier stacks.',
      'Craning the head forward as the shoulders rise, creating neck tightness.'
    ],
    safetyTips: [
      'Use a dual cable station with D-handles at your sides for the most natural, joint-friendly shoulder line.',
      'Keep your chin gently tucked and spine tall throughout every repetition.',
      'Control the downward phase rather than letting the weight stack yank your shoulder joints suddenly.'
    ],
    alternatives: ['dumbbell-shrug', 'barbell-shrug', 'rack-pull'],
    beginnerTip: 'Cables keep smooth tension on your traps even at the bottom of the movement—go slow and hold every shrug for a full second.'
  },
  {
    id: 'kneeling-high-cable-row',
    name: 'Kneeling High Cable Row',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['lats', 'upper_back'],
    secondaryMuscles: ['rear_delts', 'biceps', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 75,
    steps: [
      'Attach a rope or twin D-handles to a high cable pulley and place a padded mat on the floor three to four feet back.',
      'Kneel tall on both knees with hips extended, glutes squeezed, and torso upright while reaching up to grasp the handles.',
      'Allow your arms to stretch up and forward at roughly a 45-degree angle toward the pulley.',
      'Pull the handles diagonally down and back toward your lower chest or ribs, driving your elbows back and squeezing your lats and mid-back.',
      'Pause briefly at full contraction, then slowly extend your arms back along the diagonal cable line.'
    ],
    commonMistakes: [
      'Sitting back onto the heels to use bodyweight momentum instead of staying tall on your knees.',
      'Shrugging the shoulders up toward the ears as the handles approach your chest.',
      'Arching the lower back excessively instead of keeping your glutes and abs engaged.'
    ],
    safetyTips: [
      'Use a foam pad or folded mat under your knees to prevent patellar discomfort on hard gym floors.',
      'Keep your weight moderate enough that the cable does not drag you forward off your knees.',
      'Maintain a neutral head position looking straight ahead throughout the set.'
    ],
    alternatives: ['plate-loaded-high-row', 'wide-grip-seated-cable-row', 'single-arm-lat-pulldown'],
    beginnerTip: 'Squeeze your glutes gently while kneeling tall so your torso stays rock-solid as you pull the handles diagonally toward your ribs.'
  },

  // =========================================================================
  // BACK - BODYWEIGHT (6)
  // =========================================================================
  {
    id: 'pull-up',
    name: 'Pull-Up',
    category: 'bodyweight',
    equipment: 'Pull-Up Bar',
    primaryMuscles: ['lats'],
    secondaryMuscles: ['upper_back', 'biceps', 'forearms', 'abs'],
    trackingType: 'bodyweight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 120,
    steps: [
      'Grip an overhead pull-up bar with an overhand grip slightly wider than shoulder width and step off into a full dead hang.',
      'Engage your core and glutes so your body forms a slight hollow line without swinging your legs.',
      'Initiate the pull by drawing your shoulder blades down and back before bending your elbows.',
      'Drive your elbows toward your ribs and pull your chest toward the bar until your chin clears the top cleanly.',
      'Lower yourself slowly under full control back to completely straight arms before beginning the next rep.'
    ],
    commonMistakes: [
      'Kipping or kicking the knees upward to force the chin over the bar; keep your legs still for strict back development.',
      'Stopping halfway down instead of extending to a full hang, which robs you of lat stretch and strength.',
      'Craning the neck sharply upward to barely scrape the chin over while the chest stays low.'
    ],
    safetyTips: [
      'Use a step or box to reach high bars instead of jumping aggressively into a shoulder-jarring catch.',
      'Keep your shoulders active at the bottom rather than dropping violently into loose joints.',
      'Use resistance bands or the assisted pull-up machine if you cannot yet complete 4 strict full-range reps.'
    ],
    alternatives: ['assisted-pull-up-machine', 'neutral-grip-pull-up', 'wide-grip-lat-pulldown'],
    beginnerTip: 'If you cannot do a full pull-up yet, step up to the top and practice lowering yourself down as slowly as possible for 3 to 5 seconds.'
  },
  {
    id: 'chin-up',
    name: 'Chin-Up',
    category: 'bodyweight',
    equipment: 'Pull-Up Bar',
    primaryMuscles: ['lats', 'biceps'],
    secondaryMuscles: ['upper_back', 'forearms', 'abs'],
    trackingType: 'bodyweight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 120,
    steps: [
      'Grasp a pull-up bar with an underhand (supinated) grip right at shoulder width so your palms face toward you.',
      'Hang smoothly with arms straight, brace your abs, and cross your ankles lightly behind you or keep legs straight together.',
      'Pull your shoulder blades down and drive your elbows straight down toward your hips.',
      'Continue pulling smoothly until your chin clears the bar and your upper chest approaches your hands.',
      'Lower yourself slowly over two to three seconds back to full elbow extension without swinging.'
    ],
    commonMistakes: [
      'Rounding the shoulders forward at the top as you strain to clear the bar; keep your chest lifted toward the bar.',
      'Cutting off the bottom third of the rep to avoid the hardest stretch position.',
      'Gripping too wide with palms up, which causes uncomfortable wrist and inner-elbow strain.'
    ],
    safetyTips: [
      'Avoid dropping rapidly into the bottom lockout, as sudden traction can irritate the distal biceps tendon.',
      'Warm up your elbows and wrists thoroughly before high-volume or weighted chin-up sets.',
      'Keep your hands strictly shoulder-width apart for optimal wrist alignment.'
    ],
    alternatives: ['underhand-lat-pulldown', 'neutral-grip-pull-up', 'assisted-pull-up-machine'],
    beginnerTip: 'Chin-ups are usually easier than overhand pull-ups because your biceps help out—making them a great first goal for bodyweight pulling.'
  },
  {
    id: 'neutral-grip-pull-up',
    name: 'Neutral-Grip Pull-Up',
    category: 'bodyweight',
    equipment: 'Pull-Up Bar',
    primaryMuscles: ['lats'],
    secondaryMuscles: ['upper_back', 'biceps', 'forearms', 'abs'],
    trackingType: 'bodyweight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 120,
    steps: [
      'Grip a pair of parallel neutral-grip pull-up handles with palms facing each other at roughly shoulder width.',
      'Settle into a straight-arm hang while bracing your core and keeping your legs steady.',
      'Depress your shoulder blades away from your ears and drive your elbows straight down toward your waist.',
      'Pull smoothly until your chest rises close to the handles and your chin clears above hand level.',
      'Lower yourself under complete control back to a full arm stretch before starting the next repetition.'
    ],
    commonMistakes: [
      'Swinging the torso forward and back like a pendulum between reps; pause briefly at the bottom to kill momentum.',
      'Pulling with rounded upper-back posture instead of driving the chest proudly toward the handles.',
      'Performing rapid half-reps without locking out cleanly at the bottom.'
    ],
    safetyTips: [
      'The neutral grip places the shoulders, elbows, and wrists in their most joint-friendly position for vertical pulling.',
      'Step down gently onto a platform after finishing your set rather than dropping from height onto stiff knees.',
      'Ensure chalk or dry hands give you a secure grip on parallel bars.'
    ],
    alternatives: ['pull-up', 'chin-up', 'neutral-grip-lat-pulldown'],
    beginnerTip: 'If standard pull-ups bother your shoulders or elbows, parallel neutral handles are the most comfortable way to build vertical pulling strength.'
  },
  {
    id: 'inverted-row',
    name: 'Inverted Bodyweight Row',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['upper_back', 'lats'],
    secondaryMuscles: ['rear_delts', 'biceps', 'abs', 'forearms'],
    trackingType: 'bodyweight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Set a barbell securely in a squat rack or Smith machine around waist height, or adjust suspension straps to mid-torso length.',
      'Lie underneath the bar, grip it overhand slightly wider than shoulder width, and walk your feet forward until your body hangs straight from heels to shoulders.',
      'Squeeze your glutes and brace your abs so your hips do not sag toward the floor.',
      'Pull your chest smoothly up to touch the bar by driving your elbows back at 45 degrees and squeezing your shoulder blades together.',
      'Lower your body slowly back to straight arms while maintaining a rigid plank line.'
    ],
    commonMistakes: [
      'Letting the hips droop toward the ground, which breaks body alignment and shortens the pull; keep glutes tight.',
      'Thrusting the hips upward violently to heave the chest to the bar.',
      'Jutting the chin forward to touch the bar with the neck instead of pulling the sternum up.'
    ],
    safetyTips: [
      'If using a barbell in a power rack, always position your body so you pull the bar into the rack uprights rather than out of the J-hooks.',
      'Adjust difficulty easily by bending your knees (easier) or raising the bar height before progressing to straight legs.',
      'Ensure your heel surface is non-slip so your feet do not slide forward mid-set.'
    ],
    alternatives: ['seated-cable-row', 'chest-supported-dumbbell-row', 'assisted-pull-up-machine'],
    beginnerTip: 'You can make this exercise easier instantly by setting the bar higher or bending your knees with feet flat on the floor.'
  },
  {
    id: 'hyperextension-back-extension',
    name: '45-Degree Back Extension',
    category: 'bodyweight',
    equipment: 'Hyperextension Bench',
    primaryMuscles: ['lower_back', 'glutes'],
    secondaryMuscles: ['hamstrings'],
    trackingType: 'bodyweight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 75,
    steps: [
      'Adjust the 45-degree Roman chair pad so the top edge sits right below your hip crease, allowing your torso to hinge freely.',
      'Lock your ankles firmly under the rear rollers, place your feet flat against the plate, and cross your arms over your chest.',
      'Keeping your spine straight and chin tucked gently, hinge forward at the hips until your torso approaches a 90-degree angle to your legs.',
      'Contract your glutes, hamstrings, and lower back smoothly to raise your torso until your body forms a straight diagonal line.',
      'Hold the aligned top position for one second without overarching, then lower slowly under control.'
    ],
    commonMistakes: [
      'Hyperextending far above parallel into a banana-shaped arch, which compresses lumbar discs; stop as soon as your body forms a straight line.',
      'Setting the thigh pad too high on the stomach, forcing the lumbar spine to bend instead of hinging at the hips.',
      'Swinging up and down rapidly instead of squeezing the glutes and erectors deliberately.'
    ],
    safetyTips: [
      'Master strict bodyweight reps before holding a weight plate or dumbbell across your chest.',
      'Keep your ribs lightly braced down at the top to prevent excessive lower-back arching.',
      'Step carefully onto the side pegs when mounting and dismounting the bench.'
    ],
    alternatives: ['back-extension-machine', 'superman-hold', 'barbell-good-morning'],
    beginnerTip: 'Adjust the pad right below your hip bones and stop rising the moment your back and legs form one straight line.'
  },
  {
    id: 'superman-hold',
    name: 'Superman Hold',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['lower_back'],
    secondaryMuscles: ['glutes', 'upper_back', 'hamstrings'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 45,
    steps: [
      'Lie face down on a comfortable exercise mat with your legs straight behind you and arms extended overhead in a gentle Y-shape.',
      'Keep your forehead hovered just off the mat with your gaze directed straight down to maintain a neutral neck.',
      'Squeeze your glutes and spinal erectors simultaneously to lift your chest, arms, and thighs a few inches off the floor.',
      'Hold this lifted position steadily while breathing calmly and keeping your shoulders pulled away from your ears.',
      'Lower your limbs gently back to the mat once your target time is reached or form begins to fade.'
    ],
    commonMistakes: [
      'Craning the head sharply upward to look forward, which strains the cervical spine; keep your eyes on the floor.',
      'Holding the breath tightly during the isometric hold; breathe steadily through your nose and mouth.',
      'Jerking the limbs high off the mat with forceful lower-back compression rather than lifting smoothly.'
    ],
    safetyTips: [
      'Focus on lengthening outward through your fingertips and toes rather than bending your back as high as possible.',
      'Bend your elbows into a W-shape at your sides if overhead arm extension feels tight in your shoulders.',
      'Stop the hold if you feel sharp pinching in your lumbar spine rather than even muscular engagement.'
    ],
    alternatives: ['hyperextension-back-extension', 'back-extension-machine', 'inverted-row'],
    beginnerTip: 'Focus on stretching long from fingers to toes while looking straight down at the floor—you only need to lift a few inches.'
  },

  // =========================================================================
  // BICEPS (13)
  // =========================================================================
  {
    id: 'barbell-bicep-curl',
    name: 'Barbell Bicep Curl',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['biceps'],
    secondaryMuscles: ['forearms'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 75,
    steps: [
      'Stand upright with feet hip-width apart and grip a straight barbell underhand right at shoulder width.',
      'Tuck your elbows gently at your sides, brace your abs and glutes, and let the bar rest smoothly across your upper thighs.',
      'Curl the barbell upward in a smooth arc toward your shoulders by flexing strictly at the elbows while keeping your upper arms quiet.',
      'Squeeze your biceps hard at the top without letting the bar rest vertically on your forearms.',
      'Lower the barbell slowly over two to three seconds back to full arm extension before starting the next rep.'
    ],
    commonMistakes: [
      'Swinging the hips forward and leaning far backward to heave excessive weight up, stealing tension from the biceps.',
      'Driving the elbows far forward at the top so the front delts take over the lift.',
      'Cutting off the bottom extension and performing bouncy half-reps.'
    ],
    safetyTips: [
      'Switch to an EZ-bar if the flat straight-bar supination causes wrist or inner-forearm discomfort.',
      'Keep your wrists straight and neutral rather than letting them bend backward under heavy loads.',
      'Maintain a braced core to prevent lower-back strain on challenging final reps.'
    ],
    alternatives: ['ez-bar-curl', 'dumbbell-bicep-curl', 'cable-bicep-curl'],
    beginnerTip: 'Imagine gluing your elbows to the sides of your ribcage so only your forearms move while lifting and lowering the bar.'
  },
  {
    id: 'ez-bar-curl',
    name: 'EZ-Bar Curl',
    category: 'free_weights',
    equipment: 'EZ-Bar',
    primaryMuscles: ['biceps'],
    secondaryMuscles: ['forearms'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 75,
    steps: [
      'Stand tall with feet shoulder-width apart and grasp an EZ-bar on the angled outer or inner cambers with palms angled slightly inward.',
      'Pin your upper arms comfortably alongside your ribs, brace your core, and start with arms straight.',
      'Curl the bar smoothly upward toward your shoulders while keeping your wrists straight and torso motionless.',
      'Pause at the top of the rep to squeeze your biceps tightly without collapsing your elbows forward.',
      'Lower the bar under strict control until your arms fully straighten at your thighs.'
    ],
    commonMistakes: [
      'Using lower-back swing to launch the bar off the thighs on heavy reps.',
      'Dropping the weight rapidly on the eccentric phase instead of resisting gravity.',
      'Flexing the wrists upward at the top, shifting tension into the wrist flexors instead of the biceps.'
    ],
    safetyTips: [
      'Use spring collars or clamp clips on the EZ-bar so plates cannot shift during the curl arc.',
      'The angled handles naturally reduce wrist and medial elbow torque compared to a straight bar.',
      'Keep your shoulders pulled gently down and back so your traps do not shrug.'
    ],
    alternatives: ['barbell-bicep-curl', 'preacher-curl-ez-bar', 'cable-bicep-curl'],
    beginnerTip: 'The wavy bends on an EZ-bar are much easier on your wrists than a straight barbell—hold the outer angled grips for a comfortable, strong curl.'
  },
  {
    id: 'dumbbell-bicep-curl',
    name: 'Standing Dumbbell Bicep Curl',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['biceps'],
    secondaryMuscles: ['forearms'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Stand upright holding a pair of dumbbells at your sides with palms facing inward or forward and elbows resting near your ribs.',
      'Brace your core and keep your shoulders relaxed down away from your ears.',
      'Curl either both dumbbells together or one arm at a time upward, rotating your palms completely upward (supinating) as you lift.',
      'Squeeze your biceps firmly at shoulder height with your pinky side turned slightly higher for peak contraction.',
      'Lower the dumbbells slowly back to full extension at your sides without letting momentum swing your torso.'
    ],
    commonMistakes: [
      'Leaning sideways or rocking backward on alternating reps to muscle heavy dumbbells upward.',
      'Allowing the elbows to drift far forward out of position at the top of every curl.',
      'Rushing through the lowering phase instead of controlling the full stretch.'
    ],
    safetyTips: [
      'Keep your wrists aligned straight with your forearms throughout the rotation.',
      'Sit upright on a bench with back support if you find yourself tempted to swing your torso.',
      'Train both arms equally so your dominant side cannot mask strength imbalances.'
    ],
    alternatives: ['incline-dumbbell-curl', 'hammer-curl', 'ez-bar-curl'],
    beginnerTip: 'Turn your pinky finger slightly up toward the ceiling at the top of each curl—that twist fully fires the bicep.'
  },
  {
    id: 'hammer-curl',
    name: 'Dumbbell Hammer Curl',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['biceps', 'forearms'],
    secondaryMuscles: [],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Stand tall holding a pair of dumbbells at your sides with a neutral thumb-up grip so your palms face your thighs.',
      'Keep your elbows anchored close to your torso and brace your abs lightly to prevent torso sway.',
      'Curl the dumbbells upward toward your front shoulders while keeping your palms facing inward throughout the entire range of motion.',
      'Pause briefly at the top to squeeze your outer biceps, brachialis, and forearms firmly.',
      'Lower the dumbbells smoothly under control until your arms hang straight at your sides.'
    ],
    commonMistakes: [
      'Rotating the wrists open mid-rep, turning the hammer curl into a regular supinated curl.',
      'Swinging the dumbbells across the torso wildly with shoulder momentum; keep the path clean and controlled.',
      'Using excessively heavy dumbbells that force your upper back to rock backward.'
    ],
    safetyTips: [
      'The neutral wrist position is very gentle on the elbow and wrist tendons, making it great for joint longevity.',
      'Keep your grip firm and wrists rigid so the dumbbell head does not droop downward.',
      'Control the descent completely to maximize forearm and brachialis development.'
    ],
    alternatives: ['rope-hammer-curl', 'reverse-ez-bar-curl', 'dumbbell-bicep-curl'],
    beginnerTip: 'Keep your thumbs pointed straight up the whole time like you are swinging hammers—this builds thicker arms and stronger forearms.'
  },
  {
    id: 'incline-dumbbell-curl',
    name: 'Incline Dumbbell Curl',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['biceps'],
    secondaryMuscles: ['forearms'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 75,
    steps: [
      'Set an incline bench to a 45- to 60-degree angle and sit back with your head, upper back, and glutes resting against the pad.',
      'Hold a pair of dumbbells with arms hanging straight down behind your torso and palms facing forward.',
      'Keep your upper arms pinned back perpendicular to the floor as you curl the dumbbells smoothly upward.',
      'Squeeze your biceps firmly at the top without letting your elbows swing forward past your ribs.',
      'Lower the dumbbells slowly back down to full extension so the long head of the biceps reaches a deep stretch.'
    ],
    commonMistakes: [
      'Sweeping the elbows far forward as the dumbbells rise, which eliminates the unique stretched-position benefit of the incline angle.',
      'Setting the bench too flat (below 45 degrees), which can irritate the front of the shoulder joint under heavy weight.',
      'Lifting the head and upper back off the bench to help heave the weights up.'
    ],
    safetyTips: [
      'Use lighter dumbbells than your standing curl because the stretched starting position puts greater leverage demand on the biceps tendon.',
      'Keep your shoulder blades gently retracted against the pad to protect the anterior shoulder capsule.',
      'Avoid bouncing out of the stretched bottom position; initiate every rep smoothly.'
    ],
    alternatives: ['bayesian-cable-curl', 'dumbbell-bicep-curl', 'spider-curl'],
    beginnerTip: 'Grab lighter weights than you normally curl and keep your elbows hanging straight beneath your shoulders throughout the entire set.'
  },
  {
    id: 'concentration-curl',
    name: 'Seated Concentration Curl',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['biceps'],
    secondaryMuscles: ['forearms'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Sit near the end of a flat bench with your feet planted wider than shoulder width and lean your torso slightly forward.',
      'Hold a dumbbell in your right hand with palm facing up and brace the back of your right upper arm firmly against the inside of your right thigh.',
      'Place your left hand on your left thigh for balance and allow your right arm to straighten fully toward the floor.',
      'Curl the dumbbell smoothly upward toward your right shoulder while keeping your upper arm locked motionless against your inner leg.',
      'Hold the intense peak squeeze for one full second, then lower the weight slowly back to full extension before switching arms.'
    ],
    commonMistakes: [
      'Resting the bony tip of the elbow directly on top of the kneecap instead of bracing the triceps meat against the inner thigh.',
      'Rolling the working shoulder upward to cheat the weight higher at the top of the rep.',
      'Rushing through reps without pausing at peak contraction.'
    ],
    safetyTips: [
      'Avoid hunching your lower back heavily; hinge gently from the hips with a long spine.',
      'Use a strict, moderate weight that allows complete isolation without torso rocking.',
      'Start with your weaker arm first and match that exact rep count on your stronger arm.'
    ],
    alternatives: ['preacher-curl-ez-bar', 'spider-curl', 'dumbbell-bicep-curl'],
    beginnerTip: 'Press the back of your upper arm flat against your inner thigh—this acts like a built-in preacher pad so you cannot cheat.'
  },
  {
    id: 'preacher-curl-ez-bar',
    name: 'EZ-Bar Preacher Curl',
    category: 'free_weights',
    equipment: 'EZ-Bar',
    primaryMuscles: ['biceps'],
    secondaryMuscles: ['forearms'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 75,
    steps: [
      'Adjust the preacher bench seat height so your armpits fit snugly over the top edge of the angled pad with your chest resting comfortably against it.',
      'Grip an EZ-bar at shoulder width on the angled inner or outer handles and settle the backs of your upper arms flat onto the pad.',
      'Lower the bar slowly under full control until your elbows are nearly straight while keeping smooth tension in your biceps.',
      'Curl the EZ-bar upward smoothly toward your shoulders, stopping just before the forearms go completely vertical so tension stays on the biceps.',
      'Squeeze firmly at the top, then lower the bar deliberately for two to three seconds on every repetition.'
    ],
    commonMistakes: [
      'Dropping heavy weight violently into a snapped elbow lockout at the bottom, which puts high stress on the distal biceps tendon.',
      'Lifting the hips off the seat and pulling the shoulders backward to heave the bar up.',
      'Curling all the way back to the chin where gravity no longer resists the biceps.'
    ],
    safetyTips: [
      'Keep the bottom third of the descent slow and controlled—never bounce out of full extension on a preacher pad.',
      'Ask a partner for a handoff or rack the bar carefully onto the catch pins at the end of tough sets.',
      'Choose manageable weights because the pad eliminates all body English.'
    ],
    alternatives: ['preacher-curl-machine', 'spider-curl', 'concentration-curl'],
    beginnerTip: 'Lower the bar slowly at the bottom and never drop it into a sudden locked-out elbow—smooth control builds bigger, safer biceps.'
  },
  {
    id: 'preacher-curl-machine',
    name: 'Machine Preacher Curl',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['biceps'],
    secondaryMuscles: ['forearms'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Adjust the seat height so the backs of your upper arms rest flat along the angled pad and your elbows align directly with the machine pivot cam.',
      'Sit firmly with your chest pressed lightly against the top edge of the pad and grasp the handles with an underhand grip.',
      'Curl the handles smoothly upward in an arc toward your shoulders by flexing strictly through your biceps.',
      'Pause for one full second at the top contraction while keeping your wrists neutral and elbows anchored to the pad.',
      'Lower the lever slowly back down toward full extension without letting the weight stack bang between reps.'
    ],
    commonMistakes: [
      'Setting the seat too high or too low so the elbows sit misaligned from the cam axis, creating joint discomfort.',
      'Lifting the elbows off the pad as you pull to force extra reps with shoulder momentum.',
      'Letting the weight drop fast at the bottom and snapping the elbow joint.'
    ],
    safetyTips: [
      'Align your elbow crease directly with the red dot or pivot bolt on the side of the machine.',
      'Keep your shoulders relaxed down away from your ears throughout the entire set.',
      'Start with a light warm-up set to groove the fixed arc comfortably.'
    ],
    alternatives: ['preacher-curl-ez-bar', 'cable-bicep-curl', 'concentration-curl'],
    beginnerTip: 'Line your elbows up directly with the round pivot hinge on the side of the machine—that makes the motion feel smooth and natural.'
  },
  {
    id: 'cable-bicep-curl',
    name: 'Standing Cable Bicep Curl',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['biceps'],
    secondaryMuscles: ['forearms'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Attach a straight bar or EZ-curl bar attachment to a low cable pulley and stand one to two feet back facing the stack.',
      'Grip the bar underhand at shoulder width, stand tall with knees soft, and tuck your elbows securely against your sides.',
      'Start with your arms fully extended and slight cable tension already pulling downward.',
      'Curl the bar smoothly upward toward your upper chest while keeping your upper arms quiet and wrists flat.',
      'Squeeze your biceps firmly at the top, then resist the cable slowly back down to straight arms without letting the plates touch.'
    ],
    commonMistakes: [
      'Standing too far away from the stack so the cable pulls horizontally instead of cleanly upward along the curl arc.',
      'Leaning backward as you pull to turn the curl into a cable row.',
      'Letting the elbows travel far forward toward the pulley as the bar rises.'
    ],
    safetyTips: [
      'Verify the carabiner clip is fully closed on the attachment before pulling against heavy cable tension.',
      'Keep your core braced and feet staggered slightly if needed to keep your torso steady.',
      'Use a swiveling EZ-bar attachment if a straight bar irritates your wrists.'
    ],
    alternatives: ['ez-bar-curl', 'bayesian-cable-curl', 'barbell-bicep-curl'],
    beginnerTip: 'Unlike free weights, the cable keeps steady tension even at the very top of the curl—hold that peak squeeze for a full second.'
  },
  {
    id: 'rope-hammer-curl',
    name: 'Cable Rope Hammer Curl',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['biceps', 'forearms'],
    secondaryMuscles: [],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Attach a double-ended tricep rope to a low cable pulley and stand upright facing the machine.',
      'Grasp each end of the rope with a neutral thumb-up grip, stepping back slightly so the weight clears the stack with arms extended.',
      'Anchor your elbows firmly against your ribs and brace your core to eliminate torso sway.',
      'Curl the rope ends smoothly upward toward your shoulders, pulling the handles slightly apart near the top for a deep contraction.',
      'Lower the rope slowly back to full extension under continuous cable tension.'
    ],
    commonMistakes: [
      'Swinging the hips and shoulders backward to haul heavy weight stacks upward.',
      'Allowing the elbows to drift forward away from the torso on every rep.',
      'Releasing tension suddenly on the lowering phase so the plates crash together.'
    ],
    safetyTips: [
      'Keep your wrists straight and neutral so the rope pulls cleanly through your palms without wrist bend.',
      'Take a slight staggered stance if heavy loads pull your chest forward toward the stack.',
      'Grip firmly near the rubber stoppers so your hands do not slip along the rope.'
    ],
    alternatives: ['hammer-curl', 'cable-bicep-curl', 'reverse-ez-bar-curl'],
    beginnerTip: 'Keep your thumbs pointing upward and pull the two ends of the rope slightly apart near your shoulders for an awesome outer-arm burn.'
  },
  {
    id: 'bayesian-cable-curl',
    name: 'Bayesian Cable Curl',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['biceps'],
    secondaryMuscles: ['forearms'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Attach a single D-handle to a cable pulley set near wrist or low-hip height and stand facing away from the machine.',
      'Grasp the handle with one hand, palm facing forward, and take one to two steps forward so your arm is pulled slightly behind your torso into a stretched position.',
      'Adopt a stable staggered stance, brace your core, and lock your shoulder and upper arm slightly behind your midline.',
      'Curl the handle smoothly forward and upward toward your shoulder without letting your elbow swing forward in front of your body.',
      'Hold the contraction at the top briefly, then slowly let the cable draw your hand back behind your hip into a full stretch before switching arms.'
    ],
    commonMistakes: [
      'Stepping too far away from the stack so the shoulder gets yanked painfully backward into hyperextension.',
      'Swinging the elbow forward past the ribs as you curl, which removes the stretched-position tension.',
      'Twisting the torso away from the pulley to help heave the weight forward.'
    ],
    safetyTips: [
      'Set the pulley slightly higher (around mid-thigh or wrist height) if the lowest setting causes front-shoulder discomfort.',
      'Start with lighter weight than standard cable curls to respect the stretched biceps leverage.',
      'Control the final inch of the stretch smoothly rather than relaxing completely into the shoulder joint.'
    ],
    alternatives: ['incline-dumbbell-curl', 'cable-bicep-curl', 'dumbbell-bicep-curl'],
    beginnerTip: 'Face away from the cable stack and step just far enough forward that your arm trails slightly behind your hip—keep your elbow parked there.'
  },
  {
    id: 'spider-curl',
    name: 'Spider Curl',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['biceps'],
    secondaryMuscles: ['forearms'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 75,
    steps: [
      'Set an incline bench to roughly 45 degrees and lie chest-down over the top pad with your feet planted firmly behind you.',
      'Hold a pair of dumbbells or an EZ-bar with arms hanging straight down vertically in front of the bench and palms facing forward.',
      'Keep your upper arms fixed vertically perpendicular to the floor as you curl the weights upward toward your shoulders.',
      'Squeeze your biceps intensely at the top where horizontal leverage is maximized, holding for one full second.',
      'Lower the weights slowly back to full straight-arm extension without letting your arms swing backward.'
    ],
    commonMistakes: [
      'Swinging the weights backward toward the bench legs to build momentum out of the bottom.',
      'Lifting the chest off the bench pad to heave the dumbbells higher.',
      'Rushing through the peak contraction where spider curls deliver their strongest stimulus.'
    ],
    safetyTips: [
      'Position your upper chest slightly over the top edge of the bench so your neck stays relaxed and airways unobstructed.',
      'Use light to moderate weight because strict vertical arms make cheating impossible.',
      'Brace your toes solidly into the floor so you do not slide upward on the bench.'
    ],
    alternatives: ['preacher-curl-ez-bar', 'concentration-curl', 'incline-dumbbell-curl'],
    beginnerTip: 'Let your arms hang straight down like ropes over the front of an incline bench and curl up strictly without letting your elbows swing back.'
  },
  {
    id: 'reverse-ez-bar-curl',
    name: 'Reverse EZ-Bar Curl',
    category: 'free_weights',
    equipment: 'EZ-Bar',
    primaryMuscles: ['forearms', 'biceps'],
    secondaryMuscles: [],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Stand upright with feet hip-width apart and grip an EZ-bar with an overhand (pronated) grip at shoulder width so your palms face down.',
      'Tuck your elbows neatly at your sides, straighten your wrists, and brace your core.',
      'Curl the bar smoothly upward toward your shoulders while keeping the backs of your hands facing upward and wrists flat.',
      'Pause briefly at the top to squeeze your forearm extensors, brachioradialis, and upper arms.',
      'Lower the bar slowly back to full extension across your thighs under strict control.'
    ],
    commonMistakes: [
      'Letting the wrists droop limply downward during the lift instead of holding them straight and strong.',
      'Flaring the elbows far out to the sides as the bar rises.',
      'Using excessive weight that forces body swing and compromises forearm activation.'
    ],
    safetyTips: [
      'Choose noticeably lighter weight than your standard underhand EZ-bar curl, as the pronated grip reduces biceps leverage.',
      'Avoid using a thumbless grip if your palms sweat; wrap your thumbs securely around the bar.',
      'Stop if you feel sharp lateral elbow pain and reduce load to build tendon tolerance gradually.'
    ],
    alternatives: ['hammer-curl', 'rope-hammer-curl', 'reverse-wrist-curl'],
    beginnerTip: 'Use much lighter weight than a normal curl and keep your knuckles flat with your forearms as you lift.'
  },

  // =========================================================================
  // TRICEPS (13)
  // =========================================================================
  {
    id: 'close-grip-bench-press',
    name: 'Close-Grip Barbell Bench Press',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['triceps'],
    secondaryMuscles: ['chest', 'front_delts'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 120,
    steps: [
      'Lie flat on a bench with eyes beneath the barbell, retract your shoulder blades onto the pad, and plant your feet solidly on the floor.',
      'Grip the barbell right at shoulder width—not touching hands together—so your forearms stay vertical at the bottom.',
      'Unrack the bar straight over your shoulders, brace your core, and lower the bar smoothly toward your lower chest while keeping your elbows tucked close to your torso.',
      'Touch your lower sternum lightly under full control without bouncing the bar off your ribcage.',
      'Press the bar forcefully back up to lockout by driving through your triceps while keeping your shoulders pinned to the bench.'
    ],
    commonMistakes: [
      'Placing the hands only a few inches apart, which wrenches the wrists and destabilizes the bar without adding extra tricep activation.',
      'Flaring the elbows wide to the sides, turning the lift back into a regular chest press.',
      'Bouncing the bar off the sternum or lifting the glutes off the bench on heavy reps.'
    ],
    safetyTips: [
      'Always use safety catch bars or a reliable spotter when bench pressing with barbells.',
      'Keep your wrists stacked vertically over your elbows rather than letting the bar bend your hands backward.',
      'Lower the bar slightly lower on your chest than a wide-grip bench press to keep the shoulders comfortable.'
    ],
    alternatives: ['tricep-dips', 'diamond-push-up', 'ez-bar-skull-crusher'],
    beginnerTip: 'Keep your hands about shoulder-width apart rather than touching—you will get maximum tricep work without hurting your wrists.'
  },
  {
    id: 'ez-bar-skull-crusher',
    name: 'EZ-Bar Skull Crusher',
    category: 'free_weights',
    equipment: 'EZ-Bar',
    primaryMuscles: ['triceps'],
    secondaryMuscles: ['forearms'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Lie flat on a bench with feet firmly planted and press an EZ-bar straight up over your upper chest using the inner angled grips.',
      'Angle your upper arms slightly backward by about 15 degrees behind vertical to keep constant tension on the triceps long head.',
      'Keeping your upper arms frozen in that angled position, bend strictly at the elbows to lower the bar slowly behind the crown of your head.',
      'Pause briefly once you feel a deep stretch in your triceps without letting the bar drift awkwardly.',
      'Extend your elbows smoothly back toward the starting position above your upper chest, squeezing your triceps firmly at lockout.'
    ],
    commonMistakes: [
      'Flaring the elbows far outward during the descent, reducing tricep load and irritating the elbow joints.',
      'Lowering the bar straight down onto the nose with vertical upper arms, which removes tension at the top and risks elbow pain.',
      'Using excessive weight and turning the movement into a sloppy pullover-press combo.'
    ],
    safetyTips: [
      'Warm up your elbows thoroughly with cable pushdowns before loading heavy skull crushers.',
      'Lowering the bar behind the top of your head is both safer for your face and better for triceps stretch.',
      'Keep collars tightly secured on the EZ-bar whenever lifting weight directly over your head.'
    ],
    alternatives: ['dumbbell-skull-crusher', 'overhead-cable-tricep-extension', 'close-grip-bench-press'],
    beginnerTip: 'Tilt your arms slightly back toward your head before bending your elbows—this keeps tension on your triceps and feels much kinder on your elbows.'
  },
  {
    id: 'dumbbell-skull-crusher',
    name: 'Dumbbell Skull Crusher',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['triceps'],
    secondaryMuscles: ['forearms'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 75,
    steps: [
      'Lie flat on a bench holding a pair of dumbbells straight above your shoulders with a neutral palm-in grip.',
      'Tilt your upper arms slightly backward toward your head so your triceps stay loaded even at lockout.',
      'Bend strictly at the elbows to lower the dumbbells smoothly past the sides of your head until the rear ends nearly touch your shoulders.',
      'Hold the stretched bottom position briefly while keeping your elbows pointed steadily toward the ceiling.',
      'Extend both elbows cleanly back to lockout, squeezing the backs of your arms without locking the shoulders forward.'
    ],
    commonMistakes: [
      'Letting the elbows splay wide apart as the weights descend, which shifts stress onto the medial elbow.',
      'Dropping the dumbbells too quickly toward the shoulders and bouncing out of the bottom.',
      'Allowing one arm to lag behind or drift out of alignment with the other.'
    ],
    safetyTips: [
      'The neutral hammer grip with independent dumbbells lets each wrist and elbow track along its most comfortable natural path.',
      'Keep a firm grip on the handles at all times while weights pass beside your head.',
      'When finished, bring the dumbbells safely to your chest before sitting up rather than dropping them backward.'
    ],
    alternatives: ['ez-bar-skull-crusher', 'overhead-dumbbell-tricep-extension', 'overhead-cable-tricep-extension'],
    beginnerTip: 'Dumbbells let each arm move freely beside your ears—keep your elbows pointed steadily at the ceiling the entire set.'
  },
  {
    id: 'overhead-dumbbell-tricep-extension',
    name: 'Seated Overhead Dumbbell Tricep Extension',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['triceps'],
    secondaryMuscles: ['abs'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 75,
    steps: [
      'Sit upright on a short-back utility bench with feet planted firmly and brace your core so your lower back stays neutral.',
      'Hold one dumbbell vertically with both hands cupped beneath the top plate and press it smoothly straight overhead.',
      'Keep your upper arms positioned close beside your ears with elbows pointing forward and slightly upward.',
      'Bend your elbows slowly to lower the dumbbell behind your head until your forearms pass parallel and your triceps feel a deep stretch.',
      'Press the dumbbell smoothly back up to full elbow extension overhead while squeezing your triceps firmly.'
    ],
    commonMistakes: [
      'Arching the lower back sharply backward as the dumbbell drops behind the head; brace your abs and keep ribs down.',
      'Letting the elbows flare wide out to the sides, which reduces long-head tricep stretch and strains the shoulders.',
      'Cutting off the bottom half of the movement instead of lowering into a comfortable stretch.'
    ],
    safetyTips: [
      'Check that the dumbbell plates are tightly fastened if using spin-lock or adjustable dumbbells before lifting overhead.',
      'Lower the dumbbell smoothly onto your shoulder first when finishing your set rather than dropping it behind your neck.',
      'Use a bench with low back support so the pad does not block the dumbbell behind your head.'
    ],
    alternatives: ['single-arm-overhead-tricep-extension', 'overhead-cable-tricep-extension', 'dumbbell-skull-crusher'],
    beginnerTip: 'Cup your palms flat under the top head of the dumbbell in a diamond shape and hug your elbows in toward your ears.'
  },
  {
    id: 'single-arm-overhead-tricep-extension',
    name: 'Single-Arm Overhead Dumbbell Tricep Extension',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['triceps'],
    secondaryMuscles: ['abs'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Sit upright or stand tall holding one dumbbell in your right hand and press it directly overhead with your palm facing inward.',
      'Brace your core and place your left hand gently on your ribs or across your waist for stability without leaning sideways.',
      'Keep your right upper arm vertical beside your ear as you slowly bend your elbow to lower the dumbbell behind your neck and opposite shoulder.',
      'Pause briefly once you achieve a deep stretch down the back of your upper arm.',
      'Extend your right elbow smoothly back up to full lockout overhead, complete all reps, and switch arms.'
    ],
    commonMistakes: [
      'Tilting the torso heavily sideways away from the working arm to compensate for tight shoulders.',
      'Allowing the working elbow to drift forward and outward instead of keeping it pointed steadily upward.',
      'Using too heavy a dumbbell and jerking the shoulder to start the extension.'
    ],
    safetyTips: [
      'Start with a light dumbbell to verify you have smooth overhead shoulder mobility without neck craning.',
      'Keep your chin neutral looking forward so the dumbbell clears smoothly behind your head.',
      'Always start with your weaker arm and match that rep count on your stronger arm.'
    ],
    alternatives: ['overhead-dumbbell-tricep-extension', 'overhead-cable-tricep-extension', 'single-arm-cable-tricep-kickback'],
    beginnerTip: 'Start light and use your free hand to feel your ribs staying steady—avoid leaning sideways as you press the weight up.'
  },
  {
    id: 'cable-tricep-pushdown-rope',
    name: 'Cable Rope Tricep Pushdown',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['triceps'],
    secondaryMuscles: ['forearms'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Attach a double-ended rope to a high cable pulley and stand facing the machine with feet hip-width apart and a slight forward hip hinge.',
      'Grasp each side of the rope with palms facing each other and pin your elbows comfortably against your ribs.',
      'Start with your forearms raised slightly above parallel so the cable holds steady tension on your triceps.',
      'Extend your elbows downward smoothly, pulling the rope ends slightly apart past your hips at the bottom for a strong lockout squeeze.',
      'Control the rope slowly back up to the starting position without letting your elbows float forward or upward.'
    ],
    commonMistakes: [
      'Leaning over the rope and using bodyweight to push heavy stacks down, turning the isolation into a messy press.',
      'Letting the elbows flare forward and back like levers instead of staying pinned at your sides.',
      'Pulling the rope wildly apart halfway down before finishing full elbow extension.'
    ],
    safetyTips: [
      'Keep your shoulders pulled down away from your ears so your traps and chest do not take over.',
      'Stand close enough to the pulley that the cable travels nearly straight down over your forearms.',
      'Keep your wrists neutral rather than snapping them outward painfully at the bottom.'
    ],
    alternatives: ['cable-tricep-pushdown-bar', 'overhead-cable-tricep-extension', 'single-arm-cable-tricep-kickback'],
    beginnerTip: 'Glue your elbows to your sides and split the rope handles slightly apart right at the bottom to feel the full horseshoe squeeze.'
  },
  {
    id: 'cable-tricep-pushdown-bar',
    name: 'Cable Straight-Bar Tricep Pushdown',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['triceps'],
    secondaryMuscles: ['forearms'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Attach a straight bar or V-bar to a high cable pulley and stand close to the stack with knees softly unlocked and a subtle forward lean.',
      'Grip the bar overhand at shoulder width, keep your wrists flat, and tuck your elbows firmly at your sides.',
      'Begin with your elbows bent just past 90 degrees so your forearms angle upward toward the pulley.',
      'Press the bar smoothly straight down until your arms lock out fully against your upper thighs, squeezing your triceps hard.',
      'Allow the bar to rise back slowly under strict control while keeping your elbows anchored quietly beside your ribs.'
    ],
    commonMistakes: [
      'Hunching the upper back and pressing the bar down with chest and shoulder momentum.',
      'Allowing the wrists to roll backward under heavier loads, causing wrist soreness.',
      'Stopping the upward return too early and performing rapid partial reps.'
    ],
    safetyTips: [
      'Use a V-shaped pressdown bar if a completely flat straight bar feels uncomfortable on your wrists.',
      'Keep your core lightly braced so heavy weight does not pull your heels off the floor.',
      'Avoid slamming the weight stack between repetitions.'
    ],
    alternatives: ['cable-tricep-pushdown-rope', 'overhead-cable-tricep-extension', 'machine-tricep-dip'],
    beginnerTip: 'A solid straight bar or V-bar lets you handle a bit more weight than the rope—keep your wrists stiff and elbows locked to your ribs.'
  },
  {
    id: 'overhead-cable-tricep-extension',
    name: 'Overhead Cable Tricep Extension',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['triceps'],
    secondaryMuscles: ['abs'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 75,
    steps: [
      'Attach a rope handle to a cable pulley set at hip to chest height and face away from the machine.',
      'Hold the rope ends behind your head, step forward into a stable split stance, and lean your torso slightly forward with abs braced.',
      'Position your upper arms parallel beside your head with elbows bent deeply so your triceps feel a full stretch.',
      'Extend your elbows smoothly forward and upward until your arms straighten completely, spreading the rope handles slightly at lockout.',
      'Resist the cable slowly back into the deep stretched position behind your head without letting your elbows drop.'
    ],
    commonMistakes: [
      'Arching the lower back excessively to fight heavy cable tension; drop into a wider split stance and brace your abs.',
      'Pushing the elbows far forward and backward like a shoulder press instead of hinging strictly at the elbow joint.',
      'Setting the pulley on the very bottom peg when heavy weight makes getting into position awkward.'
    ],
    safetyTips: [
      'Setting the pulley around waist or hip height makes picking up and putting down the rope far safer on your shoulders.',
      'Keep your neck neutral so the rope moves smoothly beside your head without rubbing your neck.',
      'Turn around carefully at the end of the set before releasing the weight stack.'
    ],
    alternatives: ['overhead-dumbbell-tricep-extension', 'ez-bar-skull-crusher', 'cable-tricep-pushdown-rope'],
    beginnerTip: 'Set the cable pulley around waist height rather than the floor—it is much easier to get into position and keeps smooth tension throughout.'
  },
  {
    id: 'single-arm-cable-tricep-kickback',
    name: 'Single-Arm Cable Tricep Kickback',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['triceps'],
    secondaryMuscles: ['rear_delts'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Set a cable pulley to waist or hip height with no attachment—gripping the rubber cable ball directly—or attach a single D-handle.',
      'Stand facing the pulley, hinge forward at the hips to about a 45-degree torso angle, and brace your free hand on your front thigh or the machine frame.',
      'Pull your working elbow back so your upper arm sits tightly alongside your torso parallel to the floor.',
      'Keeping your upper arm completely motionless, extend your forearm straight back behind you until your elbow locks out fully.',
      'Squeeze your triceps hard for one second at lockout, then bend your elbow slowly back to 90 degrees before switching sides.'
    ],
    commonMistakes: [
      'Swinging the upper arm up and down like a row instead of keeping the elbow fixed at torso height.',
      'Using heavy weight that prevents you from reaching full straight-arm lockout where the kickback shines.',
      'Rounding the lower back during the hinge instead of supporting yourself stably.'
    ],
    safetyTips: [
      'Because cables provide horizontal resistance even at the start, use lighter weight than you expect for strict control.',
      'Keep your shoulder blade packed down rather than rolling your shoulder forward at the end of the extension.',
      'Grip the rubber ball cleanly or use a small cuff if a standard metal D-handle bangs your wrist.'
    ],
    alternatives: ['cable-tricep-pushdown-rope', 'single-arm-overhead-tricep-extension', 'cable-tricep-pushdown-bar'],
    beginnerTip: 'Cables make tricep kickbacks far more effective than dumbbells—keep your elbow frozen at your side and straighten your arm all the way back.'
  },
  {
    id: 'tricep-dips',
    name: 'Parallel Bar Tricep Dips',
    category: 'bodyweight',
    equipment: 'Dip Bars',
    primaryMuscles: ['triceps'],
    secondaryMuscles: ['chest', 'front_delts'],
    trackingType: 'bodyweight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 120,
    steps: [
      'Grip a pair of parallel dip bars set near shoulder width and press yourself up to straight locked arms with your torso upright.',
      'Depress your shoulder blades firmly away from your ears, brace your abs, and bend your knees lightly behind you.',
      'Lower your body smoothly by bending your elbows straight backward while keeping your torso as vertical as comfortably possible.',
      'Descend until your upper arms reach parallel with the floor and you feel a controlled stretch without shoulder pinching.',
      'Press forcefully straight back up through your palms to full elbow extension, squeezing your triceps at the top.'
    ],
    commonMistakes: [
      'Dropping too deep below parallel with rounded shoulders, which strains the front shoulder capsule.',
      'Shrugging the shoulders up toward the ears at the bottom of the rep instead of keeping them pressed down.',
      'Swinging the legs wildly to bounce out of the bottom position.'
    ],
    safetyTips: [
      'Choose narrower dip bar spacing if available so your arms track cleanly behind you for tricep focus.',
      'Stop immediately if you feel sharp pain in the front of your shoulder or collarbone, and switch to machine dips or pushdowns.',
      'Control the first rep slowly to gauge your comfortable shoulder depth before adding speed or external weight.'
    ],
    alternatives: ['machine-tricep-dip', 'bench-dips', 'close-grip-bench-press'],
    beginnerTip: 'Stay upright rather than leaning forward to emphasize your triceps, and stop lowering as soon as your upper arms are parallel to the floor.'
  },
  {
    id: 'bench-dips',
    name: 'Bench Tricep Dips',
    category: 'bodyweight',
    equipment: 'Weight Bench',
    primaryMuscles: ['triceps'],
    secondaryMuscles: ['front_delts', 'chest'],
    trackingType: 'bodyweight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Sit sideways on the edge of a sturdy flat bench and place your palms firmly beside your hips with fingers pointing forward over the edge.',
      'Walk your feet forward with knees bent (easier) or legs straight (harder) and slide your hips just clear in front of the bench edge.',
      'Pull your shoulder blades down and back to keep your chest open and avoid letting your shoulders roll forward.',
      'Bend your elbows straight behind you to lower your hips smoothly until your upper arms approach parallel to the floor.',
      'Press strongly through the heels of your palms to extend your elbows completely and squeeze your triceps at the top.'
    ],
    commonMistakes: [
      'Sliding the hips far out in front of the bench, which puts awkward shearing stress on the front of the shoulder joint; keep your back close to the bench.',
      'Dropping too deeply until the shoulders roll forward tightly.',
      'Flaring the elbows wide to the sides instead of pointing them straight back.'
    ],
    safetyTips: [
      'Keep your shoulder depth modest (upper arms no lower than parallel) to protect the anterior shoulder capsule.',
      'Ensure the bench is stable and cannot tip or slide backward on smooth flooring.',
      'Avoid stacking heavy plates across your lap if your shoulders feel internally rotated; progress to parallel bar or machine dips instead.'
    ],
    alternatives: ['machine-tricep-dip', 'tricep-dips', 'diamond-push-up'],
    beginnerTip: 'Start with your knees bent and feet flat on the floor close to you, keeping your lower back grazing right past the edge of the bench.'
  },
  {
    id: 'machine-tricep-dip',
    name: 'Seated Machine Tricep Dip',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['triceps'],
    secondaryMuscles: ['chest', 'front_delts'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Adjust the seat height so the dip handles sit near mid-rib height and fasten the lap belt if available to keep your hips anchored.',
      'Sit tall against the backrest, grip the neutral handles rotated inward for tricep focus, and depress your shoulders away from your ears.',
      'Press the handles smoothly downward until your elbows extend fully, squeezing the backs of your arms hard.',
      'Hold the locked-out contraction briefly without letting your shoulders shrug upward.',
      'Control the handles slowly back up until your elbows bend to roughly 90 degrees without letting the stack slam.'
    ],
    commonMistakes: [
      'Letting the handles push the shoulders high up around the ears at the top of the rep, causing shoulder impingement.',
      'Leaning far forward off the backrest to press heavier loads using chest momentum.',
      'Allowing the hips to lift off the seat during heavy presses; fasten the lap strap firmly.'
    ],
    safetyTips: [
      'Rotate the adjustable machine handles to the narrowest setting for the most comfortable tricep alignment.',
      'Keep your wrists stacked directly over the handles rather than bending them sharply backward.',
      'Stop the upward return right when your forearms sit at 90 degrees so your shoulders stay safely packed.'
    ],
    alternatives: ['tricep-dips', 'cable-tricep-pushdown-bar', 'close-grip-bench-press'],
    beginnerTip: 'This machine gives you all the power of tricep dips with exact weight control—just keep your shoulders pressed down the whole time.'
  },
  {
    id: 'diamond-push-up',
    name: 'Diamond Push-Up',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['triceps'],
    secondaryMuscles: ['chest', 'front_delts', 'abs'],
    trackingType: 'bodyweight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 75,
    steps: [
      'Assume a high plank position with your hands placed close together beneath your sternum so your thumbs and index fingers form a diamond or narrow triangle.',
      'Squeeze your glutes and brace your core so your body maintains a straight, rigid line from head to heels.',
      'Lower your chest smoothly toward your hands while keeping your elbows angled back at roughly 30 to 45 degrees rather than flaring straight out.',
      'Pause briefly just above your hands without letting your hips sag or shoulders collapse.',
      'Press forcefully back up to full elbow extension, squeezing your triceps tightly at the top.'
    ],
    commonMistakes: [
      'Placing the hands up near the face instead of directly under the mid-chest, which strains the wrists and elbows.',
      'Letting the lower back sag toward the floor on fatigue reps.',
      'Forcing hands strictly touching even when it causes wrist pain; spacing hands 2 to 4 inches apart delivers the same tricep activation more comfortably.'
    ],
    safetyTips: [
      'Elevate your hands on a sturdy bench or drop to your knees if full floor diamond push-ups compromise your plank form.',
      'Spread your fingers wide and press evenly through your palms to reduce wrist pressure.',
      'Keep your neck aligned with your spine by looking at the floor slightly ahead of your fingertips.'
    ],
    alternatives: ['close-grip-bench-press', 'bench-dips', 'tricep-dips'],
    beginnerTip: 'If touching your thumbs and fingers feels tough on your wrists, separate your hands by a couple of inches—you will still crush your triceps.'
  },

  // =========================================================================
  // FOREARMS (4)
  // =========================================================================
  {
    id: 'barbell-wrist-curl',
    name: 'Seated Barbell Wrist Curl',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['forearms'],
    secondaryMuscles: [],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 45,
    steps: [
      'Sit on a flat bench holding a light barbell with an underhand (palms-up) grip at shoulder width.',
      'Rest the backs of your forearms firmly along the tops of your thighs or across the bench pad so your wrists hang just past your knees.',
      'Slowly extend your wrists downward and let the bar roll gently toward your fingertips for a full forearm flexor stretch.',
      'Curl your fingers closed and flex your wrists smoothly upward as high as possible without lifting your forearms off your thighs.',
      'Hold the top squeeze for one full second, then lower the bar slowly under control.'
    ],
    commonMistakes: [
      'Lifting the forearms off the thighs and bouncing the weight up with the biceps.',
      'Using overly heavy weight that cuts off wrist range of motion and strains the carpal tunnel.',
      'Rushing through reps without controlling the slow lowering stretch.'
    ],
    safetyTips: [
      'Keep weight light and focus on higher repetitions (12 to 20) to build forearm endurance safely without tendon irritation.',
      'Switch to dumbbells or an EZ-bar if a straight barbell feels tight on your wrists.',
      'Stop if you feel tingling in your fingers or sharp pain along the inner wrist.'
    ],
    alternatives: ['reverse-wrist-curl', 'wrist-roller', 'dead-hang'],
    beginnerTip: 'Start with just a light fixed bar or empty barbell and move only at your wrists—your forearms will light up fast.'
  },
  {
    id: 'reverse-wrist-curl',
    name: 'Seated Reverse Wrist Curl',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['forearms'],
    secondaryMuscles: [],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 45,
    steps: [
      'Sit on a flat bench holding a very light barbell or pair of dumbbells with an overhand (palms-down) grip at shoulder width.',
      'Rest the undersides of your forearms smoothly along your thighs so your wrists clear just beyond your kneecaps.',
      'Lower the backs of your hands slowly downward toward the floor until you feel a comfortable stretch along the top of your forearms.',
      'Extend your wrists smoothly upward by lifting your knuckles toward the ceiling while keeping your forearms flat against your legs.',
      'Pause briefly at the top contraction, then lower the weight slowly back down under complete control.'
    ],
    commonMistakes: [
      'Using too much weight, which forces the wrists to jerk and risks lateral epicondylitis (tennis elbow) irritation.',
      'Letting the forearms lift off the thighs to swing the bar upward.',
      'Performing quick, bouncy repetitions instead of smooth full-range extensions.'
    ],
    safetyTips: [
      'Forearm extensors are much smaller than flexors—always start with very light dumbbells or a light bar.',
      'Training wrist extension balances heavy gripping exercises and helps keep elbows healthy.',
      'Keep your thumbs wrapped securely around the bar rather than letting the bar slip.'
    ],
    alternatives: ['barbell-wrist-curl', 'wrist-roller', 'reverse-ez-bar-curl'],
    beginnerTip: 'Grab very light dumbbells or a light bar here—the muscles on the top of your forearms fatigue much faster than the undersides.'
  },
  {
    id: 'dead-hang',
    name: 'Pull-Up Bar Dead Hang',
    category: 'bodyweight',
    equipment: 'Pull-Up Bar',
    primaryMuscles: ['forearms'],
    secondaryMuscles: ['lats', 'upper_back'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Step onto a box or reach up to grasp a sturdy pull-up bar with an overhand shoulder-width grip and thumbs wrapped around the bar.',
      'Carefully take your weight off the ground so your arms straighten completely and your feet hang clear of the floor.',
      'Keep a subtle active engagement in your shoulder blades or relax smoothly into a comfortable overhead decompression stretch depending on your shoulder tolerance.',
      'Squeeze the bar firmly, breathe steadily, and hold your hang without swinging until your target time is reached.',
      'Control your dismount onto a box or bend your knees softly as you land on the floor.'
    ],
    commonMistakes: [
      'Jumping down hard onto locked knees once grip fails; step off gently or hang from a lower bar.',
      'Holding the breath tightly during the hang, which spikes tension and shortens your hold time.',
      'Relaxing completely into painful shoulder impingement instead of keeping mild scapular control.'
    ],
    safetyTips: [
      'Dry your palms or use light chalk so calluses do not pinch or tear during longer holds.',
      'Keep your thumbs wrapped around the bar for a full grip rather than hanging loosely by your fingertips.',
      'Build hold duration gradually in 10- to 15-second increments if you are new to overhead hanging.'
    ],
    alternatives: ['wrist-roller', 'barbell-wrist-curl', 'pull-up'],
    beginnerTip: 'Keep your feet just inches above a box or floor and breathe slowly—building up to a 30-second hang dramatically boosts your grip for every back exercise.'
  },
  {
    id: 'wrist-roller',
    name: 'Forearm Wrist Roller',
    category: 'free_weights',
    equipment: 'Wrist Roller',
    primaryMuscles: ['forearms'],
    secondaryMuscles: ['front_delts'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Attach a light weight plate (5 to 15 pounds) securely to the cord of a wrist roller and stand upright with feet shoulder-width apart.',
      'Grasp the handles with an overhand grip and hold the roller in front of your body—either with elbows bent at 90 degrees or arms extended at chest height.',
      'Roll the handle steadily toward or away from your body using alternating wrist turns to wind the cord smoothly around the bar until the plate reaches the top.',
      'Maintain smooth control as you reverse the wrist motion to unwind the weight all the way back down to the floor.',
      'Count one complete roll up and controlled roll down as one repetition, switching rolling directions across sets to work both flexors and extensors.'
    ],
    commonMistakes: [
      'Letting the weight drop rapidly in free fall on the way down, missing half the forearm stimulus and risking sudden wrist snaps.',
      'Loading heavy plates that cause the shoulders to fatigue before the forearms even start working.',
      'Swinging the torso and arms to help wind the cord.'
    ],
    safetyTips: [
      'Rest your elbows comfortably at your sides if holding straight arms fatigues your front shoulders too early.',
      'Always keep your feet slightly clear of the suspended weight plate in case the cord knot loosens.',
      'Start with just a 2.5 to 5 kg plate—the continuous burn accumulates rapidly.'
    ],
    alternatives: ['barbell-wrist-curl', 'reverse-wrist-curl', 'dead-hang'],
    beginnerTip: 'Start with a tiny 5- or 10-pound plate and control the weight all the way back down—winding down burns just as much as winding up.'
  }
];

export const CORE_BODYWEIGHT_EXERCISES = [
  // =========================================================================
  // CORE ISOMETRIC & ANTI-EXTENSION
  // =========================================================================
  {
    id: 'forearm-plank',
    name: 'Forearm Plank',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['abs'],
    secondaryMuscles: ['obliques', 'front_delts', 'glutes', 'lower_back'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Kneel on a mat and place your forearms flat on the floor with your elbows directly underneath your shoulders.',
      'Step your feet back one at a time until your legs are straight and your body forms a rigid diagonal line from head to heels.',
      'Tuck your pelvis slightly under by squeezing your glutes and pulling your belly button gently toward your spine.',
      'Push your forearms actively into the floor to keep your upper back wide and prevent your chest from sagging.',
      'Hold the position while taking steady, controlled breaths through your nose and mouth for the target duration.'
    ],
    commonMistakes: [
      'Letting the lower back sag toward the floor, which shifts tension off the abs and compresses the lumbar spine; squeeze your glutes and tuck your tailbone to fix it.',
      'Piking the hips too high into the air, which makes the hold dramatically easier and reduces anterior core engagement.',
      'Holding your breath during the set, which spikes blood pressure and causes early fatigue.'
    ],
    safetyTips: [
      'End the set as soon as your lower back begins to arch or feel strained rather than forcing extra seconds with poor alignment.',
      'Use a folded exercise mat under your elbows if bony pressure on hard flooring causes discomfort.',
      'Keep your gaze down between your hands so your neck stays neutral rather than craning upward.'
    ],
    alternatives: ['high-plank', 'dead-bug', 'trx-body-saw'],
    beginnerTip: 'Drop down to your knees while keeping a straight line from shoulders to knees until you can hold a crisp 30-second plank without your back sagging.'
  },
  {
    id: 'high-plank',
    name: 'High Plank',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['abs'],
    secondaryMuscles: ['front_delts', 'triceps', 'obliques', 'chest'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Start on all fours and plant your palms flat on the floor directly beneath your shoulders with your fingers spread wide.',
      'Extend both legs straight behind you with your toes tucked under and your feet hip-width apart.',
      'Lock your elbows without hyperextending them and press the floor away so your shoulder blades sit smoothly against your ribcage.',
      'Brace your abs hard, squeeze your quads and glutes, and keep your hips level with your shoulders.',
      'Maintain steady breathing and a neutral neck gaze just ahead of your fingertips for the full hold.'
    ],
    commonMistakes: [
      'Allowing the shoulder blades to collapse together (winging), which strains the anterior shoulder capsule instead of building scapular stability.',
      'Placing the hands too far forward of the shoulders, which increases wrist torque and makes bracing harder.',
      'Dropping the head toward the floor instead of keeping the ears aligned with the shoulders.'
    ],
    safetyTips: [
      'Grip the floor lightly with your fingertips or place hands on hexagonal dumbbells if flat-palm wrist extension feels uncomfortable.',
      'Distribute weight evenly across the entire palm rather than dumping all pressure into the heel of the wrist.',
      'Stop the hold immediately if your hips start dipping toward the floor.'
    ],
    alternatives: ['forearm-plank', 'inchworm-walkout', 'bear-crawl'],
    beginnerTip: 'Elevate your hands onto a sturdy weight bench to reduce gravity and master full-body tension before moving to the floor.'
  },
  {
    id: 'side-plank',
    name: 'Side Plank',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['obliques'],
    secondaryMuscles: ['abs', 'abductors', 'side_delts'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Lie on one side with your legs extended straight and your bottom elbow positioned directly underneath your shoulder.',
      'Stack your top foot directly over your bottom foot, or stagger the top foot slightly in front for added balance.',
      'Brace your core, drive your bottom forearm firmly into the floor, and lift your hips until your body forms a straight diagonal line.',
      'Keep your chest open, top hand resting on your hip or reaching toward the ceiling, and avoid rolling forward or backward.',
      'Hold smoothly while breathing steadily, then lower with control and repeat for equal time on the opposite side.'
    ],
    commonMistakes: [
      'Letting the bottom hip gradually drift toward the floor, which shortchanges the obliques and lateral hip stabilizers.',
      'Placing the supporting elbow too far away from the ribcage, putting unnecessary shear stress on the shoulder joint.',
      'Allowing the top shoulder to roll forward toward the ground instead of stacking the shoulders vertically.'
    ],
    safetyTips: [
      'Pack your supporting shoulder down away from your ear before lifting your hips off the mat.',
      'Place a cushioned mat under the bottom elbow and ankle to prevent joint bruising.',
      'Train your weaker side first and match that duration on your stronger side to prevent side-to-side imbalances.'
    ],
    alternatives: ['side-plank-hip-dip', 'copenhagen-plank', 'pallof-press'],
    beginnerTip: 'Bend your bottom knee to 90 degrees and rest on the side of your knee instead of your foot to build lateral core strength safely.'
  },
  {
    id: 'side-plank-hip-dip',
    name: 'Side Plank Hip Dip',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['obliques'],
    secondaryMuscles: ['abs', 'abductors', 'side_delts'],
    trackingType: 'reps_only',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Set up in a solid forearm side plank with your bottom elbow directly beneath your shoulder and feet stacked or staggered.',
      'Lift your hips into a straight line from head to ankles and place your free hand on your top hip.',
      'With full control, slowly lower your bottom hip straight down until it lightly taps or hovers just above the mat.',
      'Exhale and contract your bottom oblique hard to drive your hips back up slightly past neutral alignment.',
      'Complete all prescribed repetitions smoothly on one side before switching to the other.'
    ],
    commonMistakes: [
      'Dropping the hip down quickly with gravity and bouncing off the mat, which removes eccentric oblique tension.',
      'Twisting the torso toward the floor during the dip instead of moving strictly in the sideways frontal plane.',
      'Shrugging the supporting shoulder toward the ear as fatigue builds.'
    ],
    safetyTips: [
      'Keep the movement slow and controlled so your bottom hip touches softly without jarring your spine.',
      'Press your supporting forearm firmly into the ground throughout every rep to stabilize the shoulder girdle.',
      'If you feel pinching in your lower back, shorten the range of motion slightly and brace your glutes harder.'
    ],
    alternatives: ['side-plank', 'cable-side-bend', 'dumbbell-side-bend'],
    beginnerTip: 'Stagger your top foot flat on the floor in front of your bottom foot so you can focus on lifting through your obliques without tipping over.'
  },
  {
    id: 'hollow-body-hold',
    name: 'Hollow Body Hold',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['abs'],
    secondaryMuscles: ['hip_flexors', 'quads', 'obliques'],
    trackingType: 'time',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Lie flat on your back with your legs straight together and your arms extended overhead alongside your ears.',
      'Exhale deeply to flatten your entire lower back firmly into the floor so no gap exists beneath your lumbar spine.',
      'Lift your head, shoulder blades, and arms slightly off the ground while simultaneously raising your straight legs a few inches.',
      'Point your toes, squeeze your thighs together, and maintain a smooth banana-shaped curve through your torso.',
      'Hold this rigid tension while taking short, controlled breaths behind your braced abdominal wall.'
    ],
    commonMistakes: [
      'Allowing the lower back to peel off the floor, which signals lost abdominal bracing and overloads the hip flexors and spine.',
      'Bending the knees or letting the legs separate when fatigued instead of scaling the lever length intentionally.',
      'Tucking the chin violently into the chest, causing unnecessary neck strain.'
    ],
    safetyTips: [
      'Raise your legs higher toward the ceiling or bring your arms down by your sides the instant your lower back begins to arch off the mat.',
      'Focus on curling your ribs down toward your pelvis rather than pulling your head forward.',
      'Keep sets crisp at 15 to 45 seconds of maximum tension rather than long sloppy holds.'
    ],
    alternatives: ['dead-bug', 'forearm-plank', 'v-up'],
    beginnerTip: 'Start with a tucked hollow hold—knees bent over your hips and hands reaching toward your heels—and straighten one limb at a time as you get stronger.'
  },
  {
    id: 'dead-bug',
    name: 'Dead Bug',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['abs'],
    secondaryMuscles: ['hip_flexors', 'obliques'],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 45,
    steps: [
      'Lie on your back with your arms reaching straight up toward the ceiling and your hips and knees bent at 90 degrees in a tabletop position.',
      'Exhale fully to press your lower back flat against the floor and lock your ribcage down toward your pelvis.',
      'Slowly extend your right arm overhead behind you while simultaneously straightening your left leg out toward the floor.',
      'Stop just before your heel and hand touch the ground, making sure your lower back never lifts off the mat.',
      'Exhale as you pull both limbs back to the starting tabletop position, then repeat cleanly on the opposite arm and leg.'
    ],
    commonMistakes: [
      'Rushing through reps like pedaling a bicycle, which turns an anti-extension stability drill into momentum.',
      'Letting the lower back arch off the mat as the extended leg approaches the floor.',
      'Moving the same-side arm and leg together or letting the stationary knee drift toward the chest.'
    ],
    safetyTips: [
      'Only lower your extending heel as far as you can while keeping continuous lumbar contact with the floor.',
      'Coordinate a slow exhale during the extension phase to automatically recruit the deep transverse abdominis.',
      'Keep your head resting comfortably on the floor so your neck stays completely relaxed.'
    ],
    alternatives: ['bird-dog', 'hollow-body-hold', 'forearm-plank'],
    beginnerTip: 'If moving both arms and legs feels confusing at first, keep your arms still and simply practice extending one leg at a time with your back glued to the floor.'
  },
  {
    id: 'bird-dog',
    name: 'Bird Dog',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['lower_back', 'abs'],
    secondaryMuscles: ['glutes', 'rear_delts', 'hamstrings'],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 45,
    steps: [
      'Start on all fours on a mat with your wrists stacked directly under your shoulders and your knees directly under your hips.',
      'Brace your midsection lightly to find a flat, neutral spine with your eyes looking down at the mat.',
      'Simultaneously reach your right arm straight forward with thumb pointing up and extend your left leg straight back by driving through your heel.',
      'Pause for one to two seconds at full extension while keeping your hips and shoulders completely square to the floor.',
      'Return both hand and knee softly to the starting position and alternate smoothly to the opposite side.'
    ],
    commonMistakes: [
      'Swinging the rear leg too high above hip level, which hyperextends the lower back instead of squeezing the glute.',
      'Allowing the pelvis to rotate open toward the extended leg, losing anti-rotation core work.',
      'Shifting all body weight sideways dramatically instead of stabilizing smoothly through the trunk.'
    ],
    safetyTips: [
      'Imagine balancing a glass of water on your lower back to keep your pelvis level throughout every repetition.',
      'Keep your neck long and neutral rather than looking up toward a mirror in front of you.',
      'Use a cushioned pad under your knees if kneeling on thin gym turf or rubber feels uncomfortable.'
    ],
    alternatives: ['dead-bug', 'forearm-plank', 'bear-crawl'],
    beginnerTip: 'Slide your foot along the floor instead of lifting it in the air for your first few sessions so you can feel your core resist wobbling.'
  },
  {
    id: 'ab-wheel-rollout',
    name: 'Ab Wheel Rollout',
    category: 'bodyweight',
    equipment: 'Ab Wheel',
    primaryMuscles: ['abs'],
    secondaryMuscles: ['lats', 'front_delts', 'triceps', 'obliques'],
    trackingType: 'reps_only',
    difficulty: 'advanced',
    defaultRestSeconds: 90,
    steps: [
      'Kneel on a padded mat with your knees hip-width apart and grip the ab wheel handles firmly with straight arms directly under your shoulders.',
      'Tuck your tailbone under into a slight hollow-back curve, squeeze your glutes, and brace your abs tightly before moving.',
      'Slowly roll the wheel straight forward, letting your hips travel forward in unison with your torso rather than staying stuck back over your knees.',
      'Extend out only as far as you can maintain locked ribs and a neutral-to-slightly-rounded lower back with straight arms.',
      'Pull the wheel back toward your knees by contracting your abs and lats together until you return to the starting position.'
    ],
    commonMistakes: [
      'Leaving the hips parked over the knees and only pushing the arms out, which turns the lift into a shoulder reach rather than a true rollout.',
      'Allowing the lower back to collapse into a deep arch at the bottom, risking acute lumbar strain.',
      'Bending the elbows on the way back to drag the wheel in with the arms instead of using the abs and lats.'
    ],
    safetyTips: [
      'Use a wall or heavy weight plate as a physical stopper in front of you to cap your range of motion safely while building strength.',
      'Always pad your knees with a thick mat or foam pad to avoid patellar discomfort.',
      'Never perform rollouts past the point where your glutes disengage or your ribs flare upward.'
    ],
    alternatives: ['stability-ball-rollout', 'trx-fallout', 'hollow-body-hold'],
    beginnerTip: 'Kneel about two feet away from a wall so the wheel hits the wall as a built-in safety stop, then gradually scoot farther back over weeks.'
  },
  {
    id: 'stability-ball-rollout',
    name: 'Stability Ball Rollout',
    category: 'bodyweight',
    equipment: 'Stability Ball',
    primaryMuscles: ['abs'],
    secondaryMuscles: ['lats', 'front_delts', 'obliques'],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Kneel on a mat facing a properly inflated stability ball and rest your forearms and clenched fists firmly on top of the ball.',
      'Brace your core, squeeze your glutes, and align your torso in a straight line from knees to shoulders.',
      'Slowly roll the ball forward by pushing your elbows away while allowing your hips to glide forward in one solid unit.',
      'Pause briefly at your deepest controlled extension where your abs feel stretched and loaded without your lower back dipping.',
      'Exhale and draw your elbows back toward your ribs to pull the ball smoothly into the starting position.'
    ],
    commonMistakes: [
      'Letting the lower back sag as the ball moves forward, which shifts stress into the lumbar vertebrae.',
      'Keeping the butt pushed backward instead of moving the hips forward along with the torso.',
      'Using a severely underinflated ball that collapses unpredictably and disrupts smooth rolling.'
    ],
    safetyTips: [
      'Check that the ball is firm and free of sharp floor debris before putting body weight onto it.',
      'Keep your shoulders packed down away from your ears to protect the rotator cuff at full reach.',
      'Start with a short 6-to-10-inch rollout and expand the range gradually as your bracing improves.'
    ],
    alternatives: ['ab-wheel-rollout', 'trx-fallout', 'forearm-plank'],
    beginnerTip: 'This is the safest stepping stone to an ab wheel—keep your forearms on the ball and focus on moving your hips and shoulders forward together.'
  },
  {
    id: 'l-sit-hold',
    name: 'L-Sit Hold',
    category: 'bodyweight',
    equipment: 'Parallettes',
    primaryMuscles: ['abs', 'hip_flexors'],
    secondaryMuscles: ['triceps', 'front_delts', 'quads'],
    trackingType: 'time',
    difficulty: 'advanced',
    defaultRestSeconds: 90,
    steps: [
      'Sit between a pair of parallettes or dip bars and grip the handles firmly right beside your hips.',
      'Lock your elbows straight and push your shoulders forcefully downward away from your ears to elevate your body off the floor.',
      'Brace your abs tightly, lock your knees straight, and lift both legs forward until they are parallel to the ground forming a crisp 90-degree L shape.',
      'Point your toes, squeeze your thighs together, and keep your torso upright without leaning excessively backward.',
      'Hold steady while taking calm, shallow breaths, then lower smoothly to the ground before your form breaks.'
    ],
    commonMistakes: [
      'Shrugging the shoulders up toward the ears instead of actively depressing the shoulder blades.',
      'Bending the knees or letting the legs droop well below horizontal to fake a longer hold time.',
      'Forgetting to warm up the hip flexors and quads, which commonly leads to sudden thigh cramping.'
    ],
    safetyTips: [
      'Ensure parallettes sit on a non-slip surface and cannot tip sideways under your weight.',
      'Start on elevated parallettes or sturdy weight benches before attempting L-sits directly on a flat floor.',
      'Warm up your wrists thoroughly with gentle wrist circles and leans before loading your hands.'
    ],
    alternatives: ['hanging-leg-raise', 'captains-chair-leg-raise', 'hollow-body-hold'],
    beginnerTip: 'Master a tucked L-sit with both knees pulled high toward your chest first, then extend just one leg at a time until both legs can hold straight.'
  },
  {
    id: 'copenhagen-plank',
    name: 'Copenhagen Plank',
    category: 'bodyweight',
    equipment: 'Weight Bench',
    primaryMuscles: ['obliques', 'adductors'],
    secondaryMuscles: ['abs', 'side_delts'],
    trackingType: 'time',
    difficulty: 'advanced',
    defaultRestSeconds: 60,
    steps: [
      'Lie on your side perpendicular to a sturdy weight bench with your bottom elbow directly under your shoulder.',
      'Place the inside of your top foot or top knee securely on top of the bench pad.',
      'Drive your bottom forearm into the floor and press your top leg down into the bench to lift your hips into a straight side-plank line.',
      'Raise your bottom leg slightly off the floor so it hovers directly beneath the bench without touching down.',
      'Hold this aligned position while breathing steadily, then lower softly and repeat on the opposite side.'
    ],
    commonMistakes: [
      'Starting with the ankle on the bench before the groin is conditioned, causing excessive medial knee or adductor strain.',
      'Letting the hips drop or rotate backward instead of keeping the pelvis stacked straight.',
      'Collapsing into the supporting shoulder rather than actively pushing the mat away.'
    ],
    safetyTips: [
      'Progress gradually from a short-lever knee-on-bench hold to a full-lever ankle-on-bench hold over several weeks.',
      'Stop immediately if you feel sharp pulling on the inside of the knee rather than muscular work in the inner thigh and obliques.',
      'Use a non-slip bench that cannot slide away as you press down laterally.'
    ],
    alternatives: ['side-plank', 'side-plank-hip-dip', 'pallof-press'],
    beginnerTip: 'Rest your top knee and shin on the bench with your knee bent instead of your ankle—it cuts the inner-thigh stress in half while training the exact same muscles.'
  },

  // =========================================================================
  // CORE FLEXION & LEG RAISES
  // =========================================================================
  {
    id: 'crunch',
    name: 'Crunch',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['abs'],
    secondaryMuscles: ['obliques'],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 45,
    steps: [
      'Lie on your back on a mat with your knees bent, feet flat on the floor hip-width apart, and lower back relaxed against the ground.',
      'Cross your arms lightly over your chest or rest your fingertips gently behind your ears without interlocking your fingers.',
      'Exhale and curl your ribcage smoothly toward your pelvis, lifting only your head and shoulder blades a few inches off the mat.',
      'Pause for a full second at the top while squeezing your upper abs hard without pulling on your neck.',
      'Inhale and lower your shoulder blades back down with control while keeping light tension on your midsection.'
    ],
    commonMistakes: [
      'Yanking the head forward with interlaced hands, which strains the cervical spine instead of flexing the thoracic spine.',
      'Trying to sit all the way up off the floor, which shifts work from abdominal flexion into hip flexor momentum.',
      'Bouncing off the mat rapidly instead of pausing at peak contraction.'
    ],
    safetyTips: [
      'Keep an apple-sized space between your chin and chest throughout every repetition to protect your neck.',
      'Focus on curling your sternum toward your belly button rather than lifting your chest straight upward.',
      'Stop if you feel lower-back pinching and ensure your tailbone stays softly grounded.'
    ],
    alternatives: ['toe-touch-crunch', 'cable-crunch', 'ab-crunch-machine'],
    beginnerTip: 'Place your hands flat on your thighs and slide your fingertips up toward your knees on each rep so your neck stays completely relaxed.'
  },
  {
    id: 'bicycle-crunch',
    name: 'Bicycle Crunch',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['obliques', 'abs'],
    secondaryMuscles: ['hip_flexors'],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 45,
    steps: [
      'Lie on your back with your fingertips lightly touching the sides of your head, shoulder blades lifted slightly, and knees raised to tabletop.',
      'Press your lower back firmly into the floor to engage your deep core.',
      'Exhale as you rotate your upper torso to bring your right armpit and shoulder toward your left knee while extending your right leg straight out.',
      'Pause briefly to feel a crisp contraction across your obliques rather than simply swinging your elbow.',
      'Switch sides in a smooth, controlled pedaling rhythm without letting your lower back peel off the mat.'
    ],
    commonMistakes: [
      'Moving far too fast and flailing the elbows side to side, which eliminates true thoracic rotation and core tension.',
      'Pulling the chin into the chest with the hands instead of rotating through the ribcage.',
      'Letting the extended leg drop so low that the lower back arches painfully off the ground.'
    ],
    safetyTips: [
      'Aim your opposite shoulder toward the knee rather than curling your elbow inward to avoid neck yanking.',
      'Keep the extended leg angled higher at 45 degrees if your lower back struggles to stay flat.',
      'Use a slow, deliberate tempo—about two seconds per side—for far better abdominal stimulus and spine safety.'
    ],
    alternatives: ['russian-twist', 'heel-touches', 'dead-bug'],
    beginnerTip: 'Slow the pace way down and hold each twist for a full one-second count—ten slow reps beat fifty frantic ones every time.'
  },
  {
    id: 'reverse-crunch',
    name: 'Reverse Crunch',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['abs'],
    secondaryMuscles: ['hip_flexors', 'obliques'],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 45,
    steps: [
      'Lie flat on your back with your arms resting palm-down at your sides and your knees bent to 90 degrees over your hips.',
      'Flatten your lower back gently into the floor and exhale to brace your lower abdomen.',
      'Curl your knees toward your chest while rolling your tailbone and hips slightly off the mat using abdominal flexion.',
      'Pause briefly at the top with your pelvis tucked upward rather than swinging your legs back over your face.',
      'Slowly unroll your spine vertebra by vertebra back to the mat until your thighs return to vertical without letting your back arch.'
    ],
    commonMistakes: [
      'Swinging the legs wildly for momentum to kick the hips up instead of curling the pelvis deliberately.',
      'Dropping the feet too far toward the floor on the descent, causing the lower back to arch off the mat.',
      'Pushing excessively with the arms and shoulders to hoist the hips off the ground.'
    ],
    safetyTips: [
      'Keep your head and upper back resting flat on the floor so your neck stays stress-free.',
      'Control the lowering phase for two full seconds to maximize lower-ab engagement and protect your lumbar spine.',
      'Anchor your hands lightly on a heavy dumbbell or bench post behind your head only if needed for stability, not to pull with your arms.'
    ],
    alternatives: ['lying-leg-raise', 'hanging-knee-raise', 'captains-chair-leg-raise'],
    beginnerTip: 'Focus on rolling your tailbone just one or two inches off the mat—small, slow curls target your lower abs much better than big leg swings.'
  },
  {
    id: 'sit-up',
    name: 'Sit-Up',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['abs', 'hip_flexors'],
    secondaryMuscles: ['obliques', 'quads'],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Lie on your back on a mat with your knees bent at roughly 90 degrees and your feet planted flat on the floor.',
      'Cross your arms across your chest or place your fingertips gently beside your temples.',
      'Exhale as you curl your spine smoothly off the floor segment by segment until your torso rises upright toward your thighs.',
      'Avoid throwing your arms forward or jerking your head to get past the sticking point.',
      'Inhale and roll back down slowly with control until your shoulder blades lightly touch the mat.'
    ],
    commonMistakes: [
      'Hooking the feet tightly under heavy objects and yanking upward with a stiff, straight back, which overworks the hip flexors.',
      'Slamming the back down onto the floor between reps instead of controlling the eccentric lowering phase.',
      'Interlacing fingers behind the skull and wrenching the neck forward.'
    ],
    safetyTips: [
      'Keep your heels grounded without forcing your toes down if you want more abdominal work and less hip flexor pull.',
      'Use a folded towel or AbMat beneath your lower back if hard flooring irritates your tailbone.',
      'Switch to crunches or dead bugs if repeated full spinal flexion causes any lower-back discomfort.'
    ],
    alternatives: ['decline-sit-up', 'crunch', 'v-up'],
    beginnerTip: 'Reach your arms straight out in front of your knees as you sit up—the slight counterbalance helps you curl up smoothly without jerking.'
  },
  {
    id: 'decline-sit-up',
    name: 'Decline Sit-Up',
    category: 'bodyweight',
    equipment: 'Decline Bench',
    primaryMuscles: ['abs', 'hip_flexors'],
    secondaryMuscles: ['obliques', 'quads'],
    trackingType: 'bodyweight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Set a decline bench to a modest downward angle and hook your ankles securely behind the padded foot rollers.',
      'Cross your arms over your chest, brace your abs, and lean back smoothly while keeping a slight tuck in your pelvis.',
      'Lower your torso down toward the bench with control until your back nears the pad without completely relaxing your core.',
      'Exhale and flex your spine upward to curl your chest smoothly back toward your thighs.',
      'Pause briefly near the top before your torso reaches vertical so continuous tension stays on your abs throughout the set.'
    ],
    commonMistakes: [
      'Setting the bench to the steepest notch too soon, forcing you to yank up with hip flexors and arch your lower back.',
      'Flopping completely flat onto the pad at the bottom and bouncing back up with momentum.',
      'Sitting all the way upright past vertical where gravity stops loading the abs.'
    ],
    safetyTips: [
      'Check that the bench locking pin is fully seated before hooking your feet in and leaning back.',
      'Avoid hyperextending your lumbar spine over the pad at the bottom; stop slightly above the bench if needed.',
      'Dismount slowly after high-rep sets because training head-down can briefly cause lightheadedness.'
    ],
    alternatives: ['decline-weighted-crunch', 'sit-up', 'cable-crunch'],
    beginnerTip: 'Start on the flattest decline notch and only lower halfway down for your first couple of workouts until your abs can control the full return.'
  },
  {
    id: 'v-up',
    name: 'V-Up',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['abs', 'hip_flexors'],
    secondaryMuscles: ['quads', 'obliques'],
    trackingType: 'reps_only',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Lie flat on your back with your legs straight together and your arms extended overhead along the floor.',
      'Press your lower back into the mat and initiate a slight hollow-body brace before starting the rep.',
      'Exhale and simultaneously lift your straight legs and upper torso upward, hinging on your sit bones to form a V shape.',
      'Reach your fingertips straight toward your toes at the top while keeping your chest lifted and legs as straight as mobility allows.',
      'Inhale and lower both your torso and legs back down together with smooth control, stopping just before your back arches.'
    ],
    commonMistakes: [
      'Throwing the arms violently to generate momentum while the lower back slams into the mat on the way down.',
      'Letting the legs drop first while the torso lags behind, breaking the synchronized V pattern.',
      'Rounding the shoulders excessively and craning the neck to fake touching the toes.'
    ],
    safetyTips: [
      'Use a thick mat under your tailbone to cushion the pivot point during repeated reps.',
      'If hamstring tightness limits your top reach, allow a slight soft bend in the knees rather than rounding your lower back harshly.',
      'Stop the set when you can no longer lower your legs slowly without your lower back popping off the floor.'
    ],
    alternatives: ['hollow-body-hold', 'toe-touch-crunch', 'lying-leg-raise'],
    beginnerTip: 'Try alternating single-leg V-ups—lifting one leg at a time to meet your reaching hands—before lifting both straight legs together.'
  },
  {
    id: 'toe-touch-crunch',
    name: 'Toe-Touch Crunch',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['abs'],
    secondaryMuscles: ['obliques'],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 45,
    steps: [
      'Lie flat on your back and raise both legs straight up toward the ceiling so they are roughly perpendicular to the floor.',
      'Extend both arms straight upward toward your shins and press your lower back firmly into the mat.',
      'Exhale and curl your upper back and shoulder blades off the floor, reaching your fingertips directly toward your toes.',
      'Hold the peak abdominal squeeze for a full beat while keeping your legs still and vertical.',
      'Inhale and slowly lower your shoulder blades back to the mat without letting your head bounce.'
    ],
    commonMistakes: [
      'Swinging the legs backward toward the hands to bridge the gap instead of flexing the upper abs.',
      'Jerking the chin toward the ceiling and straining the front of the neck.',
      'Dropping straight back down with zero eccentric control.'
    ],
    safetyTips: [
      'Allow a gentle bend in your knees if tight hamstrings prevent you from holding your legs vertical comfortably.',
      'Keep your eyes focused on your toes or shoelaces to maintain a neutral neck angle.',
      'Focus on lifting your shoulder blades straight up off the floor rather than touching your toes at all costs.'
    ],
    alternatives: ['crunch', 'v-up', 'reverse-crunch'],
    beginnerTip: 'Do not worry if your fingers stop near your shins or ankles—getting your shoulder blades cleanly off the mat is what makes your abs work.'
  },
  {
    id: 'lying-leg-raise',
    name: 'Lying Leg Raise',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['abs', 'hip_flexors'],
    secondaryMuscles: ['quads', 'obliques'],
    trackingType: 'reps_only',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Lie flat on your back with your legs straight together and your palms resting flat beside your hips for stability.',
      'Exhale and press your lower back firmly into the mat so there is no arch beneath your waist.',
      'Keep your legs straight and lift them smoothly upward until they reach a 90-degree vertical angle over your hips.',
      'Slowly lower your legs back toward the floor over two to three seconds while actively fighting to keep your lower back glued down.',
      'Stop just before your heels touch the ground—or at the lowest angle where your back stays flat—and begin the next rep.'
    ],
    commonMistakes: [
      'Lowering the heels all the way to the floor even after the lower back pops up into a big arch, which irritates the lumbar spine.',
      'Swinging the legs rapidly upward with momentum instead of lifting with steady core control.',
      'Shoving the hands underneath the tailbone as a permanent crutch instead of learning proper pelvic tilt.'
    ],
    safetyTips: [
      'Your safe bottom range ends the exact moment your lower back begins to lift off the mat.',
      'Exhale steadily as you lift and brace tightly before beginning the lowering phase.',
      'Keep your head relaxed on the floor so your neck muscles do not take over.'
    ],
    alternatives: ['reverse-crunch', 'flutter-kicks', 'captains-chair-leg-raise'],
    beginnerTip: 'Slightly bend your knees or lower your legs only halfway down until your core is strong enough to keep your lower back flat near the floor.'
  },
  {
    id: 'flutter-kicks',
    name: 'Flutter Kicks',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['abs', 'hip_flexors'],
    secondaryMuscles: ['quads'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 45,
    steps: [
      'Lie flat on your back with your legs extended straight and your arms flat at your sides with palms pressed down.',
      'Tuck your pelvis slightly to press your lower back securely into the mat.',
      'Lift both straight heels roughly 6 to 12 inches off the floor with your toes pointed lightly.',
      'Alternately kick your legs up and down in crisp, small scissor-like motions driven from the hips rather than bending the knees.',
      'Maintain smooth breathing and rigid lumbar contact with the floor for the full timed interval.'
    ],
    commonMistakes: [
      'Letting the lower back arch dramatically off the floor as the hip flexors tire, which shifts load onto the spine.',
      'Bending the knees excessively so the feet merely flop up and down with little core demand.',
      'Holding the breath through the entire timer, causing rapid fatigue.'
    ],
    safetyTips: [
      'Raise your kicking legs to a higher 45-degree angle immediately if you feel any lower-back pulling.',
      'Keep your head resting on the mat if lifting your shoulders triggers neck tension.',
      'Break long sets into shorter, high-quality intervals of 20 to 30 seconds to keep spine alignment spotless.'
    ],
    alternatives: ['lying-leg-raise', 'hollow-body-hold', 'dead-bug'],
    beginnerTip: 'The higher your legs are off the floor, the easier it is to keep your lower back flat—start higher and gradually lower your kicks over time.'
  },
  {
    id: 'hanging-knee-raise',
    name: 'Hanging Knee Raise',
    category: 'bodyweight',
    equipment: 'Pull-Up Bar',
    primaryMuscles: ['abs', 'hip_flexors'],
    secondaryMuscles: ['forearms', 'obliques', 'lats'],
    trackingType: 'bodyweight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Grip an overhead pull-up bar slightly wider than shoulder width with an overhand grip and hang with your body completely still.',
      'Engage your lats lightly by pulling your shoulders down away from your ears so you do not sag passively.',
      'Exhale and draw your knees upward toward your chest while curling your pelvis and tailbone forward at the top.',
      'Pause for a brief squeeze at peak pelvic curl to make sure your abs—not just your hip flexors—complete the movement.',
      'Lower your legs slowly back down to a dead-stop hang without letting your body swing backward.'
    ],
    commonMistakes: [
      'Stopping the knees at hip height without curling the pelvis, which turns the set into mostly hip flexor work.',
      'Using a big body swing to kip the knees up rather than starting each rep from a controlled hang.',
      'Letting the shoulders collapse loosely toward the ears, irritating the shoulder joint.'
    ],
    safetyTips: [
      'Step off a box or bench to reach high bars instead of jumping aggressively into a hanging grip.',
      'Use lifting straps or ab slings if your grip fails well before your abs are challenged.',
      'Pause briefly at the bottom of every rep to eliminate pendulum swinging.'
    ],
    alternatives: ['captains-chair-leg-raise', 'hanging-leg-raise', 'reverse-crunch'],
    beginnerTip: 'Imagine showing the underside of your tailbone to the wall in front of you at the top of each rep—that slight pelvic curl lights up your abs.'
  },
  {
    id: 'hanging-leg-raise',
    name: 'Hanging Leg Raise',
    category: 'bodyweight',
    equipment: 'Pull-Up Bar',
    primaryMuscles: ['abs', 'hip_flexors'],
    secondaryMuscles: ['forearms', 'lats', 'quads'],
    trackingType: 'bodyweight_reps',
    difficulty: 'advanced',
    defaultRestSeconds: 90,
    steps: [
      'Grab a pull-up bar with an overhand shoulder-width grip, engage your shoulders slightly downward, and hang with straight legs together.',
      'Brace your abs and begin raising your straight legs smoothly upward in front of you without swinging backward.',
      'Continue lifting past horizontal by flexing your spine and curling your pelvis upward until your toes approach the bar or reach your mobility limit.',
      'Hold a split-second contraction at the top while keeping your arms straight and lats active.',
      'Lower your legs slowly and under full control back to the vertical hang, coming to a clean pause before the next rep.'
    ],
    commonMistakes: [
      'Kipping the torso backward and swinging the legs up with momentum rather than lifting smoothly from a dead hang.',
      'Dropping the legs fast on the descent, which triggers an uncontrollable swing and reduces eccentric gains.',
      'Bending the knees sharply mid-rep when fatigue hits instead of switching to controlled knee raises.'
    ],
    safetyTips: [
      'Maintain active shoulder engagement throughout the hang to protect the rotator cuff and labrum.',
      'Use chalk or wrist straps if sweaty hands compromise your grip security on the bar.',
      'If hamstring tightness locks your legs below parallel, allow a tiny soft bend at the knees while prioritizing the pelvic curl.'
    ],
    alternatives: ['hanging-knee-raise', 'captains-chair-leg-raise', 'l-sit-hold'],
    beginnerTip: 'Bridge the gap from knee raises by lifting with bent knees and lowering slowly with straight legs to build eccentric strength safely.'
  },
  {
    id: 'captains-chair-leg-raise',
    name: 'Captain\'s Chair Leg Raise',
    category: 'machines',
    equipment: 'Captain\'s Chair',
    primaryMuscles: ['abs', 'hip_flexors'],
    secondaryMuscles: ['quads', 'obliques'],
    trackingType: 'bodyweight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Step onto the captain\'s chair footrests, rest your forearms squarely on the arm pads, grip the handles, and press your back firmly against the backrest.',
      'Push down through your forearms to lock your shoulders away from your ears and step off the footrests so your legs hang straight down.',
      'Exhale and raise your legs—either bent at the knees or held straight—upward while rolling your pelvis slightly forward off the lower pad.',
      'Pause for a crisp beat at the top with your abs fully contracted and your upper back glued to the backrest.',
      'Lower your legs slowly back down until they hang vertical without swinging or arching your lower back off the pad.'
    ],
    commonMistakes: [
      'Allowing the shoulders to slump upward toward the ears as the forearms slide off the pads.',
      'Arching the lower back away from the backrest pad as the legs lower, which shifts stress onto the spine.',
      'Swinging the legs up quickly using hip momentum rather than curling the pelvis.'
    ],
    safetyTips: [
      'Step carefully onto and off the side footrests rather than jumping down from the elevated apparatus.',
      'Keep your lower back pressed into the vertical cushion throughout the entire set.',
      'Start with bent-knee raises until you can perform 12 slow, swing-free reps before progressing to straight legs.'
    ],
    alternatives: ['hanging-knee-raise', 'reverse-crunch', 'lying-leg-raise'],
    beginnerTip: 'Because the backrest stops your body from swinging and removes grip fatigue, this is the ideal gym machine for learning hanging ab raises.'
  },
  {
    id: 'heel-touches',
    name: 'Heel Touches',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['obliques'],
    secondaryMuscles: ['abs'],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 45,
    steps: [
      'Lie flat on your back with your knees bent, feet planted flat on the floor slightly wider than hip-width, and arms resting straight at your sides.',
      'Exhale and lift your head and shoulder blades slightly off the mat into a gentle crunch position.',
      'Bend laterally to your right side, sliding your right hand along the mat to tap your right heel while squeezing your right oblique.',
      'Glide smoothly back through center without dropping your shoulder blades to the floor, then bend left to tap your left heel.',
      'Continue alternating from side to side at a controlled tempo while breathing steadily.'
    ],
    commonMistakes: [
      'Placing the feet too close to the glutes so barely any side-bending is needed to tap the heels.',
      'Straining the neck by tilting the chin straight up or letting the head hang backward.',
      'Rocking the knees side to side instead of keeping the lower body anchored and flexing strictly through the waist.'
    ],
    safetyTips: [
      'Keep your gaze diagonally upward toward your knees to maintain a comfortable, neutral neck posture.',
      'Rest your head briefly between sets if your front neck flexors tire before your obliques.',
      'Keep your lower back softly pressed into the floor throughout the entire lateral glide.'
    ],
    alternatives: ['bicycle-crunch', 'side-plank-hip-dip', 'cable-side-bend'],
    beginnerTip: 'Walk your feet a couple of inches farther away from your hips whenever the taps start feeling too easy—instant progression with zero equipment.'
  },

  // =========================================================================
  // CORE CABLES & MACHINES
  // =========================================================================
  {
    id: 'cable-crunch',
    name: 'Cable Crunch',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['abs'],
    secondaryMuscles: ['obliques', 'hip_flexors'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Attach a rope handle to a high cable pulley, kneel on a mat about two feet back, and pull the rope ends down beside your temples or upper chest.',
      'Lock your hips in a tall kneeling position—thighs nearly vertical—and keep your arms fixed in place for the entire set.',
      'Exhale firmly and flex your spine downward by curling your ribs toward your pelvis, aiming your elbows toward your thighs.',
      'Hold the fully crunched contraction at the bottom for one second while squeezing your abs hard.',
      'Inhale and slowly uncurl your spine back to a neutral upright torso without letting the weight stack yank your back into hyperextension.'
    ],
    commonMistakes: [
      'Sitting the hips back toward the heels like a bow instead of flexing the spine, which turns the set into a hip hinge with minimal ab stimulus.',
      'Pulling the rope downward with the arms and lats instead of locking the hands by the head and crunching through the trunk.',
      'Loading so much weight that the stack lifts your knees off the mat.'
    ],
    safetyTips: [
      'Place a folded mat under your knees to prevent knee irritation on hard cable-station floors.',
      'Keep your hips still like they are cemented to a wall behind you so all motion comes from spinal flexion.',
      'Stop returning upward as soon as your spine reaches neutral so the weight never arches your lower back.'
    ],
    alternatives: ['ab-crunch-machine', 'decline-weighted-crunch', 'crunch'],
    beginnerTip: 'Pick a light weight first and watch yourself in a side mirror—your hips should stay completely still while your back rounds gently like an angry cat.'
  },
  {
    id: 'pallof-press',
    name: 'Pallof Press',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['obliques', 'abs'],
    secondaryMuscles: ['front_delts', 'glutes'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Set a cable pulley to chest height with a single D-handle, stand sideways to the machine, and grasp the handle with both hands interlaced.',
      'Step a few feet sideways away from the stack until the cable pulls taut, standing with feet shoulder-width apart and knees softly unlocked.',
      'Hold the handle centered directly in front of your sternum while bracing your abs and squeezing your glutes to resist rotating toward the stack.',
      'Exhale and press the handle straight out in front of your chest until your arms are fully extended, pausing for two full seconds without letting your torso twist.',
      'Inhale and draw the handle slowly back to your chest, completing all reps on one side before turning around to train the opposite side.'
    ],
    commonMistakes: [
      'Using so much weight that your shoulders and hips twist toward the machine instead of staying dead square.',
      'Letting the hands drift sideways toward the pulley as the arms extend rather than pressing straight ahead.',
      'Standing too close to the weight stack so there is almost zero tension at the start of the rep.'
    ],
    safetyTips: [
      'Keep your shoulders down and back so your traps do not shrug under lateral tension.',
      'Plant both feet evenly into the floor and keep your knees aligned over your toes.',
      'Start with a surprisingly light pin setting because extending your arms creates a long rotational lever.'
    ],
    alternatives: ['side-plank', 'high-to-low-cable-woodchop', 'low-to-high-cable-woodchop'],
    beginnerTip: 'Take a wider stance at first for an easier base of support, then bring your feet closer together as your anti-rotation strength grows.'
  },
  {
    id: 'high-to-low-cable-woodchop',
    name: 'High-to-Low Cable Woodchop',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['obliques'],
    secondaryMuscles: ['abs', 'front_delts', 'lats'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Set a cable pulley above head height with a single D-handle or rope attachment and stand sideways to the column with feet wider than shoulder width.',
      'Reach up diagonally with both hands to grip the handle, keeping your arms relatively straight and tension already on the cable.',
      'Brace your core and exhale as you pull the handle diagonally downward across your body toward your outside hip.',
      'Rotate smoothly through your upper torso and pivot your inside back foot slightly so your hips and spine move together without knee torque.',
      'Control the return smoothly back up along the exact same diagonal path, then repeat equal reps facing the opposite direction.'
    ],
    commonMistakes: [
      'Keeping the back foot glued flat while twisting forcefully, which grinds the knee joint and strains the lower back.',
      'Bending the elbows and yanking the cable down like a triceps pushdown instead of rotating through the core.',
      'Letting the weight stack slam back up unchecked between repetitions.'
    ],
    safetyTips: [
      'Always pivot your inside heel slightly as you chop across so your hips rotate harmoniously with your ribcage.',
      'Keep your ribs stacked over your pelvis rather than rounding forward sharply as you pull downward.',
      'Choose a moderate weight that allows crisp diagonal control without jerking your spine.'
    ],
    alternatives: ['low-to-high-cable-woodchop', 'pallof-press', 'torso-rotation-machine'],
    beginnerTip: 'Keep your hands aligned right in front of your breastbone as you turn so your torso—not your arms—does all the rotating.'
  },
  {
    id: 'low-to-high-cable-woodchop',
    name: 'Low-to-High Cable Woodchop',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['obliques'],
    secondaryMuscles: ['abs', 'front_delts', 'glutes'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Position a cable pulley at its lowest setting with a D-handle and stand sideways to the stack in a wide, athletic stance.',
      'Squat slightly into your hips and grasp the handle with both hands near your inside thigh, keeping your arms mostly straight and chest proud.',
      'Exhale and drive smoothly through your hips and core to pull the handle diagonally upward across your torso until your hands finish above your outside shoulder.',
      'Pivot your inside back foot naturally as you rotate so power transfers cleanly through your trunk without straining your knees.',
      'Lower the handle slowly back down along the diagonal path with full oblique control before starting the next rep.'
    ],
    commonMistakes: [
      'Rounding the lower back at the bottom reach instead of bending the knees and hinging cleanly at the hips.',
      'Swinging the weight up primarily with the front shoulders while the torso stays stiff and uninvolved.',
      'Over-rotating backward past the outside shoulder at the top, causing lumbar hyperextension.'
    ],
    safetyTips: [
      'Start every rep with a flat, braced back and soft knees before driving diagonally upward.',
      'Stop the rotation as soon as your chest faces diagonally across so your lower back never over-twists.',
      'Use lighter weight than you think you need—upward rotation against gravity challenges the obliques quickly.'
    ],
    alternatives: ['high-to-low-cable-woodchop', 'pallof-press', 'torso-rotation-machine'],
    beginnerTip: 'Think of scooping a light box from beside your ankle up onto a high diagonal shelf—let your back heel turn naturally as you lift.'
  },
  {
    id: 'cable-side-bend',
    name: 'Cable Side Bend',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['obliques'],
    secondaryMuscles: ['abs', 'forearms', 'lower_back'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Attach a single D-handle to a low cable pulley and stand sideways to the machine with feet shoulder-width apart.',
      'Grip the handle with your near hand, stand tall with your arm hanging straight at your side, and place your free hand behind your head or on your hip.',
      'Step slightly sideways until the cable pulls taut with a slight upward diagonal tension.',
      'Inhale as you allow the cable to pull your near shoulder gently downward into a controlled side stretch without leaning forward or backward.',
      'Exhale and contract the opposite oblique forcefully to pull your torso upright and slightly past neutral, then complete all reps before switching sides.'
    ],
    commonMistakes: [
      'Leaning forward or twisting the chest instead of bending strictly sideways in the frontal plane.',
      'Shrugging the working arm up with the trap or bending the elbow to curl the handle upward.',
      'Swaying the hips dramatically sideways instead of keeping the lower body anchored.'
    ],
    safetyTips: [
      'Keep your movement strictly side-to-side, as if sliding your back and shoulders between two panes of glass.',
      'Avoid overly deep side-bending under heavy weight if you have a history of lumbar disc sensitivity.',
      'Keep your gripping arm completely straight like a rope connecting your shoulder to the cable.'
    ],
    alternatives: ['dumbbell-side-bend', 'side-plank-hip-dip', 'suitcase-carry-march'],
    beginnerTip: 'Because the cable pulls continuously even at the top, this feels smoother and more balanced than holding a heavy dumbbell—focus on squeezing the side away from the machine.'
  },
  {
    id: 'ab-crunch-machine',
    name: 'Ab Crunch Machine',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['abs'],
    secondaryMuscles: ['obliques', 'hip_flexors'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Adjust the seat height so the machine\'s pivot axis aligns with your mid-abdomen or lower ribcage and select an appropriate pin weight.',
      'Sit firmly against the backrest, secure your feet behind the lower roller pads if provided, and grasp the overhead handles or chest pad.',
      'Exhale deeply and curl your ribcage forward and downward toward your pelvis, driving the motion strictly through abdominal flexion.',
      'Pause for a full second at peak crunch with your abs squeezed hard.',
      'Inhale and allow the pad or handles to return slowly to the start without letting the weight stack slam down.'
    ],
    commonMistakes: [
      'Pulling downward aggressively with the arms and lats instead of letting the hands serve only as passive hooks.',
      'Hooking the feet tightly and dragging forward with the hip flexors rather than rounding the upper spine.',
      'Slamming the weight stack between reps, losing all tension at the start of each crunch.'
    ],
    safetyTips: [
      'Take a moment to match the seat height to your torso length so the machine bends smoothly where your spine naturally flexes.',
      'Avoid leaning backward into hyperextension at the top of each rep.',
      'Start with a light pin weight to verify you feel the contraction directly across your abs rather than your neck or arms.'
    ],
    alternatives: ['cable-crunch', 'crunch', 'decline-weighted-crunch'],
    beginnerTip: 'Relax your grip slightly on the handles and imagine trying to tuck your sternum down toward your belly button—you will immediately feel your abs take over.'
  },
  {
    id: 'torso-rotation-machine',
    name: 'Torso Rotation Machine',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['obliques'],
    secondaryMuscles: ['abs'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Adjust the starting rotation angle pin to a comfortable pre-stretch position and select a light-to-moderate weight on the stack.',
      'Sit or kneel securely on the rotating lower pad, lock your legs firmly against the knee cushions, and brace your chest and arms evenly against the upper pads.',
      'Sit tall with a neutral spine, exhale, and rotate your lower body or upper torso smoothly across against the resistance depending on the machine design.',
      'Pause briefly at the end of your comfortable rotational range while squeezing your obliques tightly.',
      'Return slowly under control without slamming the weight stack, then adjust the angle pin to perform equal reps to the opposite side.'
    ],
    commonMistakes: [
      'Loading heavy weight and slamming into extreme end-range spinal twisting, which stresses the lumbar discs.',
      'Pushing unevenly with the arms or shoulders instead of driving rotation cleanly through the waist.',
      'Slouching the upper back while rotating, which increases compressive shear on the spine.'
    ],
    safetyTips: [
      'Always keep your spine tall and elongated before rotating—never twist a slouched back under load.',
      'Use moderate weight for 12 to 15 smooth reps rather than heavy ego-driven sets.',
      'Stop short of any pinching sensation in your lower back and narrow the starting angle pin if needed.'
    ],
    alternatives: ['high-to-low-cable-woodchop', 'low-to-high-cable-woodchop', 'pallof-press'],
    beginnerTip: 'Set the starting angle notch conservatively on your first session and focus on slow, smooth turns with your chest held tall.'
  },
  {
    id: 'decline-weighted-crunch',
    name: 'Decline Weighted Crunch',
    category: 'free_weights',
    equipment: 'Weight Plate',
    primaryMuscles: ['abs'],
    secondaryMuscles: ['hip_flexors', 'obliques'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 75,
    steps: [
      'Hook your ankles securely under the padded rollers of a decline bench and hug a weight plate snugly against your upper chest.',
      'Lean back smoothly with your abs braced and pelvis slightly tucked until your torso approaches a diagonal stretch without relaxing onto the pad.',
      'Exhale forcefully and curl your ribcage toward your pelvis, raising your upper back off the bench through crisp spinal flexion.',
      'Hold the contracted crunch position near the top for a second while keeping tension on the abs rather than sitting fully upright.',
      'Inhale and lower back down slowly over two to three seconds while keeping the plate pressed tightly to your chest.'
    ],
    commonMistakes: [
      'Holding a heavy plate behind the head, which puts dangerous leverage on the neck if you lose control.',
      'Arching the lower back dramatically onto the pad at the bottom instead of stopping while the abs stay braced.',
      'Using momentum to heave the torso all the way upright until the weight rests passively over the hips.'
    ],
    safetyTips: [
      'Hold the weight plate hugged securely against your chest rather than behind your neck for maximum cervical safety.',
      'Check the bench angle locking pin firmly before climbing on with extra weight.',
      'Set the plate safely on the floor beside the bench before unhooking your feet to dismount.'
    ],
    alternatives: ['decline-sit-up', 'cable-crunch', 'ab-crunch-machine'],
    beginnerTip: 'Master bodyweight decline crunches first, then start with a light 5- or 10-pound plate hugged flat against your collarbone.'
  },

  // =========================================================================
  // CORE FREE WEIGHTS & ROTATION
  // =========================================================================
  {
    id: 'russian-twist',
    name: 'Russian Twist',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['obliques', 'abs'],
    secondaryMuscles: ['hip_flexors'],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 45,
    steps: [
      'Sit on a mat with your knees bent, heels resting lightly on the floor, and torso leaned back at roughly a 45-degree angle with a long, flat spine.',
      'Clasp your hands together directly in front of your chest and brace your abs firmly.',
      'Exhale and rotate your entire ribcage smoothly to the right until your hands hover beside your right hip.',
      'Keep your eyes following your hands so your shoulders turn fully rather than only swinging your arms.',
      'Rotate cleanly through center to the left side with controlled breathing, keeping your lower body quiet and stable.'
    ],
    commonMistakes: [
      'Slouching the lower back into a C-shape while twisting rapidly, which loads the lumbar spine poorly.',
      'Moving only the arms from side to side while the chest faces straight forward the entire time.',
      'Whipping the knees sideways to counterbalance fast torso swings.'
    ],
    safetyTips: [
      'Keep your chest proud and spine long throughout the entire set; sit slightly more upright if your lower back starts rounding.',
      'Keep your heels grounded on the floor until you can rotate smoothly without any hip wobble.',
      'Move at a controlled cadence rather than bouncing your hands rapidly off the mat.'
    ],
    alternatives: ['weighted-russian-twist', 'medicine-ball-russian-twist', 'bicycle-crunch'],
    beginnerTip: 'Keep both heels planted on the mat and focus on turning your shoulders rather than touching the floor—your obliques will work much harder.'
  },
  {
    id: 'weighted-russian-twist',
    name: 'Weighted Russian Twist',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['obliques', 'abs'],
    secondaryMuscles: ['hip_flexors', 'front_delts'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Sit on a mat holding a single dumbbell vertically by both heads close to your chest, with knees bent and heels either grounded or hovering slightly.',
      'Lean back to a braced 45-degree angle while keeping your chest lifted and your spine neutral.',
      'Exhale and rotate your shoulders and ribcage smoothly to one side, guiding the dumbbell toward the floor beside your hip without slamming it down.',
      'Pause for a brief beat at the end of the turn to own the rotational tension through your obliques.',
      'Drive back through center and rotate smoothly to the opposite side while keeping your legs as still as possible.'
    ],
    commonMistakes: [
      'Choosing a dumbbell so heavy that your lower back rounds and your shoulders slump forward.',
      'Bouncing the dumbbell head off the floor on each side to slingshot into the next rep.',
      'Letting the elbows flare wildly and swinging the weight purely with the arms.'
    ],
    safetyTips: [
      'Keep the dumbbell close to your torso if your lower back feels pressured, as holding it farther out increases spinal torque.',
      'Anchor your heels lightly on the floor whenever you increase weight to maintain pristine lumbar posture.',
      'Avoid rapid ballistic twisting under heavy free-weight load.'
    ],
    alternatives: ['medicine-ball-russian-twist', 'russian-twist', 'high-to-low-cable-woodchop'],
    beginnerTip: 'Keep your heels resting on the mat when you first add a dumbbell so you can stay tall through your spine and feel your obliques cleanly.'
  },
  {
    id: 'dumbbell-side-bend',
    name: 'Dumbbell Side Bend',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['obliques'],
    secondaryMuscles: ['abs', 'forearms', 'lower_back'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Stand tall with feet hip-width apart holding a single dumbbell in one hand at your side while your opposite hand rests lightly on your hip or behind your head.',
      'Brace your core, pull your shoulders slightly back, and keep both knees softly unlocked.',
      'Inhale and bend strictly sideways toward the weighted hand, letting the dumbbell slide smoothly down the outside of your thigh.',
      'Exhale and contract the oblique on the opposite (unweighted) side to pull your torso smoothly back upright to neutral.',
      'Complete all repetitions on one side before switching the dumbbell to your other hand for equal reps.'
    ],
    commonMistakes: [
      'Holding a dumbbell in BOTH hands at the same time, which counterbalances the weights and cancels out most of the oblique resistance.',
      'Tipping forward or twisting at the waist instead of moving straight sideways.',
      'Leaning too far past upright on the unweighted side and losing tension on the target oblique.'
    ],
    safetyTips: [
      'Always hold just ONE dumbbell at a time so gravity actually creates lateral resistance.',
      'Keep the range of motion moderate—sliding the weight just above knee level—to avoid jamming the lumbar facet joints.',
      'Maintain a tall, stacked posture throughout without letting the weighted shoulder roll forward.'
    ],
    alternatives: ['cable-side-bend', 'suitcase-carry-march', 'side-plank-hip-dip'],
    beginnerTip: 'Only ever hold one dumbbell at a time—holding two cancels out the weight like a balanced seesaw.'
  },
  {
    id: 'suitcase-carry-march',
    name: 'Suitcase Carry March',
    category: 'free_weights',
    equipment: 'Kettlebell',
    primaryMuscles: ['obliques'],
    secondaryMuscles: ['forearms', 'traps', 'abs', 'glutes'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 75,
    steps: [
      'Stand tall holding a moderately heavy kettlebell or dumbbell in one hand at your side, letting it hang an inch clear of your thigh.',
      'Square your shoulders and hips completely level as if you were carrying nothing, bracing your opposite oblique hard to stop yourself from leaning.',
      'Slowly lift one knee up to hip height with your foot flexed while standing rock-solid on your planted leg.',
      'Pause for a crisp one-second balance at the top without letting your ribcage tilt toward or away from the weight.',
      'Place your foot softly back down, alternate legs in a slow march for the target reps, then switch the weight to the other hand.'
    ],
    commonMistakes: [
      'Leaning away from the kettlebell to counterbalance it instead of staying dead vertical with anti-lateral-flexion bracing.',
      'Marching far too quickly like jogging in place, which skips the single-leg stability challenge.',
      'Letting the weighted shoulder droop lower than the unweighted shoulder.'
    ],
    safetyTips: [
      'Deadlift the weight cleanly off the floor with a flat back before beginning your march.',
      'Keep your planted glute squeezed tightly on every single-leg lift to prevent hip drop.',
      'Look straight ahead at a fixed point on the wall—or check a mirror—to keep your shoulders perfectly level.'
    ],
    alternatives: ['dumbbell-side-bend', 'side-plank', 'cable-side-bend'],
    beginnerTip: 'Check your reflection in a mirror while marching and log total marches per hand (e.g. 10–12 reps per side)—your goal is to look completely upright.'
  },
  {
    id: 'turkish-get-up',
    name: 'Turkish Get-Up',
    category: 'free_weights',
    equipment: 'Kettlebell',
    primaryMuscles: ['full_body', 'abs'],
    secondaryMuscles: ['front_delts', 'glutes', 'quads', 'obliques'],
    trackingType: 'weight_reps',
    difficulty: 'advanced',
    defaultRestSeconds: 120,
    steps: [
      'Lie on your back holding a kettlebell in your right hand pressed straight up over your shoulder with a locked elbow, right knee bent flat on the floor, and left arm and leg angled out at 45 degrees.',
      'Keep your eyes locked on the overhead bell, exhale, and roll diagonally onto your left forearm and then onto your left palm while keeping the right arm vertical.',
      'Drive through your right heel and left palm to bridge your hips high, then sweep your straight left leg smoothly underneath you to plant your left knee directly under your hip.',
      'Hinge your torso upright into a half-kneeling stance, stabilize the overhead weight, and stand all the way up cleanly.',
      'Reverse every single checkpoint in exact backward order—lunge back, hand down, leg sweep through, elbow down, back flat—with full control before switching sides.'
    ],
    commonMistakes: [
      'Sitting straight up like a crunched sit-up instead of rolling diagonally onto the supporting elbow.',
      'Taking your eyes off the kettlebell during the floor transitions, causing the overhead arm to drift dangerously out of alignment.',
      'Rushing through steps without pausing briefly at each stable checkpoint.'
    ],
    safetyTips: [
      'Always use two hands to roll onto your back and press the kettlebell into position—never drag a heavy bell across your face with one arm.',
      'Keep your wrist straight and knuckles pointing to the ceiling so the bell rests comfortably against your forearm.',
      'Master the entire sequence unweighted or balancing a shoe on your closed fist before adding real load.'
    ],
    alternatives: ['suitcase-carry-march', 'hollow-body-hold', 'bear-crawl'],
    beginnerTip: 'Practice your very first sessions balancing a sneaker on top of your closed fist—if the shoe stays upright, your shoulder alignment is ready for a light kettlebell.'
  },
  {
    id: 'medicine-ball-slam',
    name: 'Medicine Ball Slam',
    category: 'free_weights',
    equipment: 'Medicine Ball',
    primaryMuscles: ['abs', 'full_body'],
    secondaryMuscles: ['lats', 'front_delts', 'glutes', 'cardiovascular'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Stand with feet shoulder-width apart holding a non-bouncing slam ball in both hands at hip height.',
      'Rise tall onto the balls of your feet as you sweep the ball straight overhead with extended arms and a braced ribcage.',
      'Forcefully exhale and crunch down through your abs and lats, hinging your hips slightly back as you slam the ball straight into the floor just in front of your toes.',
      'Drop smoothly into an athletic quarter-squat with a flat back to catch or pick up the dead ball cleanly.',
      'Drive through your legs to stand back up into the next explosive overhead reach with crisp rhythm.'
    ],
    commonMistakes: [
      'Using a hard, high-bounce rubber medicine ball instead of a sand-filled slam ball, risking a dangerous rebound toward the face.',
      'Over-arching the lower back dramatically when reaching overhead instead of keeping the ribs braced.',
      'Bending over with a rounded back to scoop the ball off the floor instead of bending the knees.'
    ],
    safetyTips: [
      'Always test a medicine ball with a light tap first to confirm it is a low-bounce slam ball before throwing it at full power.',
      'Keep your face slightly back from the direct impact spot and track the ball cleanly on the rebound.',
      'Hinge cleanly at the hips and knees when picking the ball up between reps to protect your lower back.'
    ],
    alternatives: ['burpee', 'cable-crunch', 'high-to-low-cable-woodchop'],
    beginnerTip: 'Start with a 10- to 15-pound slam ball and focus on throwing your weight downward with a sharp exhale—speed creates way more core power than a super-heavy ball.'
  },
  {
    id: 'medicine-ball-russian-twist',
    name: 'Medicine Ball Russian Twist',
    category: 'free_weights',
    equipment: 'Medicine Ball',
    primaryMuscles: ['obliques', 'abs'],
    secondaryMuscles: ['hip_flexors', 'front_delts'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Sit on a mat holding a medicine ball securely in both hands near your sternum, knees bent and heels resting lightly on the floor or slightly elevated.',
      'Lean your torso back to roughly 45 degrees while keeping your spine long and your core braced tight.',
      'Exhale and rotate your upper torso to the right, tapping the medicine ball softly beside your right hip.',
      'Turn smoothly back through center and rotate to the left until the ball taps lightly beside your left hip.',
      'Keep your eyes tracking the ball and your lower body steady for the entire set.'
    ],
    commonMistakes: [
      'Dropping the chest into a slouched posture as soon as the ball moves sideways.',
      'Bouncing the ball hard off the floor to rebound into the opposite twist.',
      'Shifting the knees wildly side to side instead of stabilizing the pelvis.'
    ],
    safetyTips: [
      'Keep the ball close to your body if you feel any lower-back strain, and keep your heels anchored on the floor.',
      'Grip the ball firmly with spread fingers so it cannot slip onto your hip bone during fatigue.',
      'Control each tap gently rather than slamming the ball into the mat.'
    ],
    alternatives: ['weighted-russian-twist', 'russian-twist', 'torso-rotation-machine'],
    beginnerTip: 'Use a lighter 6- to 10-pound ball and pause for a half-second on each side tap so your obliques absorb and reverse the momentum cleanly.'
  },
  {
    id: 'windshield-wipers',
    name: 'Windshield Wipers',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['obliques', 'abs'],
    secondaryMuscles: ['hip_flexors', 'lower_back'],
    trackingType: 'reps_only',
    difficulty: 'advanced',
    defaultRestSeconds: 75,
    steps: [
      'Lie flat on your back with your arms extended straight out to the sides in a T position and palms pressed firmly into the floor for anchor stability.',
      'Lift both legs straight up toward the ceiling together so your hips are flexed to 90 degrees.',
      'Brace your core tightly and slowly lower both legs together to your right side, stopping just before your opposite left shoulder blade lifts off the mat.',
      'Exhale and contract your left obliques forcefully to pull your legs smoothly back up to vertical center.',
      'Repeat under identical slow control to your left side while keeping both shoulders glued to the floor.'
    ],
    commonMistakes: [
      'Letting the opposite shoulder peel completely off the floor so the whole body rolls over instead of isolating trunk rotation.',
      'Dropping the legs rapidly with gravity and relying on a floor bounce to get them back up.',
      'Arching the lower back excessively as the legs drift downward away from the torso.'
    ],
    safetyTips: [
      'Keep both shoulder blades firmly pinned to the mat—your safe range stops the moment the opposite shoulder starts to lift.',
      'Avoid forcing straight-leg wipers if you feel pinching in your lower back; bend your knees to 90 degrees immediately to shorten the lever.',
      'Move slowly and deliberately throughout every inch of the arc.'
    ],
    alternatives: ['bicycle-crunch', 'lying-leg-raise', 'russian-twist'],
    beginnerTip: 'Bend your knees to 90 degrees in a tabletop shape and lower them only halfway to each side first—it gives you the same oblique burn with far more control.'
  },

  // =========================================================================
  // FUNCTIONAL BODYWEIGHT & CALISTHENICS
  // =========================================================================
  {
    id: 'mountain-climbers',
    name: 'Mountain Climbers',
    category: 'cardio',
    equipment: 'Bodyweight',
    primaryMuscles: ['abs', 'cardiovascular'],
    secondaryMuscles: ['hip_flexors', 'front_delts', 'quads'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 45,
    steps: [
      'Start in a strong high-plank position with your hands planted directly beneath your shoulders and your body aligned from head to heels.',
      'Brace your abs firmly and drive your right knee forward toward your chest without letting your hips shoot upward.',
      'Quickly switch legs in midair—or step cleanly for lower impact—extending your right leg back while driving your left knee forward.',
      'Keep your weight balanced over your hands and your shoulders steady without bouncing up and down.',
      'Maintain a crisp, rhythmic pace and steady breathing for the full timed interval.'
    ],
    commonMistakes: [
      'Piking the hips high toward the ceiling, which takes tension off the core and shifts weight backward off the hands.',
      'Letting the lower back sag and bounce with every foot strike.',
      'Holding the breath during fast intervals instead of exhaling rhythmically.'
    ],
    safetyTips: [
      'Place your hands on an elevated bench or plyo box if flat-floor wrist pressure or core fatigue breaks your plank alignment.',
      'Land softly on the balls of your feet to minimize impact on your toes and ankles.',
      'Slow down to controlled stepping mountain climbers whenever your hips begin bobbing excessively.'
    ],
    alternatives: ['high-plank', 'bear-crawl', 'half-burpee-no-pushup'],
    beginnerTip: 'Slow the pace right down to a controlled knee-to-chest march first—keeping your hips flat matters much more than going fast.'
  },
  {
    id: 'bear-crawl',
    name: 'Bear Crawl',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['full_body', 'abs'],
    secondaryMuscles: ['front_delts', 'quads', 'triceps', 'obliques'],
    trackingType: 'time',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Start on all fours with your hands directly beneath your shoulders, knees directly beneath your hips, and toes tucked firmly into the floor.',
      'Brace your core tightly and hover both knees just one to two inches off the ground while keeping your back completely flat.',
      'Step your right hand and left foot forward together in a short, controlled 6-inch stride without letting your hips sway or rise.',
      'Follow smoothly by advancing your left hand and right foot together while keeping your knees skimming low above the floor.',
      'Continue crawling forward—or alternate short forward and backward passes—for the full timed set.'
    ],
    commonMistakes: [
      'Lifting the hips high into an A-frame crawl, which eliminates quad and anterior core tension.',
      'Taking giant steps that force the lower back to twist and rock violently side to side.',
      'Moving the same-side hand and foot together instead of contralateral (opposite hand and foot) coordination.'
    ],
    safetyTips: [
      'Clear an unobstructed strip of turf or mat space before starting so you never bump into nearby weights.',
      'Keep your gaze down slightly ahead of your fingertips to prevent neck extension.',
      'Take tiny, silent steps—quiet feet mean your core is genuinely controlling your bodyweight.'
    ],
    alternatives: ['bird-dog', 'high-plank', 'inchworm-walkout'],
    beginnerTip: 'Simply hold the knees-hovering tabletop position still for 20 seconds first before taking tiny two-inch steps forward and back.'
  },
  {
    id: 'inchworm-walkout',
    name: 'Inchworm Walkout',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['abs', 'hamstrings'],
    secondaryMuscles: ['front_delts', 'chest', 'triceps'],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 45,
    steps: [
      'Stand tall with your feet hip-width apart and brace your core lightly.',
      'Hinge at your hips with straight or slightly softened knees and place both palms flat on the floor just in front of your feet.',
      'Walk your hands steadily forward one by one until your body extends into a tight, level high-plank position with shoulders stacked over wrists.',
      'Pause for a full second in the plank with your abs and glutes squeezed tight so your hips do not sag.',
      'Walk your hands smoothly back toward your toes, keeping your legs as straight as comfort allows, and stand tall to finish the rep.'
    ],
    commonMistakes: [
      'Letting the hips collapse toward the floor when arriving in the plank position.',
      'Forcing locked knees despite very tight hamstrings, causing awkward rounding in the lower back.',
      'Walking the hands way too fast and skipping the brief braced plank pause.'
    ],
    safetyTips: [
      'Bend your knees slightly as you reach down if your hamstrings are tight—flexibility will improve naturally over time.',
      'Avoid walking your hands excessively past your shoulders unless you have advanced anti-extension core control.',
      'Spread your fingers wide on each hand step to keep wrist pressure comfortable.'
    ],
    alternatives: ['high-plank', 'bear-crawl', 'forearm-plank'],
    beginnerTip: 'Allow a comfortable bend in your knees whenever your hands are near your feet, and focus on nailing a rock-solid plank at the far end of every walkout.'
  },
  {
    id: 'burpee',
    name: 'Burpee',
    category: 'cardio',
    equipment: 'Bodyweight',
    primaryMuscles: ['full_body', 'cardiovascular'],
    secondaryMuscles: ['chest', 'quads', 'abs', 'front_delts'],
    trackingType: 'reps_only',
    difficulty: 'intermediate',
    defaultRestSeconds: 75,
    steps: [
      'Stand tall with your feet shoulder-width apart and arms relaxed at your sides.',
      'Squat down smoothly and plant both palms flat on the floor directly in front of your feet.',
      'Jump both feet straight back into a crisp high plank, then lower your chest with control to the floor and press back up strongly.',
      'Hop your feet cleanly forward right outside your hands, landing flat-footed in a low squat stance.',
      'Explode straight upward into a light vertical jump with your hands reaching overhead, landing softly with bent knees to begin the next rep.'
    ],
    commonMistakes: [
      'Allowing the hips to whip and sag toward the floor when jumping back into the plank, which jars the lower back.',
      'Landing on the toes with knees caving inward after hopping the feet forward.',
      'Holding the breath during transitions instead of breathing rhythmically on every rep.'
    ],
    safetyTips: [
      'Brace your abs hard before kicking your feet back so your pelvis never drops past horizontal.',
      'Land softly through the balls of your feet into bent knees after the jump to absorb impact cleanly.',
      'Step your feet back and forward one at a time whenever fatigue threatens your lower-back alignment.'
    ],
    alternatives: ['half-burpee-no-pushup', 'mountain-climbers', 'medicine-ball-slam'],
    beginnerTip: 'Step back one foot at a time instead of jumping, skip the push-up, and rise onto your tiptoes at the top until your conditioning builds up.'
  },
  {
    id: 'half-burpee-no-pushup',
    name: 'Half Burpee (No Push-Up)',
    category: 'cardio',
    equipment: 'Bodyweight',
    primaryMuscles: ['full_body', 'cardiovascular'],
    secondaryMuscles: ['quads', 'abs', 'front_delts', 'hip_flexors'],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Stand tall with feet shoulder-width apart and brace your core.',
      'Bend your knees and hinge down to place both hands firmly on the floor in front of your feet.',
      'Jump or step both feet straight back into a solid, level high-plank position with your shoulders stacked over your wrists.',
      'Pause for a split second with tight abs so your hips never sag, then hop or step both feet back underneath you.',
      'Stand tall—or add a light vertical hop—with hands reaching overhead before flowing smoothly into the next repetition.'
    ],
    commonMistakes: [
      'Letting the lower back dip heavily into a hammock shape upon landing in the plank.',
      'Landing with feet too narrow and heels lifted high, forcing awkward ankle and knee stress when standing up.',
      'Rushing the transition so the body never actually hits a full straight plank.'
    ],
    safetyTips: [
      'Elevate your hands on a sturdy weight bench to reduce impact on wrists, knees, and lower back while learning the rhythm.',
      'Keep your knees tracking in line with your toes as you squat down and stand up.',
      'Breathe out cleanly every time you stand up to keep your heart rate controlled.'
    ],
    alternatives: ['burpee', 'mountain-climbers', 'jumping-jacks'],
    beginnerTip: 'Hands on a bench and stepping your feet back one at a time turns this into an awesome low-impact cardio drill anyone can start on day one.'
  },
  {
    id: 'jumping-jacks',
    name: 'Jumping Jacks',
    category: 'cardio',
    equipment: 'Bodyweight',
    primaryMuscles: ['cardiovascular', 'full_body'],
    secondaryMuscles: ['calves', 'side_delts', 'abductors'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 45,
    steps: [
      'Stand tall with your feet together, knees softly unlocked, and arms resting straight down against your thighs.',
      'Spring lightly off the balls of your feet, jumping your legs out wider than shoulder width while sweeping both arms smoothly overhead.',
      'Keep a tiny soft bend in your elbows and knees as you land lightly with your toes pointing slightly outward.',
      'Immediately rebound back to the starting position, bringing your feet together and lowering your arms briskly to your sides.',
      'Maintain an elastic, rhythmic pace and relaxed breathing for the full timed set.'
    ],
    commonMistakes: [
      'Landing stiff-legged with loud, heavy heel strikes that send shockwaves into the shins and knees.',
      'Letting the knees collapse inward toward each other on the wide landing.',
      'Flapping the arms halfway up with bent wrists instead of moving cleanly through full range.'
    ],
    safetyTips: [
      'Perform jumping jacks on cushioned gym flooring or rubber turf rather than bare concrete whenever possible.',
      'Switch to low-impact step-jacks (stepping one foot out sideways at a time) if you have ankle, knee, or pelvic floor sensitivity.',
      'Keep your core lightly braced so your lower back does not arch excessively as your arms swing overhead.'
    ],
    alternatives: ['mountain-climbers', 'half-burpee-no-pushup', 'burpee'],
    beginnerTip: 'Need a quiet or joint-friendly version? Step one foot out to the side at a time while swinging both arms overhead—zero jumping required.'
  },
  {
    id: 'trx-body-saw',
    name: 'TRX Body Saw',
    category: 'bodyweight',
    equipment: 'TRX Suspension Trainer',
    primaryMuscles: ['abs'],
    secondaryMuscles: ['obliques', 'front_delts', 'lats'],
    trackingType: 'reps_only',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Adjust TRX suspension straps so the foot cradles hang about 8 to 12 inches off the floor, place both feet securely inside the cradles, and kneel facing away from the anchor.',
      'Plant your forearms flat on a mat directly under your shoulders and lift your knees to hold a rigid suspended forearm plank.',
      'Squeeze your glutes, tuck your pelvis slightly, and slowly push your body backward a few inches using your shoulders so your elbows move ahead of your chest.',
      'Pause briefly at your deepest controlled reach where your abs fight intensely against spinal extension without your hips dipping.',
      'Pull your body smoothly forward back over your elbows using your lats and abs to complete one repetition.'
    ],
    commonMistakes: [
      'Letting the hips sag down toward the floor as the body glides backward, which loads the lower back painfully.',
      'Sawing back way too far on the very first reps instead of respecting your bracing limit.',
      'Holding the straps set too high off the floor, making the plank awkwardly steep.'
    ],
    safetyTips: [
      'Inspect the suspension anchor point and carabiners before placing your weight in the straps.',
      'Start with a small 2-to-4-inch backward glide and only expand the movement as your lower back stays rock-solid.',
      'Drop your knees cleanly to the mat immediately if your form slips.'
    ],
    alternatives: ['forearm-plank', 'trx-fallout', 'stability-ball-rollout'],
    beginnerTip: 'Just holding a motionless forearm plank with your feet in the TRX straps is already challenging—master 20 steady seconds before adding tiny backward glides.'
  },
  {
    id: 'trx-fallout',
    name: 'TRX Fallout',
    category: 'bodyweight',
    equipment: 'TRX Suspension Trainer',
    primaryMuscles: ['abs'],
    secondaryMuscles: ['lats', 'front_delts', 'chest', 'obliques'],
    trackingType: 'reps_only',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Set the TRX straps to mid-calf length, stand facing away from the anchor point holding one handle in each hand, and lean forward into a straight standing plank angle.',
      'Hold your arms straight out in front of your chest, squeeze your glutes, and brace your abs firmly so your body forms one stiff line from head to heels.',
      'Slowly lean farther forward by letting your straight arms glide overhead in front of you while keeping your shoulders packed and ribs tucked down.',
      'Stop at the farthest reach where your lower back remains completely flat and neutral without sagging.',
      'Exhale and pull your straight arms smoothly back down to chest height using your abs and lats to return to the starting lean.'
    ],
    commonMistakes: [
      'Allowing the lower back to arch deeply as the arms reach overhead, shifting stress from the abs to the spine.',
      'Walking too far backward under the anchor point before your core can handle the steep gravity angle.',
      'Bending the elbows to push back up instead of pulling smoothly with straight arms.'
    ],
    safetyTips: [
      'Walk your feet forward away from the anchor to make the exercise instantly easier and safer; walk backward only as you get stronger.',
      'Keep your shoulders pulled gently away from your ears throughout the overhead reach to protect your rotator cuff.',
      'Wear shoes with solid grip so your feet cannot slip backward on smooth flooring.'
    ],
    alternatives: ['stability-ball-rollout', 'ab-wheel-rollout', 'trx-body-saw'],
    beginnerTip: 'Step your feet forward so your body stands more upright—this lets you dial in the exact difficulty you want to the inch.'
  }
];

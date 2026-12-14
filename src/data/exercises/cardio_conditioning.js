export const CARDIO_CONDITIONING_EXERCISES = [
  // =========================================================================
  // TREADMILL & WALKING / RUNNING (10)
  // =========================================================================
  {
    id: 'treadmill-walking',
    name: 'Treadmill Walking',
    category: 'cardio',
    equipment: 'Treadmill',
    primaryMuscles: ['cardiovascular'],
    secondaryMuscles: ['quads', 'glutes', 'calves', 'hamstrings'],
    trackingType: 'distance_time',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Straddle the treadmill belt with your feet on the side rails and attach the magnetic safety clip to your shirt.',
      'Start the belt at a slow speed between 1.5 and 2.5 mph, step onto the moving surface, and find a relaxed, natural stride.',
      'Stand tall with your gaze forward, shoulders relaxed down away from your ears, and arms bent at roughly 90 degrees swinging naturally by your sides.',
      'Gradually raise the speed to a brisk, conversational pace where you strike softly near the midfoot and roll through the toes.',
      'Lower the speed for the final 2 to 3 minutes to cool down before stepping off once the belt comes to a complete stop.'
    ],
    commonMistakes: [
      'Holding tightly onto the handrails, which cuts calorie expenditure, rounds the upper back, and disrupts natural gait mechanics.',
      'Overstriding far ahead of your center of mass with locked knees, which increases braking forces on the shins and knees.',
      'Looking down at the console or phone for the entire walk, straining the cervical spine and throwing off balance.'
    ],
    safetyTips: [
      'Always clip the emergency stop tether to your waistband or shirt so the belt halts automatically if you stumble.',
      'Keep your feet centered in the middle third of the belt rather than drifting too close to the front motor hood or rear roller.',
      'Wear cushioned, well-fitting athletic shoes and avoid jumping off a moving belt.'
    ],
    alternatives: ['treadmill-incline-walk', 'outdoor-brisk-walk', 'elliptical-trainer'],
    beginnerTip: 'Keep your hands off the rails and pick a pace where you can still speak in full sentences without gasping.'
  },
  {
    id: 'treadmill-incline-walk',
    name: 'Treadmill Incline Walk',
    category: 'cardio',
    equipment: 'Treadmill',
    primaryMuscles: ['cardiovascular', 'glutes'],
    secondaryMuscles: ['hamstrings', 'calves', 'quads'],
    trackingType: 'distance_time',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Begin walking at a comfortable flat pace of 2.0 to 3.0 mph for 2 to 3 minutes to warm up your ankles and calves.',
      'Raise the treadmill incline gradually to between 6% and 12% while keeping speed moderate enough to walk hands-free.',
      'Lean slightly forward from the ankles rather than hinging at the waist, keeping your ribs stacked over your pelvis.',
      'Drive each step by pushing through the full foot and extending your hip behind you so the glutes and hamstrings do the climbing work.',
      'Reduce the incline back to 0% to 1% and slow the belt for a 3-minute cooldown before stopping.'
    ],
    commonMistakes: [
      'Grabbing the top console and leaning back perpendicular to the belt, which cancels out the incline angle and turns it into a flat walk.',
      'Setting both incline and speed too high too soon, forcing tight hip flexors and lower-back arching to keep up.',
      'Walking exclusively on the toes instead of letting the heel drop comfortably, overloading the Achilles tendon and calves.'
    ],
    safetyTips: [
      'Increase incline in 2% increments over several weeks so your calves and Achilles tendons adapt without irritation.',
      'Keep breathing rhythmically in through the nose and out through the mouth to maintain steady aerobic effort.',
      'Always attach the safety clip because stepping off at steep angles is awkward if you lose footing.'
    ],
    alternatives: ['stair-climber', 'treadmill-walking', 'rucking-weighted-walk'],
    beginnerTip: 'Start at a 5% to 6% incline at 2.8 mph hands-free—you will feel your heart rate climb fast without pounding your joints.'
  },
  {
    id: 'treadmill-jogging',
    name: 'Treadmill Jogging',
    category: 'cardio',
    equipment: 'Treadmill',
    primaryMuscles: ['cardiovascular'],
    secondaryMuscles: ['quads', 'hamstrings', 'calves', 'glutes'],
    trackingType: 'distance_time',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Walk briskly for 3 to 5 minutes at 0.5% to 1% incline to warm up your joints and simulate light outdoor air resistance.',
      'Increase the speed smoothly into an easy jogging pace, typically 4.5 to 6.0 mph, letting your stride transition naturally from a walk.',
      'Land softly with your foot striking directly underneath your hips rather than far out in front, keeping a quick, light cadence.',
      'Keep elbows bent around 90 degrees, hands loosely cupped, and swing your arms forward and back rather than across your chest.',
      'Dial the pace down to a slow walk for 3 to 5 minutes at the end to let your heart rate settle gradually.'
    ],
    commonMistakes: [
      'Slamming heavy heel strikes loudly onto the deck, which increases impact stress on the knees and shins.',
      'Swinging arms across the torso midline, wasting energy and creating unnecessary rotational torque through the hips.',
      'Starting immediately at jogging speed without a walking warm-up, leaving calves and ankles stiff.'
    ],
    safetyTips: [
      'Listen to your footfalls—quiet, soft landings indicate good shock absorption and sustainable running mechanics.',
      'Use a 1% incline to slightly reduce knee shear and better mirror flat outdoor running effort.',
      'Stay hydrated and keep a towel nearby so sweat does not drip onto the moving belt and make it slippery.'
    ],
    alternatives: ['outdoor-easy-run', 'treadmill-incline-walk', 'elliptical-trainer'],
    beginnerTip: 'Aim for quiet footsteps and an easy pace where you could chat with a friend—speed comes later once your base is built.'
  },
  {
    id: 'treadmill-running',
    name: 'Treadmill Running',
    category: 'cardio',
    equipment: 'Treadmill',
    primaryMuscles: ['cardiovascular'],
    secondaryMuscles: ['quads', 'hamstrings', 'glutes', 'calves'],
    trackingType: 'distance_time',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Complete a 5-minute progressive warm-up moving from a brisk walk into a light jog with a 1% belt incline.',
      'Raise the speed to your target steady-state or threshold running pace, typically 6.0 to 8.5 mph depending on fitness.',
      'Maintain a tall posture with a slight forward lean from the ankles, keeping your core lightly braced and pelvis level.',
      'Cycle your feet swiftly under your center of mass at a cadence near 170 to 180 steps per minute with active hip extension behind you.',
      'Taper back down to an easy jog and then a 3-minute walk so blood does not pool in your legs when you stop.'
    ],
    commonMistakes: [
      'Tensing the shoulders and clenching the fists as fatigue sets in, restricting breathing efficiency and upper-body relaxation.',
      'Bouncing excessively up and down (high vertical oscillation) instead of directing momentum smoothly forward.',
      'Skipping the cooldown and stepping straight off at high heart rate, which can trigger dizziness.'
    ],
    safetyTips: [
      'Check that your running shoes have adequate midsole life (generally under 300 to 500 miles) to protect joints during sustained pace.',
      'Keep your eyes fixed ahead on a stationary point rather than glancing sideways, which can cause drift on a fast belt.',
      'Increase weekly running volume by no more than roughly 10% per week to lower overuse injury risk.'
    ],
    alternatives: ['outdoor-tempo-run', 'treadmill-jogging', 'treadmill-hiit-sprints'],
    beginnerTip: 'Hold a steady rhythm for 10 to 15 minutes before worrying about faster speeds, focusing on relaxed shoulders and smooth breathing.'
  },
  {
    id: 'treadmill-hiit-sprints',
    name: 'Treadmill HIIT Sprints',
    category: 'cardio',
    equipment: 'Treadmill',
    primaryMuscles: ['cardiovascular', 'quads'],
    secondaryMuscles: ['hamstrings', 'glutes', 'calves'],
    trackingType: 'time',
    difficulty: 'advanced',
    defaultRestSeconds: 90,
    steps: [
      'Warm up thoroughly for 8 to 10 minutes with brisk walking, easy jogging, and two short 10-second build-up strides.',
      'Set an incline of 1% to 2% and ramp the belt speed to a challenging sprint pace you can hold with crisp mechanics for 20 to 30 seconds.',
      'Drive your knees briskly forward and pump your arms forcefully from the shoulders while landing actively on the midfoot under your hips.',
      'After the sprint interval, either dial the speed down to a recovery walk for 60 to 90 seconds or carefully step onto the side rails only after gripping the handles firmly.',
      'Repeat for 6 to 10 rounds, then finish with a 5-minute easy walking cooldown.'
    ],
    commonMistakes: [
      'Jumping onto a high-speed belt from the side rails without matching leg turnover first, risking a dangerous fall.',
      'Sprinting with an overly long stride and hyperextended lower back, which puts heavy eccentric strain on the hamstrings.',
      'Cutting recovery intervals too short so later rounds turn into sloppy, slow jogs instead of crisp sprints.'
    ],
    safetyTips: [
      'Safer than rail-hopping on motorized treadmills is lowering the speed button between intervals or using a curved non-motorized treadmill.',
      'Always wear the safety clip and leave clear open floor space behind the rear of the treadmill.',
      'Perform high-intensity sprint sessions no more than 2 to 3 times per week with full recovery days between.'
    ],
    alternatives: ['outdoor-hill-sprints', 'assault-air-bike-sprints', 'rowing-machine-intervals'],
    beginnerTip: 'Keep your first sprint session conservative—use a fast run you can control cleanly and slow the belt down rather than hopping on and off the side rails.'
  },
  {
    id: 'outdoor-brisk-walk',
    name: 'Outdoor Brisk Walk',
    category: 'cardio',
    equipment: 'Bodyweight',
    primaryMuscles: ['cardiovascular'],
    secondaryMuscles: ['glutes', 'calves', 'hamstrings', 'quads'],
    trackingType: 'distance_time',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Choose a safe sidewalk, park path, or track and start walking at an easy pace for 3 minutes to loosen hips and ankles.',
      'Pick up your pace to a purposeful stride where your breathing deepens noticeably yet you can still hold a conversation.',
      'Roll smoothly from a light heel touch through the arch and push off actively through the ball of your foot and big toe.',
      'Bend your elbows slightly and swing your arms rhythmically in opposition to your legs to help maintain a steady, brisk cadence.',
      'Ease your pace during the final 3 minutes to bring your heart rate down smoothly before stopping.'
    ],
    commonMistakes: [
      'Taking artificially long steps to walk faster, which causes jarring heel impacts and shin fatigue instead of increasing step cadence.',
      'Slouching forward while looking down at a phone, collapsing the chest and reducing situational awareness.',
      'Wearing worn-out flat casual shoes with poor heel support on hard concrete surfaces.'
    ],
    safetyTips: [
      'Walk facing oncoming traffic when no sidewalk is present and wear bright or reflective gear at dawn or dusk.',
      'Scan the ground several yards ahead for uneven pavement, wet leaves, or curbs.',
      'Carry water on walks longer than 45 minutes or in warm, humid weather.'
    ],
    alternatives: ['treadmill-walking', 'rucking-weighted-walk', 'outdoor-easy-run'],
    beginnerTip: 'To walk faster comfortably, take slightly quicker steps instead of longer ones and let your arms swing briskly.'
  },
  {
    id: 'outdoor-easy-run',
    name: 'Outdoor Easy Run',
    category: 'cardio',
    equipment: 'Bodyweight',
    primaryMuscles: ['cardiovascular'],
    secondaryMuscles: ['quads', 'hamstrings', 'calves', 'glutes'],
    trackingType: 'distance_time',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Begin with 3 to 5 minutes of brisk walking and light leg swings to warm up your muscles and joints.',
      'Ease into a relaxed Zone 2 running pace where you can speak complete sentences without losing your breath.',
      'Maintain a tall posture with relaxed shoulders, a slight forward lean from the ankles, and short, springy steps landing beneath your hips.',
      'Stay steady over slight rises in terrain by shortening your stride slightly rather than forcing speed uphill.',
      'Finish with 3 to 5 minutes of easy walking to promote recovery and clear metabolic byproducts.'
    ],
    commonMistakes: [
      'Running easy days too fast because the opening mile feels effortless, turning aerobic base work into exhausting junk miles.',
      'Overstriding on downhills and braking hard with the heels, which spikes eccentric quad soreness and knee irritation.',
      'Holding tension in the jaw, neck, and hands throughout the run.'
    ],
    safetyTips: [
      'Run on softer surfaces like dirt paths, tracks, or asphalt rather than concrete whenever possible to reduce repetitive impact.',
      'Follow local pedestrian rules, keep headphone volume low enough to hear cyclists and cars, and dress for weather conditions.',
      'Stop and walk if you notice sharp, localized joint or bone pain rather than trying to push through it.'
    ],
    alternatives: ['treadmill-jogging', 'outdoor-brisk-walk', 'trail-running'],
    beginnerTip: 'If you cannot say a full sentence out loud while running, slow down or blend in short 1-minute walk breaks—that is the fastest way to build endurance.'
  },
  {
    id: 'outdoor-tempo-run',
    name: 'Outdoor Tempo Run',
    category: 'cardio',
    equipment: 'Bodyweight',
    primaryMuscles: ['cardiovascular'],
    secondaryMuscles: ['quads', 'hamstrings', 'glutes', 'calves'],
    trackingType: 'distance_time',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Start with a 10-minute easy jog followed by 3 to 4 brief accelerations to prepare your cardiovascular system and stride mechanics.',
      'Settle into your lactate-threshold tempo pace—comfortably hard, roughly a 7 to 8 out of 10 effort where you can only speak a few words at a time.',
      'Focus on smooth, rhythmic breathing (such as a 2-steps-in, 2-steps-out cadence) while maintaining upright posture and strong hip drive.',
      'Hold this sustained pace evenly for 15 to 30 minutes without sprinting early or fading late.',
      'Transition directly into a 10-minute easy jog and walk cooldown to bring your heart rate back down safely.'
    ],
    commonMistakes: [
      'Treating a tempo run like an all-out race in the first mile and crashing halfway through the workout.',
      'Skipping the warm-up and hitting threshold pace with cold hamstrings and unprimed aerobic pathways.',
      'Letting cadence drop and posture collapse forward during the final 5 minutes when fatigue peaks.'
    ],
    safetyTips: [
      'Pick a flat, uninterrupted loop or paved path without frequent traffic lights so you can hold a steady rhythm safely.',
      'Hydrate well in the hours before a tempo run, especially in warm weather when cardiac drift accelerates.',
      'Schedule an easy recovery run or rest day afterward so muscles and tendons absorb the training stimulus.'
    ],
    alternatives: ['treadmill-running', 'outdoor-easy-run', 'outdoor-cycling'],
    beginnerTip: 'Think of tempo pace as "comfortably hard"—fast enough that chatting is tough, but controlled enough that you could hold it for 20 straight minutes.'
  },
  {
    id: 'outdoor-hill-sprints',
    name: 'Outdoor Hill Sprints',
    category: 'cardio',
    equipment: 'Bodyweight',
    primaryMuscles: ['cardiovascular', 'glutes'],
    secondaryMuscles: ['quads', 'hamstrings', 'calves'],
    trackingType: 'time',
    difficulty: 'advanced',
    defaultRestSeconds: 120,
    steps: [
      'Find a smooth, moderate hill with a 5% to 8% grade and warm up with 8 to 10 minutes of easy jogging and dynamic leg swings.',
      'Start at the base of the hill, lean naturally into the slope from the ankles, and accelerate smoothly to near-maximal sprint effort for 8 to 15 seconds.',
      'Drive your knees high and push forcefully down and back through the balls of your feet while pumping your arms aggressively.',
      'Ease to a stop smoothly at the top of the sprint rather than slamming on the brakes, then walk slowly all the way back down for full recovery (90 to 150 seconds).',
      'Complete 6 to 10 crisp repetitions and finish with a 5-minute easy flat walk or jog.'
    ],
    commonMistakes: [
      'Hunching at the waist and looking straight down at your feet, which restricts hip drive and breathing capacity.',
      'Jogging back downhill too fast and starting the next sprint fatigued, turning power work into sloppy endurance work.',
      'Choosing a hill that is far too steep (over 12% to 15%), which forces choppy steps and strains the calves.'
    ],
    safetyTips: [
      'Inspect the hill surface first for loose gravel, potholes, or wet patches that could cause a slip at high speed.',
      'Because uphill sprinting shortens stride length and reduces ground impact, it is gentler on hamstrings than flat sprinting—still ramp up effort gradually across the first two reps.',
      'Walk downhill with controlled steps to protect your knees and quads from unnecessary eccentric pounding.'
    ],
    alternatives: ['treadmill-hiit-sprints', 'sled-push', 'assault-air-bike-sprints'],
    beginnerTip: 'Keep your first two uphill reps at about 80% effort to groove your footing, and take a full relaxed walk down between every single sprint.'
  },
  {
    id: 'trail-running',
    name: 'Trail Running',
    category: 'cardio',
    equipment: 'Bodyweight',
    primaryMuscles: ['cardiovascular'],
    secondaryMuscles: ['quads', 'glutes', 'calves', 'hamstrings'],
    trackingType: 'distance_time',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Warm up with 5 minutes of brisk walking, ankle circles, and easy jogging on a smooth section of trail.',
      'Keep your eyes scanned 6 to 10 feet ahead of you to read roots, rocks, and turns rather than staring straight at your shoes.',
      'Use shorter, quicker steps than road running and keep your knees slightly softer so your ankles and hips can adjust smoothly to uneven footing.',
      'Shift into a strong power-hike on steep climbs to preserve energy, and widen your arms slightly for balance on technical descents.',
      'Cool down with 5 minutes of flat walking at the trailhead and check your ankles and feet afterward.'
    ],
    commonMistakes: [
      'Staring straight down at your feet, which gives you too little reaction time to navigate obstacles smoothly.',
      'Trying to hold road-running split paces on hilly, technical trails and burning out early.',
      'Wearing smooth, high-stack road shoes on muddy or rocky singletrack where traction and lateral stability are critical.'
    ],
    safetyTips: [
      'Wear trail-specific shoes with grippy lugs and lower heel-to-toe drop to help prevent rolled ankles.',
      'Tell someone your route and expected return time, and carry water plus a fully charged phone on remote trails.',
      'Slow down on blind corners and yield courteously to hikers, horses, and mountain bikers.'
    ],
    alternatives: ['outdoor-easy-run', 'outdoor-hill-sprints', 'rucking-weighted-walk'],
    beginnerTip: 'Start on wide, well-packed dirt fire roads before tackling rocky singletrack, and never hesitate to walk the steep climbs.'
  },

  // =========================================================================
  // BIKES (7)
  // =========================================================================
  {
    id: 'stationary-upright-bike',
    name: 'Stationary Upright Bike',
    category: 'cardio',
    equipment: 'Stationary Bike',
    primaryMuscles: ['cardiovascular', 'quads'],
    secondaryMuscles: ['glutes', 'hamstrings', 'calves'],
    trackingType: 'distance_time',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Adjust the seat height so it sits roughly level with your hip bone while standing beside the bike, giving you a slight 15 to 25 degree knee bend at the bottom of the pedal stroke.',
      'Secure the balls of your feet over the pedal axles inside the straps and grip the handlebars lightly without locking your elbows.',
      'Start pedaling at low resistance for 3 to 5 minutes at 70 to 80 RPM to warm up your knees and hips.',
      'Increase resistance to a steady aerobic level where you can maintain 75 to 90 RPM with smooth, circular pedal strokes rather than stomping.',
      'Drop resistance back down and spin easily for 3 minutes to cool down before dismounting.'
    ],
    commonMistakes: [
      'Setting the seat too low, which compresses the front of the knees and limits glute recruitment.',
      'Setting the seat too high so the hips rock side to side at the bottom of every pedal stroke.',
      'Pedaling with almost zero resistance while bouncing uncontrollably in the saddle.'
    ],
    safetyTips: [
      'Keep your knees tracking straight over your toes without caving inward during each downstroke.',
      'Relax your shoulders and distribute only light weight into your hands to avoid wrist and neck numbness.',
      'Wait for the flywheel or pedals to slow completely before pulling your feet out of the toe cages.'
    ],
    alternatives: ['recumbent-bike', 'spin-bike-endurance', 'elliptical-trainer'],
    beginnerTip: 'Take 20 seconds to adjust the seat height before you start—your knee should still have a gentle bend at the bottom of the pedal stroke.'
  },
  {
    id: 'recumbent-bike',
    name: 'Recumbent Bike',
    category: 'cardio',
    equipment: 'Recumbent Bike',
    primaryMuscles: ['cardiovascular', 'quads'],
    secondaryMuscles: ['glutes', 'hamstrings', 'calves'],
    trackingType: 'distance_time',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Sit fully against the padded backrest and slide the seat rail forward or backward until your knee has a slight bend when the pedal is farthest away.',
      'Place the balls of your feet securely into the pedal straps and rest your hands lightly on the side handles.',
      'Begin pedaling at a light resistance level for 3 minutes to lubricate the hip and knee joints.',
      'Dial up the resistance to a moderate challenge and pedal smoothly at 70 to 85 RPM, pushing evenly through both legs.',
      'Lower the resistance for the last 3 minutes and spin gently to cool down before stepping out.'
    ],
    commonMistakes: [
      'Sliding the seat too far back so your hips lift off the backrest and you point your toes just to reach full extension.',
      'Slumping forward off the lumbar backrest, giving up the back support that makes the recumbent bike uniquely joint-friendly.',
      'Gripping the side handles tightly and hiking the shoulders up toward the ears.'
    ],
    safetyTips: [
      'Because the reclined position supports the lower back, this is an excellent option for beginners or lifters managing mild low-back fatigue.',
      'Make sure the seat adjustment lever locks firmly into a notch before applying pedaling force.',
      'Keep breathing steady and avoid holding your breath when pushing through higher resistance levels.'
    ],
    alternatives: ['stationary-upright-bike', 'elliptical-trainer', 'treadmill-walking'],
    beginnerTip: 'Keep your lower back resting comfortably against the seat pad and focus on smooth, even circles with your feet.'
  },
  {
    id: 'spin-bike-endurance',
    name: 'Spin Bike Endurance Ride',
    category: 'cardio',
    equipment: 'Spin Bike',
    primaryMuscles: ['cardiovascular', 'quads'],
    secondaryMuscles: ['glutes', 'hamstrings', 'calves'],
    trackingType: 'distance_time',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Set the saddle height for a slight knee bend at bottom dead center, adjust fore-aft position so your front knee aligns over the pedal axle at 3 o clock, and set handlebar height at or slightly above saddle level.',
      'Warm up for 5 minutes at light resistance and a comfortable cadence of 80 to 90 RPM.',
      'Add moderate flywheel resistance so the pedals feel connected underneath you, maintaining a steady endurance cadence between 80 and 95 RPM.',
      'Keep your spine neutral, core lightly engaged, elbows soft, and focus on pulling smoothly across the bottom of the stroke as well as pushing down.',
      'Dial off resistance and spin easily for 4 to 5 minutes, using the brake knob if needed to stop the fixed flywheel smoothly.'
    ],
    commonMistakes: [
      'Letting the heavy flywheel spin your legs with no resistance, causing hip bounce and zero meaningful muscular engagement.',
      'Rounding the upper back and dumping heavy body weight onto locked elbows on the handlebars.',
      'Stopping your legs abruptly on a fixed-gear flywheel, which can jerk the knees violently.'
    ],
    safetyTips: [
      'Remember that most spin bikes have a fixed gear—slow your cadence gradually or press down on the resistance brake knob to halt the flywheel safely.',
      'Keep a water bottle in the cage and sip every 10 to 15 minutes during sustained endurance rides.',
      'Wipe sweat off the handlebars and resistance knob so your grip stays secure.'
    ],
    alternatives: ['outdoor-cycling', 'stationary-upright-bike', 'spin-bike-intervals'],
    beginnerTip: 'Add just enough resistance that you feel gentle road grip under your feet, and keep your hands light enough that you could play piano on the bars.'
  },
  {
    id: 'spin-bike-intervals',
    name: 'Spin Bike Intervals',
    category: 'cardio',
    equipment: 'Spin Bike',
    primaryMuscles: ['cardiovascular', 'quads'],
    secondaryMuscles: ['glutes', 'hamstrings', 'calves'],
    trackingType: 'time',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Set up your saddle and handlebars carefully and complete a 5-minute progressive warm-up with two short 15-second cadence pick-ups.',
      'Turn the resistance knob clockwise to a challenging hill or sprint tension and drive hard for 30 to 60 seconds, seated or standing out of the saddle.',
      'Keep your hips back over the saddle when standing climbs are used, bracing your core so your upper body stays steady without swaying wildly.',
      'Turn the resistance back down and spin easily at 70 to 80 RPM for 60 to 90 seconds of active recovery.',
      'Complete 8 to 12 interval rounds followed by a 5-minute easy spinning cooldown.'
    ],
    commonMistakes: [
      'Standing up out of the saddle with too little resistance, causing rapid uncontrolled bobbing that strains the knees.',
      'Pulling excessively on the handlebars and rocking side to side instead of driving power through the glutes and quads.',
      'Coming to a dead stop between intervals instead of spinning lightly to flush the legs.'
    ],
    safetyTips: [
      'Always tighten the saddle and handlebar locking pins securely before standing out of the saddle.',
      'Use cycling shoes or tighten the toe cages snugly so your feet cannot slip off during high-RPM surges.',
      'Control your breathing during recovery intervals with long, slow exhales to drop your heart rate faster.'
    ],
    alternatives: ['assault-air-bike-sprints', 'spin-bike-endurance', 'rowing-machine-intervals'],
    beginnerTip: 'Stay seated for your first few interval workouts so you can focus on smooth, powerful pedal strokes before trying standing climbs.'
  },
  {
    id: 'assault-air-bike-steady',
    name: 'Assault Air Bike Steady State',
    category: 'cardio',
    equipment: 'Air Bike',
    primaryMuscles: ['cardiovascular', 'full_body'],
    secondaryMuscles: ['quads', 'glutes', 'chest', 'upper_back'],
    trackingType: 'distance_time',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Adjust the seat height so your knee stays slightly bent at the bottom of the pedal stroke and sit upright with both hands gripping the moving arm levers.',
      'Start at a smooth, relaxed pace where your legs and arms share the workload evenly without spiking your heart rate.',
      'Push and pull the arm handles rhythmically in sync with your legs while keeping your torso quiet and shoulders down.',
      'Maintain a consistent RPM or wattage output for 15 to 30 minutes at a conversational aerobic intensity.',
      'Slow your cadence gradually for the last 2 to 3 minutes so the fan winds down and your heart rate drops comfortably.'
    ],
    commonMistakes: [
      'Going out too fast in the first two minutes—air resistance rises exponentially with speed, quickly turning steady cardio into an anaerobic grind.',
      'Letting the legs do 90% of the work while the arms merely ride along passively on the handles.',
      'Rocking the torso heavily forward and back with every push instead of bracing the trunk.'
    ],
    safetyTips: [
      'Keep fingers, shoelaces, and loose towels well away from the spinning fan shroud and drive chain.',
      'Start at a pace that feels almost too easy for the first 3 minutes until you see how your heart rate responds.',
      'Use the foot pegs only if performing dedicated upper-body recovery work; keep feet firmly on the pedals for standard conditioning.'
    ],
    alternatives: ['rowing-machine-steady', 'elliptical-trainer', 'assault-air-bike-sprints'],
    beginnerTip: 'Watch the RPM or wattage number and keep it steady and modest—the fan gets exponentially harder the faster you go.'
  },
  {
    id: 'assault-air-bike-sprints',
    name: 'Assault Air Bike Sprints',
    category: 'cardio',
    equipment: 'Air Bike',
    primaryMuscles: ['cardiovascular', 'full_body'],
    secondaryMuscles: ['quads', 'glutes', 'chest', 'lats'],
    trackingType: 'time',
    difficulty: 'advanced',
    defaultRestSeconds: 120,
    steps: [
      'Warm up for 5 minutes at a light cadence, including two 10-second moderate build-ups to feel the fan resistance.',
      'Brace your core, grip the handles firmly, and explode into an all-out 10 to 20 second sprint driving simultaneously with legs, chest, and back.',
      'Keep your hips planted firmly on the saddle and avoid slumping your lower back as you push and pull aggressively.',
      'Immediately transition into 45 to 90 seconds of very slow, easy pedaling to recover your breath while keeping blood circulating.',
      'Perform 6 to 10 rounds and finish with 4 to 5 minutes of ultra-easy spinning.'
    ],
    commonMistakes: [
      'Standing off the saddle and thrashing the upper body wildly, which leaks force and strains the lower back.',
      'Sprinting for 45 to 60 seconds all-out on early rounds and completely redlining before half the workout is done.',
      'Holding your breath during the sprint, causing rapid lightheadedness as soon as the interval ends.'
    ],
    safetyTips: [
      'Verify the seat height pin is fully seated and tightened before sprinting so the saddle cannot slip.',
      'Because air-bike sprints generate intense systemic fatigue with virtually zero joint impact, respect full recovery intervals between rounds.',
      'Keep pedaling very gently after each sprint rather than freezing completely to help avoid post-sprint dizziness.'
    ],
    alternatives: ['ski-erg-intervals', 'rowing-machine-intervals', 'spin-bike-intervals'],
    beginnerTip: 'Start with short 10-second hard bursts followed by 50 seconds of very slow spinning—ten seconds on an air bike feels much longer than you expect.'
  },
  {
    id: 'outdoor-cycling',
    name: 'Outdoor Cycling',
    category: 'cardio',
    equipment: 'Bicycle',
    primaryMuscles: ['cardiovascular', 'quads'],
    secondaryMuscles: ['glutes', 'hamstrings', 'calves'],
    trackingType: 'distance_time',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Inspect tire pressure, brakes, and chain before rolling out, and fit a properly buckled cycling helmet.',
      'Spin in an easy gear for the first 10 minutes to warm up your knees, hips, and cardiovascular system.',
      'Shift gears proactively on hills and headwinds to keep a smooth, efficient cadence of roughly 80 to 95 RPM rather than grinding heavy gears slowly.',
      'Keep elbows slightly bent to absorb road vibration, relax your grip on the hoods or flats, and scan well ahead for traffic and road hazards.',
      'Spin easily in a low gear during the final 5 to 10 minutes to cool down your legs.'
    ],
    commonMistakes: [
      'Grinding in overly tall gears at slow cadence (under 60 RPM), which places excessive compressive stress on the kneecaps.',
      'Locking the elbows straight and shrugging the shoulders, causing sore wrists, numb hands, and a stiff neck.',
      'Forgetting to shift down before coming to a stop sign, making restarts sluggish and wobbly.'
    ],
    safetyTips: [
      'Always wear a certified helmet, use front and rear lights even in daylight, and ride with the flow of traffic obeying all road signals.',
      'Carry a water bottle, spare tube or repair kit, and ID on every outdoor ride.',
      'Brake smoothly with both front and rear brakes before entering turns rather than grabbing the front brake mid-corner.'
    ],
    alternatives: ['spin-bike-endurance', 'stationary-upright-bike', 'outdoor-tempo-run'],
    beginnerTip: 'Shift to an easier gear before a hill gets steep so your legs keep spinning smoothly instead of mashing heavy pedals.'
  },

  // =========================================================================
  // ERGOMETERS & GYM MACHINES (8)
  // =========================================================================
  {
    id: 'rowing-machine-steady',
    name: 'Rowing Machine Steady State',
    category: 'cardio',
    equipment: 'Rowing Machine',
    primaryMuscles: ['cardiovascular', 'full_body'],
    secondaryMuscles: ['quads', 'lats', 'upper_back', 'glutes'],
    trackingType: 'distance_time',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Set the damper to a moderate drag setting (typically 3 to 5 on a Concept2), strap the balls of your feet securely into the footplates, and grip the handle loosely with palms down.',
      'Start at the catch position with vertical shins, arms straight, and torso hinged slightly forward from the hips with a flat back.',
      'Drive powerfully by extending your legs first, then swing your torso slightly back past vertical, and finally pull the handle smoothly to the lower ribs.',
      'Reverse the exact sequence on the recovery: extend your arms forward first, hinge your torso forward from the hips, and only then bend your knees to glide smoothly back to the catch.',
      'Maintain a controlled, steady stroke rate of 18 to 22 strokes per minute for 15 to 30 minutes, keeping power strong on the drive and relaxed on the recovery.'
    ],
    commonMistakes: [
      'Bending the knees too early on the recovery so you have to lift the handle up and over your kneecaps.',
      'Pulling with the arms before the legs finish driving, losing most of your lower-body power and fatiguing the biceps.',
      'Setting the damper to 10 thinking higher is better, which feels like rowing a heavy barge and strains the lower back.'
    ],
    safetyTips: [
      'Keep your lower back braced and neutral at the catch rather than curling into a deep C-shape to chase extra reach.',
      'Use a relaxed hook grip with fingers rather than white-knuckling the handle to prevent forearm cramping.',
      'Keep your stroke ratio roughly 1:2 (one count for the strong drive, two counts for the smooth recovery).'
    ],
    alternatives: ['ski-erg-steady', 'assault-air-bike-steady', 'rowing-machine-intervals'],
    beginnerTip: 'Remember the sequence "legs, body, arms" on the pull, then "arms, body, legs" on the return, and keep the damper around 4.'
  },
  {
    id: 'rowing-machine-intervals',
    name: 'Rowing Machine Intervals',
    category: 'cardio',
    equipment: 'Rowing Machine',
    primaryMuscles: ['cardiovascular', 'full_body'],
    secondaryMuscles: ['quads', 'glutes', 'lats', 'upper_back'],
    trackingType: 'distance_time',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Warm up for 5 minutes of easy steady rowing at 18 to 20 strokes per minute, adding three crisp 5-stroke power build-ups.',
      'Set your monitor for work intervals such as 250m to 500m repeats or 60 seconds hard followed by 60 to 90 seconds of rest.',
      'Launch each interval with three quick acceleration strokes, then settle into a powerful, controlled stroke rate of 26 to 30 strokes per minute.',
      'Focus on explosive leg drive and a firm trunk brace while avoiding rushing the slide on the recovery.',
      'During rest periods, either paddle very lightly or rest calmly while breathing deeply, then complete a 5-minute easy cooldown row.'
    ],
    commonMistakes: [
      'Scrambling to 36+ frantic short strokes per minute instead of applying forceful leg drive on each full stroke.',
      'Leaning way back past 1 o clock at the finish, overloading the hip flexors and lower back without adding boat speed.',
      'Hunching the shoulders up toward the ears when fatigue hits in the final rounds.'
    ],
    safetyTips: [
      'Keep the damper between 4 and 6 so you can accelerate the flywheel crisply without straining your lumbar spine.',
      'Exhale forcefully through the finish of each hard stroke and take a smooth breath during the recovery glide.',
      'Check that foot straps sit across the widest part of your shoes so your heels lift naturally only a small amount at the catch.'
    ],
    alternatives: ['ski-erg-intervals', 'assault-air-bike-sprints', 'rowing-machine-steady'],
    beginnerTip: 'Aim to keep your 500m split pace consistent from the first interval to the last rather than going all-out on round one and fading.'
  },
  {
    id: 'elliptical-trainer',
    name: 'Elliptical Trainer',
    category: 'cardio',
    equipment: 'Elliptical',
    primaryMuscles: ['cardiovascular'],
    secondaryMuscles: ['quads', 'glutes', 'hamstrings', 'upper_back'],
    trackingType: 'distance_time',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Step onto the lowest pedal first while holding the stationary handles, then place your other foot on the opposite pedal and grasp the moving arm levers.',
      'Begin gliding smoothly forward at low resistance for 3 minutes to warm up your knees, hips, and shoulders.',
      'Increase resistance and ramp angle to a challenging aerobic level where your legs must actively press through the entire stride.',
      'Stand tall with your heels staying mostly in contact with the pedals, engaging your core and actively pushing and pulling the arm levers.',
      'Reduce resistance for the final 3 minutes to cool down and wait for the pedals to stop completely before stepping off.'
    ],
    commonMistakes: [
      'Setting resistance so low that momentum spins the flywheel effortlessly while your body bounces up and down.',
      'Leaning heavily forward onto the stationary console handles, taking load off the legs and rounding the spine.',
      'Lifting onto the tiptoes for the entire session, which can cause foot numbness and calf cramping.'
    ],
    safetyTips: [
      'Keep your whole foot grounded on the pedal platform to distribute pressure evenly and recruit the glutes.',
      'Hold the stationary rail when mounting or dismounting because the pedals can move unexpectedly under body weight.',
      'Mix in 2 to 3 minutes of reverse pedaling occasionally to balance quad and hamstring engagement.'
    ],
    alternatives: ['arc-trainer', 'treadmill-incline-walk', 'stationary-upright-bike'],
    beginnerTip: 'Press through your heels as you stride and add enough resistance that the machine cannot spin on its own without your effort.'
  },
  {
    id: 'stair-climber',
    name: 'Stair Climber',
    category: 'cardio',
    equipment: 'Stair Climber',
    primaryMuscles: ['cardiovascular', 'glutes'],
    secondaryMuscles: ['quads', 'calves', 'hamstrings'],
    trackingType: 'time',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Step carefully onto the stationary stairs while holding the side rails, select a slow starting level (level 3 to 4), and begin stepping steadily.',
      'Place your entire foot—heel and forefoot—flat onto each step rather than perching on your toes.',
      'Stand tall with a slight natural forward lean from the ankles, keeping only a light fingertip touch on the rails for balance if needed.',
      'Drive through your heel and midfoot to extend your hip and knee smoothly as you climb to the next step at a steady, controlled pace.',
      'Slow the machine down to level 2 or 3 for a 3-minute cooldown and wait until the stairs come to a complete halt before stepping down.'
    ],
    commonMistakes: [
      'Draping your forearms over the top console and supporting half your body weight with your arms, slashing leg work and rounding your back.',
      'Taking rapid, tiny tiptoe steps on the edge of the treads, overloading the calves and reducing glute activation.',
      'Letting the knees cave inward toward each other as you step up under fatigue.'
    ],
    safetyTips: [
      'Choose a lower speed that lets you climb hands-free with upright posture rather than a high speed that forces you to hang on the rails.',
      'Watch your footing as you get tired—stay in the middle of the staircase so you do not step off the bottom tread.',
      'Keep your gaze forward rather than staring straight down at the moving stairs to avoid dizziness.'
    ],
    alternatives: ['treadmill-incline-walk', 'step-up-cardio', 'jacobs-ladder'],
    beginnerTip: 'Slow the level down until you can climb without leaning on the handrails—10 minutes upright beats 20 minutes draped over the console.'
  },
  {
    id: 'ski-erg-steady',
    name: 'SkiErg Steady State',
    category: 'cardio',
    equipment: 'SkiErg',
    primaryMuscles: ['cardiovascular', 'lats'],
    secondaryMuscles: ['abs', 'triceps', 'glutes', 'hamstrings'],
    trackingType: 'distance_time',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Set the damper to a moderate level (typically 3 to 5), stand about an arm-length from the tower with feet shoulder-width apart, and grasp the handles loosely.',
      'Reach your hands up slightly above eye level with a tall chest and lightly engaged core, keeping your elbows softly bent.',
      'Initiate each pull by hinging sharply at the hips and engaging your lats and abs together, driving the handles smoothly downward past your thighs.',
      'Finish with your hips hinged back, knees slightly bent, and hands clearing past your pockets as your triceps assist at the bottom.',
      'Stand tall and float your arms smoothly back up to the starting reach in a steady, sustainable cadence of 30 to 38 strokes per minute.'
    ],
    commonMistakes: [
      'Pulling strictly with the arms and triceps while standing rigid, burning out the upper body rapidly.',
      'Squatting excessively deep on every stroke instead of executing an athletic hip hinge.',
      'Over-reaching way overhead and flaring the ribs backward at the top of every stroke, stressing the lower back.'
    ],
    safetyTips: [
      'Brace your abdominals on every downward pull as if performing a standing crunch so your lumbar spine stays protected.',
      'Keep your heels mostly grounded or lift only slightly at the top reach to stay balanced and smooth.',
      'Start with shorter 10-minute steady blocks until your lats and core adapt to the unique upper-body aerobic demand.'
    ],
    alternatives: ['rowing-machine-steady', 'ski-erg-intervals', 'battle-ropes-alternating-waves'],
    beginnerTip: 'Think of using your body weight and abs to slam the handles down like a standing crunch rather than just pulling with your arms.'
  },
  {
    id: 'ski-erg-intervals',
    name: 'SkiErg Intervals',
    category: 'cardio',
    equipment: 'SkiErg',
    primaryMuscles: ['cardiovascular', 'lats'],
    secondaryMuscles: ['abs', 'triceps', 'glutes', 'upper_back'],
    trackingType: 'distance_time',
    difficulty: 'advanced',
    defaultRestSeconds: 90,
    steps: [
      'Warm up with 4 to 5 minutes of easy rhythmic skiing, including shoulder circles and a few brisk 5-pull accelerations.',
      'Set intervals such as 200m to 300m sprints or 30 seconds hard with 60 seconds rest.',
      'Rise smoothly onto the balls of your feet at the top reach, then snap your hips back and crunch your ribs down aggressively to drive the handles past your thighs.',
      'Maintain crisp, powerful pulls at 40 to 48 strokes per minute without letting the handles snap uncontrollably back into the tower.',
      'Recover completely between rounds with slow nasal breathing and finish with 3 minutes of light skiing.'
    ],
    commonMistakes: [
      'Chopping the stroke short at chest height instead of finishing all the way past the hips.',
      'Letting the recoil cables yank your arms violently upward, losing control of shoulder positioning.',
      'Hyperextending the lower back on the tall reach before every hard pull.'
    ],
    safetyTips: [
      'Use a damper setting between 4 and 6 so the flywheel accelerates fast without jolting your shoulders.',
      'Exhale powerfully on every downward crunch to stabilize the spine and keep oxygen turnover high.',
      'Ensure the floor stand or wall mount is stable and your shoes have solid grip on the platform.'
    ],
    alternatives: ['rowing-machine-intervals', 'assault-air-bike-sprints', 'battle-ropes-slams'],
    beginnerTip: 'Keep your elbows tucked fairly close to your torso and exhale hard on every pull—let your hips and abs generate the power.'
  },
  {
    id: 'jacobs-ladder',
    name: 'Jacobs Ladder',
    category: 'cardio',
    equipment: 'Jacobs Ladder',
    primaryMuscles: ['cardiovascular', 'full_body'],
    secondaryMuscles: ['quads', 'glutes', 'lats', 'abs'],
    trackingType: 'time',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Adjust the waist belt height to match your height, fasten it securely around your waist, and step onto the lower rungs gripping the rails or rungs at shoulder height.',
      'Climb slowly upward a few rungs until the belt tether releases the brake and the self-paced ladder starts moving smoothly beneath you.',
      'Find a steady rhythm in the middle zone of the ladder—climbing higher speeds the belt up while dropping lower slows it down.',
      'Move opposite hand and foot cleanly using full, deliberate steps while keeping your torso straight and hips aligned with the 40-degree angle.',
      'Slow your climbing pace until you drift gently to the bottom stop position and allow the rungs to halt before stepping off and unclipping.'
    ],
    commonMistakes: [
      'Climbing too high on the ladder right away, which accelerates the belt rapidly and triggers panic or erratic footwork.',
      'Taking frantic, choppy half-steps instead of smooth, full rung-by-rung strides.',
      'Looking down at the bottom floor instead of focusing ahead on the rungs in front of your hands.'
    ],
    safetyTips: [
      'Never step onto a Jacobs Ladder without wearing the waist tether belt—it controls the mechanical braking system.',
      'Start with short 5 to 10 minute sessions or 1-minute intervals because full-body climbing spikes heart rate rapidly.',
      'Keep shoelaces double-knotted so they cannot catch on the moving wooden or steel rungs.'
    ],
    alternatives: ['stair-climber', 'rowing-machine-steady', 'ski-erg-steady'],
    beginnerTip: 'Stay near the lower-middle section of the ladder for your first few sessions so the speed stays calm and completely under your control.'
  },
  {
    id: 'arc-trainer',
    name: 'Arc Trainer',
    category: 'cardio',
    equipment: 'Arc Trainer',
    primaryMuscles: ['cardiovascular', 'glutes'],
    secondaryMuscles: ['quads', 'hamstrings', 'calves'],
    trackingType: 'distance_time',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Step carefully onto the footplates while holding the fixed center handlebars and choose your starting incline zone—low for gliding, middle for striding, or high for climbing.',
      'Begin striding at moderate resistance for 3 minutes to warm up your hips and knees along the curved arc path.',
      'Stand upright with your core braced, pressing strongly through your whole foot on each downward arc and holding either the moving arms or fixed grips.',
      'Adjust incline and resistance to target your preferred stimulus—higher incline emphasizes glutes and climbing power, while lower incline emphasizes brisk stride turnover.',
      'Lower incline and resistance for the final 3 minutes to cool down, waiting for the pedals to stop before stepping off.'
    ],
    commonMistakes: [
      'Setting zero resistance so the footplates swing wildly out of control at high cadence.',
      'Leaning heavily forward onto the stationary rails during high-incline climbing, reducing glute activation.',
      'Letting the knees lock out forcefully at the back of the arc instead of maintaining smooth, controlled extension.'
    ],
    safetyTips: [
      'The curved arc motion reduces knee shear compared to many flat ellipticals, making it great for joint-friendly high-output cardio.',
      'Keep your heels flat on the footplates as much as possible to prevent forefoot tingling.',
      'Hold the stationary center rail whenever you change incline levels sharply so your balance stays steady.'
    ],
    alternatives: ['elliptical-trainer', 'stair-climber', 'treadmill-incline-walk'],
    beginnerTip: 'Try a mid-range incline around level 5 to 8 with moderate resistance so every stride feels firm, smooth, and controlled.'
  },

  // =========================================================================
  // JUMP ROPE & PLYO CONDITIONING (8)
  // =========================================================================
  {
    id: 'jump-rope-basic',
    name: 'Basic Jump Rope',
    category: 'cardio',
    equipment: 'Jump Rope',
    primaryMuscles: ['cardiovascular', 'calves'],
    secondaryMuscles: ['quads', 'forearms', 'abs', 'side_delts'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Size your rope by stepping on the center with one foot—the handles should reach roughly to your armpits—and hold the handles lightly near your hips.',
      'Keep your elbows tucked close to your ribs and turn the rope primarily with small, smooth circles of your wrists rather than swinging your whole arms.',
      'Jump only 1 to 2 inches off the floor on the balls of your feet with knees slightly soft, timing one quick bounce for each pass of the rope.',
      'Maintain upright posture with your gaze straight ahead and relaxed shoulders while landing quietly with springy ankles.',
      'Start with 30 to 60 second sets separated by 30 seconds of rest and build continuous duration gradually.'
    ],
    commonMistakes: [
      'Jumping way too high or kicking the heels back toward the glutes (donkey kicking), which wastes energy and throws off timing.',
      'Swinging the arms out wide away from the body, which shortens the rope arc and causes constant tripping.',
      'Landing flat-footed with stiff knees on hard concrete, quickly irritating the shins and calves.'
    ],
    safetyTips: [
      'Jump on a rubber gym mat, wood floor, or shock-absorbing turf rather than bare concrete to protect your shins and Achilles tendons.',
      'Build weekly jump-rope volume slowly over several weeks so calves and plantar fascia adapt without soreness.',
      'Check overhead ceiling clearance and surrounding space so you do not whip nearby equipment or lifters.'
    ],
    alternatives: ['jump-rope-intervals', 'high-knees', 'step-up-cardio'],
    beginnerTip: 'Keep your jumps tiny—barely an inch off the floor—and turn the rope from your wrists while keeping your elbows glued close to your ribs.'
  },
  {
    id: 'jump-rope-intervals',
    name: 'Jump Rope HIIT Intervals',
    category: 'cardio',
    equipment: 'Jump Rope',
    primaryMuscles: ['cardiovascular', 'calves'],
    secondaryMuscles: ['quads', 'abs', 'forearms'],
    trackingType: 'time',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Warm up your ankles, calves, and wrists with 2 to 3 minutes of light bouncing and slow single-unders.',
      'Set an interval timer for 30 to 45 seconds of brisk work followed by 20 to 30 seconds of active rest.',
      'Accelerate rope speed using crisp wrist turns and fast, low-altitude alternate-foot (boxer step) or two-foot skips.',
      'Keep breathing rhythmically through the entire work interval, and if you trip, reset immediately and keep moving until the buzzer sounds.',
      'Complete 8 to 12 rounds and finish with 2 minutes of slow walking and gentle calf stretches.'
    ],
    commonMistakes: [
      'Tensing the shoulders and letting the hands drift forward as rope speed increases, which snags the rope on your toes.',
      'Holding your breath during fast 30-second bursts, causing rapid fatigue by round three.',
      'Skipping ankle warm-ups and launching straight into high-speed footwork.'
    ],
    safetyTips: [
      'Wear supportive cross-training shoes with good forefoot cushioning and jump on rubber flooring whenever available.',
      'Stop if you feel sharp pain along the inner shin or Achilles tendon rather than pushing through high-impact rounds.',
      'Use a lightweight PVC speed rope or beaded rope that holds a crisp arc at faster cadences.'
    ],
    alternatives: ['jump-rope-basic', 'double-unders', 'shadow-boxing'],
    beginnerTip: 'Do not get frustrated by an occasional trip—just flick the rope back behind your heels and hop right back in without losing momentum.'
  },
  {
    id: 'double-unders',
    name: 'Jump Rope Double-Unders',
    category: 'cardio',
    equipment: 'Jump Rope',
    primaryMuscles: ['cardiovascular', 'calves'],
    secondaryMuscles: ['quads', 'forearms', 'abs', 'side_delts'],
    trackingType: 'reps_only',
    difficulty: 'advanced',
    defaultRestSeconds: 90,
    steps: [
      'Use a thin, properly sized speed cable rope and warm up with crisp single-unders plus pogo hops to prime ankle elasticity.',
      'Establish a steady rhythm with 3 to 5 tall, bouncy single jumps while keeping your torso upright and elbows tucked near your ribs.',
      'Jump slightly higher than a single-under—staying straight in a hollow-body line with toes pointed slightly down—and snap both wrists twice rapidly so the rope passes under your feet twice in one jump.',
      'Land softly on the balls of your feet and immediately rebound into either the next double-under or controlled single-unders.',
      'Keep your hands slightly in front of your hip bones and maintain relaxed shoulders to string multiple repetitions together smoothly.'
    ],
    commonMistakes: [
      'Pike-jumping (throwing feet forward) or tucking knees high toward the chest, which ruins landing timing and prevents consecutive reps.',
      'Flaring the hands far out to the sides as you spin faster, shortening the rope and hitting your toes.',
      'Trying to spin the rope harder with the shoulders instead of snapping faster with the wrists.'
    ],
    safetyTips: [
      'Practice in low-volume sets (such as 5 to 20 reps) to protect the calves and Achilles from excessive high-impact rebound stress.',
      'Wear athletic socks or pants if you are still learning so an occasional wire-cable miss does not sting your shins.',
      'Always jump on a forgiving rubber surface and stop once form or rebound height degrades.'
    ],
    alternatives: ['jump-rope-intervals', 'box-jump', 'jump-rope-basic'],
    beginnerTip: 'Master the "penguin drill" first—jump tall without a rope and tap your thighs twice in midair to train the exact double-wrist rhythm.'
  },
  {
    id: 'box-jump',
    name: 'Box Jump',
    category: 'cardio',
    equipment: 'Plyo Box',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['calves', 'hamstrings', 'cardiovascular'],
    trackingType: 'reps_only',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Stand an arm-length or roughly one foot behind a sturdy plyometric box set to a height you can clear with complete confidence (typically 16 to 24 inches).',
      'Hinge slightly into a quarter-squat while swinging your arms back behind your hips to load your glutes, quads, and calves.',
      'Explode upward by driving your hips forward and swinging your arms overhead, tucking your knees cleanly to clear the front edge of the box.',
      'Land softly with both full feet centered on the box in an athletic partial squat, then stand all the way up to full hip extension.',
      'Step down carefully one foot at a time rather than rebounding backward off the box, reset your stance, and repeat.'
    ],
    commonMistakes: [
      'Jumping down backward off high boxes for high reps, which exposes the Achilles tendon to sudden, risky eccentric overload.',
      'Choosing a box so tall that you land in an ultra-deep collapsed squat with knees caving inward.',
      'Landing with only the toes hanging off the edge of the box instead of planting the full foot solidly on top.'
    ],
    safetyTips: [
      'Use a soft foam plyo box when learning or training under fatigue to eliminate shin-scraping risks.',
      'Place the box on a non-slip surface so it cannot slide forward when you land.',
      'Treat box jumps as crisp power work—stop the set as soon as jump height or landing softness drops.'
    ],
    alternatives: ['step-up-cardio', 'jump-rope-intervals', 'wall-ball-shots'],
    beginnerTip: 'Start on a low 12-to-18 inch soft box and always step down one foot at a time—quiet, soft landings are the sign of great form.'
  },
  {
    id: 'step-up-cardio',
    name: 'Cardio Box Step-Ups',
    category: 'cardio',
    equipment: 'Step Platform',
    primaryMuscles: ['cardiovascular', 'quads'],
    secondaryMuscles: ['glutes', 'hamstrings', 'calves'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Stand facing a sturdy aerobic step platform or low plyo box (8 to 16 inches high) with your feet hip-width apart.',
      'Place your entire right foot firmly on top of the platform and drive through your midfoot and heel to step smoothly up until both feet are on top.',
      'Stand tall briefly at the top without arching your lower back, then step back down cleanly with control—right foot down, then left foot down.',
      'Alternate your lead leg every repetition or switch lead legs halfway through each timed interval to keep both sides balanced.',
      'Keep a brisk, steady cadence with natural arm swing for 45 to 90 second intervals or continuous steady cardio blocks.'
    ],
    commonMistakes: [
      'Pushing off aggressively with the back trailing leg instead of letting the elevated front leg lift your body weight.',
      'Letting the front knee collapse inward toward the midline as you drive onto the step.',
      'Dropping heavily off the platform onto stiff heels instead of stepping down softly with control.'
    ],
    safetyTips: [
      'Verify the step risers or box are locked securely on a flat, non-slip surface before starting.',
      'Ensure your entire heel lands on the step platform—do not leave your heel hanging off the edge.',
      'Choose a lower platform height if you feel knee discomfort or notice your hip hiking sideways to clear the step.'
    ],
    alternatives: ['stair-climber', 'treadmill-incline-walk', 'box-jump'],
    beginnerTip: 'Use a low 8-to-12 inch step at first and keep your whole foot planted flat on top so your glutes and thighs share the effort smoothly.'
  },
  {
    id: 'high-knees',
    name: 'High Knees',
    category: 'cardio',
    equipment: 'Bodyweight',
    primaryMuscles: ['cardiovascular', 'hip_flexors'],
    secondaryMuscles: ['quads', 'calves', 'abs'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 45,
    steps: [
      'Stand tall with feet hip-width apart, core braced, and elbows bent at 90 degrees by your sides.',
      'Drive one knee briskly upward toward hip height while pushing off the ball of the opposite foot and pumping the opposite arm forward.',
      'Switch legs rapidly in place, landing lightly on the balls of your feet directly underneath your hips.',
      'Keep your torso tall and stacked over your pelvis rather than leaning backward to lift your knees higher.',
      'Maintain crisp, springy foot contact for 20 to 45 seconds per interval, then rest or march in place to recover.'
    ],
    commonMistakes: [
      'Leaning the torso far backward to create the illusion of high knees, which puts strain on the lower back.',
      'Slamming down onto flat heels with loud, heavy steps instead of staying light on the forefoot.',
      'Letting the arms dangle limp at your sides instead of actively pumping them to drive rhythm.'
    ],
    safetyTips: [
      'Perform high knees on a rubber mat or carpeted surface to minimize impact on ankles and shins.',
      'Modify to a brisk, high-knee march with zero jumping if you need a strictly low-impact option.',
      'Exhale rhythmically every 2 to 4 steps so your breathing stays smooth during high-tempo bursts.'
    ],
    alternatives: ['butt-kicks', 'jump-rope-basic', 'shadow-boxing'],
    beginnerTip: 'Hold your hands out in front of your waist as a target and aim to tap your knees up to them lightly while staying tall.'
  },
  {
    id: 'butt-kicks',
    name: 'Butt Kicks',
    category: 'cardio',
    equipment: 'Bodyweight',
    primaryMuscles: ['cardiovascular', 'hamstrings'],
    secondaryMuscles: ['calves', 'quads', 'glutes'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 45,
    steps: [
      'Stand upright with feet hip-width apart, shoulders relaxed, and arms bent in a running posture.',
      'Jog lightly in place while rapidly flexing one knee to pull your heel briskly up toward your glute.',
      'Keep your thigh pointing mostly straight down toward the floor rather than letting the knee drift far forward.',
      'Alternate legs quickly with light, elastic forefoot landings and steady opposite-arm swings.',
      'Continue for 20 to 45 seconds as a conditioning interval or dynamic running warm-up.'
    ],
    commonMistakes: [
      'Bending forward at the waist while kicking back, which reduces quad stretch and breaks running posture.',
      'Slapping the glutes aggressively with locked ankles instead of smoothly contracting the hamstrings.',
      'Landing heavily on the heels and braking between steps, turning the drill clunky and slow.'
    ],
    safetyTips: [
      'Stay light on the balls of your feet on a cushioned surface to keep shin and knee impact minimal.',
      'Scale down to alternating standing hamstring curls without a hop if jumping bothers your knees or ankles.',
      'Keep your core lightly braced so your lower back does not arch excessively as heels flick behind you.'
    ],
    alternatives: ['high-knees', 'jump-rope-basic', 'step-up-cardio'],
    beginnerTip: 'Focus on pulling your heel quickly up behind you with quiet, bouncy steps rather than slapping your heels as hard as possible.'
  },
  {
    id: 'shadow-boxing',
    name: 'Shadow Boxing',
    category: 'cardio',
    equipment: 'Bodyweight',
    primaryMuscles: ['cardiovascular', 'full_body'],
    secondaryMuscles: ['front_delts', 'obliques', 'abs', 'calves'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Take an athletic staggered stance with your non-dominant foot slightly forward, knees soft, weight balanced on the balls of your feet, and hands guarding near your cheekbones.',
      'Throw crisp, controlled combinations—such as jab, cross, hook, and uppercut—rotating your hips and pivoting your back foot to power straight punches and hooks.',
      'Snap every punch right back to your chin guard immediately after extension instead of letting your hands drop.',
      'Blend light footwork, head slips, and level-change bobs between combinations to keep your heart rate elevated and your whole body engaged.',
      'Work in 2 to 3 minute rounds with 60 seconds of active recovery between rounds.'
    ],
    commonMistakes: [
      'Hyperextending and snapping the elbows fully straight into empty air, which irritates the elbow joints.',
      'Standing flat-footed and throwing arm-only punches without hip rotation or foot pivots.',
      'Holding your breath during flurries instead of exhaling crisply on every punch.'
    ],
    safetyTips: [
      'Stop punches just shy of full elbow lockout so your muscles decelerate the arm safely rather than the joint capsule.',
      'Make sharp, short exhales ("tss") on every strike to tighten your core and prevent breath-holding.',
      'Give yourself clear space around mirrors, benches, and walls so you can move freely without bumping into objects.'
    ],
    alternatives: ['jump-rope-intervals', 'battle-ropes-alternating-waves', 'high-knees'],
    beginnerTip: 'Start simple with 1-2 combinations (jab-cross) and light bouncy footwork, letting out a quick breath every time you throw a punch.'
  },

  // =========================================================================
  // SLED, ROPES, CARRIES & METABOLIC (10)
  // =========================================================================
  {
    id: 'sled-push',
    name: 'Sled Push',
    category: 'cardio',
    equipment: 'Prowler Sled',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['calves', 'abs', 'cardiovascular'],
    trackingType: 'weight_distance',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Load a prowler or turf sled with appropriate weight plates and grip the upright poles at chest to shoulder height with arms either straight or firmly bent close to your ribs.',
      'Lean your torso forward at roughly a 45-degree angle with a straight spine from head to heels and core braced tightly.',
      'Drive powerfully forward by pushing through the balls of your feet and fully extending your ankle, knee, and hip on every stride.',
      'Keep your steps crisp and piston-like without letting your hips pop straight up or your lower back sag.',
      'Drive smoothly all the way across your target distance (typically 15 to 30 meters), then decelerate cleanly and rest before the next push.'
    ],
    commonMistakes: [
      'Dropping the head and letting the lower back arch or sag while pushing heavy loads.',
      'Standing almost upright and pushing horizontally with the arms instead of leaning forward to drive through the legs.',
      'Wearing slick running shoes on turf so your feet slip backward on every stride.'
    ],
    safetyTips: [
      'Wear flat, grippy cross-training shoes and confirm the turf lane is completely clear of people and equipment.',
      'Because sled pushes involve almost purely concentric muscle action with minimal eccentric breakdown, they deliver massive leg conditioning with low next-day soreness.',
      'Start lighter than you think on your first pass because turf friction varies dramatically between gyms.'
    ],
    alternatives: ['sled-pull-backward', 'outdoor-hill-sprints', 'farmers-walk'],
    beginnerTip: 'Push an empty or lightly loaded sled first to test turf friction, leaning into the poles and taking strong, steady marching strides.'
  },
  {
    id: 'sled-pull-backward',
    name: 'Backward Sled Pull',
    category: 'cardio',
    equipment: 'Weight Sled',
    primaryMuscles: ['quads', 'cardiovascular'],
    secondaryMuscles: ['glutes', 'calves', 'upper_back', 'abs'],
    trackingType: 'weight_distance',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Attach dual straps or a waist belt to a loaded turf sled, face the sled, and walk backward until the straps pull taut.',
      'Sit slightly back into an athletic half-squat with your chest upright, arms straight and tensioned, and weight balanced toward the balls of your feet.',
      'Step backward deliberately toe-to-heel, extending your front knee strongly on every step so the quads do the pulling work.',
      'Keep your stride smooth and continuous without jerking the straps slack and yanking them taut again.',
      'Walk backward steadily for 15 to 30 meters, keeping tension on the sled until you reach the finish line.'
    ],
    commonMistakes: [
      'Standing completely straight-legged and leaning far backward to yank the sled with momentum instead of driving through the quads.',
      'Pulling with bent biceps and shrugged shoulders instead of keeping straight, locked-in arms.',
      'Taking huge backward steps that risk tripping or losing balance.'
    ],
    safetyTips: [
      'Check the entire turf lane behind you before starting so you will not back into benches, plates, or other gym members.',
      'Backward sled drags are widely used to build knee-friendly quad strength and blood flow—use smooth, pain-free steps.',
      'Keep your eyes focused ahead on the sled while glancing over your shoulder briefly as you near the end of the lane.'
    ],
    alternatives: ['sled-push', 'treadmill-incline-walk', 'farmers-walk'],
    beginnerTip: 'Keep the straps tight from start to finish and focus on pushing each backward step cleanly through the ball of your foot until your knee straightens.'
  },
  {
    id: 'battle-ropes-alternating-waves',
    name: 'Battle Ropes Alternating Waves',
    category: 'cardio',
    equipment: 'Battle Ropes',
    primaryMuscles: ['cardiovascular', 'front_delts'],
    secondaryMuscles: ['forearms', 'abs', 'upper_back', 'quads'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Anchor the battle rope securely around a heavy post, grasp one end in each hand with a neutral thumbs-up grip, and step back until only slight slack remains.',
      'Drop into an athletic quarter-squat with feet wider than shoulder-width, hips pushed slightly back, chest proud, and core braced.',
      'Rapidly raise one arm to roughly chest height while snapping the opposite arm down to create smooth, alternating waves that travel all the way to the anchor.',
      'Keep your shoulders packed down away from your ears and minimize torso bobbing while driving fast, crisp rhythms from your shoulders and lats.',
      'Maintain strong, even waves for 20 to 40 seconds per interval, then set the ropes down calmly to recover.'
    ],
    commonMistakes: [
      'Standing so far back that the rope is stretched tight like a wire, making it impossible to generate full waves.',
      'Hunching the upper back and rocking the entire torso up and down instead of stabilizing the core in an athletic stance.',
      'Holding your breath during the interval and crashing halfway through the set.'
    ],
    safetyTips: [
      'Step slightly closer to the anchor to increase rope slack and make waves easier to sustain, or step slightly back to increase difficulty.',
      'Keep your wrists neutral rather than flopping them sharply up and down to prevent wrist irritation.',
      'Check that the anchor strap is secure and nobody is walking across the rope path.'
    ],
    alternatives: ['battle-ropes-slams', 'ski-erg-intervals', 'shadow-boxing'],
    beginnerTip: 'Leave a gentle dip of slack in the rope and aim to send smooth waves all the way to the anchor post—not just wiggle the handles.'
  },
  {
    id: 'battle-ropes-slams',
    name: 'Battle Ropes Double Slams',
    category: 'cardio',
    equipment: 'Battle Ropes',
    primaryMuscles: ['cardiovascular', 'full_body'],
    secondaryMuscles: ['lats', 'abs', 'glutes', 'front_delts'],
    trackingType: 'time',
    difficulty: 'intermediate',
    defaultRestSeconds: 75,
    steps: [
      'Grasp both ends of an anchored battle rope with neutral grips, stand with feet slightly wider than shoulder-width, and leave moderate slack in the rope.',
      'Extend your hips and rise slightly onto your toes as you lift both hands together overhead to roughly forehead height.',
      'Explosively hinge your hips back into a quarter-squat while crunching your abs and slamming both ropes forcefully down onto the floor simultaneously.',
      'Immediately absorb the impact through your legs and rebound smoothly into the next overhead lift without pausing.',
      'Perform crisp, maximal-intent slams for 15 to 30 seconds per round with 45 to 60 seconds of rest.'
    ],
    commonMistakes: [
      'Rounding the lower back sharply on the downward slam instead of hinging cleanly at the hips with a braced core.',
      'Lifting only with the arms while keeping the legs stiff, robbing the movement of power and tiring the shoulders prematurely.',
      'Slamming so erratically that the ropes whip sideways and cross over each other.'
    ],
    safetyTips: [
      'Brace your abdominals and exhale sharply on every downward slam to protect your lumbar spine.',
      'Keep your heels grounded on the landing of each slam so your glutes and hamstrings absorb the force cleanly.',
      'Use shorter 15 to 20 second work intervals when prioritizing explosive power.'
    ],
    alternatives: ['battle-ropes-alternating-waves', 'ski-erg-intervals', 'wall-ball-shots'],
    beginnerTip: 'Drop your hips into a quick mini-squat as you slam both ropes down—think of using your whole body weight to slap the floor.'
  },
  {
    id: 'farmers-walk',
    name: "Farmer's Walk",
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['forearms', 'traps'],
    secondaryMuscles: ['abs', 'obliques', 'glutes', 'cardiovascular'],
    trackingType: 'weight_distance',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Place a pair of heavy dumbbells or kettlebells on the floor beside your feet, hinge down with a flat back, and grip the handles firmly in the center.',
      'Stand up cleanly by driving through your legs, pulling your shoulders slightly down and back so your chest stays proud.',
      'Brace your entire core as if preparing for a light punch, keeping your ribcage stacked directly over your pelvis.',
      'Walk forward with brisk, controlled, moderately short steps for 20 to 40 meters while keeping the weights steady at your sides without swinging.',
      'Come to a full stop, hinge down with a neutral spine to set both weights smoothly back onto the floor, and rest.'
    ],
    commonMistakes: [
      'Shrugging the shoulders up toward the ears or letting the weights pull your upper back into a rounded slump.',
      'Walking with wide swaying side-to-side steps as fatigue sets in, indicating a weak core brace or overly heavy load.',
      'Dropping the weights abruptly from hip height instead of hinging them down with control.'
    ],
    safetyTips: [
      'Pick up and set down heavy carries with proper deadlift mechanics every single time to protect your lower back.',
      'Keep your gaze straight ahead on a fixed spot and verify your walking lane is clear of benches and loose plates.',
      'Take short, rhythmic breaths behind a firm abdominal brace rather than holding your breath for the entire walk.'
    ],
    alternatives: ['trap-bar-farmers-carry', 'sandbag-carry', 'sled-push'],
    beginnerTip: 'Start with a pair of dumbbells you can carry cleanly for 30 meters while standing tall—walk like you are balancing a book on your head.'
  },
  {
    id: 'trap-bar-farmers-carry',
    name: "Trap Bar Farmer's Carry",
    category: 'free_weights',
    equipment: 'Trap Bar',
    primaryMuscles: ['forearms', 'traps'],
    secondaryMuscles: ['quads', 'glutes', 'abs', 'cardiovascular'],
    trackingType: 'weight_distance',
    difficulty: 'intermediate',
    defaultRestSeconds: 120,
    steps: [
      'Step inside the center of a loaded hex trap bar with feet hip-width apart and secure collars tightly on both sleeves.',
      'Hinge your hips back, bend your knees, grip the centered high or low handles firmly, brace your lats and core, and deadlift the bar smoothly to a tall standing posture.',
      'Lock your shoulder blades back and down while keeping your head neutral and eyes fixed straight ahead.',
      'Step forward with short, crisp, fast strides so the bar does not tilt forward or bang against your shins, covering 20 to 40 meters.',
      'Stop smoothly, set your feet, and lower the trap bar back to the floor with a controlled hip hinge.'
    ],
    commonMistakes: [
      'Gripping slightly off-center on the handles so the bar pitches nose-down or tail-down as you walk.',
      'Taking long strides that kick the front or back frame of the trap bar.',
      'Letting the lower back hyperextend and ribs flare forward under heavy loads.'
    ],
    safetyTips: [
      'Always use sturdy bar collars so plates cannot slide off if the bar tilts slightly during turns or stops.',
      'Start with the high handles if you are new to heavy carries or have limited hip mobility.',
      'Keep turns wide and slow, or set the bar down, turn around, and pick it back up cleanly for shuttle lengths.'
    ],
    alternatives: ['farmers-walk', 'sandbag-carry', 'sled-push'],
    beginnerTip: 'Grab the exact middle of the handles and take quick, shorter steps so the frame stays level and clear of your shins.'
  },
  {
    id: 'sandbag-carry',
    name: 'Bear Hug Sandbag Carry',
    category: 'cardio',
    equipment: 'Sandbag',
    primaryMuscles: ['full_body', 'abs'],
    secondaryMuscles: ['upper_back', 'glutes', 'forearms', 'cardiovascular'],
    trackingType: 'weight_distance',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Straddle a heavy conditioning sandbag positioned vertically on the floor, hinge down with a flat back, and scoop it smoothly up onto your lap in a deep squat.',
      'Wrap both arms tightly around the middle of the bag, locking your hands or gripping opposite wrists to pin the bag high and tight against your chest.',
      'Drive through your legs to stand tall, keeping your ribs down and glutes squeezed so the awkward load does not pull you backward.',
      'Walk forward with steady, controlled steps for 20 to 40 meters while taking short, controlled breaths under chest compression.',
      'Hinge carefully and control the bag down onto a mat or soft turf surface when you finish the distance.'
    ],
    commonMistakes: [
      'Holding the bag low down near the waist and leaning far backward, placing excessive compression on the lower spine.',
      'Holding your breath completely because the bag presses against the chest, causing rapid dizziness.',
      'Dropping the sandbag directly onto your toes when fatigue hits.'
    ],
    safetyTips: [
      'Always use the lap-and-hug technique to hoist heavy sandbags rather than yanking them straight from the floor with a rounded back.',
      'Keep your chin tucked slightly and take small, rhythmic breaths through your belly and lower ribs.',
      'Verify the sandbag zippers and filler bags are sealed securely before lifting.'
    ],
    alternatives: ['farmers-walk', 'trap-bar-farmers-carry', 'rucking-weighted-walk'],
    beginnerTip: 'Lap the bag onto your thighs first, hug it high against your chest, and take short, steady breaths as you walk.'
  },
  {
    id: 'kettlebell-clean-and-press-conditioning',
    name: 'Kettlebell Clean and Press Conditioning',
    category: 'cardio',
    equipment: 'Kettlebell',
    primaryMuscles: ['cardiovascular', 'full_body'],
    secondaryMuscles: ['glutes', 'front_delts', 'triceps', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Stand with feet slightly wider than hip-width and a moderate kettlebell positioned about a foot in front of you.',
      'Hike the kettlebell back between your upper thighs with a flat back, then snap your hips sharply forward while pulling your elbow back and sliding your hand cleanly into the front rack position.',
      'Pause briefly in the rack with your forearm vertical, wrist straight, core braced, and glutes squeezed tight.',
      'Press the kettlebell straight overhead until your bicep sits near your ear without leaning backward, then lower it smoothly back to the rack and hike into the next clean.',
      'Perform continuous 30 to 60 second sets or alternating-arm ladders to build full-body strength endurance and aerobic capacity.'
    ],
    commonMistakes: [
      'Swinging the kettlebell in a wide arc up and letting it flip over to slam painfully onto the back of the forearm.',
      'Leaning back and flaring the ribs during the overhead press as fatigue builds.',
      'Squatting the clean up and down instead of using a crisp, powerful hip hinge.'
    ],
    safetyTips: [
      'Master the kettlebell swing and strict single-arm overhead press before chaining them into high-rep conditioning sets.',
      'Keep your elbow tucked close to your ribs ("taming the arc") on the clean so the bell rolls gently onto your forearm.',
      'Choose a moderate weight you can press strictly with crisp form for 8 to 10 reps before using it for timed conditioning.'
    ],
    alternatives: ['wall-ball-shots', 'rowing-burpee-emom', 'battle-ropes-slams'],
    beginnerTip: 'Keep your elbow close to your ribs as you zip the bell up like pulling up a jacket zipper so it lands gently on your forearm.'
  },
  {
    id: 'wall-ball-shots',
    name: 'Wall Ball Shots',
    category: 'cardio',
    equipment: 'Medicine Ball',
    primaryMuscles: ['cardiovascular', 'quads'],
    secondaryMuscles: ['glutes', 'front_delts', 'triceps', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 75,
    steps: [
      'Stand roughly an arm-length away from a sturdy wall holding a soft medicine ball at chest height with elbows tucked underneath the ball.',
      'Drop smoothly into a full squat with your chest upright, knees tracking over toes, and weight balanced across your whole foot.',
      'Drive explosively out of the bottom of the squat, extending your hips and knees rapidly before finishing with an upward press to toss the ball to a target 8 to 10 feet high on the wall.',
      'Keep your hands up ready to catch the rebounding ball softly with bent elbows, absorbing the momentum directly down into the next squat.',
      'Maintain a smooth breathing rhythm—exhale on the throw, inhale as you descend—for 15 to 25 reps or timed intervals.'
    ],
    commonMistakes: [
      'Holding the ball too low near the waist, which rounds the upper back in the squat and turns the toss into a clumsy underhand heave.',
      'Standing too close to the wall so the ball falls straight down onto your face or forces you to crane your neck straight back.',
      'Letting the knees collapse inward as you drive out of the bottom of the squat under fatigue.'
    ],
    safetyTips: [
      'Always use a large, soft-shell wall ball—never throw a hard rubber slam ball or basketball that rebounds unpredictably.',
      'Keep your eyes on the ball all the way into your hands and drop your arms briefly to shake out tension only after setting the ball down.',
      'Scale ball weight (6 to 14 lb for beginners) and target height so you can maintain full squat depth and upright posture.'
    ],
    alternatives: ['kettlebell-clean-and-press-conditioning', 'box-jump', 'battle-ropes-slams'],
    beginnerTip: 'Stand an arm-length from the wall with the ball held right in front of your chin, and let your legs—not just your arms—launch the ball upward.'
  },
  {
    id: 'rowing-burpee-emom',
    name: 'Rowing and Burpee EMOM',
    category: 'cardio',
    equipment: 'Rowing Machine',
    primaryMuscles: ['cardiovascular', 'full_body'],
    secondaryMuscles: ['quads', 'chest', 'lats', 'abs'],
    trackingType: 'time',
    difficulty: 'advanced',
    defaultRestSeconds: 60,
    steps: [
      'Set a countdown timer for 10 to 16 minutes firing every minute on the minute (EMOM), with clear floor space beside a rowing machine.',
      'On odd minutes, strap in quickly and row a crisp target distance or calorie goal (such as 12 to 18 calories or 150 to 200 meters) in roughly 40 to 45 seconds, using the remaining time to rest and transition.',
      'On even minutes, perform 8 to 12 controlled burpees—dropping smoothly to the floor, pressing up with a braced core, jumping feet forward, and hopping overhead with a clap.',
      'Pace both stations sustainably so you preserve at least 15 seconds of recovery every single minute from start to finish.',
      'Finish with a 4-minute easy walking and slow rowing cooldown once the final minute ends.'
    ],
    commonMistakes: [
      'Going all-out on minutes 1 and 2 and leaving zero recovery time by minute 6, causing technique to break down on both stations.',
      'Sagging the lower back into a banana shape during tired burpees instead of stepping back cleanly with a braced plank.',
      'Forgetting to loosen the foot straps slightly beforehand, wasting 10 seconds fumbling in and out of the rower.'
    ],
    safetyTips: [
      'Scale burpees to step-back, step-up burpees or elevated-hands burpees whenever fatigue compromises spinal alignment.',
      'Set the rower foot straps slightly looser than usual so you can slide in and out swiftly without tripping.',
      'Wipe sweat off the floor beside the rower so your hands and feet maintain solid traction during burpees.'
    ],
    alternatives: ['rowing-machine-intervals', 'kettlebell-clean-and-press-conditioning', 'assault-air-bike-sprints'],
    beginnerTip: 'Pick rep and calorie targets you can finish in 35 to 40 seconds so you always earn a 20-second breather before the next minute starts.'
  },

  // =========================================================================
  // SWIMMING & LOW-IMPACT (4)
  // =========================================================================
  {
    id: 'freestyle-swimming',
    name: 'Freestyle Swimming',
    category: 'cardio',
    equipment: 'Swimming Pool',
    primaryMuscles: ['cardiovascular', 'lats'],
    secondaryMuscles: ['front_delts', 'upper_back', 'abs', 'quads'],
    trackingType: 'distance_time',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Push off the pool wall in a streamlined position with arms extended overhead, face down in the water, and body stretched long and horizontal.',
      'Reach one arm forward smoothly into the water fingertips-first, catch the water with a high elbow, and pull straight back past your hip while rotating your torso slightly along your long axis.',
      'Recover the opposite arm relaxed over the water while maintaining a light, steady flutter kick driven from your hips with relaxed ankles.',
      'Exhale steadily underwater through your nose and mouth, then roll your head smoothly to the side every 2 or 3 strokes to inhale quickly without lifting your head upward.',
      'Swim continuous laps or structured 50m to 100m intervals with brief wall rests to build effortless aerobic endurance.'
    ],
    commonMistakes: [
      'Lifting the head forward to breathe, which causes the hips and legs to sink deeply and creates massive water drag.',
      'Holding your breath underwater and trying to both exhale and inhale in the brief moment your mouth clears the surface.',
      'Kicking wildly from bent knees instead of generating compact, rhythmic flutter kicks from the hips.'
    ],
    safetyTips: [
      'Always swim in a supervised pool with a lifeguard on duty and follow lane circle-swimming etiquette when sharing lanes.',
      'Wear well-fitting swim goggles so you can keep your head down and eyes open comfortably underwater.',
      'Avoid crossing your hand past your head centerline on entry to protect the shoulder rotator cuff from impingement.'
    ],
    alternatives: ['breaststroke-swimming', 'pool-aqua-jogging', 'rowing-machine-steady'],
    beginnerTip: 'Blow steady bubbles underwater the whole time your face is submerged so that when you turn your head to the side, all you need to do is inhale.'
  },
  {
    id: 'breaststroke-swimming',
    name: 'Breaststroke Swimming',
    category: 'cardio',
    equipment: 'Swimming Pool',
    primaryMuscles: ['cardiovascular', 'chest'],
    secondaryMuscles: ['adductors', 'quads', 'lats', 'glutes'],
    trackingType: 'distance_time',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Begin in a long, horizontal glide with arms stretched straight ahead, palms angled slightly outward, and legs extended together behind you.',
      'Sweep both hands outward and back in a heart-shaped pull only as far as your chest line while lifting your shoulders and head naturally to take a smooth breath.',
      'Shoot your hands straight back forward into streamline as you draw your heels toward your glutes, turn your feet outward, and whip your legs back and together in a strong frog kick.',
      'Hold a brief 1-to-2 second streamlined glide after every kick while exhaling steadily underwater to maximize distance per stroke.',
      'Keep a smooth "pull, breathe, kick, glide" cadence across continuous laps or moderate intervals.'
    ],
    commonMistakes: [
      'Keeping the head cranked constantly above the water for the entire lap, which strains the neck and drops the hips.',
      'Pulling the arms all the way down past the hips, breaking rhythm and creating heavy drag on the recovery.',
      'Skipping the glide phase and rushing arms and legs simultaneously, making the stroke exhausting and slow.'
    ],
    safetyTips: [
      'If you have a history of medial knee discomfort, keep your frog kick narrow and gentle or substitute freestyle or aqua jogging.',
      'Keep your chin tucked gently during the glide phase so the cervical spine stays aligned with your torso.',
      'Swim within your comfort depth and rest at the wall whenever breathing feels rushed.'
    ],
    alternatives: ['freestyle-swimming', 'pool-aqua-jogging', 'elliptical-trainer'],
    beginnerTip: 'Repeat the rhythm "pull, breathe, kick, glide" in your head—pausing for a full second to glide makes breaststroke feel smooth and effortless.'
  },
  {
    id: 'pool-aqua-jogging',
    name: 'Deep-Water Aqua Jogging',
    category: 'cardio',
    equipment: 'Swimming Pool',
    primaryMuscles: ['cardiovascular', 'hip_flexors'],
    secondaryMuscles: ['quads', 'hamstrings', 'glutes', 'abs'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Fasten a buoyant aqua-jogging flotation belt snugly around your waist and move into the deep end of the pool so your feet do not touch the bottom.',
      'Maintain an upright running posture with a slight forward lean from the hips, core braced, shoulders relaxed below the water surface, and elbows bent at 90 degrees.',
      'Cycle your legs smoothly in a natural running stride against the water resistance—driving knees forward and sweeping your feet downward and back without kicking forward like a bicycle.',
      'Pump your arms briskly underwater with cupped or lightly closed hands to counterbalance leg turnover and elevate heart rate.',
      'Sustain steady aerobic jogging for 20 to 40 minutes or mix in 30 to 60 second fast-cadence intervals.'
    ],
    commonMistakes: [
      'Leaning too far forward and paddling like a dog instead of keeping an upright running posture.',
      'Pedaling the legs in large circular bicycling motions rather than mimicking a crisp, quick running gait.',
      'Forgetting that water cools the body and lowers resting heart rate, causing beginners to under-pace intervals.'
    ],
    safetyTips: [
      'Use a properly fitted flotation belt in deep water with a lifeguard present, especially if you are not a confident swimmer.',
      'Aqua jogging delivers zero-impact cardiovascular conditioning, making it ideal for runners recovering from lower-body impact injuries.',
      'Hydrate before and after pool sessions even though you will not notice yourself sweating in the water.'
    ],
    alternatives: ['freestyle-swimming', 'breaststroke-swimming', 'elliptical-trainer'],
    beginnerTip: 'Keep your posture tall and mimic real land running—you will barely move forward in the water, and that is completely normal.'
  },
  {
    id: 'rucking-weighted-walk',
    name: 'Rucking (Weighted Backpack Walk)',
    category: 'cardio',
    equipment: 'Weighted Backpack',
    primaryMuscles: ['cardiovascular', 'glutes'],
    secondaryMuscles: ['quads', 'calves', 'traps', 'abs'],
    trackingType: 'weight_distance',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Load a sturdy backpack or ruck pack with a flat weight plate or wrapped load equal to 10% to 15% of your body weight, positioning the weight high and tight against your upper back.',
      'Tighten the shoulder straps, sternum strap, and hip belt if equipped so the pack does not bounce or sag below your lower back.',
      'Stand tall with shoulders back and down, core lightly braced, and begin walking at a brisk, purposeful pace of roughly 15 to 18 minutes per mile.',
      'Use slightly shorter, quicker steps than an unweighted stroll and land softly under your hips, especially when walking downhill.',
      'Remove the pack carefully by lowering it onto a bench or hip first rather than swinging it off one shoulder when finished.'
    ],
    commonMistakes: [
      'Starting with an overly heavy pack (30+ lb on day one), which compresses the shoulders, rounds the spine, and irritates the lower back.',
      'Packing loose weights low in the bottom of the bag so they swing and pull your torso backward on every step.',
      'Trying to jog or run while wearing a heavy ruck, dramatically multiplying joint impact forces.'
    ],
    safetyTips: [
      'Begin with 10 to 20 pounds for 20 to 30 minutes and add either weight or distance gradually—never both in the same week.',
      'Wear cushioned, supportive walking or trail shoes with blister-resistant socks to protect your feet under added load.',
      'Keep hydration accessible and use trekking poles on steep hills if you want extra knee stability.'
    ],
    alternatives: ['outdoor-brisk-walk', 'treadmill-incline-walk', 'sandbag-carry'],
    beginnerTip: 'Start light with 10 to 15 pounds tucked high against your upper back and cinch the straps snug so the pack feels like part of your torso.'
  }
];

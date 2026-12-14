export const CHEST_SHOULDERS_EXERCISES = [
  // =========================================================================
  // CHEST — FREE WEIGHTS (14)
  // =========================================================================
  {
    id: 'barbell-bench-press',
    name: 'Barbell Bench Press',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delts', 'triceps'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 150,
    steps: [
      'Lie flat on the bench with your eyes directly beneath the barbell and plant both feet firmly on the floor.',
      'Retract and depress your shoulder blades into the pad, creating a slight natural arch in your lower back while keeping your glutes planted.',
      'Grip the bar slightly wider than shoulder width, unrack it with straight arms, and position it directly over your mid-chest.',
      'Lower the bar with control toward your lower sternum while tucking your elbows at roughly a 45-degree angle from your torso.',
      'Press the bar back up in a slight diagonal arc toward your shoulders until your elbows reach full lockout.'
    ],
    commonMistakes: [
      'Flaring the elbows out to 90 degrees places excessive stress on the anterior shoulder capsule; keep elbows tucked around 45 degrees.',
      'Bouncing the bar off the chest robs your pecs of tension and risks rib injury; touch lightly and drive up under control.',
      'Lifting your hips off the bench turns the lift into a decline press and strains the lumbar spine; keep glutes glued to the pad.'
    ],
    safetyTips: [
      'Always use safety pins in a power rack or train with a qualified spotter when lifting heavy loads.',
      'Wrap your thumbs securely around the bar rather than using a thumbless suicide grip.',
      'Inhale deeply and brace your core before descending, then exhale smoothly as you pass the sticking point.'
    ],
    alternatives: ['dumbbell-bench-press', 'smith-machine-bench-press', 'seated-chest-press-machine'],
    beginnerTip: 'Start with just the empty 20 kg (45 lb) barbell to master your bar path and shoulder-blade setup before adding plates.'
  },
  {
    id: 'incline-barbell-bench-press',
    name: 'Incline Barbell Bench Press',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['chest', 'front_delts'],
    secondaryMuscles: ['triceps'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 150,
    steps: [
      'Set an incline bench to a 30-degree angle and lie back with your feet planted solidly on the floor.',
      'Pin your shoulder blades back and down against the backrest and grip the bar slightly wider than shoulder width.',
      'Unrack the barbell and hold it directly above your upper chest with stacked wrists and straight arms.',
      'Lower the bar smoothly to your upper chest just below the collarbones while keeping your elbows angled about 45 degrees.',
      'Drive the barbell straight back up over your upper chest without letting your shoulders roll forward off the pad.'
    ],
    commonMistakes: [
      'Setting the bench too steep at 45 to 60 degrees shifts most of the load from the upper pecs to the front delts; stick near 30 degrees.',
      'Lowering the bar too low toward the mid-chest collapses the forearms out of vertical alignment; aim just below the clavicle.',
      'Letting the wrists bend far backward strains the wrist joints; keep your knuckles pointed toward the ceiling.'
    ],
    safetyTips: [
      'Verify the bench incline pin is completely locked before unracking any weight.',
      'Use collar clips on both sleeves and ask for a liftoff if the rack hooks sit far behind your head.',
      'Maintain steady foot drive and keep your head resting flat against the bench throughout every rep.'
    ],
    alternatives: ['incline-dumbbell-bench-press', 'smith-machine-incline-press', 'incline-chest-press-machine'],
    beginnerTip: 'Expect to lift about 15 to 20 percent less than your flat bench weight, as the upper chest handles less load.'
  },
  {
    id: 'decline-barbell-bench-press',
    name: 'Decline Barbell Bench Press',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['triceps', 'front_delts'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 120,
    steps: [
      'Hook your ankles securely under the leg rollers of a decline bench set to roughly 15 to 30 degrees.',
      'Lie back, retract your shoulder blades into the pad, and grip the barbell slightly wider than shoulder width.',
      'Unrack the bar carefully and stabilize it directly over your lower chest with locked elbows.',
      'Lower the bar under control to the bottom border of your pectorals while keeping your elbows tucked around 45 degrees.',
      'Press the barbell straight back up to full lockout while maintaining tight shoulder-blade positioning.'
    ],
    commonMistakes: [
      'Lowering the bar too high toward the throat creates a dangerous neck-line bar path; touch the lower chest crease.',
      'Using an overly steep decline angle shortens the range of motion and causes excessive head rush; keep the angle mild.',
      'Unracking without a spotter can pull your shoulders out of position; get a liftoff when the rack uprights sit far back.'
    ],
    safetyTips: [
      'Never attempt heavy decline barbell presses alone without safety bars or a reliable spotter.',
      'Avoid holding your breath for extended periods to prevent dizziness from the inverted posture.',
      'Check that your shins are locked firmly behind the rollers before touching the barbell.'
    ],
    alternatives: ['decline-dumbbell-bench-press', 'machine-decline-chest-press', 'chest-dips'],
    beginnerTip: 'Take a second to sit up slowly after finishing your set so you do not feel lightheaded.'
  },
  {
    id: 'dumbbell-bench-press',
    name: 'Dumbbell Bench Press',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delts', 'triceps'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 120,
    steps: [
      'Sit on the edge of a flat bench with a dumbbell resting upright on each thigh.',
      'Kick the weights up one knee at a time as you lie back smoothly, positioning the dumbbells outside your chest.',
      'Plant your feet, pull your shoulder blades together into the bench, and angle your elbows about 45 degrees from your ribs.',
      'Press the dumbbells upward and slightly inward until they nearly meet over your mid-chest without clanging them together.',
      'Lower the weights slowly until your hands reach chest level and you feel a deep, comfortable stretch across your pecs.'
    ],
    commonMistakes: [
      'Banging the dumbbells together at the top breaks tension and throws off your balance; stop an inch apart.',
      'Dropping the elbows far below bench depth with heavy weights strains the front shoulder; stop when upper arms pass just below parallel.',
      'Dumping dumbbells sideways to the floor after a set can injure your rotator cuff; bring your knees up to catch them and rock upright.'
    ],
    safetyTips: [
      'Keep your forearms vertical underneath the dumbbells throughout the entire lowering and pressing phases.',
      'Engage your glutes and core to keep your torso steady on the bench.',
      'Control the final rep all the way down to your thighs before standing up.'
    ],
    alternatives: ['barbell-bench-press', 'seated-chest-press-machine', 'floor-press-dumbbell'],
    beginnerTip: 'Angle the dumbbells slightly inward at about 30 degrees instead of holding them straight across for friendlier shoulders.'
  },
  {
    id: 'incline-dumbbell-bench-press',
    name: 'Incline Dumbbell Bench Press',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['chest', 'front_delts'],
    secondaryMuscles: ['triceps'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 120,
    steps: [
      'Adjust an incline bench to a 30-degree angle and sit down with a dumbbell resting on each knee.',
      'Use your thighs to boost the dumbbells to shoulder height as you lean back against the pad.',
      'Pull your shoulder blades down and back, keep your feet flat on the floor, and tuck your elbows slightly forward.',
      'Press the dumbbells up in a smooth arc until your arms are extended directly over your upper chest.',
      'Lower the weights under control for two to three seconds until you feel a strong stretch across your upper pecs.'
    ],
    commonMistakes: [
      'Arching the lower back excessively turns the movement back into a flat press; keep your upper and mid-back pressed into the pad.',
      'Pressing the weights forward over your stomach instead of straight up reduces upper-chest tension; keep forearms vertical.',
      'Rushing the descent skips the most effective stretched portion of the rep; pause briefly near the bottom.'
    ],
    safetyTips: [
      'Double-check the seat and backrest adjustment pins before sitting with heavy dumbbells.',
      'Keep your wrists neutral so the weight rests directly over the heel of your palms.',
      'Bring the dumbbells down to your knees safely at the end of the set rather than dropping them backward.'
    ],
    alternatives: ['incline-barbell-bench-press', 'incline-chest-press-machine', 'smith-machine-incline-press'],
    beginnerTip: 'Set the bench just two notches up from flat—if it looks like a chair, it is too steep for your upper chest.'
  },
  {
    id: 'decline-dumbbell-bench-press',
    name: 'Decline Dumbbell Bench Press',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['triceps', 'front_delts'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 120,
    steps: [
      'Place a pair of dumbbells beside the decline bench, secure your legs under the ankle pads, and sit upright with the weights on your thighs.',
      'Lie back carefully while keeping the dumbbells close to your chest so your shoulders stay protected.',
      'Set your shoulder blades into the pad and position the dumbbells outside your lower chest with vertical forearms.',
      'Press the weights straight up toward the ceiling, converging them gently near the top without knocking them together.',
      'Lower the dumbbells smoothly back to the sides of your lower chest under full control.'
    ],
    commonMistakes: [
      'Holding the dumbbells wide out to the sides while reclining strains the rotator cuff; keep them tucked tightly against your torso.',
      'Letting the weights drift back over your face compromises shoulder alignment; keep them stacked above your lower chest.',
      'Stopping halfway down cuts out the pec stretch; descend until the inner heads of the dumbbells reach chest level.'
    ],
    safetyTips: [
      'Ask a training partner to hand you the dumbbells once you are lying back if using heavy weights.',
      'Keep your head supported on the bench and avoid straining your neck forward.',
      'Lower the weights to your hips or hand them off before unclipping your ankles.'
    ],
    alternatives: ['decline-barbell-bench-press', 'machine-decline-chest-press', 'high-to-low-cable-fly'],
    beginnerTip: 'Start with lighter dumbbells than your flat press until you feel comfortable getting into and out of the decline setup.'
  },
  {
    id: 'dumbbell-chest-fly',
    name: 'Dumbbell Chest Fly',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delts'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Lie flat on a bench holding a dumbbell in each hand directly over your chest with palms facing each other.',
      'Pin your shoulder blades into the pad and establish a soft, locked 15-to-20-degree bend in both elbows.',
      'Open your arms slowly out to the sides in a wide hugging arc while maintaining that exact elbow angle.',
      'Stop lowering when your hands reach roughly chest height and you feel a deep stretch across your pectorals.',
      'Squeeze your chest to sweep the dumbbells back together along the same arc, stopping just short of vertical to maintain tension.'
    ],
    commonMistakes: [
      'Turning the fly into a press by bending the elbows deeply at the bottom removes the isolation stimulus; freeze your elbow angle.',
      'Lowering the arms far below the bench overstretches the anterior shoulder joint; halt once your upper arms align with your torso.',
      'Choosing overly heavy dumbbells forces you to shrug and lose control; prioritize smooth range of motion over load.'
    ],
    safetyTips: [
      'Keep your shoulders pulled down away from your ears so your pecs absorb the stretch rather than your shoulder capsules.',
      'Never lock your elbows completely straight during the wide arc, as this puts heavy shear on the biceps tendon.',
      'Exhale as you draw your arms together and inhale slowly as you open up.'
    ],
    alternatives: ['pec-deck-fly-machine', 'cable-chest-fly', 'incline-dumbbell-fly'],
    beginnerTip: 'Imagine hugging a large tree trunk and keep your elbows in that exact curved shape from start to finish.'
  },
  {
    id: 'incline-dumbbell-fly',
    name: 'Incline Dumbbell Fly',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delts'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Set an adjustable bench to a 30-degree incline and lie back holding a pair of light-to-moderate dumbbells over your upper chest.',
      'Turn your palms to face one another, retract your shoulder blades, and set a slight fixed bend in your elbows.',
      'Lower your arms out wide in a controlled semicircular arc until your hands are roughly level with your upper chest.',
      'Pause briefly in the stretched position while keeping your chest proud and shoulders anchored to the pad.',
      'Contract your upper pectorals to sweep your arms back up and inward until the dumbbells sit above your collarbones.'
    ],
    commonMistakes: [
      'Letting the dumbbells drift backward toward your head stresses the shoulder joint; keep the arc aligned with your upper chest.',
      'Flattening your chest and rolling your shoulders forward at the top reduces upper-pec contraction; keep your sternum lifted.',
      'Using momentum out of the bottom risks a pec strain; move deliberately through the stretch.'
    ],
    safetyTips: [
      'Use noticeably lighter weights than your incline dumbbell press so your tendons adapt safely.',
      'Keep your feet firmly planted and your lower back lightly braced against the bench.',
      'If you feel pinching in the front of your shoulder, reduce the depth slightly or rotate your palms slightly toward your knees.'
    ],
    alternatives: ['incline-cable-fly', 'low-to-high-cable-fly', 'dumbbell-chest-fly'],
    beginnerTip: 'Focus on feeling the stretch near your collarbone and pause for one full second at the bottom of every rep.'
  },
  {
    id: 'dumbbell-pullover',
    name: 'Dumbbell Pullover',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['chest', 'lats'],
    secondaryMuscles: ['triceps', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Lie lengthwise on a flat bench (or perpendicularly with your upper back across the pad) and plant your feet firmly on the floor.',
      'Cup the underside of one end plate of a single dumbbell with both palms forming a diamond grip directly over your chest.',
      'Keep a slight, consistent bend in your elbows and brace your abs so your ribcage does not flare excessively.',
      'Lower the dumbbell slowly in an arc behind your head until your upper arms align beside your ears and you feel a deep torso stretch.',
      'Pull the weight back over your chest by squeezing your pecs and driving your elbows forward, stopping just over your sternum.'
    ],
    commonMistakes: [
      'Bending the elbows sharply into a skull-crusher turns the pullover into a triceps extension; keep elbow bend fixed.',
      'Overarching the lower back to fake more shoulder mobility strains the spine; brace your abs and stop where your shoulders naturally end.',
      'Swinging the weight back past your stomach loses tension at the top; stop the arc right over your chest.'
    ],
    safetyTips: [
      'Always verify the dumbbell collars or end plates are tight so the weight cannot slip over your face.',
      'Start with a conservative weight to gauge your overhead shoulder mobility before progressing.',
      'Inhale deeply as the dumbbell moves behind your head and exhale firmly as you pull it back over your chest.'
    ],
    alternatives: ['dumbbell-chest-fly', 'cable-chest-fly', 'pec-deck-fly-machine'],
    beginnerTip: 'Hold the inner plate of the dumbbell securely with both hands and keep your elbows tucked slightly inward to feel your chest work.'
  },
  {
    id: 'floor-press-dumbbell',
    name: 'Dumbbell Floor Press',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['chest', 'triceps'],
    secondaryMuscles: ['front_delts'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 120,
    steps: [
      'Sit on the floor with your legs bent and feet flat, resting a dumbbell upright on each thigh.',
      'Roll back carefully onto your back while pulling the dumbbells tightly to your chest.',
      'Set your shoulder blades flat against the floor and position your upper arms at a 45-degree angle from your torso with forearms vertical.',
      'Press both dumbbells straight up toward the ceiling until your elbows lock out cleanly over your chest.',
      'Lower the weights under control until the backs of your upper arms gently touch the floor, pause for a beat, and press again.'
    ],
    commonMistakes: [
      'Slamming the elbows into the floor bounces the weight and irritates the elbow joint; lower gently to a dead stop.',
      'Letting the forearms tilt inward or outward makes the press unstable; keep wrists directly over elbows.',
      'Flaring the elbows out to 90 degrees compromises shoulder comfort even with the floor limiting depth; maintain a 45-degree tuck.'
    ],
    safetyTips: [
      'Use an exercise mat if training on hard concrete or tile to cushion your shoulder blades and elbows.',
      'Keep your core braced and avoid bridging your hips aggressively off the floor.',
      'Lower the dumbbells to your chest and sit up safely rather than dropping them awkwardly to the sides.'
    ],
    alternatives: ['barbell-floor-press', 'dumbbell-bench-press', 'close-grip-dumbbell-press'],
    beginnerTip: 'The floor naturally stops your elbows at a safe depth, making this one of the most shoulder-friendly presses you can do.'
  },
  {
    id: 'barbell-floor-press',
    name: 'Barbell Floor Press',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['chest', 'triceps'],
    secondaryMuscles: ['front_delts'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 150,
    steps: [
      'Set the J-hooks low in a power rack so you can unrack the barbell comfortably while lying flat on the floor beneath it.',
      'Lie on your back with knees bent and feet planted, or legs extended flat to eliminate leg drive.',
      'Grip the bar slightly wider than shoulder width, pull your shoulder blades down into the floor, and unrack the bar over your chest.',
      'Lower the bar under control until the backs of your upper arms rest lightly on the floor while keeping forearms vertical.',
      'Pause for a brief dead stop without relaxing your upper back, then drive the barbell powerfully up to full lockout.'
    ],
    commonMistakes: [
      'Bouncing your triceps off the floor removes the strength-building dead-stop benefit; pause completely for one count.',
      'Losing upper-back tightness when your arms touch the ground weakens your press; stay braced throughout the pause.',
      'Setting the rack hooks too high forces you to protract your shoulders during unracking; position hooks at comfortable arm reach.'
    ],
    safetyTips: [
      'Always set power rack safety pins just above chest level when pressing alone on the floor.',
      'Use full-diameter 45 lb bumper or iron plates so you have clearance if you ever need to escape, though safety pins remain mandatory.',
      'Wrap your thumbs fully around the barbell and keep your wrists stacked straight.'
    ],
    alternatives: ['floor-press-dumbbell', 'spoto-press', 'barbell-bench-press'],
    beginnerTip: 'Keep your elbows resting softly on the floor for a full second on every rep to build explosive lockout strength.'
  },
  {
    id: 'close-grip-dumbbell-press',
    name: 'Close-Grip Dumbbell Squeeze Press',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['chest', 'triceps'],
    secondaryMuscles: ['front_delts'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Lie flat on a bench holding a pair of hex or flat-sided dumbbells with a neutral grip so your palms face each other.',
      'Press the flat inner sides of the two dumbbells firmly together directly over your mid-chest.',
      'Retract your shoulder blades into the bench and keep your elbows tucked close to your ribcage.',
      'Lower the paired dumbbells together down to your chest while actively squeezing them inward against each other.',
      'Press the weights straight back up to lockout while maintaining continuous inward squeezing pressure from bottom to top.'
    ],
    commonMistakes: [
      'Letting the dumbbells drift apart during the press eliminates the unique inner-chest isometric tension; crush them together continuously.',
      'Flaring the elbows wide turns the movement awkward and stresses the wrists; keep elbows tracking tight along your ribs.',
      'Using round metal plates that pinch your fingers distracts from the lift; hex dumbbells work best.'
    ],
    safetyTips: [
      'Use moderate weights because constant inward squeezing fatigues the pecs and triceps rapidly.',
      'Keep your thumbs positioned safely on the handles so they cannot get pinched between the dumbbell heads.',
      'Maintain steady breathing—inhale on the way down and exhale as you press up.'
    ],
    alternatives: ['dumbbell-bench-press', 'floor-press-dumbbell', 'standing-cable-chest-press'],
    beginnerTip: 'Focus on actively pushing the two dumbbells into each other the entire time—you will feel your chest fire immediately.'
  },
  {
    id: 'landmine-chest-press',
    name: 'Landmine Chest Press',
    category: 'free_weights',
    equipment: 'Landmine',
    primaryMuscles: ['chest', 'front_delts'],
    secondaryMuscles: ['triceps', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Insert one end of a barbell into a landmine pivot attachment and load plates onto the free sleeve.',
      'Kneel on a pad or stand in a staggered stance facing the barbell, cupping the end of the sleeve tightly with both hands at chest height.',
      'Brace your abs, squeeze your glutes, and lean slightly forward into the bar so your torso resists the upward arc.',
      'Press the barbell upward and forward at an incline angle until your arms extend fully and your inner chest contracts hard.',
      'Lower the sleeve back toward your sternum with control while keeping your elbows tucked close to your sides.'
    ],
    commonMistakes: [
      'Arching your lower back as you press forward shifts load into the lumbar spine; keep your ribs tucked down and glutes squeezed.',
      'Standing too far back forces you to lean excessively and lose leverage; adjust your distance so the sleeve sits right in front of your chest.',
      'Letting your shoulders shrug up toward your ears steals tension from the upper pecs; keep shoulder blades depressed.'
    ],
    safetyTips: [
      'Slide a collar onto the barbell sleeve behind the plates so the weights cannot shift downward toward your hands.',
      'Use a folded mat under your knees if performing the half-kneeling or tall-kneeling variation.',
      'Brace your core before every press to stabilize your spine against the angled force.'
    ],
    alternatives: ['incline-dumbbell-bench-press', 'close-grip-dumbbell-press', 'landmine-shoulder-press'],
    beginnerTip: 'Try this from a half-kneeling position first—it locks your hips in place and makes the upper-chest squeeze easy to feel.'
  },
  {
    id: 'spoto-press',
    name: 'Spoto Press',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delts', 'triceps'],
    trackingType: 'weight_reps',
    difficulty: 'advanced',
    defaultRestSeconds: 180,
    steps: [
      'Set up on a flat bench exactly as you would for a competition barbell bench press with tight shoulder blades and firm leg drive.',
      'Unrack the barbell over your chest with stacked wrists and a braced midsection.',
      'Lower the barbell under strict control along your normal bar path toward your lower sternum.',
      'Halt the bar cleanly one to two inches above your chest and hold it completely motionless for one to two full seconds.',
      'Drive the barbell explosively back up to full lockout without sinking it any lower before reversing direction.'
    ],
    commonMistakes: [
      'Dipping the bar down slightly before pressing up breaks the isometric pause and creates stretch-reflex momentum; reverse straight up from the hover.',
      'Relaxing your back tension during the hover causes the shoulders to roll forward; keep your lats engaged like a coiled spring.',
      'Pausing too high above the chest misses the weak sticking point; stop just one to two inches off your shirt.'
    ],
    safetyTips: [
      'Drop your working weight 10 to 15 percent below your standard touch-and-go bench press.',
      'Always bench inside a rack with properly adjusted safety bars or with an attentive spotter.',
      'Hold your breath and intra-abdominal brace through the descent, pause, and initial drive upward.'
    ],
    alternatives: ['barbell-bench-press', 'barbell-floor-press', 'smith-machine-bench-press'],
    beginnerTip: 'Count a crisp "one-thousand-one" while hovering an inch above your chest so you do not rush the pause.'
  },

  // =========================================================================
  // CHEST — MACHINES (8)
  // =========================================================================
  {
    id: 'seated-chest-press-machine',
    name: 'Seated Chest Press Machine',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delts', 'triceps'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Adjust the seat height so the handles line up horizontally with the middle of your chest.',
      'Sit firmly against the backrest, plant your feet flat, and pull your shoulder blades back and down into the pad.',
      'Grip the handles with neutral wrists, using the foot lever if provided to bring the handles forward into a comfortable start position.',
      'Press the handles smoothly forward until your arms are nearly straight without letting your shoulders round off the backrest.',
      'Return the handles slowly until you feel a comfortable pec stretch, stopping just before the weight stack clanks down.'
    ],
    commonMistakes: [
      'Setting the seat too low puts the handles near your shoulders and irritates the rotator cuff; raise the seat until handles align with mid-chest.',
      'Pushing your shoulders forward off the pad at full extension shifts tension away from the pecs; keep your upper back pinned.',
      'Letting the weight stack slam between reps breaks muscle tension; pause just shy of touching down.'
    ],
    safetyTips: [
      'Use the built-in foot pedal to assist both the first push and the final rack-down so you avoid deep, loaded shoulder starts.',
      'Confirm the selector pin is inserted completely into your chosen weight plate.',
      'Exhale steadily as you press forward and inhale while returning under control.'
    ],
    alternatives: ['plate-loaded-chest-press', 'dumbbell-bench-press', 'standing-cable-chest-press'],
    beginnerTip: 'Before adding weight, sit in the machine and check that the handles sit right in line with your mid-chest.'
  },
  {
    id: 'incline-chest-press-machine',
    name: 'Incline Chest Press Machine',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['chest', 'front_delts'],
    secondaryMuscles: ['triceps'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Set the seat height so the machine handles sit directly in line with your upper chest just below your collarbones.',
      'Sit back with your head, upper back, and glutes pressed into the pad and feet planted firmly.',
      'Grasp the handles with a pronated grip, keeping your elbows tucked slightly below shoulder level.',
      'Press the handles upward and forward along the machine arc until your elbows reach a soft lockout.',
      'Lower the handles back slowly over two to three seconds while keeping your chest lifted and shoulders anchored.'
    ],
    commonMistakes: [
      'Shrugging the shoulders up toward the ears during the press overworks the upper traps; keep shoulder blades depressed.',
      'Arching your lower back far off the seat flattens the press angle; keep your torso planted against the backrest.',
      'Flaring your elbows straight up toward shoulder height stresses the anterior delts; keep them angled comfortably downward.'
    ],
    safetyTips: [
      'Double-check that any plate-loaded arms carry identical weight on both sides.',
      'Keep your wrists straight so the pressing force travels cleanly through your forearms.',
      'Control the final repetition all the way onto the stops rather than letting go early.'
    ],
    alternatives: ['incline-dumbbell-bench-press', 'smith-machine-incline-press', 'incline-barbell-bench-press'],
    beginnerTip: 'Press your head and shoulder blades gently back into the pad the entire time so your upper chest does the work.'
  },
  {
    id: 'plate-loaded-chest-press',
    name: 'Plate-Loaded Chest Press',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delts', 'triceps'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 120,
    steps: [
      'Load equal weight plates onto both independent lever arms and adjust the seat height so the grips align with your mid-to-lower chest.',
      'Sit firmly against the backrest, plant your feet wide for stability, and squeeze your shoulder blades together.',
      'Grip both handles evenly with stacked wrists and elbows angled roughly 45 degrees from your torso.',
      'Drive the independent arms forward along their converging path until your pecs contract fully at near lockout.',
      'Control the descent smoothly back to the stretched start position without letting the arms bounce off the rubber stops.'
    ],
    commonMistakes: [
      'Pressing unevenly with one dominant side causes the arms to move out of sync; drive both handles at the same tempo.',
      'Rolling your shoulders forward to squeeze out extra range diminishes chest engagement; keep your upper back pinned.',
      'Using partial half-reps with excessive plates limits hypertrophy; train through the full comfortable stretch.'
    ],
    safetyTips: [
      'Always verify equal plate loading on both sides before starting your set.',
      'Ensure the machine weight horns are secure and clear of bystanders when loading heavy plates.',
      'Keep your head resting naturally against the pad rather than jutting your chin forward.'
    ],
    alternatives: ['seated-chest-press-machine', 'dumbbell-bench-press', 'barbell-bench-press'],
    beginnerTip: 'Because each arm moves independently, watch both handles press at the same speed to build balanced strength.'
  },
  {
    id: 'pec-deck-fly-machine',
    name: 'Pec Deck Fly Machine',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delts'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Adjust the seat so your hands align with your mid-chest and set the range-of-motion cam to a comfortable starting stretch.',
      'Sit upright with your shoulder blades pulled back against the pad and your feet planted solidly.',
      'Grip the vertical handles (or place your forearms against the pads) with a slight, fixed bend in your elbows.',
      'Bring your arms together smoothly in front of your sternum by squeezing your pectorals inward.',
      'Pause for one second at peak contraction, then open your arms slowly back to the starting stretch without letting the stack slam.'
    ],
    commonMistakes: [
      'Setting the arm pins too far behind your back overstretches the front shoulder capsule; start with arms roughly even with your torso.',
      'Hunching your shoulders forward as the handles meet shifts tension to the front delts; keep your sternum proud.',
      'Using excessive weight forces you to lean off the pad and jerk the handles; pick a load you can pause cleanly in front.'
    ],
    safetyTips: [
      'Grab one handle first and bring it halfway in before reaching for the second handle so you never wrench a shoulder.',
      'Keep your shoulders pressed down away from your ears throughout every rep.',
      'Control the eccentric return slowly—do not let the arms snap backward behind your chest.'
    ],
    alternatives: ['cable-chest-fly', 'dumbbell-chest-fly', 'incline-cable-fly'],
    beginnerTip: 'Think about bringing your inner elbows toward each other rather than just pushing with your hands.'
  },
  {
    id: 'smith-machine-bench-press',
    name: 'Smith Machine Bench Press',
    category: 'machines',
    equipment: 'Smith Machine',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delts', 'triceps'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 120,
    steps: [
      'Center a flat bench perpendicular to the Smith machine bar so the bar lowers directly to your mid-to-lower sternum.',
      'Lie back, plant your feet firmly, and retract your shoulder blades into the pad.',
      'Grip the bar slightly wider than shoulder width, press slightly upward, and rotate your wrists to unhook the safety catches.',
      'Lower the bar smoothly down the fixed rail to lightly touch your chest while keeping your elbows angled around 45 degrees.',
      'Press the bar straight up to lockout, and when finished with your set, rotate your wrists securely to re-engage the hooks.'
    ],
    commonMistakes: [
      'Positioning the bench too far forward or backward forces the bar onto your neck or stomach; perform an empty-bar test rep first.',
      'Bouncing the bar off your chest reduces hypertrophy and stresses the sternum; touch lightly with control.',
      'Forgetting to set the lower safety stops removes one of the main advantages of the Smith machine; always latch them just below chest height.'
    ],
    safetyTips: [
      'Always twist and verify the safety hooks are locked before releasing your grip at the end of a set.',
      'Position the adjustable safety stops just below your chest touch point so you can safely bail if needed.',
      'Keep your wrists neutral rather than excessively extended while twisting the bar.'
    ],
    alternatives: ['barbell-bench-press', 'seated-chest-press-machine', 'dumbbell-bench-press'],
    beginnerTip: 'Do two practice reps with the unloaded bar to make sure the bench is aligned right over your lower chest before adding plates.'
  },
  {
    id: 'smith-machine-incline-press',
    name: 'Smith Machine Incline Press',
    category: 'machines',
    equipment: 'Smith Machine',
    primaryMuscles: ['chest', 'front_delts'],
    secondaryMuscles: ['triceps'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 120,
    steps: [
      'Position an adjustable bench at a 30-degree incline centered inside the Smith machine so the bar touches just below your collarbones.',
      'Lie back, set your shoulder blades against the pad, and plant your feet solidly on the floor.',
      'Grip the bar slightly wider than shoulder width, lift slightly, and twist the bar free of the safety hooks.',
      'Lower the bar steadily to your upper chest while keeping your elbows tucked slightly in front of the bar path.',
      'Drive the bar straight back up until your arms reach full extension, then re-hook securely once your set is complete.'
    ],
    commonMistakes: [
      'Having the bench misaligned so the bar descends to your chin or stomach strains the shoulders; adjust bench placement until the touch point hits your upper chest.',
      'Lifting your glutes off the seat to push heavier weight reduces the incline angle; stay glued to the pad.',
      'Flaring your elbows straight out to the sides stresses the shoulder joint; keep elbows roughly 45 degrees from your torso.'
    ],
    safetyTips: [
      'Set the Smith machine bottom safety catches just below chest height before loading heavy plates.',
      'Keep your head relaxed against the incline pad throughout the entire set.',
      'Confirm both hooks catch cleanly on the frame pegs before letting go.'
    ],
    alternatives: ['incline-barbell-bench-press', 'incline-chest-press-machine', 'incline-dumbbell-bench-press'],
    beginnerTip: 'The guided rail lets you focus completely on feeling your upper chest stretch and squeeze without worrying about balancing the bar.'
  },
  {
    id: 'machine-decline-chest-press',
    name: 'Machine Decline Chest Press',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['triceps', 'front_delts'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Adjust the seat height high enough that the pressing handles sit slightly below your lower pectoral line.',
      'Sit firmly against the backrest, brace your feet against the floor or footplate, and pull your shoulder blades down and back.',
      'Grip the handles cleanly with straight wrists and elbows angled comfortably below shoulder height.',
      'Press the handles forward and slightly downward along the machine track until your arms approach full extension.',
      'Return the handles slowly to a controlled stretch at your lower chest without letting the weight plates bang together.'
    ],
    commonMistakes: [
      'Setting the seat too low turns the exercise into a standard flat or shoulder press; elevate the seat to keep the pressing angle angled downward.',
      'Lifting your upper back off the backrest to generate momentum robs the lower pecs of tension; keep your torso anchored.',
      'Locking your elbows violently at the finish transfers stress to the joints; finish smoothly under control.'
    ],
    safetyTips: [
      'Check that weight plates or selector pins are firmly seated before beginning.',
      'Keep your shoulders depressed away from your ears to prevent upper-trap takeover.',
      'Control the return speed all the way back to the stoppers.'
    ],
    alternatives: ['decline-dumbbell-bench-press', 'decline-barbell-bench-press', 'high-to-low-cable-fly'],
    beginnerTip: 'This machine gives you all the lower-chest focus of a decline bench without having to hang upside down.'
  },
  {
    id: 'assisted-chest-dip-machine',
    name: 'Assisted Chest Dip Machine',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['chest', 'triceps'],
    secondaryMuscles: ['front_delts'],
    trackingType: 'assisted_bodyweight',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Select a counterbalance weight on the stack (more weight provides more assistance) and set the dip handles to the wider grip position if adjustable.',
      'Step onto the side footplates, grip the handles firmly, and kneel or stand steadily on the assisted knee pad.',
      'Lean your torso forward about 20 to 30 degrees and let your elbows flare gently outward to emphasize your chest.',
      'Lower your body under control until your shoulders descend slightly below elbow height and you feel a solid pec stretch.',
      'Press powerfully through your palms to extend your arms back up while maintaining your slight forward lean.'
    ],
    commonMistakes: [
      'Staying completely vertical shifts emphasis from the chest onto the triceps; lean your chest forward throughout the set.',
      'Dropping too deep beyond your shoulder mobility strains the anterior shoulder capsule; stop once your upper arms reach parallel or slightly below.',
      'Hopping off the knee pad suddenly causes the counterweight lever to slam upward; step off one knee at a time while holding the handles.'
    ],
    safetyTips: [
      'Keep your shoulders actively pushed down away from your ears at the top and bottom of every rep.',
      'Control the knee pad smoothly back up to its resting position before stepping down.',
      'Gradually reduce the counterbalance weight over weeks as your pressing strength improves.'
    ],
    alternatives: ['chest-dips', 'machine-decline-chest-press', 'incline-push-up'],
    beginnerTip: 'Remember that a higher pin weight makes this machine easier—choose enough assistance to complete 8 to 12 smooth reps.'
  },

  // =========================================================================
  // CHEST — CABLES (6)
  // =========================================================================
  {
    id: 'cable-chest-fly',
    name: 'Standing Cable Chest Fly',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delts', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 75,
    steps: [
      'Set both pulleys on a dual cable crossover to chest height and attach single D-handles.',
      'Grasp both handles, step forward into a sturdy staggered stance, and lean slightly forward from your ankles.',
      'Open your arms wide with a soft, fixed 15-degree bend in your elbows until you feel a deep stretch across your mid-chest.',
      'Sweep both hands forward and together in a wide hugging arc until your wrists meet directly in front of your sternum.',
      'Squeeze your pecs hard for a full second, then return your arms slowly back out to the stretched start position.'
    ],
    commonMistakes: [
      'Stepping too far forward turns the cables behind your shoulders into a risky overstretch; step just far enough to clear the weight stacks.',
      'Turning the fly into a press by bending and extending the elbows cuts pec isolation; keep your elbow angle locked.',
      'Rocking your torso back and forth to move heavy stacks removes chest tension; brace your core and stay still.'
    ],
    safetyTips: [
      'Keep your shoulder blades retracted and depressed so your shoulders do not roll forward at peak contraction.',
      'Walk back smoothly toward the stack when finishing the set instead of letting go of the handles.',
      'Confirm both weight stacks are pinned to the exact same load before starting.'
    ],
    alternatives: ['pec-deck-fly-machine', 'dumbbell-chest-fly', 'standing-cable-chest-press'],
    beginnerTip: 'Stagger one foot in front of the other for rock-solid balance, and focus on squeezing your inner chest at the center.'
  },
  {
    id: 'high-to-low-cable-fly',
    name: 'High-to-Low Cable Crossover',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delts', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 75,
    steps: [
      'Position both cable pulleys near the top setting above head height and clip on single D-handles.',
      'Hold a handle in each hand, step forward into a staggered stance, and hinge slightly forward at the hips.',
      'Start with your arms raised out wide and slightly upward, elbows softly bent, feeling a stretch across your chest.',
      'Draw your hands downward and inward in a smooth diagonal arc until they meet in front of your waist or lower abdomen.',
      'Hold the lower-chest squeeze for one second, then let the cables pull your arms slowly back up and wide under control.'
    ],
    commonMistakes: [
      'Using your body weight to lean down and yank the handles robs your pecs of work; keep your torso angle locked in place.',
      'Pulling straight down beside your hips engages the lats instead of the chest; sweep your hands forward and together.',
      'Rounding your upper back at the bottom diminishes contraction; keep your chest lifted throughout.'
    ],
    safetyTips: [
      'Keep your shoulders pulled down away from your ears as your arms rise into the stretched top position.',
      'Use a light-to-moderate weight that lets you control the entire diagonal path without swaying.',
      'Step back gently to rack the stacks cleanly at the end of your set.'
    ],
    alternatives: ['cable-chest-fly', 'machine-decline-chest-press', 'chest-dips'],
    beginnerTip: 'Aim your hands to meet right in front of your belt buckle to light up the lower chest fibers.'
  },
  {
    id: 'low-to-high-cable-fly',
    name: 'Low-to-High Cable Fly',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['chest', 'front_delts'],
    secondaryMuscles: ['biceps', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 75,
    steps: [
      'Set both pulleys to the lowest slot near the floor and attach single D-handles.',
      'Grab the handles with palms facing forward, step forward into a staggered stance, and keep your chest proud.',
      'Start with your arms slightly behind your hips and a soft bend in your elbows, feeling tension across your upper chest.',
      'Sweep your arms upward and inward in a wide scooping arc until your hands meet in front of your upper chest at eye-to-collarbone level.',
      'Pause briefly to squeeze your upper pectorals, then lower your hands slowly back along the same diagonal path.'
    ],
    commonMistakes: [
      'Curling the wrists and bending the elbows excessively turns the movement into a cable biceps curl; keep elbow bend fixed.',
      'Swinging the torso backward to heave the weight up takes load off the upper pecs; brace your abs and stay upright.',
      'Stopping too low around your stomach misses the upper-chest line of pull; scoop all the way up to collarbone height.'
    ],
    safetyTips: [
      'Start with very light weight—low-to-high flyes have a long lever arm and feel heavier than expected.',
      'Keep your shoulders anchored down rather than shrugging upward at the top of the arc.',
      'Maintain even tension on both sides by stepping centered between the two cable towers.'
    ],
    alternatives: ['incline-cable-fly', 'incline-dumbbell-fly', 'cable-chest-fly'],
    beginnerTip: 'Pretend you are scooping a big beach ball up from your hips to your chin with your palms facing upward.'
  },
  {
    id: 'standing-cable-chest-press',
    name: 'Standing Cable Chest Press',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delts', 'triceps', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Set both cable pulleys to mid-chest height with single D-handles attached.',
      'Grasp the handles, face away from the machine, and step forward into a wide staggered stance with your core braced.',
      'Position your hands just outside your chest with elbows bent at roughly 45 degrees and the cables running smoothly over or just under your forearms.',
      'Press both handles forward and slightly inward until your arms extend straight out in front of your chest.',
      'Return your hands under control back to chest level without letting the cables yank your elbows too far behind your shoulders.'
    ],
    commonMistakes: [
      'Standing with feet side by side makes you tip backward as soon as the weight gets challenging; always use a staggered split stance.',
      'Letting the elbows drift far behind the torso at the back of the rep stresses the front shoulder; stop when upper arms align with your ribs.',
      'Arching your lower back as you push forward reduces core stability; tighten your abs and glutes.'
    ],
    safetyTips: [
      'Switch which foot is forward on alternate sets to keep hip and core stabilization balanced.',
      'Walk backward carefully toward the stacks to finish your set instead of dropping your arms behind your shoulders.',
      'Keep your wrists straight so the cables do not pull your hands backward.'
    ],
    alternatives: ['single-arm-cable-chest-press', 'seated-chest-press-machine', 'cable-chest-fly'],
    beginnerTip: 'Keep the cable straps resting just above or below your forearms consistently so they do not rub your skin.'
  },
  {
    id: 'single-arm-cable-chest-press',
    name: 'Single-Arm Cable Chest Press',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delts', 'triceps', 'obliques'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 75,
    steps: [
      'Set a single cable pulley to chest height with a D-handle and stand facing away from the column.',
      'Take the handle in one hand, step forward into a split stance with the opposite foot in front, and brace your core firmly.',
      'Hold the handle outside your chest with your elbow angled at 45 degrees and your free arm out to the side or on your hip for balance.',
      'Press the handle straight forward and slightly across your midline until your arm reaches full extension without rotating your torso.',
      'Control the handle slowly back to chest level, resisting the cable trying to twist your shoulders open.'
    ],
    commonMistakes: [
      'Twisting your torso aggressively with each press turns the exercise into a rotational heave; lock your hips and shoulders square.',
      'Standing with the same-side foot forward makes anti-rotation bracing much harder; put the opposite foot in front.',
      'Letting your elbow travel way behind your back at the start stresses the anterior shoulder; stop flush with your torso.'
    ],
    safetyTips: [
      'Always train your weaker side first and match the same reps on your stronger side to fix imbalances.',
      'Keep your ribs tucked down and obliques tight to protect your lower back from rotational shear.',
      'Turn around carefully toward the stack when putting the handle back.'
    ],
    alternatives: ['standing-cable-chest-press', 'dumbbell-bench-press', 'landmine-chest-press'],
    beginnerTip: 'Put the opposite foot forward from your pressing arm—it instantly locks your hips and stops your body from twisting.'
  },
  {
    id: 'incline-cable-fly',
    name: 'Incline Cable Fly',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delts'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Place an adjustable bench set to a 30-degree incline centered evenly between two cable towers with both pulleys set at the bottom.',
      'Grab both D-handles, sit down, and lie back with your shoulder blades pulled together against the incline pad.',
      'Hold your arms out wide at chest level with palms angled upward and a soft, fixed bend in both elbows.',
      'Sweep your arms upward and together in a wide arc until your hands meet directly above your upper chest.',
      'Squeeze your upper pecs firmly at the top, then open your arms slowly back down into a controlled stretch.'
    ],
    commonMistakes: [
      'Setting the bench too far ahead or behind the pulley line pulls your shoulders awkwardly; align your upper chest directly between the pulleys.',
      'Bending and straightening the elbows turns the fly into an incline press; preserve a steady slight elbow bend.',
      'Dropping your arms far below the bench overstretches the shoulder joint; stop once your upper arms align with your torso.'
    ],
    safetyTips: [
      'Bring the handles close to your chest before lying back and before sitting up to protect your rotator cuffs.',
      'Check that both sides of the cable crossover have equal weight pinned.',
      'Keep your lower back supported and feet planted flat throughout the set.'
    ],
    alternatives: ['incline-dumbbell-fly', 'low-to-high-cable-fly', 'pec-deck-fly-machine'],
    beginnerTip: 'Unlike dumbbells, cables keep tension on your upper chest all the way to the top—pause and squeeze when your hands meet.'
  },

  // =========================================================================
  // CHEST — BODYWEIGHT (6)
  // =========================================================================
  {
    id: 'push-up',
    name: 'Push-Up',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delts', 'triceps', 'abs'],
    trackingType: 'bodyweight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 75,
    steps: [
      'Start in a high plank position with your hands planted slightly wider than shoulder width and fingers spread for grip.',
      'Squeeze your glutes and brace your abs so your body forms a rigid straight line from head to heels.',
      'Lower your chest smoothly toward the floor by bending your elbows at roughly a 45-degree angle from your torso.',
      'Pause briefly when your chest hovers an inch above the ground without letting your hips sag.',
      'Press forcefully through your palms to extend your arms back to the top, finishing with a slight protraction of your shoulder blades.'
    ],
    commonMistakes: [
      'Letting the lower back sag toward the floor strains the lumbar spine and shortens range of motion; squeeze your glutes and abs.',
      'Flaring the elbows out to a T-shape irritates the shoulder joints; form an arrow shape with elbows angled 45 degrees back.',
      'Craning your head downward to fake depth tricks you into half-reps; keep your neck neutral and bring your chest to the floor.'
    ],
    safetyTips: [
      'Keep your wrists comfortable by gripping push-up handles or dumbbells if flat palms cause wrist discomfort.',
      'Inhale as you lower down and exhale smoothly as you drive back up.',
      'Stop the set when your hips begin to sag so every rep reinforces clean spinal alignment.'
    ],
    alternatives: ['incline-push-up', 'knee-push-up', 'dumbbell-bench-press'],
    beginnerTip: 'Think of your push-up as a moving plank—squeeze your stomach and glutes tight before you even bend your elbows.'
  },
  {
    id: 'incline-push-up',
    name: 'Incline Push-Up',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delts', 'triceps', 'abs'],
    trackingType: 'bodyweight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Place both hands slightly wider than shoulder width on a sturdy elevated surface such as a bench, plyo box, or secured barbell in a rack.',
      'Walk your feet back until your body forms a straight diagonal line from head to heels with core and glutes engaged.',
      'Lower your lower chest smoothly toward the edge of the elevated surface while tucking your elbows around 45 degrees.',
      'Touch your chest lightly to the surface while keeping your hips in line with your torso.',
      'Push back up strongly until your arms are straight without letting your shoulders shrug toward your ears.'
    ],
    commonMistakes: [
      'Using an unstable bench that slides away during the set creates a fall hazard; brace the bench against a wall or use a racked barbell.',
      'Piking the hips up toward the ceiling shifts load away from the chest; keep a straight plank line.',
      'Landing hands too high near your face stresses the shoulders; aim the edge of the bench toward your lower chest.'
    ],
    safetyTips: [
      'Always test that your elevated surface is completely stable before putting body weight on it.',
      'Start at a higher elevation (like a rack bar at hip height) and gradually lower it over weeks to progress toward floor push-ups.',
      'Keep your neck neutral by looking slightly ahead of your hands.'
    ],
    alternatives: ['knee-push-up', 'push-up', 'seated-chest-press-machine'],
    beginnerTip: 'This is the best stepping stone to full push-ups—simply lower the bench height as you get stronger.'
  },
  {
    id: 'knee-push-up',
    name: 'Knee Push-Up',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delts', 'triceps', 'abs'],
    trackingType: 'bodyweight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Kneel on a padded mat and walk your hands forward until they sit slightly wider than shoulder width directly under your chest.',
      'Shift your hips forward so your body forms one straight diagonal line from your head down to your knees.',
      'Brace your abs and lower your chest smoothly toward the mat with your elbows angled roughly 45 degrees back.',
      'Pause lightly just above the floor without letting your belly collapse first.',
      'Press through your hands to return cleanly to the straight-arm top position.'
    ],
    commonMistakes: [
      'Keeping your hips stacked directly over your knees turns the movement into a tabletop rock with minimal chest tension; bring hips forward into a straight line.',
      'Flaring elbows wide out to the sides stresses the front shoulders; angle elbows back like an arrow.',
      'Cutting depth short after only a few inches limits strength gains; lower your chest all the way toward the floor.'
    ],
    safetyTips: [
      'Place a folded mat or knee pad beneath your knees for joint comfort.',
      'Keep your core tight to prevent your lower back from arching.',
      'Breathe rhythmically—inhale on the descent and exhale on the push up.'
    ],
    alternatives: ['incline-push-up', 'push-up', 'seated-chest-press-machine'],
    beginnerTip: 'Squeeze your glutes so your thighs, hips, and back stay in one straight slope from your knees to your shoulders.'
  },
  {
    id: 'decline-push-up',
    name: 'Decline Push-Up',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['chest', 'front_delts'],
    secondaryMuscles: ['triceps', 'abs'],
    trackingType: 'bodyweight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 75,
    steps: [
      'Place your toes securely on top of a sturdy bench or low plyo box and plant your hands on the floor slightly wider than shoulder width.',
      'Brace your abs and squeeze your glutes to hold a straight rigid plank from shoulders to ankles.',
      'Lower your upper chest smoothly toward the floor while guiding your elbows back at roughly a 45-degree angle.',
      'Pause briefly when your chest nears the floor without allowing your lower back to sag.',
      'Press powerfully back up to full elbow extension while keeping your shoulder blades controlled.'
    ],
    commonMistakes: [
      'Elevating the feet too high turns the exercise into a shoulder-dominant pike push-up; keep the box around knee height.',
      'Letting the lower back dip due to the added gravitational load strains the lumbar spine; brace your core harder than on flat push-ups.',
      'Dropping your head down first cuts range of motion short; keep your gaze slightly forward on the floor.'
    ],
    safetyTips: [
      'Make sure the bench or box cannot slide backward when you press your feet against it.',
      'Master 15 to 20 clean flat floor push-ups before progressing to decline push-ups.',
      'Step one foot down carefully at a time when finishing the set.'
    ],
    alternatives: ['push-up', 'incline-dumbbell-bench-press', 'pike-push-up'],
    beginnerTip: 'Start with a low step of 6 to 12 inches first—even a small elevation makes your upper chest work noticeably harder.'
  },
  {
    id: 'chest-dips',
    name: 'Chest Dips',
    category: 'bodyweight',
    equipment: 'Dip Bars',
    primaryMuscles: ['chest', 'triceps'],
    secondaryMuscles: ['front_delts'],
    trackingType: 'bodyweight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 120,
    steps: [
      'Grip parallel dip bars firmly, jump or step up to support your body with locked arms, and depress your shoulder blades.',
      'Cross your ankles behind you and lean your torso forward roughly 20 to 30 degrees to bias the pectorals.',
      'Lower yourself smoothly by bending your elbows and allowing them to track slightly outward from your torso.',
      'Descend until your upper arms reach parallel to the floor or slightly deeper if your shoulders feel completely comfortable.',
      'Drive through your palms to press back up while preserving your forward chest lean until your elbows reach near lockout.'
    ],
    commonMistakes: [
      'Staying completely upright shifts most of the load onto the triceps; keep your chest angled forward throughout.',
      'Shrugging your shoulders up into your ears at the bottom stresses the shoulder joint; actively press your shoulders down.',
      'Kipping or swinging your legs for momentum removes chest tension and risks shoulder strain; move smoothly under control.'
    ],
    safetyTips: [
      'Never force extreme depth if you feel pinching in the front of your shoulder or discomfort at the sternum.',
      'Warm up your shoulders and elbows thoroughly before performing bodyweight dips.',
      'Use the assisted dip machine until you can perform at least 6 to 8 clean, controlled reps.'
    ],
    alternatives: ['assisted-chest-dip-machine', 'decline-barbell-bench-press', 'machine-decline-chest-press'],
    beginnerTip: 'Look down at the floor a few feet ahead of you—that naturally keeps your chest leaned forward so your pecs take over.'
  },
  {
    id: 'wide-grip-push-up',
    name: 'Wide-Grip Push-Up',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delts', 'triceps', 'abs'],
    trackingType: 'bodyweight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 75,
    steps: [
      'Assume a high plank with your hands placed noticeably wider than shoulder width and fingers rotated slightly outward for shoulder comfort.',
      'Lock in a straight body line by squeezing your glutes and bracing your abdominal wall.',
      'Lower your chest slowly toward the floor while allowing your elbows to track slightly wider than a standard push-up without shrugging.',
      'Pause briefly when your chest hovers just above the ground and you feel a pronounced stretch across your pectorals.',
      'Press firmly into the floor and think about squeezing your hands inward toward each other as you extend back to the top.'
    ],
    commonMistakes: [
      'Placing the hands absurdly wide puts heavy strain on the anterior shoulder capsule; go only 4 to 6 inches wider per side than standard.',
      'Sagging at the hips as fatigue sets in compromises spine posture; stop the set when your torso breaks alignment.',
      'Turning fingers straight inward increases wrist and shoulder impingement; point fingers slightly outward.'
    ],
    safetyTips: [
      'If you feel any front-shoulder pinching, narrow your hand placement by a few inches immediately.',
      'Keep your shoulder blades pulled down away from your ears throughout the descent.',
      'Use a non-slip surface so your palms cannot slide outward under load.'
    ],
    alternatives: ['push-up', 'dumbbell-chest-fly', 'cable-chest-fly'],
    beginnerTip: 'Turn your fingers out slightly to 11 and 1 o-clock—it opens your shoulders and helps you squeeze your chest at the top.'
  },

  // =========================================================================
  // SHOULDERS — FREE WEIGHTS (14)
  // =========================================================================
  {
    id: 'barbell-overhead-press',
    name: 'Barbell Overhead Press',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['front_delts', 'side_delts'],
    secondaryMuscles: ['triceps', 'upper_back', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 150,
    steps: [
      'Set a barbell in a power rack at upper-chest height and grip it just outside shoulder width with wrists stacked straight.',
      'Unrack the bar onto your front delts, step back into a hip-width stance, and squeeze your glutes and abs tightly.',
      'Tuck your chin slightly backward to clear the bar path while keeping your elbows positioned slightly in front of the barbell.',
      'Press the barbell straight up past your face, and once it clears your forehead, push your torso slightly forward under the bar to lock it over mid-foot.',
      'Lower the bar under control back to your front shoulders while gently tilting your head back out of the way.'
    ],
    commonMistakes: [
      'Leaning far backward turns the overhead press into a standing incline press and compresses the lower back; keep glutes and ribs locked down.',
      'Pressing the bar out in front of your face creates an inefficient curved bar path; move your chin back so the bar travels vertically.',
      'Bending the wrists far backward under heavy weight strains the wrist joints; rest the bar squarely over the heel of your palm.'
    ],
    safetyTips: [
      'Use collar clips on both sides and ensure adequate ceiling clearance before lifting.',
      'Inhale deeply and brace your midsection before pressing each rep, exhaling near lockout.',
      'Never use leg bounce on a strict overhead press unless intentionally training push presses.'
    ],
    alternatives: ['standing-dumbbell-overhead-press', 'seated-dumbbell-shoulder-press', 'smith-machine-overhead-press'],
    beginnerTip: 'Squeeze your glutes as hard as you can before pressing—it locks your lower back in place and makes the bar feel lighter.'
  },
  {
    id: 'seated-dumbbell-shoulder-press',
    name: 'Seated Dumbbell Shoulder Press',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['front_delts', 'side_delts'],
    secondaryMuscles: ['triceps'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 120,
    steps: [
      'Set an adjustable bench upright at roughly 80 to 85 degrees rather than a rigid 90 degrees for natural shoulder comfort.',
      'Sit down with a dumbbell on each thigh, then kick them up one knee at a time to shoulder height.',
      'Plant your feet firmly, brace your core against the backrest, and angle your elbows slightly forward about 30 degrees in front of your torso.',
      'Press both dumbbells overhead in a smooth arc until they sit just above your shoulders without clanking together.',
      'Lower the weights slowly back down until the dumbbells reach ear-to-shoulder height with vertical forearms.'
    ],
    commonMistakes: [
      'Flaring elbows completely flat against the bench plane pinches the shoulder joint; angle elbows roughly 30 degrees forward in the scapular plane.',
      'Arching your lower back dramatically off the backrest shifts load to your upper chest; keep your ribs stacked over your pelvis.',
      'Stopping halfway down at forehead height cuts out valuable shoulder hypertrophy; lower down to ear level.'
    ],
    safetyTips: [
      'Keep your head resting naturally against the pad without thrusting your chin forward.',
      'Lower the weights back to your knees before standing up instead of dropping them sideways.',
      'Check that your bench backrest pin is locked solidly before hoisting the dumbbells.'
    ],
    alternatives: ['standing-dumbbell-overhead-press', 'seated-shoulder-press-machine', 'arnold-press'],
    beginnerTip: 'Set the backrest one notch shy of straight vertical and bring your elbows slightly forward—your shoulders will feel much smoother.'
  },
  {
    id: 'standing-dumbbell-overhead-press',
    name: 'Standing Dumbbell Overhead Press',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['front_delts', 'side_delts'],
    secondaryMuscles: ['triceps', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 120,
    steps: [
      'Stand tall with feet hip-width apart and hold a pair of dumbbells at shoulder height with palms facing forward or slightly inward.',
      'Squeeze your glutes, pull your ribcage down, and brace your core to create a solid pillar.',
      'Position your elbows slightly forward of your torso so your forearms remain vertical underneath the weights.',
      'Press both dumbbells smoothly overhead until your biceps frame your ears and your elbows lock out cleanly.',
      'Lower the dumbbells with control back to shoulder level without letting your hips sway or knees dip.'
    ],
    commonMistakes: [
      'Using knee bounce on every rep turns the strict press into a push press; keep your knees softly locked and still.',
      'Hyperextending the lower back as the weights go overhead strains the lumbar spine; squeeze your glutes tightly.',
      'Letting the dumbbells drift forward in front of your face puts extra shear on the shoulders; finish stacked directly above your ears.'
    ],
    safetyTips: [
      'Choose a lighter load than your seated press since standing demands full-body stabilization.',
      'Keep your gaze straight ahead rather than tilting your head upward to watch the weights.',
      'Exhale steadily as you drive the dumbbells overhead and re-brace at the bottom.'
    ],
    alternatives: ['barbell-overhead-press', 'seated-dumbbell-shoulder-press', 'kettlebell-overhead-press'],
    beginnerTip: 'Use a neutral grip (palms facing each other) if pressing with palms forward feels tight in your shoulders.'
  },
  {
    id: 'arnold-press',
    name: 'Arnold Press',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['front_delts', 'side_delts'],
    secondaryMuscles: ['triceps'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Sit upright on an adjustable bench set near 80 to 85 degrees with a pair of dumbbells held directly in front of your shoulders, palms facing you.',
      'Brace your core, plant your feet flat, and keep your elbows tucked in front of your ribcage.',
      'Begin pressing upward while smoothly opening your elbows out to the sides and rotating your palms forward.',
      'Complete the press overhead with palms facing straight ahead and arms extended directly above your shoulders.',
      'Reverse the motion under control, rotating your palms back toward your face as you lower the dumbbells in front of your shoulders.'
    ],
    commonMistakes: [
      'Rushing the rotation before pressing or slamming the weights together in front wastes time under tension; blend the rotation smoothly with the press.',
      'Using weights too heavy for the rotational start causes shoulder shrugging; pick a lighter load than your standard dumbbell press.',
      'Arching your lower back off the pad to force the weights up stresses the spine; stay firmly seated against the backrest.'
    ],
    safetyTips: [
      'Keep your wrists straight throughout the entire 180-degree rotation.',
      'Move deliberately through the bottom transition where the anterior delts are under maximum leverage.',
      'Lower the weights carefully to your thighs when concluding the set.'
    ],
    alternatives: ['seated-dumbbell-shoulder-press', 'standing-dumbbell-overhead-press', 'seated-shoulder-press-machine'],
    beginnerTip: 'Practice the smooth corkscrew twist with very light weights first—it should feel like one continuous fluid motion.'
  },
  {
    id: 'dumbbell-lateral-raise',
    name: 'Dumbbell Lateral Raise',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['side_delts'],
    secondaryMuscles: ['traps'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Stand tall with feet hip-width apart holding a pair of light dumbbells just in front of your outer thighs.',
      'Keep a soft bend in your elbows, depress your shoulder blades, and hinge your torso forward by a slight 5 to 10 degrees.',
      'Raise both arms out to the sides and slightly forward (about 30 degrees in front of your body) by leading with your elbows.',
      'Lift until your upper arms reach parallel with the floor at shoulder height without shrugging your traps.',
      'Lower the dumbbells slowly over two to three seconds back toward your sides without letting them swing.'
    ],
    commonMistakes: [
      'Swinging the torso and bending the knees to heave heavy dumbbells shifts work away from the side delts; drop the weight and stay still.',
      'Tilting the thumbs steeply downward like pouring a pitcher narrows the shoulder joint space; keep hands level or pinkies neutral.',
      'Raising the weights well above shoulder height engages the upper traps more than the lateral delts; stop right at shoulder level.'
    ],
    safetyTips: [
      'Use light weights—lateral delts respond best to strict form and higher reps rather than ego lifting.',
      'Raise your arms slightly forward in the scapular plane to prevent shoulder impingement.',
      'Keep your neck relaxed and eyes straight ahead.'
    ],
    alternatives: ['cable-lateral-raise', 'lateral-raise-machine', 'leaning-dumbbell-lateral-raise'],
    beginnerTip: 'Think about pushing the dumbbells out toward the walls on either side of you rather than lifting them straight up.'
  },
  {
    id: 'leaning-dumbbell-lateral-raise',
    name: 'Leaning Dumbbell Lateral Raise',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['side_delts'],
    secondaryMuscles: ['traps', 'obliques'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Stand sideways next to a sturdy power rack upright or cable tower and grip the post securely with your inside hand.',
      'Plant your feet close to the base of the post and lean your entire straight body away at roughly a 20-to-30-degree angle.',
      'Hold a single light dumbbell in your outside hand resting just in front of your thigh with a slight elbow bend.',
      'Raise the dumbbell out to the side in a smooth arc until your arm reaches parallel with the floor.',
      'Lower the weight slowly back to your thigh under full tension, then switch sides after completing your reps.'
    ],
    commonMistakes: [
      'Bending at the waist instead of leaning your whole body as a straight line defeats the resistance curve; keep hips locked straight.',
      'Swinging the arm upward from the bottom reduces the extra early-range tension this lean creates; start each rep from a dead pause.',
      'Shrugging the working shoulder toward the ear shifts effort to the traps; keep the shoulder depressed.'
    ],
    safetyTips: [
      'Make sure the rack or pole you hold is bolted down or heavily weighted so it cannot tip.',
      'Use slightly lighter weight than your standard standing lateral raise because tension starts immediately at the bottom.',
      'Match your exact rep count and lean angle on both sides.'
    ],
    alternatives: ['cable-lateral-raise', 'dumbbell-lateral-raise', 'behind-the-back-cable-lateral-raise'],
    beginnerTip: 'Leaning away puts instant tension on your side shoulder right from the bottom, so even a 5 or 10 lb dumbbell will burn fast.'
  },
  {
    id: 'dumbbell-front-raise',
    name: 'Dumbbell Front Raise',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['front_delts'],
    secondaryMuscles: ['side_delts', 'chest'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Stand upright with feet shoulder-width apart holding a pair of light dumbbells in front of your thighs with palms facing down or inward.',
      'Brace your core, keep your shoulders pulled down, and maintain a slight soft bend in both elbows.',
      'Raise one dumbbell (or both simultaneously) straight forward in front of your body until your arm is parallel to the floor at shoulder height.',
      'Pause briefly at shoulder level without leaning backward or shrugging your upper traps.',
      'Lower the weight slowly under control back to your thigh before starting the next repetition.'
    ],
    commonMistakes: [
      'Leaning backward and swinging your hips to hoist heavy weights takes all the work off your front delts; stay statue-still.',
      'Lifting the dumbbells high overhead shifts emphasis away from the front delts; stop cleanly at eye-to-shoulder level.',
      'Using an overly pronated grip if your shoulders feel tight can cause pinching; a neutral thumbs-up grip is more joint-friendly.'
    ],
    safetyTips: [
      'Keep your abs braced so your lower back does not arch as the weight moves out in front of you.',
      'Start with modest weights and emphasize a slow two-to-three-second lowering phase.',
      'Alternate arms if raising both at once causes lower-back sway.'
    ],
    alternatives: ['plate-front-raise', 'cable-front-raise', 'seated-dumbbell-shoulder-press'],
    beginnerTip: 'Try holding the dumbbells with your thumbs pointing upward—it feels much smoother on your shoulder joints.'
  },
  {
    id: 'dumbbell-rear-delt-fly',
    name: 'Bent-Over Dumbbell Rear Delt Fly',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['rear_delts'],
    secondaryMuscles: ['upper_back', 'traps'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 75,
    steps: [
      'Stand with feet hip-width apart holding light dumbbells and hinge forward at your hips until your torso is nearly parallel to the floor.',
      'Keep your spine completely flat, knees softly bent, and let the dumbbells hang straight down beneath your chest with palms facing each other.',
      'Set a slight fixed bend in your elbows and push your arms outward and slightly back in a wide sweeping arc.',
      'Focus on sweeping the dumbbells wide rather than squeezing your shoulder blades together hard, stopping when your upper arms reach torso height.',
      'Lower the weights slowly back under your chest without letting momentum bounce the next rep.'
    ],
    commonMistakes: [
      'Rising upright with your torso during the set uses lower-back momentum and reduces rear-delt leverage; keep your torso angle locked.',
      'Using heavy weights forces you to pull your elbows close to your ribs like a row; go light and keep the arc wide.',
      'Rounding your lower back while hinged strains the spine; brace your core and hinge from the hips.'
    ],
    safetyTips: [
      'Keep your neck neutral by looking at the floor a few feet ahead rather than cranking your head up in a mirror.',
      'Stop if your lower back fatigues before your shoulders, or switch to the chest-supported variation.',
      'Use very light dumbbells to maintain strict rear-delt isolation.'
    ],
    alternatives: ['chest-supported-rear-delt-fly', 'reverse-pec-deck-machine', 'cable-rear-delt-fly'],
    beginnerTip: 'Think about pushing your knuckles out toward opposite walls instead of pulling the weights straight up toward the ceiling.'
  },
  {
    id: 'chest-supported-rear-delt-fly',
    name: 'Chest-Supported Rear Delt Fly',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['rear_delts'],
    secondaryMuscles: ['upper_back', 'traps'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 75,
    steps: [
      'Set an adjustable bench to a 30-to-45-degree incline and lie face down with your chest resting firmly on the pad and feet planted behind you.',
      'Hold a pair of light dumbbells hanging straight down beneath your shoulders with palms facing each other or slightly backward.',
      'Keep a soft bend in your elbows and sweep your arms out wide to the sides at roughly a 45-to-70-degree angle from your torso.',
      'Raise until your upper arms align with your back, pausing briefly to contract the backs of your shoulders.',
      'Lower the dumbbells smoothly back to the starting hang without lifting your chest off the bench.'
    ],
    commonMistakes: [
      'Lifting your chest off the pad to heave the weights removes the strict support advantage; stay glued to the bench.',
      'Shrugging your shoulders up toward your ears lets your upper traps take over; keep your shoulder blades depressed.',
      'Pulling the weights straight back toward your hips recruits the lats more than the rear delts; sweep wide out to the sides.'
    ],
    safetyTips: [
      'Position your chin comfortably just past the top edge of the backrest so your neck stays neutral.',
      'Choose light dumbbells—strict chest-supported flyes eliminate all body momentum.',
      'Breathe calmly against the bench without holding your breath.'
    ],
    alternatives: ['dumbbell-rear-delt-fly', 'reverse-pec-deck-machine', 'cable-rear-delt-fly'],
    beginnerTip: 'Resting your chest on the bench stops cheating automatically, so pick lighter dumbbells than you think you need.'
  },
  {
    id: 'barbell-upright-row',
    name: 'Barbell Upright Row',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['side_delts', 'traps'],
    secondaryMuscles: ['front_delts', 'biceps'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Stand tall holding a barbell (or EZ-bar) in front of your thighs with an overhand grip set at or slightly wider than shoulder width.',
      'Brace your core, keep your chest proud, and let your shoulders relax down away from your ears.',
      'Pull the barbell straight up close to your torso by driving your elbows outward and upward.',
      'Stop once your elbows reach shoulder height and the bar sits around your mid-to-upper chest.',
      'Lower the barbell slowly under control back to arm’s length in front of your thighs.'
    ],
    commonMistakes: [
      'Using a very narrow grip and pulling high to your chin causes internal shoulder impingement; widen your grip to shoulder width and stop at chest height.',
      'Letting the barbell swing far away from your body strains your lower back; keep the bar skimming close to your shirt.',
      'Swinging your hips to launch heavy weights turns the lift into a sloppy clean; move strictly from the shoulders.'
    ],
    safetyTips: [
      'Stop immediately and switch to the dumbbell variation if you experience sharp pinching in the front or top of your shoulder.',
      'Keep your elbows higher than or level with your wrists throughout the pull.',
      'Use collar clips on the barbell and control every lowering phase.'
    ],
    alternatives: ['dumbbell-upright-row', 'dumbbell-lateral-raise', 'cable-lateral-raise'],
    beginnerTip: 'Grab the bar at shoulder width—not close together—and stop pulling as soon as your elbows reach shoulder height.'
  },
  {
    id: 'dumbbell-upright-row',
    name: 'Dumbbell Upright Row',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['side_delts', 'traps'],
    secondaryMuscles: ['front_delts', 'biceps'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 75,
    steps: [
      'Stand upright with feet hip-width apart holding a pair of dumbbells resting in front of your outer thighs, palms facing your body.',
      'Brace your abs and maintain a tall posture with a neutral neck.',
      'Pull the dumbbells upward along the sides of your torso by leading with your elbows out wide.',
      'Pause when your upper arms reach parallel with the floor and the dumbbells hover near chest level, keeping hands wide of your chest.',
      'Lower the weights slowly back down to your thighs under full control.'
    ],
    commonMistakes: [
      'Keeping the dumbbells glued together in front of your belly mimics a narrow barbell grip and can pinch shoulders; let your hands track wider.',
      'Yanking the weights up with hip momentum takes tension off the lateral delts; keep your lower body still.',
      'Pulling elbows above shoulder height excessively recruits the upper traps and risks irritation; cap height at shoulder level.'
    ],
    safetyTips: [
      'Allow your wrists to stay relaxed and neutral as your elbows lead the pull.',
      'Because dumbbells move independently, adjust your path slightly outward to match your natural shoulder anatomy.',
      'Exhale as you pull upward and inhale slowly as you lower.'
    ],
    alternatives: ['barbell-upright-row', 'dumbbell-lateral-raise', 'lateral-raise-machine'],
    beginnerTip: 'Unlike a straight bar, dumbbells let your hands drift slightly wider as you pull up, which keeps your shoulders happy.'
  },
  {
    id: 'landmine-shoulder-press',
    name: 'Single-Arm Landmine Shoulder Press',
    category: 'free_weights',
    equipment: 'Landmine',
    primaryMuscles: ['front_delts', 'side_delts'],
    secondaryMuscles: ['chest', 'triceps', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Anchor one end of a barbell in a landmine attachment and load the free end with plates.',
      'Stand in a staggered stance (or half-kneeling with the working-side knee down) holding the bar sleeve in one hand right in front of your shoulder.',
      'Brace your core, squeeze your glutes, and keep your elbow tucked roughly 45 degrees in front of your body.',
      'Press the barbell smoothly upward and forward along its natural arc until your arm locks out overhead and your shoulder blade glides upward.',
      'Lower the sleeve back down to your shoulder with control, keeping your torso tall and square, then repeat on the opposite arm.'
    ],
    commonMistakes: [
      'Leaning sideways or twisting your torso to push heavy plates compromises core bracing; stay tall and square.',
      'Standing too far from the bar forces you to reach forward awkwardly at the bottom; step close enough that the bar rests right by your shoulder.',
      'Flaring your elbow wide out to the side puts awkward torque on the shoulder; keep your forearm aligned directly behind the barbell sleeve.'
    ],
    safetyTips: [
      'Use a barbell collar behind the loaded plates so they cannot slide toward your grip.',
      'This angled press is ideal if straight vertical overhead pressing bothers your shoulders.',
      'Keep your ribs tucked down so your lower back does not hyperextend at lockout.'
    ],
    alternatives: ['standing-dumbbell-overhead-press', 'seated-dumbbell-shoulder-press', 'landmine-chest-press'],
    beginnerTip: 'The diagonal arc is one of the easiest ways to build overhead pressing strength if straight overhead lifts feel tight.'
  },
  {
    id: 'kettlebell-overhead-press',
    name: 'Single-Arm Kettlebell Overhead Press',
    category: 'free_weights',
    equipment: 'Kettlebell',
    primaryMuscles: ['front_delts', 'side_delts'],
    secondaryMuscles: ['triceps', 'abs', 'obliques'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Clean a kettlebell into the front-rack position on one side so the bell rests comfortably across your forearm and bicep with a straight wrist.',
      'Stand tall with feet shoulder-width apart, brace your abs, squeeze your glutes, and extend your free arm out to the side for tension.',
      'Rotate your forearm slightly outward as you press the kettlebell straight up overhead along a vertical line.',
      'Lock your elbow fully at the top with your bicep beside your ear and your palm facing straight ahead.',
      'Pull the kettlebell actively back down into the rack position under control before pressing the next rep, then switch arms.'
    ],
    commonMistakes: [
      'Letting the wrist bend backward in the rack strains the wrist joint; punch your knuckles toward the ceiling and keep the handle diagonal across your palm.',
      'Leaning your torso away from the pressing arm compensates for weak obliques; keep your trunk dead vertical.',
      'Pressing the bell forward out in front of your shoulder makes lockout unstable; finish stacked straight over your shoulder.'
    ],
    safetyTips: [
      'Wear wrist guards or roll long sleeves if you are still getting used to the bell resting on your forearm.',
      'Never lean your head back excessively—keep eyes focused forward on the horizon.',
      'Lower the kettlebell carefully to your hip and set it down with a flat back when finished.'
    ],
    alternatives: ['standing-dumbbell-overhead-press', 'landmine-shoulder-press', 'barbell-overhead-press'],
    beginnerTip: 'Make a tight fist with your free hand out to the side—it triggers full-body stability and makes the kettlebell feel lighter.'
  },
  {
    id: 'plate-front-raise',
    name: 'Weight Plate Front Raise',
    category: 'free_weights',
    equipment: 'Weight Plate',
    primaryMuscles: ['front_delts'],
    secondaryMuscles: ['side_delts', 'chest', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Stand upright with feet shoulder-width apart gripping a single weight plate at the 3 and 9 o-clock positions like a steering wheel.',
      'Hold the plate in front of your thighs with a slight, soft bend in your elbows and your shoulder blades pulled down.',
      'Brace your core tightly and lift the plate smoothly straight out in front of you.',
      'Raise until the center of the plate reaches eye level so you can look right through the center hole, pausing briefly.',
      'Lower the plate slowly back down to your thighs without letting your torso rock backward.'
    ],
    commonMistakes: [
      'Swinging the hips forward to toss a heavy plate upward takes all the load off the front delts; drop to a lighter plate and stay steady.',
      'Raising the plate far above your head shifts tension away from the front delts; stop at eye level.',
      'Locking your elbows rigid puts unnecessary stress on the joints; keep a slight soft bend.'
    ],
    safetyTips: [
      'Use a rubber-coated grip plate with built-in handles if available for a secure hold.',
      'Keep your lower back neutral by tightening your abs and glutes on every rep.',
      'Control the descent slowly so the plate does not bang into your thighs.'
    ],
    alternatives: ['dumbbell-front-raise', 'cable-front-raise', 'arnold-press'],
    beginnerTip: 'Start with a 10 or 15 lb plate and stop lifting right when you can peek through the center hole at eye level.'
  },

  // =========================================================================
  // SHOULDERS — MACHINES (5)
  // =========================================================================
  {
    id: 'seated-shoulder-press-machine',
    name: 'Seated Shoulder Press Machine',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['front_delts', 'side_delts'],
    secondaryMuscles: ['triceps'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Adjust the seat height so the machine handles start right around ear-to-shoulder level.',
      'Sit firmly against the backrest with feet flat on the floor and core lightly braced.',
      'Grasp either the wide pronated grips or the neutral parallel grips with your wrists stacked straight over your elbows.',
      'Press the handles smoothly overhead until your arms approach full extension without slamming the top stops.',
      'Lower the weight stack slowly back to shoulder height, stopping just before the plates clank together.'
    ],
    commonMistakes: [
      'Setting the seat too high starts the handles way down by your chest and stresses the shoulder joint; lower the seat so handles sit near your ears.',
      'Arching your lower back off the pad turns the lift into an incline chest press; keep your back glued to the pad.',
      'Slamming the weight stack down between reps loses tension and risks jerky restarts; reverse smoothly right above touchdown.'
    ],
    safetyTips: [
      'Try the neutral (palms facing each other) handles if wide overhand pressing feels tight in your shoulders.',
      'Confirm the selector pin is pushed all the way into the weight stack before pressing.',
      'Exhale steadily as you drive upward and inhale as you lower with control.'
    ],
    alternatives: ['plate-loaded-shoulder-press', 'seated-dumbbell-shoulder-press', 'smith-machine-overhead-press'],
    beginnerTip: 'Adjust the seat until the handles sit right beside your chin—that puts your shoulders in the strongest, safest start position.'
  },
  {
    id: 'plate-loaded-shoulder-press',
    name: 'Plate-Loaded Shoulder Press',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['front_delts', 'side_delts'],
    secondaryMuscles: ['triceps'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 120,
    steps: [
      'Load matching weight plates onto both independent lever arms and set the seat so the handles sit near chin-to-shoulder height.',
      'Sit solidly against the backrest with your feet planted wide and your core braced.',
      'Grip both handles evenly with stacked wrists and elbows positioned slightly forward of your shoulders.',
      'Drive both independent arms upward along their converging arc until your elbows reach a soft lockout overhead.',
      'Lower the lever arms smoothly under control back toward the starting bumpers without letting them bounce.'
    ],
    commonMistakes: [
      'Letting your dominant arm finish ahead of your weaker arm hides strength imbalances; press both handles at an identical pace.',
      'Shrugging your shoulders up into your ears at lockout fatigues your upper traps; keep your neck long.',
      'Thrusting your head forward off the backrest strains the cervical spine; keep your head resting naturally back.'
    ],
    safetyTips: [
      'Double-check equal plate weight on both sides before lifting.',
      'Keep your lower back planted against the pad instead of arching to lift heavier loads.',
      'Control the final repetition gently onto the mechanical stops before releasing the grips.'
    ],
    alternatives: ['seated-shoulder-press-machine', 'seated-dumbbell-shoulder-press', 'barbell-overhead-press'],
    beginnerTip: 'This machine gives you the balanced feel of dumbbells with the stability of a fixed track—great for learning overhead pressing.'
  },
  {
    id: 'lateral-raise-machine',
    name: 'Lateral Raise Machine',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['side_delts'],
    secondaryMuscles: ['traps'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Adjust the seat height so your shoulder joints align directly with the machine’s mechanical pivot points.',
      'Sit upright with your chest or back supported against the pad and position your outer elbows and forearms firmly against the lever pads.',
      'Relax your neck, depress your shoulder blades, and grip the handles lightly without death-gripping.',
      'Drive your elbows outward and upward smoothly until your upper arms reach parallel with the floor.',
      'Pause briefly at shoulder height, then lower the pads slowly under full control without letting the stack slam.'
    ],
    commonMistakes: [
      'Misaligning the seat so your shoulders sit way above or below the pivot axis makes the arm pads slide awkwardly; match shoulder height to the cam axis.',
      'Shrugging your traps to heave heavy pin settings takes tension off the side delts; drop the weight and keep shoulders pressed down.',
      'Leaning back and jerking your torso cheats the movement; keep your body completely anchored.'
    ],
    safetyTips: [
      'Use a smooth, controlled tempo—bouncing the pads off the bottom stops risks shoulder irritation.',
      'Keep a light grip on the handles so your forearms do not steal focus from your delts.',
      'Stop lifting right at shoulder height rather than hiking your elbows past parallel.'
    ],
    alternatives: ['dumbbell-lateral-raise', 'cable-lateral-raise', 'leaning-dumbbell-lateral-raise'],
    beginnerTip: 'Line up the pivot bolt on the machine with your shoulder joint, then think about pushing the pads out with your elbows.'
  },
  {
    id: 'reverse-pec-deck-machine',
    name: 'Reverse Pec Deck Rear Delt Fly',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['rear_delts'],
    secondaryMuscles: ['upper_back', 'traps'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 75,
    steps: [
      'Set the machine arms all the way back to the rear-delt starting position and adjust the seat so the handles sit at shoulder height.',
      'Sit facing the chest pad with your sternum resting comfortably against it and feet planted flat.',
      'Reach forward to grasp the neutral (vertical) or pronated (horizontal) handles with a soft, fixed bend in your elbows.',
      'Sweep your arms out wide and backward in a broad arc by driving from the backs of your shoulders until your arms line up with your torso.',
      'Pause briefly to feel the rear delts contract, then return the handles slowly forward without letting the weight stack touch down.'
    ],
    commonMistakes: [
      'Pulling the arms far behind your back and pinching your shoulder blades hard shifts focus to the rhomboids and mid-traps; stop flush with your torso.',
      'Leaning your chest away from the pad uses lower-back momentum; keep your sternum planted lightly on the support.',
      'Shrugging your shoulders up toward your ears activates the upper traps; keep shoulders depressed.'
    ],
    safetyTips: [
      'Use a light-to-moderate pin weight that lets you pause smoothly at the back of every rep.',
      'Avoid locking your elbows completely straight, which places stress on the elbow joints.',
      'Try the neutral grip (palms facing each other) for maximum rear-delt alignment.'
    ],
    alternatives: ['cable-rear-delt-fly', 'chest-supported-rear-delt-fly', 'face-pull'],
    beginnerTip: 'Think about pushing the handles out wide toward the walls instead of pulling them straight back behind you.'
  },
  {
    id: 'smith-machine-overhead-press',
    name: 'Smith Machine Overhead Press',
    category: 'machines',
    equipment: 'Smith Machine',
    primaryMuscles: ['front_delts', 'side_delts'],
    secondaryMuscles: ['triceps'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 120,
    steps: [
      'Place a bench set at an 80-to-85-degree upright angle inside the Smith machine so the bar travels cleanly right past your nose to your upper chest.',
      'Sit firmly against the backrest, grip the bar slightly wider than shoulder width, and stack your wrists directly under the bar.',
      'Press slightly upward and twist your wrists to unhook the bar from the safety pegs.',
      'Lower the bar under control down to chin-to-collarbone level while keeping your elbows positioned slightly forward of the rail.',
      'Drive the barbell smoothly straight back up to near lockout, and twist firmly to re-hook the bar when finished.'
    ],
    commonMistakes: [
      'Positioning the bench too far forward forces you to press behind your head or crane your neck; test the empty bar path first.',
      'Setting the bench flat at 90 degrees with poor alignment strains the lower back; use a slight 80-to-85-degree angle.',
      'Forgetting to set the lower safety stops removes built-in failure protection; place stops just below chin level.'
    ],
    safetyTips: [
      'Never press behind the neck on a fixed Smith rail unless you have exceptional shoulder mobility—stick to pressing in front of the face.',
      'Confirm both hooks catch cleanly before letting go of the barbell.',
      'Keep your core braced and feet planted firmly throughout every rep.'
    ],
    alternatives: ['barbell-overhead-press', 'seated-shoulder-press-machine', 'seated-dumbbell-shoulder-press'],
    beginnerTip: 'Always do two test reps with the empty bar to check that the rail clears your nose comfortably before loading plates.'
  },

  // =========================================================================
  // SHOULDERS — CABLES (6)
  // =========================================================================
  {
    id: 'cable-lateral-raise',
    name: 'Cable Lateral Raise',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['side_delts'],
    secondaryMuscles: ['traps'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Set a single cable pulley to roughly wrist-to-hip height (or the lowest slot) and attach a D-handle or wrist cuff.',
      'Stand sideways to the machine, reach across your body with your outside hand to grab the handle, and take one small step away to create tension.',
      'Keep your torso tall, brace your core, and maintain a slight soft bend in your working elbow.',
      'Sweep your arm smoothly out to the side and slightly forward until your upper arm reaches parallel with the floor.',
      'Lower the handle slowly back across your thigh under constant cable tension, then switch sides after your reps.'
    ],
    commonMistakes: [
      'Standing directly next to the pulley lets the stack bottom out early; step out slightly so tension stays active throughout the rep.',
      'Twisting your hips and torso to yank heavy cable loads removes side-delt isolation; stay tall and still.',
      'Hiking your shoulder blade upward at the top lets your upper traps dominate; keep your shoulder depressed.'
    ],
    safetyTips: [
      'Setting the pulley around thigh/wrist height aligns the cable cleanly with your side delt in the stretched position.',
      'Use a light pin weight—cables feel noticeably heavier than dumbbells because tension never drops off.',
      'Keep your wrist neutral and avoid bending it upward during the lift.'
    ],
    alternatives: ['behind-the-back-cable-lateral-raise', 'dumbbell-lateral-raise', 'lateral-raise-machine'],
    beginnerTip: 'Set the pulley around hip height instead of all the way on the floor—it lines up the tension smoothly from the very start.'
  },
  {
    id: 'behind-the-back-cable-lateral-raise',
    name: 'Behind-the-Back Cable Lateral Raise',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['side_delts'],
    secondaryMuscles: ['traps'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Set a single cable pulley to the lowest slot (or mid-thigh height) and attach a D-handle.',
      'Stand sideways to the tower and step slightly in front of the cable line so the cable runs cleanly behind your glutes into your outside hand.',
      'Hold the machine frame with your inside hand if desired, keep your chest proud, and establish a soft elbow bend.',
      'Raise your working arm outward to the side in a smooth arc until your hand reaches shoulder height.',
      'Control the descent slowly back behind your hip without letting the cable yank your arm across, then repeat on the other side.'
    ],
    commonMistakes: [
      'Leaning heavily forward or twisting your shoulders takes alignment off the side delt; stay square and upright.',
      'Letting the cable rub aggressively across your legs distracts from the lift; take a small half-step forward to clear your hips.',
      'Swinging the arm past shoulder height engages the upper traps; stop cleanly at parallel.'
    ],
    safetyTips: [
      'Start with the lightest plate on the stack until you feel how smoothly the behind-the-back angle loads the side delt.',
      'Keep your shoulder pressed down away from your ear throughout every rep.',
      'Step gently back toward the stack to rack the handle cleanly.'
    ],
    alternatives: ['cable-lateral-raise', 'leaning-dumbbell-lateral-raise', 'lateral-raise-machine'],
    beginnerTip: 'Running the cable behind your hips puts your side shoulder in a great line of pull—start super light and move slowly.'
  },
  {
    id: 'cable-front-raise',
    name: 'Cable Front Raise',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['front_delts'],
    secondaryMuscles: ['side_delts', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Attach a rope or straight bar to a low pulley set at the bottom of a cable tower.',
      'Face away from the machine, straddle the cable between your legs (for a rope) or stand just ahead of the pulley for a single-arm D-handle, and take a step forward.',
      'Brace your core, keep your chest upright, and maintain a slight soft bend in your elbows.',
      'Raise the attachment smoothly straight up in front of your body until your arms reach parallel to the floor at shoulder height.',
      'Pause briefly at shoulder level, then lower the attachment slowly back down under steady cable tension.'
    ],
    commonMistakes: [
      'Leaning backward as you lift the attachment strains the lower back and uses momentum; keep your abs locked tight.',
      'Lifting well above eye height loses direct front-delt leverage; stop cleanly at shoulder height.',
      'Standing too close to the pulley causes the cable to slacken at the bottom; step forward enough to keep constant tension.'
    ],
    safetyTips: [
      'Use a rope attachment so your wrists stay in a natural neutral thumbs-up position.',
      'Choose a light weight that lets you hold a crisp pause at the top of every repetition.',
      'Walk carefully back toward the stack when finishing rather than dropping the attachment.'
    ],
    alternatives: ['dumbbell-front-raise', 'plate-front-raise', 'landmine-shoulder-press'],
    beginnerTip: 'Using a rope attachment lets your thumbs point up naturally and gives steady tension from bottom to top.'
  },
  {
    id: 'face-pull',
    name: 'Cable Face Pull',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['rear_delts', 'upper_back'],
    secondaryMuscles: ['traps'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Set a cable pulley to upper-chest or forehead height and attach a long rope handle.',
      'Grab the rope with an overhand or thumbs-back neutral grip and step back until your arms are extended straight with light tension.',
      'Adopt a sturdy staggered stance, brace your core, and keep your chest upright.',
      'Pull the rope straight toward your forehead while pulling the rope ends apart, driving your elbows wide and externally rotating your wrists back.',
      'Hold the end position for one full second like a double-biceps pose, then extend your arms slowly back to the start.'
    ],
    commonMistakes: [
      'Loading too much weight forces you to lean way back and row with your lats instead of your rear delts and rotator cuffs; keep the load light.',
      'Letting your elbows drop below your wrists misses external shoulder rotation; finish with knuckles pointing backward behind your ears.',
      'Pulling toward your stomach turns the exercise into a seated row; aim cleanly for your forehead or nose.'
    ],
    safetyTips: [
      'A thumbs-back grip (holding the rope from underneath with thumbs pointing toward you) makes external rotation far easier.',
      'Avoid letting your lower back arch as you pull the rope toward your face.',
      'Perform face pulls smoothly with high reps (12 to 20) for optimal shoulder health and posture.'
    ],
    alternatives: ['band-pull-apart', 'cable-rear-delt-fly', 'reverse-pec-deck-machine'],
    beginnerTip: 'Finish every rep like you are flexing a double-biceps pose—your wrists should pull back just as far as your elbows.'
  },
  {
    id: 'cable-rear-delt-fly',
    name: 'Cross-Cable Rear Delt Fly',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['rear_delts'],
    secondaryMuscles: ['upper_back', 'traps'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 75,
    steps: [
      'Set both pulleys on a dual cable crossover to roughly shoulder or head height without handles (gripping the rubber cable balls directly) or with D-handles.',
      'Stand centered facing the machine and reach across to grip the left cable with your right hand and the right cable with your left hand.',
      'Step back into a stable stance with your arms crossed out in front of your chest and a slight bend in your elbows.',
      'Sweep both arms outward and slightly downward along the angle of the cables until your arms align straight out to your sides.',
      'Pause briefly to squeeze your rear delts, then control your hands slowly back to the crossed start position.'
    ],
    commonMistakes: [
      'Pulling your hands way behind your torso shifts the workload from rear delts onto your mid-back; stop when your arms line up with your shoulders.',
      'Shrugging your shoulders up during the sweep activates your upper traps; keep your shoulder blades pressed down.',
      'Bending and straightening your elbows turns the fly into a triceps kickback; keep elbow angle frozen.'
    ],
    safetyTips: [
      'Confirm both cable stacks are set to the exact same light weight before starting.',
      'Grabbing the rubber stopper balls directly removes handle slack and gives a cleaner line of pull.',
      'Keep your core tight so your torso does not lean backward during the sweep.'
    ],
    alternatives: ['single-arm-cable-rear-delt-fly', 'reverse-pec-deck-machine', 'face-pull'],
    beginnerTip: 'Remove the handles and hold the little rubber balls on the cables directly—it feels much cleaner and gives you full range of motion.'
  },
  {
    id: 'single-arm-cable-rear-delt-fly',
    name: 'Single-Arm Cable Rear Delt Fly',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['rear_delts'],
    secondaryMuscles: ['upper_back', 'obliques'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Set a single cable pulley to shoulder height and hold the cable ball directly or attach a D-handle.',
      'Stand sideways to the machine, reach across your chest with your outside arm to grip the cable, and brace your inside hand against the frame.',
      'Keep your torso tall, core braced, and maintain a soft, fixed bend in your working elbow.',
      'Sweep your arm outward in a wide horizontal arc away from the pulley until your arm lines up directly with your torso.',
      'Control the arm smoothly back across your chest under constant tension, then switch sides after finishing your reps.'
    ],
    commonMistakes: [
      'Rotating your chest open toward the working arm cheats the rear delt; keep your torso locked square and stationary.',
      'Pulling the arm far past your torso recruits mid-back muscles and loses peak rear-delt alignment; stop flush with your shoulder line.',
      'Using momentum out of the stretched position strains the shoulder; pause gently across your chest before each rep.'
    ],
    safetyTips: [
      'Start with your non-dominant arm first and match the exact rep count on your stronger arm.',
      'Keep your working shoulder depressed away from your ear throughout the full sweep.',
      'Use light pin settings so every rep stays strictly isolated in the back of the shoulder.'
    ],
    alternatives: ['cable-rear-delt-fly', 'reverse-pec-deck-machine', 'chest-supported-rear-delt-fly'],
    beginnerTip: 'Hold onto the metal tower frame with your free hand—it locks your torso completely still so your rear shoulder does all the work.'
  },

  // =========================================================================
  // SHOULDERS — BODYWEIGHT (3)
  // =========================================================================
  {
    id: 'pike-push-up',
    name: 'Pike Push-Up',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['front_delts', 'side_delts'],
    secondaryMuscles: ['triceps', 'chest', 'abs'],
    trackingType: 'bodyweight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Start in a high plank position and walk your feet forward while lifting your hips high into an inverted V shape.',
      'Place your hands shoulder-width apart with fingers spread wide and keep a slight bend in your knees if your hamstrings are tight.',
      'Shift your weight forward onto your hands and bend your elbows back at a 45-degree angle to lower the top of your head toward a spot slightly in front of your fingertips.',
      'Pause briefly just above the floor so your head and hands form a sturdy triangle.',
      'Press forcefully down into the floor to push your body back up and slightly backward into the inverted pike position.'
    ],
    commonMistakes: [
      'Lowering your head straight between your hands flares the elbows wide and reduces shoulder leverage; aim your head forward ahead of your fingertips.',
      'Letting your hips drop down turns the movement into a regular push-up; keep your hips stacked high throughout.',
      'Crashing your head into the floor risks neck injury; lower under strict control or place a folded mat under your target spot.'
    ],
    safetyTips: [
      'Warm up your wrists thoroughly before bearing vertical body weight.',
      'Stop the set while you still have clean control over the lowering phase so you never collapse onto your head.',
      'Keep your core braced and avoid arching your lower back.'
    ],
    alternatives: ['decline-push-up', 'wall-handstand-hold', 'standing-dumbbell-overhead-press'],
    beginnerTip: 'Aim the top of your head slightly ahead of your hands so your head and palms make a triangle on the floor.'
  },
  {
    id: 'wall-handstand-hold',
    name: 'Wall Handstand Hold',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['front_delts', 'side_delts'],
    secondaryMuscles: ['traps', 'triceps', 'abs'],
    trackingType: 'time',
    difficulty: 'advanced',
    defaultRestSeconds: 120,
    steps: [
      'Start in a push-up position with your feet pressed against the base of a sturdy, clear wall.',
      'Walk your feet steadily up the wall while walking your hands backward toward the wall until your body reaches a comfortable inverted angle.',
      'Spread your fingers wide, grip the floor actively, and push tall through your shoulders so your ears stay nestled between your arms.',
      'Squeeze your glutes, tuck your ribs down, and brace your abs to hold a straight, hollow body line for your target duration.',
      'Before reaching total fatigue, walk your hands forward and step your feet smoothly back down the wall to exit safely.'
    ],
    commonMistakes: [
      'Letting the lower back arch heavily into a banana shape stresses the spine; squeeze your abs and glutes into a straight hollow line.',
      'Sagging down into your shoulder joints fatigues you quickly; actively push the floor away tall through your shoulders.',
      'Staying upside down until complete arm failure causes an unsafe collapse; walk down with several seconds left in reserve.'
    ],
    safetyTips: [
      'Always practice chest-to-wall walk-ups first because they teach cleaner posture and allow a controlled walk-down exit.',
      'Ensure the floor area around you is completely clear of furniture, dumbbells, or hard objects.',
      'Warm up your wrists and shoulders thoroughly, and stop immediately if you feel dizziness or wrist pain.'
    ],
    alternatives: ['pike-push-up', 'barbell-overhead-press', 'standing-dumbbell-overhead-press'],
    beginnerTip: 'You do not need to get all the way vertical on day one—walk your feet just halfway up the wall and build steady 15-second holds.'
  },
  {
    id: 'band-pull-apart',
    name: 'Resistance Band Pull-Apart',
    category: 'bodyweight',
    equipment: 'Resistance Band',
    primaryMuscles: ['rear_delts', 'upper_back'],
    secondaryMuscles: ['traps'],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 45,
    steps: [
      'Stand tall with feet hip-width apart holding a light resistance band straight out in front of your chest at shoulder height, palms facing down or up.',
      'Space your hands roughly shoulder-width apart so there is slight tension on the band before you even begin.',
      'Depress your shoulder blades, keep your elbows nearly straight with a soft bend, and brace your core.',
      'Pull the band apart horizontally by sweeping your arms out wide to the sides until the band lightly touches your mid-chest.',
      'Squeeze your rear delts and upper back for a brief beat, then return your hands slowly forward without letting the band snap slack.'
    ],
    commonMistakes: [
      'Shrugging the shoulders up toward the ears recruits the upper traps instead of the rear delts; keep shoulders pressed down.',
      'Arching your lower back to force the band to your chest cheats the range of motion; keep your ribs stacked over your hips.',
      'Letting the band snap your arms back together loses the entire eccentric benefit; return slowly under tension.'
    ],
    safetyTips: [
      'Inspect the resistance band for nicks, cracks, or weak spots before pulling it toward your face and chest.',
      'Adjust difficulty easily by sliding your hands closer together for more tension or farther apart for less.',
      'Try an underhand (palms-up) grip if you want extra external shoulder rotation for warm-ups.'
    ],
    alternatives: ['face-pull', 'cable-rear-delt-fly', 'reverse-pec-deck-machine'],
    beginnerTip: 'These are fantastic before any bench or shoulder workout—use a light band and focus on smooth, burn-inducing reps.'
  }
];

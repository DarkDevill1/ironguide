export const LEGS_GLUTES_EXERCISES = [
  // =========================================================================
  // QUADS & COMPOUND FREE WEIGHTS (18)
  // =========================================================================
  {
    id: 'barbell-back-squat',
    name: 'Barbell Back Squat',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['hamstrings', 'adductors', 'lower_back', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 180,
    steps: [
      'Set the barbell in a power rack at mid-chest height and wedge your upper back under the bar so it rests securely across your traps or rear delts.',
      'Grip the bar tightly, pull your shoulder blades together, unrack by standing tall, and take two deliberate steps back with feet roughly shoulder-width apart and toes turned slightly out.',
      'Take a deep belly breath into your core, brace hard, and break simultaneously at the hips and knees to descend in a controlled path.',
      'Lower until your hip crease drops at or slightly below the top of your knees while keeping your whole foot planted and knees tracking over your toes.',
      'Drive evenly through the middle of both feet to stand back up, exhaling near the top as you lock out hips and knees.'
    ],
    commonMistakes: [
      'Letting the knees cave inward on the ascent (valgus collapse) stresses the knee joint; actively push your knees out over your middle toes.',
      'Rising hips faster than the chest turns the lift into a good morning and strains the lower back; drive your upper back upward into the bar out of the bottom.',
      'Heels lifting off the floor shifts load poorly and reduces stability; work on ankle mobility or elevate heels slightly with lifting shoes.'
    ],
    safetyTips: [
      'Always set rack safety pins or straps just below your lowest comfortable squat depth before loading heavy weight.',
      'Use a consistent Valsalva brace on each rep rather than inhaling mid-descent to keep the spine rigid.',
      'Never rack the bar by walking backward; always walk forward firmly into both uprights before lowering.'
    ],
    alternatives: ['barbell-front-squat', 'hack-squat-machine', 'goblet-squat'],
    beginnerTip: 'Start with an empty barbell and practice hitting consistent depth with a slow, controlled descent before adding plates.'
  },
  {
    id: 'barbell-front-squat',
    name: 'Barbell Front Squat',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['quads'],
    secondaryMuscles: ['glutes', 'upper_back', 'abs', 'adductors'],
    trackingType: 'weight_reps',
    difficulty: 'advanced',
    defaultRestSeconds: 150,
    steps: [
      'Set the bar at upper-chest height and step under it so it rests on the meaty shelf of your front delts just in front of your throat.',
      'Secure the bar using either a clean grip with fingertips under the bar and elbows driven high, or a cross-arm grip with arms stacked parallel to the floor.',
      'Brace your core, unrack the bar, step back to a shoulder-width stance with toes angled slightly outward, and keep your elbows elevated.',
      'Descend straight down between your hips while maintaining an upright torso until your thighs drop past parallel.',
      'Drive smoothly through your midfoot while keeping your elbows pointed up so the bar never rolls forward off your shoulders.'
    ],
    commonMistakes: [
      'Dropping the elbows during the descent causes the upper back to round and the bar to slide forward; cue elbows up toward the ceiling throughout the rep.',
      'Holding the bar tightly in the palms with a clean grip wrenches the wrists; let the bar rest on your shoulders with only two to three fingers stabilizing it.',
      'Cutting depth short due to tight ankles limits quad recruitment; use Olympic lifting shoes or small heel plates if needed.'
    ],
    safetyTips: [
      'Set power rack safety arms at bottom depth and practice bailing forward safely with a light bar before going heavy.',
      'Avoid resting the bar directly against the collarbone or windpipe; protract your shoulders slightly to create a muscular shelf.',
      'Keep your breathing shallow and braced at the top so the bar does not press uncomfortably into your throat.'
    ],
    alternatives: ['goblet-squat', 'kettlebell-front-rack-squat', 'barbell-back-squat'],
    beginnerTip: 'If wrist flexibility limits the clean grip, use the cross-arm grip or loop lifting straps around the bar to hold with neutral wrists.'
  },
  {
    id: 'goblet-squat',
    name: 'Goblet Squat',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['adductors', 'abs', 'upper_back'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Hold one end of a dumbbell vertically against your upper chest by cupping the top head with both palms and tucking your elbows downward.',
      'Stand with feet slightly wider than shoulder-width and toes turned out 15 to 30 degrees.',
      'Inhale, brace your midsection, and sit your hips down between your knees while keeping your chest tall and the dumbbell pinned to your sternum.',
      'Descend until your elbows lightly brush the inside of your knees and your thighs are at least parallel to the floor.',
      'Press through your full foot to stand up tall, squeezing your glutes gently at lockout without hyperextending your lower back.'
    ],
    commonMistakes: [
      'Holding the dumbbell away from the chest fatigues the arms and rounds the upper back; keep the weight glued to your chest.',
      'Pushing the knees far forward while heels pop up reduces glute drive; keep weight balanced over the middle of each foot.',
      'Collapsing the chest forward at the bottom turns it into a hip hinge; use the front counterweight to stay upright.'
    ],
    safetyTips: [
      'Hoist heavy dumbbells from a bench or your thigh rather than rounding your spine to yank them off the floor.',
      'Keep your wrists neutral under the dumbbell head to avoid wrist discomfort on high-rep sets.',
      'Stop your descent just before your lower back begins to tuck sharply under (excessive butt wink).'
    ],
    alternatives: ['kettlebell-front-rack-squat', 'barbell-front-squat', 'bodyweight-squat'],
    beginnerTip: 'The front-loaded dumbbell naturally counterbalances your torso, making this the easiest weighted squat for learning deep, upright form.'
  },
  {
    id: 'dumbbell-squat',
    name: 'Dumbbell Squat',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['hamstrings', 'forearms', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Hold a pair of dumbbells at your sides with palms facing inward and shoulders packed down and back.',
      'Stand with feet hip- to shoulder-width apart and toes pointing slightly outward so the weights clear the outside of your thighs.',
      'Brace your core and hinge slightly at the hips as you bend your knees, lowering the dumbbells straight down alongside your legs.',
      'Squat until your thighs reach parallel to the floor while keeping your torso strong and preventing the weights from swinging.',
      'Drive firmly through both feet to return to a tall standing position while keeping your arms completely straight.'
    ],
    commonMistakes: [
      'Letting the dumbbells drift forward in front of the shins pulls the torso down and strains the lower back; keep them tracking beside your ankles.',
      'Shrugging the shoulders up toward the ears creates unnecessary neck tension; depress your shoulder blades throughout the set.',
      'Taking too wide a stance forces the dumbbells to bang into the thighs; keep your stance slightly narrower than a barbell squat.'
    ],
    safetyTips: [
      'Use lifting straps on heavier sets if grip fatigue causes your form to break down before your legs are challenged.',
      'Pick up and set down the dumbbells by squatting with a neutral spine rather than bending over with straight legs.',
      'Keep your gaze neutral a few feet ahead on the floor to maintain healthy cervical alignment.'
    ],
    alternatives: ['goblet-squat', 'trap-bar-deadlift', 'barbell-back-squat'],
    beginnerTip: 'Think of holding heavy suitcases straight down at your sides—let your arms act like hooks while your legs do all the lifting.'
  },
  {
    id: 'trap-bar-deadlift',
    name: 'Trap Bar Deadlift',
    category: 'free_weights',
    equipment: 'Trap Bar',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['hamstrings', 'lower_back', 'traps', 'forearms'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 150,
    steps: [
      'Step into the center of the hex bar with feet hip-width apart and align your mid-foot directly in line with the center of the handles.',
      'Hinge at the hips and bend your knees to grip the center of both handles tightly with arms straight and lats engaged.',
      'Pull the slack out of the bar until you feel tension through your legs and back, keeping your chest proud and spine completely neutral.',
      'Push the floor away with your legs to lift the bar straight up, smoothly extending knees and hips together to a tall lockout.',
      'Reverse the motion with control by hinging at the hips first and then bending the knees once the hands pass thigh level until plates touch down.'
    ],
    commonMistakes: [
      'Gripping too far forward or backward on the handles makes the bar tilt mid-lift; center your hands dead-even on the knurling.',
      'Jerking the bar off the floor without pulling slack first rounds the lower back; build full-body tension before the plates leave the ground.',
      'Hyperextending the lower back at lockout compresses the lumbar spine; stand straight up and squeeze your glutes instead.'
    ],
    safetyTips: [
      'Use the elevated high handles if hip or ankle mobility limits your ability to keep a flat back on the low handles.',
      'Reset your brace and posture briefly between reps rather than aggressively bouncing plates off the floor.',
      'Wear flat, non-compressible shoes to maintain solid foot pressure and bar balance.'
    ],
    alternatives: ['barbell-back-squat', 'sumo-deadlift', 'dumbbell-squat'],
    beginnerTip: 'Start with the high handles facing up—the centered load makes this the most joint-friendly heavy deadlift variation you can learn.'
  },
  {
    id: 'zercher-squat',
    name: 'Zercher Squat',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['abs', 'upper_back', 'biceps', 'adductors'],
    trackingType: 'weight_reps',
    difficulty: 'advanced',
    defaultRestSeconds: 150,
    steps: [
      'Set a barbell in a power rack around waist to lower-chest height and slide the bar snugly into the crooks of both elbows.',
      'Clasp your hands together or make tight fists in front of your chest, pulling the bar firmly into your torso and bracing your core.',
      'Stand up to unrack the bar, step back into a shoulder-width stance with toes turned slightly out, and stack your ribcage over your pelvis.',
      'Descend under control by sitting straight down between your thighs until your elbows come close to or between your knees.',
      'Drive upward powerfully through your full foot while keeping your upper back locked tight so the bar stays high against your torso.'
    ],
    commonMistakes: [
      'Allowing the elbows to drift downward away from the ribs rounds the thoracic spine; hug the bar tight against your sternum.',
      'Taking a very narrow stance causes the elbows to collide with the thighs early, cutting depth short; open your stance slightly and push knees out.',
      'Rushing the bottom transition causes the torso to collapse forward; control the eccentric all the way into the hole.'
    ],
    safetyTips: [
      'Wear a thick long-sleeve shirt or wrap a bar pad or folded towel around the center of the bar to protect your elbow creases.',
      'Avoid straining your biceps by keeping the bar nestled deep in the elbow bend rather than out on the forearms.',
      'Set rack safeties at mid-thigh height so you can safely lower the bar if you lose balance.'
    ],
    alternatives: ['barbell-front-squat', 'goblet-squat', 'kettlebell-front-rack-squat'],
    beginnerTip: 'Wrap a sweatshirt or squat pad around the bar for your first few sessions so elbow pressure never distracts you from squat mechanics.'
  },
  {
    id: 'box-squat',
    name: 'Box Squat',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['glutes', 'quads'],
    secondaryMuscles: ['hamstrings', 'adductors', 'lower_back', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 150,
    steps: [
      'Place a sturdy plyo box or weight bench behind you inside a power rack so sitting on it puts your thighs roughly parallel to the floor.',
      'Unrack the barbell across your upper back, step back until your calves are a couple of inches in front of the box, and adopt a slightly wider-than-shoulder stance.',
      'Brace your core hard and sit your hips back with control, keeping your shins nearly vertical until you touch down softly onto the box.',
      'Pause briefly on the box while keeping full tension in your core, upper back, and glutes—do not relax or collapse your posture.',
      'Explode smoothly upward off the box by driving your hips forward and pushing your feet through the floor to lockout.'
    ],
    commonMistakes: [
      'Plopping or crashing onto the box jars the lumbar spine under heavy load; lower the last three inches with maximum control.',
      'Rocking backward to build momentum off the box defeats the pause and shifts tension off the legs; stay still and drive straight up.',
      'Using a box that is far too tall turns the movement into a partial quarter-squat; check side depth before loading up.'
    ],
    safetyTips: [
      'Verify the box cannot tip or slide on the gym floor before unracking weight.',
      'Always set rack safety pins just below the bar height when seated on the box.',
      'Maintain spinal bracing during the pause—never let your lower back round when seated.'
    ],
    alternatives: ['barbell-back-squat', 'pause-squat', 'goblet-squat'],
    beginnerTip: 'Treat the box as a depth gauge you kiss gently rather than a chair you relax onto.'
  },
  {
    id: 'pause-squat',
    name: 'Pause Squat',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['hamstrings', 'adductors', 'lower_back', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 180,
    steps: [
      'Unrack a barbell across your upper back in a power rack and step into your normal back squat stance with toes turned slightly outward.',
      'Inhale deeply into your belly, brace your abs and lats, and descend smoothly with full control to below-parallel depth.',
      'Come to a dead stop at the bottom of the squat and hold completely motionless for a strict two- to three-second count without letting muscles go slack.',
      'Keep your torso rigid, knees pushed out, and weight centered evenly across both feet throughout the entire pause.',
      'Drive powerfully straight out of the hole without bouncing, exhaling as you pass the sticking point and lock out at the top.'
    ],
    commonMistakes: [
      'Rushing the count to a half-second bounce removes the stretch-reflex elimination benefit; count a slow one-thousand-one, one-thousand-two.',
      'Relaxing into the joints at the bottom causes lumbar rounding and makes recovery harder; stay actively braced the entire pause.',
      'Dipping down an extra inch right before standing sneaks in a rebound; initiate the ascent strictly upward from a dead stop.'
    ],
    safetyTips: [
      'Load 10 to 20 percent lighter than your regular back squat until you know how much fatigue the bottom pause creates.',
      'Position safety bars cleanly right below your paused bar height.',
      'Hold your breath steadily through the pause and early ascent so intra-abdominal pressure never drops.'
    ],
    alternatives: ['barbell-back-squat', 'box-squat', 'barbell-front-squat'],
    beginnerTip: 'Drop the weight significantly from your normal squat and focus on owning a rock-solid, motionless two-second pause at the bottom.'
  },
  {
    id: 'bulgarian-split-squat',
    name: 'Bulgarian Split Squat',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['hamstrings', 'adductors', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Hold a dumbbell in each hand and stand about two to three feet in front of a weight bench or roller pad facing away from it.',
      'Reach one foot back and rest the top of your laces or toes lightly on the bench while keeping your front foot planted firmly on the floor.',
      'Brace your core, lean your torso very slightly forward if targeting glutes (or stay tall for quads), and bend your front knee to lower straight down.',
      'Descend until your back knee hovers an inch or two above the floor and your front thigh is parallel or slightly lower.',
      'Drive forcefully through your entire front foot to stand back up, completing all reps on one side before switching legs.'
    ],
    commonMistakes: [
      'Standing too close to the bench jams the front knee forward and lifts the front heel; hop forward a few inches so your shin angle is comfortable.',
      'Pushing heavily off the back foot steals work from the working leg; treat the rear foot purely as a kickstand for balance.',
      'Setting feet on a tightrope in one straight line causes wobbling; keep feet hip-width apart laterally for stability.'
    ],
    safetyTips: [
      'Use a bench height around knee level or slightly lower—too high a bench over-stretches the hip flexor and arches the lower back.',
      'Start with your weaker leg first and match reps on the stronger side to fix imbalances.',
      'If balance limits your leg effort, hold one dumbbell in the opposite hand and lightly steady your free hand on a rack upright.'
    ],
    alternatives: ['smith-machine-split-squat', 'dumbbell-reverse-lunge', 'dumbbell-step-up'],
    beginnerTip: 'Find your exact foot spacing by sitting on the bench, extending one leg straight out, planting that heel, and standing up from that spot.'
  },
  {
    id: 'dumbbell-walking-lunge',
    name: 'Dumbbell Walking Lunge',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['hamstrings', 'adductors', 'calves', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Hold a dumbbell in each hand at your sides with shoulders set back and stand tall at the start of an open floor lane.',
      'Take a controlled medium-to-long stride forward with your right leg, landing smoothly heel-to-whole-foot.',
      'Lower your hips straight down until both knees bend to roughly 90 degrees and your back knee lightly hovers above the floor.',
      'Drive forcefully through your front foot to bring your back leg forward directly into the next stride (or pause briefly feet-together for balance).',
      'Continue alternating legs smoothly for the prescribed number of steps per side while keeping your torso braced.'
    ],
    commonMistakes: [
      'Stepping onto a narrow line directly in front of the rear foot ruins side-to-side balance; stride along two parallel train tracks hip-width apart.',
      'Slamming the trailing knee hard into the floor risks patellar bruising; control the descent and stop just shy of impact.',
      'Allowing the front knee to collapse inward stresses the knee; actively track the knee over your middle toes on every step.'
    ],
    safetyTips: [
      'Clear your walking lane of stray plates, benches, and gym bags before beginning the set.',
      'Keep your eyes focused ahead at eye level rather than staring down at your feet to stay balanced.',
      'Use lifting straps if grip gives out early during long high-rep lunge sets.'
    ],
    alternatives: ['dumbbell-reverse-lunge', 'dumbbell-forward-lunge', 'bulgarian-split-squat'],
    beginnerTip: 'Pause for a half-second with both feet together between each step until your balance feels effortless.'
  },
  {
    id: 'barbell-reverse-lunge',
    name: 'Barbell Reverse Lunge',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['glutes', 'quads'],
    secondaryMuscles: ['hamstrings', 'adductors', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 120,
    steps: [
      'Unrack a barbell across your upper back inside a power rack and step back into an athletic hip-width stance.',
      'Brace your core tightly, keep your front foot rooted to the floor, and take a controlled step backward with one leg onto the ball of your rear foot.',
      'Lower your hips straight down until your back knee hovers just above the floor and your front thigh is parallel to the ground.',
      'Maintain a vertical or slightly forward-hinged torso while keeping the majority of your weight loaded over your front leg.',
      'Push powerfully through your front heel and midfoot to pull your rear leg back to the starting stance, then repeat or alternate.'
    ],
    commonMistakes: [
      'Stepping too short behind you crowds the knees and forces the front heel to lift; step back far enough to create near 90-degree angles.',
      'Pushing off the rear foot aggressively turns the ascent into a hop instead of loading the front glute and quad.',
      'Letting the torso wobble sideways under the bar indicates weak bracing; tighten your lats and abs before every step.'
    ],
    safetyTips: [
      'Set rack safety bars below lunging depth so you can bail safely if you lose footing.',
      'Master dumbbell reverse lunges before loading a barbell across your back.',
      'Keep movements deliberate rather than rushing backward, which can cause a misstep.'
    ],
    alternatives: ['dumbbell-reverse-lunge', 'bulgarian-split-squat', 'smith-machine-split-squat'],
    beginnerTip: 'Stepping backward is gentler on sensitive knees than stepping forward because your front shin stays much more vertical.'
  },
  {
    id: 'dumbbell-reverse-lunge',
    name: 'Dumbbell Reverse Lunge',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['glutes', 'quads'],
    secondaryMuscles: ['hamstrings', 'adductors', 'forearms'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Stand tall holding a pair of dumbbells at your sides with palms facing your thighs and feet hip-width apart.',
      'Shift your weight onto your working front leg and take a smooth, controlled step backward onto the ball of your opposite foot.',
      'Drop your back knee steadily toward the floor while maintaining a slight forward torso lean over your front hip.',
      'Stop just before your rear knee touches the ground with your front thigh roughly parallel to the floor.',
      'Drive through your entire front foot to return cleanly to the starting standing position without dragging your back foot.'
    ],
    commonMistakes: [
      'Swinging the dumbbells forward and backward throws off your center of gravity; keep arms vertical and steady.',
      'Over-arching the lower back to force an upright torso strains the lumbar spine; allow a subtle 10-degree forward lean.',
      'Letting the front knee cave inward during the drive up weakens glute recruitment; keep the knee aligned with your second toe.'
    ],
    safetyTips: [
      'Complete all reps on one leg before switching if alternating throws off your rhythm and foot placement.',
      'Place a thin foam mat under your rear knee landing zone if training on hard concrete or turf.',
      'Keep your chin tucked and neck neutral throughout the set.'
    ],
    alternatives: ['bulgarian-split-squat', 'dumbbell-walking-lunge', 'barbell-reverse-lunge'],
    beginnerTip: 'Focus on keeping 80% of your bodyweight on your stationary front leg—your back leg is just there for stability.'
  },
  {
    id: 'dumbbell-forward-lunge',
    name: 'Dumbbell Forward Lunge',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['hamstrings', 'adductors', 'calves'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Stand tall with feet hip-width apart holding a dumbbell in each hand at your sides.',
      'Step forward with one leg into a controlled stride, planting your heel first and rolling smoothly onto the full foot.',
      'Absorb the deceleration by bending both knees until your back knee hovers just off the floor and your front thigh is parallel to the ground.',
      'Keep your chest tall, shoulders stacked over your hips, and front knee tracking cleanly over your toes.',
      'Drive explosively back off your front foot in one smooth push to return to the standing starting position.'
    ],
    commonMistakes: [
      'Taking tiny steps jams the front knee forward past stability and lifts the heel; take a generous stride length.',
      'Stuttering back in two or three choppy mini-steps shows the weight is too heavy; drop weight so you can push back in one crisp drive.',
      'Collapsing the torso onto the front thigh unloads the quads; brace your abs firmly on impact.'
    ],
    safetyTips: [
      'If anterior knee discomfort flares up during forward deceleration, switch temporarily to reverse lunges.',
      'Maintain hip-width spacing between your feet as you step forward to avoid losing balance.',
      'Control the landing quietly rather than stomping hard into the floor.'
    ],
    alternatives: ['dumbbell-reverse-lunge', 'dumbbell-walking-lunge', 'bodyweight-lunge'],
    beginnerTip: 'Start light so you can decelerate smoothly and push straight back to standing in one crisp motion.'
  },
  {
    id: 'dumbbell-step-up',
    name: 'Dumbbell Step-Up',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['hamstrings', 'calves', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Place a sturdy plyometric box or flat bench in front of you at roughly knee height and hold a dumbbell in each hand at your sides.',
      'Plant your entire working foot flat on top of the box so your heel does not hang off the back edge.',
      'Lean your torso slightly forward over your front shin to shift your center of mass directly over the working foot.',
      'Drive strictly through that top leg to stand all the way up on the box, bringing your trailing foot up lightly beside it without bouncing off the floor.',
      'Lower yourself back down with a slow two- to three-second controlled descent until your trailing foot touches down gently.'
    ],
    commonMistakes: [
      'Springing off the bottom calf turns the step-up into a momentum jump; flex your bottom toes upward (dorsiflex) so you cannot push off them.',
      'Dropping quickly off the box wastes the eccentric phase and jars the knee; control the lowering phase all the way to the floor.',
      'Choosing a box so tall that your hip hikes sideways stresses the lower back; pick a box where your thigh starts parallel or slightly higher.'
    ],
    safetyTips: [
      'Verify the box or bench is stable and will not tip forward when you plant your foot near the front edge.',
      'Keep your working knee aligned directly over your toes rather than collapsing inward as you press up.',
      'Complete all repetitions on one leg before switching to maintain focus and continuous tension.'
    ],
    alternatives: ['bulgarian-split-squat', 'dumbbell-reverse-lunge', 'single-leg-press'],
    beginnerTip: 'Keep your bottom-foot toes pulled up toward your shin so you physically cannot cheat by pushing off the ground.'
  },
  {
    id: 'lateral-lunge-dumbbell',
    name: 'Dumbbell Lateral Lunge',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['quads', 'adductors'],
    secondaryMuscles: ['glutes', 'hamstrings', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Stand tall holding a pair of dumbbells at your sides (or one dumbbell goblet-style at your chest) with feet together and toes pointing straight ahead.',
      'Take a wide step directly out to your right side while keeping both feet pointing forward and your trailing left leg completely straight.',
      'Push your hips straight back as you bend your right knee, framing the right leg with the dumbbells and sitting deep into the right hip.',
      'Pause briefly at the bottom while feeling a strong stretch along your straight inner thigh and firm loading in your right glute and quad.',
      'Drive powerfully off your outside right foot to return smoothly back to the tall center stance, then repeat or alternate sides.'
    ],
    commonMistakes: [
      'Shifting the knee far sideways without sitting the hips back overloads the knee joint; hinge the hips backward as if aiming for a chair behind you.',
      'Letting the trailing foot roll off the floor reduces the adductor stretch; keep the outside edge of the straight-leg foot anchored.',
      'Rounding the upper back to reach the dumbbells toward the floor strains the spine; keep your chest proud and neutral.'
    ],
    safetyTips: [
      'Warm up your inner thighs with bodyweight side lunges before holding heavy weights.',
      'Make sure your floor surface provides good traction so your planted foot cannot slip outward.',
      'Hold a single dumbbell at your chest in goblet position if two dumbbells get in the way of your leg.'
    ],
    alternatives: ['cossack-squat', 'curtsy-lunge', 'hip-adduction-machine'],
    beginnerTip: 'Think of sitting your hips back toward a corner chair behind your stepping leg while keeping your other leg straight like a kickstand.'
  },
  {
    id: 'curtsy-lunge',
    name: 'Dumbbell Curtsy Lunge',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['glutes', 'quads'],
    secondaryMuscles: ['abductors', 'adductors', 'hamstrings'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Stand tall holding a pair of dumbbells at your sides (or one dumbbell at your chest) with feet hip-width apart.',
      'Keep your front foot planted squarely and step your opposite leg diagonally behind and slightly across the midline of your body.',
      'Lower your hips smoothly by bending both knees until your back knee hovers just above the floor while keeping your hips and shoulders facing forward.',
      'Feel a deep stretch across the outer glute of your front leg while keeping your front knee tracking cleanly over your front toes.',
      'Drive through the heel and midfoot of your front leg to step back to the tall starting position.'
    ],
    commonMistakes: [
      'Crossing the rear foot way too far behind twists the front knee dangerously; step only slightly past the midline of your front heel.',
      'Letting the pelvis twist open sideways removes the glute medius stretch; keep both hip bones pointing straight ahead like headlights.',
      'Allowing the front knee to dive inward under load strains the knee ligaments; resist inward collapse actively.'
    ],
    safetyTips: [
      'Skip or reduce crossover angle if you feel any pinching on the inside or outside of your front knee.',
      'Start with bodyweight to dial in a comfortable diagonal stride length before grabbing dumbbells.',
      'Move with a slow, deliberate tempo rather than rushing transitions.'
    ],
    alternatives: ['dumbbell-reverse-lunge', 'bulgarian-split-squat', 'cable-hip-abduction'],
    beginnerTip: 'Only cross your back foot slightly past your front heel—just enough to feel your outer front glute stretch without twisting your knee.'
  },
  {
    id: 'cossack-squat',
    name: 'Cossack Squat',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['quads', 'adductors'],
    secondaryMuscles: ['glutes', 'hamstrings', 'calves'],
    trackingType: 'bodyweight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Stand in a very wide straddle stance—roughly twice shoulder-width—with toes angled slightly outward and arms extended forward for counterbalance.',
      'Shift your weight completely onto your right leg while keeping your left leg locked straight.',
      'Bend your right knee and sink your hips as deep as your mobility allows while letting your straight left foot pivot upward onto the heel with toes pointing to the ceiling.',
      'Keep your working right heel flat on the floor and your chest as upright as possible at the bottom of the squat.',
      'Drive through your right foot to push back up to center, then repeat cleanly on the opposite side.'
    ],
    commonMistakes: [
      'Popping the working heel off the floor reduces stability and ankle mobility work; only descend as deep as you can while keeping the whole foot planted.',
      'Collapsing the chest all the way onto the thigh rounds the spine; hold a light counterweight or hold a rack post to stay tall.',
      'Bouncing aggressively into the bottom stretches tight adductors too fast; ease into full depth over several reps.'
    ],
    safetyTips: [
      'Hold onto a power rack upright or TRX strap for support while building groin and ankle mobility.',
      'Avoid forcing knee flexion through sharp pain; stop above parallel until hips and ankles open up.',
      'Keep your straight leg knee active rather than hyperextending it passively.'
    ],
    alternatives: ['lateral-lunge-dumbbell', 'goblet-squat', 'bodyweight-squat'],
    beginnerTip: 'Holding a light 5 to 10 lb plate straight out in front of you acts as a magic counterbalance that actually makes this easier.'
  },
  {
    id: 'kettlebell-front-rack-squat',
    name: 'Kettlebell Front Rack Squat',
    category: 'free_weights',
    equipment: 'Kettlebell',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['abs', 'upper_back', 'adductors'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 120,
    steps: [
      'Clean two matched kettlebells (or a single kettlebell for an offset challenge) into the front rack position so the bells rest comfortably in the pockets between your forearms and upper arms.',
      'Keep your wrists completely straight, fists near your collarbone, and elbows tucked downward and slightly forward against your ribs.',
      'Set your feet shoulder-width apart with toes turned slightly outward, inhale deeply, and brace your core.',
      'Squat smoothly down between your hips while maintaining an upright torso until your thighs drop to parallel or slightly below.',
      'Drive evenly through both feet to stand tall without letting the kettlebells pull your elbows down or your back into flexion.'
    ],
    commonMistakes: [
      'Letting the wrists bend backward under the bell handle strains the wrist joint; punch your knuckles straight up toward your chin.',
      'Flaring the elbows wide lets the kettlebells slide off the forearms; keep elbows pinned close to the ribcage.',
      'Leaning backward at the top to rest the bells on your belly over-arches the lower back; stay stacked and braced.'
    ],
    safetyTips: [
      'Practice cleaning kettlebells smoothly to the rack position without banging your forearms before doing heavy squats.',
      'If using a single kettlebell, switch arms between sets so both sides of your core work evenly.',
      'Set kettlebells down with a flat back when fatigued instead of dropping them from chest height.'
    ],
    alternatives: ['goblet-squat', 'barbell-front-squat', 'zercher-squat'],
    beginnerTip: 'Keep your knuckles under your chin and wrists straight like you are about to throw a punch—never let the handle bend your wrist back.'
  },

  // =========================================================================
  // HAMSTRINGS & GLUTES FREE WEIGHTS (14)
  // =========================================================================
  {
    id: 'romanian-deadlift-barbell',
    name: 'Barbell Romanian Deadlift',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['hamstrings', 'glutes'],
    secondaryMuscles: ['lower_back', 'upper_back', 'forearms'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 150,
    steps: [
      'Unrack a barbell from hip-height pins (or deadlift it cleanly to standing) using an overhand shoulder-width grip with feet hip-width apart.',
      'Engage your lats by imagining squeezing oranges in your armpits and unlock your knees into a soft 15-degree bend that stays fixed throughout the set.',
      'Brace your core and push your hips straight backward toward the wall behind you while sliding the bar straight down along your thighs and shins.',
      'Stop lowering the moment your hips can no longer travel backward—typically mid-shin—when you feel a deep, taut stretch across your hamstrings.',
      'Drive your hips forward powerfully by squeezing your glutes and hamstrings to return to a tall standing posture without leaning backward.'
    ],
    commonMistakes: [
      'Chasing the floor with the plates rounds the lower back once hip hinge range runs out; stop the instant your hips stop moving backward.',
      'Letting the barbell drift forward away from the legs magnifies lower-back shear; keep the bar lightly grazing your thighs and shins.',
      'Bending the knees deeper as you descend turns the RDL into a regular deadlift and takes tension off the hamstrings.'
    ],
    safetyTips: [
      'Use lifting straps on heavy sets so grip fatigue never compromises your lat tension or spinal position.',
      'Keep your head aligned with your spine by looking a few feet ahead on the floor at the bottom rather than craning up at a mirror.',
      'Avoid bouncing out of the stretched bottom position; use a brief controlled turnaround.'
    ],
    alternatives: ['romanian-deadlift-dumbbell', 'stiff-leg-deadlift', 'smith-machine-rdl'],
    beginnerTip: 'Imagine trying to close a car door behind you with your hips while keeping the bar shaved tightly against your pants.'
  },
  {
    id: 'romanian-deadlift-dumbbell',
    name: 'Dumbbell Romanian Deadlift',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['hamstrings', 'glutes'],
    secondaryMuscles: ['lower_back', 'forearms', 'upper_back'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 120,
    steps: [
      'Stand with feet hip-width apart holding a pair of dumbbells in front of your thighs with palms facing your body and shoulders pulled back.',
      'Unlock your knees into a soft bend and lock that knee angle in place for the entire movement.',
      'Inhale, brace your abs, and push your hips straight back as you slide the dumbbells smoothly down the front or slight outside edge of your legs.',
      'Lower until your torso is nearly parallel to the floor or your hamstrings hit a strong stretch with a completely flat lower back.',
      'Contract your glutes and hamstrings to drive your hips forward until standing upright with shoulders stacked over hips.'
    ],
    commonMistakes: [
      'Allowing the dumbbells to hang out over the toes puts excessive strain on the lumbar spine; keep them sweeping tightly along your legs.',
      'Rounding the shoulders forward at the bottom pulls the upper back out of alignment; keep your lats engaged and chest proud.',
      'Squatting the hips downward instead of pushing them horizontally backward shifts work away from the hamstrings.'
    ],
    safetyTips: [
      'Use wrist straps once dumbbell weight challenges your grip so you can keep focus on your posterior chain.',
      'Keep your gaze traveling naturally downward with your torso rather than staring straight ahead at a wall mirror.',
      'Stop your set if you feel lower-back tightness overtaking hamstring stretch.'
    ],
    alternatives: ['romanian-deadlift-barbell', 'single-leg-dumbbell-rdl', 'banded-dumbbell-rdl'],
    beginnerTip: 'Think hips back, not weights down—the dumbbells only travel downward because your hips are sliding toward the wall behind you.'
  },
  {
    id: 'stiff-leg-deadlift',
    name: 'Stiff-Leg Deadlift',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['hamstrings', 'glutes'],
    secondaryMuscles: ['lower_back', 'upper_back', 'forearms'],
    trackingType: 'weight_reps',
    difficulty: 'advanced',
    defaultRestSeconds: 150,
    steps: [
      'Approach a loaded barbell resting on the floor with feet hip-width apart and the bar positioned over the middle of your shoelaces.',
      'Hinge sharply at the hips while keeping your knees nearly straight (just unlocked, never hyperextended) and grasp the bar with a shoulder-width overhand grip.',
      'Flatten your entire spine from tailbone to neck, engage your lats to pull slack out of the bar, and take a strong belly breath.',
      'Drive through your feet and pull your hips forward to lift the bar smoothly off the floor to a tall standing lockout.',
      'Hinge slowly back down with high hips and straight legs until the plates come to a controlled dead stop on the floor before starting the next rep.'
    ],
    commonMistakes: [
      'Locking the knees hard backward into hyperextension places stress on the rear knee capsule; keep a micro-soft unlock at all times.',
      'Rounding the lower back off the floor to reach low plates invites disc irritation; elevate the bar on low blocks if your hamstring flexibility is limited.',
      'Dropping hips low before pulling turns the lift back into a conventional deadlift; keep hips high throughout.'
    ],
    safetyTips: [
      'Use bumper plates or 45 lb plates so the bar sits at standard height off the floor rather than pulling from an extreme deficit.',
      'Select lighter weights than your conventional deadlift—leverage is dramatically harder with straight legs.',
      'Reset spinal alignment cleanly on the floor between every repetition.'
    ],
    alternatives: ['romanian-deadlift-barbell', 'romanian-deadlift-dumbbell', 'smith-machine-rdl'],
    beginnerTip: 'Only pull from the floor if you can keep your lower back completely flat; otherwise elevate the plates on two stacked mats.'
  },
  {
    id: 'sumo-deadlift',
    name: 'Sumo Deadlift',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['glutes', 'adductors'],
    secondaryMuscles: ['quads', 'hamstrings', 'lower_back', 'forearms'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 180,
    steps: [
      'Stand close to a barbell on the floor in a wide stance with toes pointed outward 30 to 45 degrees so your shins are nearly vertical when lowered.',
      'Push your knees open outward in line with your toes, hinge down to grip the bar inside your knees with straight arms, and wedge your hips close to the bar.',
      'Pull your chest up tall, lock your lats down, take a big brace, and pull slack out of the barbell until the bar clicks against the plates.',
      'Spread the floor apart with your feet and drive your legs smoothly into the ground to break the bar off the floor without letting your hips shoot up early.',
      'Once the bar clears your knees, drive your hips forcefully through to meet the bar at lockout, then lower under control.'
    ],
    commonMistakes: [
      'Letting the knees cave inward off the floor destroys leverage and stresses the knees; actively pry your knees open over your toes.',
      'Squatting the hips too low behind the bar shifts your shoulders behind the bar and makes the pull stall; keep shoulders directly over the bar.',
      'Hips rising rapidly before the plates leave the ground converts the lift into a wide stiff-leg pull; be patient off the floor.'
    ],
    safetyTips: [
      'Wear flat, grippy shoes (or deadlift slippers) so your feet cannot slide outward on smooth flooring.',
      'Wear long socks or shin sleeves to protect your shins as the bar tracks closely up your legs.',
      'Keep your arms completely straight like ropes—never try to curl the bar with your biceps.'
    ],
    alternatives: ['trap-bar-deadlift', 'dumbbell-sumo-squat', 'romanian-deadlift-barbell'],
    beginnerTip: 'Be patient on the initial pull—sumo deadlifts feel glued to the floor for a split second before breaking cleanly upward.'
  },
  {
    id: 'single-leg-dumbbell-rdl',
    name: 'Single-Leg Dumbbell RDL',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['hamstrings', 'glutes'],
    secondaryMuscles: ['lower_back', 'abductors', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Stand tall holding a dumbbell in the hand opposite your working leg (or one dumbbell in each hand) with a soft bend in your standing knee.',
      'Brace your core, square both hips forward, and hinge at your standing hip while extending your free leg straight behind you like a seesaw.',
      'Lower the weight straight down in front of your standing shin while keeping your back flat and your elevated heel pushing toward the back wall.',
      'Stop when your torso and extended back leg approach parallel to the floor and your standing hamstring feels deeply stretched.',
      'Squeeze your standing glute and hamstring to drive your hips forward back to an upright stance without slamming your free foot down.'
    ],
    commonMistakes: [
      'Opening the non-working hip upward toward the ceiling takes tension off the standing glute; keep your back-foot toes pointing straight down at the floor.',
      'Rounding the upper back to reach the dumbbell to the ground shifts load to the spine; keep shoulder blades retracted.',
      'Fighting balance so hard that you cannot load the muscle properly; use a staggered kickstand back toe if balance is the limiting factor.'
    ],
    safetyTips: [
      'Focus your eyes on a stationary spot on the floor five feet ahead to dramatically improve single-leg balance.',
      'Hold a single dumbbell in the opposite hand and touch a rack or wall lightly with your free hand when going heavier.',
      'Keep the standing knee softly bent rather than locked rigid.'
    ],
    alternatives: ['romanian-deadlift-dumbbell', 'landmine-rdl', 'single-leg-glute-bridge'],
    beginnerTip: 'Rest your back toes lightly on the floor a foot behind you (kickstand style) for the first couple of weeks until your hip hinge feels automatic.'
  },
  {
    id: 'barbell-hip-thrust',
    name: 'Barbell Hip Thrust',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['glutes'],
    secondaryMuscles: ['hamstrings', 'quads', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 120,
    steps: [
      'Sit on the floor with your upper back resting across the edge of a sturdy low bench (just below your shoulder blades) and roll a padded barbell over your hips.',
      'Plant both feet flat on the floor shoulder-width apart so your shins will be vertical at the top of the lift, toes pointing straight or slightly out.',
      'Hold the bar steady with both hands, tuck your chin gently toward your chest, and brace your ribcage down toward your pelvis.',
      'Drive through your heels and midfeet to lift your hips until your torso forms a straight horizontal line from shoulders to knees, squeezing your glutes hard for a full second.',
      'Lower your hips smoothly under control with your torso pivoting as one rigid unit before driving into the next rep.'
    ],
    commonMistakes: [
      'Arching the lower back and flaring the ribs at the top creates lumbar compression instead of pure glute extension; keep your ribs tucked down and eyes forward.',
      'Placing feet too far forward shifts the lift heavily into the hamstrings, while placing them too close shifts load into the quads; adjust until shins are vertical at lockout.',
      'Letting the bench slide backward during heavy sets compromises safety; wedge the bench firmly against a wall or rack.'
    ],
    safetyTips: [
      'Always use a thick foam barbell hip-thrust pad or folded yoga mat to protect your hip bones from bruising.',
      'Anchor your bench against a solid wall, rack, or heavy dumbbells so it cannot tip or drift backward.',
      'Use full-diameter 45 lb bumper plates (or elevate smaller plates on mats) so you can easily roll the bar across your thighs.'
    ],
    alternatives: ['glute-drive-machine', 'dumbbell-hip-thrust', 'barbell-glute-bridge'],
    beginnerTip: 'Keep your gaze fixed straight ahead across the room rather than looking up at the ceiling—this automatically stops your lower back from over-arching.'
  },
  {
    id: 'dumbbell-hip-thrust',
    name: 'Dumbbell Hip Thrust',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['glutes'],
    secondaryMuscles: ['hamstrings', 'quads', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Sit on the floor with the bottom of your shoulder blades anchored against the edge of a weight bench and place a heavy dumbbell across the crease of your hips.',
      'Hold each end of the dumbbell securely with your hands and set your feet hip-width apart at a distance that keeps your shins vertical at full lockout.',
      'Keep your chin tucked slightly and ribs braced down so your torso moves like a stiff hinge rather than bending at the waist.',
      'Press evenly through both feet to drive your hips upward until your thighs and torso form a flat tabletop, pausing briefly with maximal glute contraction.',
      'Lower your hips back down in a controlled arc until they hover a few inches off the floor, then repeat.'
    ],
    commonMistakes: [
      'Letting the dumbbell roll down into the stomach or thighs feels uncomfortable and reduces leverage; hold it firmly right in the hip crease.',
      'Pushing up onto the toes reduces glute output; keep your heels solidly planted throughout the rep.',
      'Rushing the top without pausing misses peak glute shortening; hold the locked-out squeeze for one full beat.'
    ],
    safetyTips: [
      'Place a folded towel or small pad under heavy dumbbells to cushion your pelvis.',
      'Brace the bench securely against a wall or immovable surface before beginning.',
      'Stop if you feel cramping in the lower back and check that your ribs stay ribs-down rather than flared.'
    ],
    alternatives: ['barbell-hip-thrust', 'glute-drive-machine', 'single-leg-hip-thrust-dumbbell'],
    beginnerTip: 'Slide a small folded mat under the dumbbell and focus on tilting your pelvis slightly upward at the very top for an intense glute squeeze.'
  },
  {
    id: 'barbell-glute-bridge',
    name: 'Barbell Glute Bridge',
    category: 'free_weights',
    equipment: 'Barbell',
    primaryMuscles: ['glutes'],
    secondaryMuscles: ['hamstrings', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 120,
    steps: [
      'Lie flat on your back on a gym mat with knees bent and feet planted hip-width apart close enough that your fingertips almost graze your heels.',
      'Roll a padded barbell smoothly over your legs until it settles snugly across your hip crease and grip it slightly wider than shoulder-width.',
      'Press your lower back gently into the floor, engage your abs, and plant your upper back and head comfortably on the mat.',
      'Drive straight up through your heels to elevate your hips until knees, hips, and shoulders form a straight diagonal line, squeezing your glutes hard at the top.',
      'Lower the bar under control until your glutes lightly touch the floor without bouncing, then initiate the next rep.'
    ],
    commonMistakes: [
      'Pushing the hips excessively high by arching the lumbar spine shifts effort off the glutes; stop once your torso and thighs align cleanly.',
      'Allowing the knees to splay wide or buckle inward disrupts glute leverage; keep knees tracking directly over your feet.',
      'Bouncing the hips off the floor uses momentum instead of muscular drive; pause briefly at the bottom of each rep.'
    ],
    safetyTips: [
      'Always pad the barbell thickly across the pelvis and use full-size bumper plates so the bar clears your thighs safely.',
      'Keep your head and neck relaxed against the floor rather than straining your chin upward.',
      'Ensure collars are secured on the barbell so plates do not shift sideways during the roll-in.'
    ],
    alternatives: ['barbell-hip-thrust', 'glute-bridge', 'glute-drive-machine'],
    beginnerTip: 'Because your back stays flat on the floor, this shorter range of motion lets you handle solid weight with almost zero lower-back stress.'
  },
  {
    id: 'kettlebell-swing',
    name: 'Kettlebell Swing',
    category: 'free_weights',
    equipment: 'Kettlebell',
    primaryMuscles: ['glutes', 'hamstrings'],
    secondaryMuscles: ['lower_back', 'abs', 'upper_back', 'forearms'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Stand with feet slightly wider than shoulder-width and place a kettlebell on the floor about a foot in front of your toes.',
      'Hinge back at the hips with a flat back, grip the handle firmly with both hands, pack your lats down, and tilt the bell toward you.',
      'Hike the kettlebell powerfully back high between your upper inner thighs like a football snap while keeping your forearms close to your hips.',
      'Snap your hips forward explosively to stand tall in a crisp vertical plank, squeezing glutes and abs so momentum floats the bell to chest height with relaxed straight arms.',
      'Wait until the falling bell nearly touches your hips before hinging back sharply to absorb the backswing cleanly into the next rep.'
    ],
    commonMistakes: [
      'Squatting up and down instead of hinging at the hips kills horizontal hip power; keep shins nearly vertical and drive hips back and forth.',
      'Lifting the bell with your arms and front delts defeats the posterior-chain purpose; your arms are just loose straps guiding the weight.',
      'Leaning backward at the top of the swing crushes the lower back; finish standing straight up like a rigid standing plank.'
    ],
    safetyTips: [
      'Park the bell gently back out in front of you on the floor after your last backswing rather than stopping dead upright.',
      'Keep the bell high above knee level during the backswing—letting it droop low pulls your lower back into rounding.',
      'Ensure plenty of clear space in front of you and use chalk if sweaty palms threaten your grip.'
    ],
    alternatives: ['cable-pull-through', 'romanian-deadlift-dumbbell', 'barbell-hip-thrust'],
    beginnerTip: 'Wait to hinge until the very last second as the kettlebell falls toward your hips—imagine playing chicken with the bell.'
  },
  {
    id: 'dumbbell-sumo-squat',
    name: 'Dumbbell Sumo Squat',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['quads', 'adductors'],
    secondaryMuscles: ['glutes', 'hamstrings', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Stand in a wide stance well outside shoulder-width with toes turned outward around 35 to 45 degrees.',
      'Hold one heavy dumbbell vertically by the top head with both hands, letting your arms hang straight down between your thighs.',
      'Set your shoulders back, brace your core, and descend straight down by pushing your knees open in the exact direction of your toes.',
      'Lower until your thighs reach parallel to the floor (or just before the dumbbell taps the ground) while maintaining an upright chest.',
      'Drive evenly through your full feet to stand back up, squeezing your inner thighs and glutes cleanly at the top.'
    ],
    commonMistakes: [
      'Letting the knees fall inward inside the big toes reduces adductor activation and stresses the knee; actively push knees outward.',
      'Tipping the chest far forward to touch the dumbbell to the floor strains the lower back; elevate your feet on two low weight plates if you want extra depth.',
      'Bending the elbows to pull the dumbbell up wastes arm energy; keep arms completely straight throughout.'
    ],
    safetyTips: [
      'Only angle your toes out as far as your knees can comfortably track without twisting.',
      'Pick the heavy dumbbell up from the floor with a braced, upright sumo squat rather than rounding over.',
      'If standing on elevated plates or steps for deeper range, confirm they cannot wobble or slip.'
    ],
    alternatives: ['sumo-deadlift', 'goblet-squat', 'hip-adduction-machine'],
    beginnerTip: 'Keep your arms hanging straight like ropes and focus on pushing your knees wide apart as you drop straight down.'
  },
  {
    id: 'landmine-rdl',
    name: 'Landmine Romanian Deadlift',
    category: 'free_weights',
    equipment: 'Landmine',
    primaryMuscles: ['hamstrings', 'glutes'],
    secondaryMuscles: ['lower_back', 'upper_back', 'forearms'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Load one end of a barbell anchored in a landmine pivot, straddle or stand facing the weighted sleeve with feet hip-width apart, and grip the sleeve with both hands.',
      'Stand tall with shoulders packed down, lats engaged, and a slight unlocked bend in both knees.',
      'Push your hips straight backward along the arc of the landmine while keeping your spine completely flat and arms straight.',
      'Lower until you feel a strong, deep stretch across your hamstrings without letting your lower back round.',
      'Drive your hips forcefully forward, squeezing your glutes at lockout while keeping the sleeve close to your thighs.'
    ],
    commonMistakes: [
      'Standing too far from the bar end pulls your torso forward at the top; stand close enough that the sleeve rests comfortably near your thighs.',
      'Bending the knees deeper on the way down turns the hinge into a squat; lock your soft knee angle in place.',
      'Rounding the upper back to chase extra range takes tension off the hamstrings; stop as soon as hip travel finishes.'
    ],
    safetyTips: [
      'Use smaller 25 lb plates instead of 45 lb plates so the plates do not hit the floor before you reach full hamstring stretch.',
      'Interlace your fingers firmly around the sleeve or use a V-bar attachment for a balanced, symmetric grip.',
      'Keep your neck neutral in line with your spine throughout the hinge.'
    ],
    alternatives: ['romanian-deadlift-dumbbell', 'romanian-deadlift-barbell', 'cable-pull-through'],
    beginnerTip: 'The natural angled arc of the landmine guides your hips straight backward, making this one of the easiest ways to feel your hamstrings.'
  },
  {
    id: 'landmine-hack-squat',
    name: 'Landmine Hack Squat',
    category: 'free_weights',
    equipment: 'Landmine',
    primaryMuscles: ['quads'],
    secondaryMuscles: ['glutes', 'abs', 'calves'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 120,
    steps: [
      'Anchor a barbell in a landmine pivot, face away from the anchor, and hoist the loaded sleeve up onto one shoulder (or hold it centered behind your head with a pad and both hands).',
      'Walk your feet forward slightly so you lean comfortably back into the fixed arc of the barbell, setting feet shoulder-width apart.',
      'Brace your core tightly and bend your knees to slide down along the angled path of the barbell while keeping your heels glued to the floor.',
      'Descend until your thighs are parallel to the floor or lower, maximizing knee flexion for strong quad engagement.',
      'Drive smoothly up and slightly back into the bar by extending your knees forcefully to return to standing.'
    ],
    commonMistakes: [
      'Standing straight upright with feet directly under the hips causes the bar to push you forward off balance; walk feet forward into a slight lean.',
      'Letting the heels pop off the floor shifts pressure onto the front of the knee; keep weight balanced across the whole foot.',
      'Twisting the spine when loading on a single shoulder creates uneven stress; stay square and switch shoulders every set if using one-shoulder placement.'
    ],
    safetyTips: [
      'Wrap a thick bar pad around the sleeve if resting it against your shoulder or upper traps.',
      'Make sure your shoes grip the floor cleanly so your forward-placed feet cannot slide out.',
      'Use a spotter or rack hook to pick up the bar safely once loading gets heavy.'
    ],
    alternatives: ['hack-squat-machine', 'pendulum-squat-machine', 'barbell-front-squat'],
    beginnerTip: 'Test your foot distance with an unloaded bar first—you should feel comfortably supported leaning slightly back into the sleeve.'
  },
  {
    id: 'single-leg-hip-thrust-dumbbell',
    name: 'Single-Leg Dumbbell Hip Thrust',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['glutes'],
    secondaryMuscles: ['hamstrings', 'abs', 'abductors'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Set your upper back against the edge of a sturdy bench just below your shoulder blades and rest a dumbbell across the hip crease of your working side.',
      'Plant your working foot firmly on the floor so your shin stands vertical at the top, and lift your opposite foot off the floor with the knee bent at 90 degrees.',
      'Keep your chin gently tucked, ribs braced down, and pelvis completely level from side to side.',
      'Drive powerfully through your planted heel to lift your hips into full extension, squeezing your working glute hard for one second at the top.',
      'Lower your hips smoothly under control without letting the non-working hip drop, then complete all reps before switching legs.'
    ],
    commonMistakes: [
      'Letting the unsupported side of the pelvis tilt downward shifts load into the lower back; keep both hip bones level like a carpenter level.',
      'Swinging the lifted leg up and down creates false momentum; hold the free leg steady in a 90-degree bend.',
      'Hyperextending the lumbar spine at the top cuts glute tension; finish with a slight posterior pelvic tuck.'
    ],
    safetyTips: [
      'Anchor the bench solidly against a wall or rack so single-leg drive cannot nudge it backward.',
      'Master bodyweight single-leg hip thrusts cleanly before balancing a dumbbell on your hip.',
      'Use a small pad beneath the dumbbell to protect your hip crest.'
    ],
    alternatives: ['dumbbell-hip-thrust', 'single-leg-glute-bridge', 'barbell-hip-thrust'],
    beginnerTip: 'Keep your eyes fixed straight ahead and hold a light dumbbell on the working hip only—this doubles the glute challenge with half the setup.'
  },
  {
    id: 'banded-dumbbell-rdl',
    name: 'Banded Dumbbell RDL',
    category: 'free_weights',
    equipment: 'Dumbbell & Band',
    primaryMuscles: ['glutes', 'hamstrings'],
    secondaryMuscles: ['lower_back', 'abs', 'forearms'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 120,
    steps: [
      'Anchor a heavy resistance band horizontally around a low rack post behind you, step inside it so it sits snugly across your hip crease, and walk forward until tension pulls backward.',
      'Pick up a pair of dumbbells at your sides with feet hip-width apart and unlock your knees into a soft fixed bend.',
      'Let the band guide your hips straight backward into a deep hinge while sliding the dumbbells smoothly down along your legs.',
      'Pause briefly once your hamstrings reach a strong stretch with a flat spine.',
      'Drive your hips forcefully forward against the horizontal band resistance to stand tall, finishing with a powerful glute squeeze.'
    ],
    commonMistakes: [
      'Snapping the hips violently into lumbar hyperextension to fight the band strains the lower back; finish straight up with abs braced.',
      'Walking so far forward that the band pulls you off balance compromises foot pressure; use moderate, controllable tension.',
      'Letting the dumbbells swing forward away from your shins reduces posterior-chain efficiency; keep them glued close to your legs.'
    ],
    safetyTips: [
      'Inspect the resistance band for nicks or dry cracks before anchoring it under high tension.',
      'Verify the rack or post you anchor the band to is bolted down or heavily weighted so it cannot tip.',
      'Set the dumbbells down before stepping backward out of the band to avoid tripping.'
    ],
    alternatives: ['romanian-deadlift-dumbbell', 'cable-pull-through', 'romanian-deadlift-barbell'],
    beginnerTip: 'The band pulls your hips straight back into the exact right hinge path and makes the glute squeeze at the top feel twice as intense.'
  },

  // =========================================================================
  // LEGS & GLUTES MACHINES (18)
  // =========================================================================
  {
    id: 'leg-press-45-degree',
    name: '45-Degree Leg Press',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['hamstrings', 'adductors'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 120,
    steps: [
      'Sit firmly in the sled seat with your lower back, glutes, and head pressed flat against the backrest pad and place feet shoulder-width apart near the center of the footplate.',
      'Press the platform up slightly to disengage both side safety levers and grip the side handles firmly to pull your hips down into the seat.',
      'Inhale, brace your core, and bend your knees slowly to lower the sled toward your chest in a controlled arc.',
      'Descend as deep as you can while keeping your heels planted flat and your tailbone glued firmly to the seat pad.',
      'Drive evenly through both feet to push the platform back up, stopping just shy of snapping your knees into full hyperextension.'
    ],
    commonMistakes: [
      'Lowering the sled so far that the lower back peels off the pad puts dangerous flexion load on the lumbar discs; stop the instant your tailbone wants to curl up.',
      'Snapping the knees violently into locked-out hyperextension under heavy weight risks catastrophic knee injury; maintain a micro-soft lockout.',
      'Pushing on your thighs with your hands cheats the lift and shifts balance; pull firmly downward on the side seat handles instead.'
    ],
    safetyTips: [
      'Always set the secondary bottom safety stopper pin before loading heavy plates.',
      'Double-check that both safety levers are completely re-engaged before letting go of the weight at the end of your set.',
      'Use a slightly lower foot placement for extra quad stretch or a slightly higher placement for more glute and hamstring emphasis.'
    ],
    alternatives: ['horizontal-leg-press', 'hack-squat-machine', 'single-leg-press'],
    beginnerTip: 'Pull down hard on the seat handles throughout the whole set—this locks your hips into the pad and keeps your lower back completely safe.'
  },
  {
    id: 'horizontal-leg-press',
    name: 'Horizontal Leg Press',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['hamstrings', 'adductors'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Adjust the seat carriage pin so that when seated with feet flat on the platform, your knees start at roughly a 90-degree angle or slightly tighter.',
      'Place your feet shoulder-width apart in the middle of the plate with toes pointed slightly outward and grip the side handles securely.',
      'Press your lower back and tailbone squarely into the backrest and take a steady breath.',
      'Drive evenly through your heels and midfeet to extend your legs smoothly without slamming the knees into harsh lockout.',
      'Lower the weight stack back slowly until the plates nearly touch, keeping continuous tension on your quads and glutes.'
    ],
    commonMistakes: [
      'Setting the seat too far back turns the movement into a tiny partial press; bring the seat closer for a full, pain-free knee bend.',
      'Letting the weight stack crash down between reps removes tension and jars the joints; stop an inch before the stack rests.',
      'Allowing the knees to drift together during the push weakens quad alignment; keep knees aligned with your toes.'
    ],
    safetyTips: [
      'Confirm the selector pin is fully seated through the weight stack before pressing.',
      'Keep your lower back planted firmly against the pad throughout the entire range of motion.',
      'Avoid pushing through only your toes; keep your whole foot flat on the platform.'
    ],
    alternatives: ['leg-press-45-degree', 'single-leg-press', 'goblet-squat'],
    beginnerTip: 'Because the weight stack sits safely beside you rather than above your body, this is the most approachable lower-body machine for day one.'
  },
  {
    id: 'single-leg-press',
    name: 'Single-Leg Press',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['hamstrings', 'adductors'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Sit in a 45-degree or horizontal leg press machine and plant your working foot squarely in line with your working hip on the footplate.',
      'Rest your non-working foot safely on the floor or out of the path of the moving sled, and grip both seat handles tightly.',
      'Unlatch the safety catches (using both legs briefly if needed on a heavy sled) and lower the platform smoothly with your single working leg.',
      'Descend until your working knee bends deeply while keeping your hip and lower back pinned evenly against the seat without twisting.',
      'Drive strongly through the full working foot to press the sled back up, stopping just short of a hard knee lockout.'
    ],
    commonMistakes: [
      'Placing the working foot dead center of the plate forces the hip to twist inward; align the foot directly in front of the working hip socket.',
      'Letting the lower back peel off the pad on the working side strains the spine; restrict depth to where your pelvis stays flat.',
      'Allowing the working knee to cave inward under load stresses the joint; keep knee, hip, and second toe stacked in one clean plane.'
    ],
    safetyTips: [
      'Start with less than half your bilateral leg press weight until you gauge unilateral strength and stability.',
      'Bring your non-working foot onto the platform to help re-rack the safety catches securely if fatigued.',
      'Train your weaker leg first and match the exact rep count on the stronger leg.'
    ],
    alternatives: ['leg-press-45-degree', 'bulgarian-split-squat', 'dumbbell-step-up'],
    beginnerTip: 'Line your single working foot up directly with that same hip rather than dead-center on the plate so your knee tracks naturally.'
  },
  {
    id: 'hack-squat-machine',
    name: 'Machine Hack Squat',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['quads'],
    secondaryMuscles: ['glutes', 'adductors', 'calves'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 150,
    steps: [
      'Step onto the angled footplate, press your upper back and hips flush against the back pad, and tuck your shoulders solidly under the shoulder pads.',
      'Position your feet shoulder-width apart in the lower-to-middle region of the platform with toes angled slightly outward.',
      'Stand up slightly to release the side safety levers, grip the handles firmly, and brace your core.',
      'Bend your knees smoothly to descend as deep as comfortable—letting your knees travel forward over your toes while your heels stay flat and back stays glued to the pad.',
      'Drive steadily through the full foot to ascend cleanly back to the top without snapping your knees into hyperextension.'
    ],
    commonMistakes: [
      'Placing feet too far down the platform forces the heels to lift off at depth; slide your feet up slightly until heels stay glued down.',
      'Letting the lower back arch heavily away from the backrest reduces stability; keep your entire back pressed against the pad.',
      'Bouncing rapidly off the bottom stop risks knee irritation; pause for a brief beat at the bottom and drive smoothly.'
    ],
    safetyTips: [
      'Always test an empty sled first to find the exact foot placement that lets your heels stay flat at full depth.',
      'Engage both safety levers firmly before stepping out from under the shoulder pads.',
      'Keep your head rested neutrally against the pad rather than craning your chin forward.'
    ],
    alternatives: ['pendulum-squat-machine', 'leg-press-45-degree', 'barbell-front-squat'],
    beginnerTip: 'Start with no plates at all—the empty hack squat sled already weighs 50 to 90 pounds and lets you dial in deep, pain-free knee travel.'
  },
  {
    id: 'pendulum-squat-machine',
    name: 'Pendulum Squat Machine',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['quads'],
    secondaryMuscles: ['glutes', 'adductors', 'calves'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 150,
    steps: [
      'Step onto the contoured footplate, nestle your shoulders firmly under the pads, and flatten your entire back against the lumbar support.',
      'Place your feet roughly shoulder-width apart near the middle of the platform so your heels remain solidly anchored through the entire arc.',
      'Lift slightly to clear the safety latch, grip the upper handles tightly, and brace your midsection.',
      'Descend smoothly along the curved pendulum path until your hamstrings cover your calves and your quads reach a deep loaded stretch.',
      'Drive powerfully through your midfoot to press back up along the arc, stopping just short of a hard knee lockout.'
    ],
    commonMistakes: [
      'Loading too much weight immediately—the pendulum arc feels far heavier at the bottom than a standard leg press; build up gradually.',
      'Allowing the hips to lift off the back pad at full depth puts unnecessary pressure on the lower back; hold your torso flush against the pad.',
      'Cutting depth to parallel misses the signature deep-knee-flexion quad stimulus this machine excels at.'
    ],
    safetyTips: [
      'Set the adjustable depth safety stopper before starting your working sets.',
      'Check if the machine has a counterweight peg if the empty carriage feels too heavy for warm-up reps.',
      'Maintain a controlled two- to three-second lowering tempo to protect the knee tendons.'
    ],
    alternatives: ['hack-squat-machine', 'belt-squat-machine', 'barbell-front-squat'],
    beginnerTip: 'Respect the leverage of the pendulum arm—even one light plate per side can deliver an intense quad burn when you go all the way down.'
  },
  {
    id: 'belt-squat-machine',
    name: 'Belt Squat Machine',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['hamstrings', 'adductors'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 120,
    steps: [
      'Wrap the padded squat belt low around your hips (over your glutes, not high on your waist) and clip the carabiner securely to the machine lever or cable.',
      'Stand on the platforms with feet shoulder-width apart, toes slightly turned out, and hold the front support rails lightly for balance.',
      'Stand upright to lift the weight off the rest hook and disengage the safety catch.',
      'Squat straight down by bending knees and hips smoothly while keeping your torso upright and allowing the belt to pull straight down on your pelvis.',
      'Drive evenly through both feet to stand tall without leaning heavily onto your hands, then re-engage the safety hook after your final rep.'
    ],
    commonMistakes: [
      'Wearing the belt too high around the belly pinches the lower back; position it low across the hips and upper glutes.',
      'Pulling yourself upward with the front handrails steals work from the legs; rest your fingertips lightly on the rails solely for balance.',
      'Rounding the torso forward shifts the belt pull poorly; stay tall and upright throughout.'
    ],
    safetyTips: [
      'Verify the carabiner gate is completely closed before standing up with the load.',
      'Belt squats eliminate axial spinal loading, making them an ideal primary squat when managing lower-back fatigue.',
      'Lock the lever arm cleanly back onto the stop hook before unclipping the belt.'
    ],
    alternatives: ['hack-squat-machine', 'leg-press-45-degree', 'goblet-squat'],
    beginnerTip: 'Keep your grip feather-light on the front handles—this machine lets you train your legs hard with zero weight on your spine.'
  },
  {
    id: 'smith-machine-squat',
    name: 'Smith Machine Squat',
    category: 'machines',
    equipment: 'Smith Machine',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['hamstrings', 'adductors', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 120,
    steps: [
      'Position the Smith bar at mid-chest height, duck underneath so it rests across your upper traps, and step your feet slightly forward of the vertical bar path.',
      'Set your feet shoulder-width apart with toes angled slightly out, brace your core, and lift slightly to twist the hooks free from the pegs.',
      'Descend smoothly straight down along the rails, leaning very slightly back into the bar so your knees bend deeply while keeping your torso tall.',
      'Lower until your thighs drop to parallel or slightly below while keeping both heels completely planted on the floor.',
      'Drive through your entire foot to stand straight back up, twisting the bar forward cleanly onto the pegs when finished.'
    ],
    commonMistakes: [
      'Standing directly under the bar with heels behind the line forces your lower back to fold awkwardly against the vertical rails; walk your feet 4 to 8 inches forward.',
      'Failing to set the lower mechanical safety stops leaves you stuck if you miss a rep; always lock the bottom stoppers just below depth.',
      'Allowing the knees to collapse inward on the ascent reduces stability; push knees gently outward over your toes.'
    ],
    safetyTips: [
      'Always set both lower rack safety stops before unracking your working weight.',
      'Notice if your Smith machine has an angled rail track—face the direction where the bar moves slightly backward as you stand up.',
      'Confirm both hooks engage solidly before stepping out from under the bar.'
    ],
    alternatives: ['hack-squat-machine', 'barbell-back-squat', 'belt-squat-machine'],
    beginnerTip: 'Step your feet about half a foot forward in front of the bar so you can sit straight down comfortably with a tall back.'
  },
  {
    id: 'smith-machine-split-squat',
    name: 'Smith Machine Split Squat',
    category: 'machines',
    equipment: 'Smith Machine',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['hamstrings', 'adductors'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 90,
    steps: [
      'Position the Smith bar across your upper back, unhook the safety latches, and step into a long staggered split stance (or elevate your rear foot on a low bench behind you).',
      'Align your front foot so your front shin stands roughly vertical or slightly angled forward at the bottom of the rep, with feet hip-width apart laterally.',
      'Brace your core tightly and lower your hips straight downward along the guided rail until your back knee hovers an inch above the floor.',
      'Keep almost all your weight loaded over your working front foot while maintaining steady hip alignment.',
      'Drive forcefully straight up through your front heel and midfoot to lockout, finishing all reps on one side before switching legs.'
    ],
    commonMistakes: [
      'Placing the front foot too far behind the bar jams the knee forward against the fixed bar path; adjust your front foot slightly ahead of the bar.',
      'Pushing off the rear toes steals tension from the front glute and quad; keep the rear foot light.',
      'Twisting the hips open sideways throws off rail alignment; stay square to the bar.'
    ],
    safetyTips: [
      'Set the Smith safety stops right below the lowest bar height of your split squat.',
      'Do a quick unloaded test rep on both legs to mark your exact front-foot placement before adding plates.',
      'Re-hook the bar securely before switching your stance if handling heavy loads.'
    ],
    alternatives: ['bulgarian-split-squat', 'barbell-reverse-lunge', 'dumbbell-reverse-lunge'],
    beginnerTip: 'The guided rails remove all side-to-side wobble, letting you focus 100% on driving hard through your front leg.'
  },
  {
    id: 'smith-machine-rdl',
    name: 'Smith Machine RDL',
    category: 'machines',
    equipment: 'Smith Machine',
    primaryMuscles: ['hamstrings', 'glutes'],
    secondaryMuscles: ['lower_back', 'forearms', 'upper_back'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 120,
    steps: [
      'Set the Smith bar around mid-thigh height, stand close to the bar with feet hip-width apart, and grip it shoulder-width with palms facing you.',
      'Lift the bar slightly, twist to unhook the latches, pull your shoulder blades back, and unlock your knees into a soft fixed bend.',
      'Push your hips straight backward behind you as the bar glides vertically down the front of your thighs and shins.',
      'Lower slowly until you reach a full hamstring stretch—typically just below knee level or mid-shin—without rounding your lower back.',
      'Squeeze your glutes and hamstrings to drive your hips forward back to standing tall, then repeat smoothly.'
    ],
    commonMistakes: [
      'Standing too far back from the vertical bar path causes you to lean forward off your heels; start with the bar right against your thighs.',
      'Standing on the wrong side of an angled Smith track makes the bar travel awkwardly; face the direction where the bar angles slightly toward you as it lowers.',
      'Hitting the bottom safety pegs early cuts the stretch short; stand on a sturdy low aerobic step if extra depth is needed.'
    ],
    safetyTips: [
      'Set the mechanical safety stops just below your deepest comfortable hamstring stretch.',
      'Use lifting straps on heavy sets so wrist twist or grip fatigue never causes you to drop the bar.',
      'Keep your chin gently tucked so your neck stays neutral at the bottom of the hinge.'
    ],
    alternatives: ['romanian-deadlift-barbell', 'romanian-deadlift-dumbbell', 'landmine-rdl'],
    beginnerTip: 'Because the bar stays locked on a vertical track, you only have to think about pushing your hips straight backward until your hamstrings tighten.'
  },
  {
    id: 'leg-extension-machine',
    name: 'Machine Leg Extension',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['quads'],
    secondaryMuscles: [],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Adjust the backrest so the crease behind your knees fits snugly against the front edge of the seat and your knee joint aligns directly with the machine pivot axis.',
      'Set the lower roller pad so it rests comfortably across the front of your lower shins just above your ankles, and pull the side handles to anchor your hips down.',
      'Point your toes straight upward toward your shins and brace your torso firmly against the backrest.',
      'Extend both knees smoothly to lift the pad until your legs are completely straight, squeezing your quads hard for a full second at the top.',
      'Lower the weight slowly over two to three seconds back into a deep knee bend without letting the stack slam.'
    ],
    commonMistakes: [
      'Swinging the weight up explosively using momentum jerks the patellar tendon and cuts quad tension; lift smoothly under full control.',
      'Letting your hips lift off the seat during heavy reps cheats the extension; pull yourself down firmly using the side handles.',
      'Setting the shin pad too high up the shin reduces leverage and feels awkward; position it just above the top of your shoes.'
    ],
    safetyTips: [
      'Aligning your knee joint with the red or marked pivot cam is essential to minimize shear stress across the kneecap.',
      'If deep flexion bothers your knees, use the machine range-of-motion limiter pin to start slightly higher.',
      'Focus on moderate weights with clean 10-to-15-rep control rather than ego maxing.'
    ],
    alternatives: ['single-leg-extension-machine', 'sissy-squat', 'hack-squat-machine'],
    beginnerTip: 'Take 15 seconds to line your knees up with the machine pivot dot and pull down on the handles—the difference in quad burn is immediate.'
  },
  {
    id: 'single-leg-extension-machine',
    name: 'Single-Leg Machine Extension',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['quads'],
    secondaryMuscles: [],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Adjust the leg extension backrest and ankle roller pad so your knee lines up directly with the machine pivot point and the pad sits just above your ankle.',
      'Hook only your working leg behind the roller pad while letting your opposite foot rest relaxed beneath or beside the pad.',
      'Grip both side handles firmly to keep your hips glued squarely into the seat without leaning sideways.',
      'Extend your working knee smoothly to full straightness, holding a sharp one-second quad contraction at the top.',
      'Lower the pad slowly with a controlled three-second negative, completing all reps on your weaker side first before switching.'
    ],
    commonMistakes: [
      'Twisting the hip or leaning toward the resting leg to heave heavy weight compromises alignment; keep both glutes flat on the seat.',
      'Dropping the weight quickly wastes the high-value eccentric phase; resist gravity all the way down.',
      'Turning the foot sharply inward or outward twists the knee unnecessarily; keep toes pointed naturally straight up.'
    ],
    safetyTips: [
      'Drop the pin weight to roughly 40% of your two-leg weight when starting unilateral sets.',
      'Keep movements smooth and controlled—never kick rapidly into the top of the rep.',
      'Match reps evenly between legs to iron out quad strength asymmetries.'
    ],
    alternatives: ['leg-extension-machine', 'bulgarian-split-squat', 'sissy-squat'],
    beginnerTip: 'Always train your slightly weaker leg first and match that exact rep count with your stronger leg to stay balanced.'
  },
  {
    id: 'seated-leg-curl-machine',
    name: 'Seated Leg Curl',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['hamstrings'],
    secondaryMuscles: ['calves'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 75,
    steps: [
      'Adjust the backrest so your knee joints align cleanly with the machine pivot axis and place the back of your lower ankles on top of the padded roller.',
      'Lock the padded lap restraint firmly down across your upper thighs just above your knees so your legs cannot lift during the curl.',
      'Sit tall against the backrest with hips flexed at 90 degrees (putting your hamstrings in a lengthened stretch) and toes pulled gently upward.',
      'Curl the roller down and underneath the seat as far as your knee mobility allows, squeezing your hamstrings forcefully at peak contraction.',
      'Control the return smoothly over two to three seconds until your legs are nearly straight without slamming the weight stack.'
    ],
    commonMistakes: [
      'Leaving the thigh lap pad loose lets your knees pop upward, drastically cutting hamstring tension; cinch the lap pad down snugly.',
      'Extending the toes downward aggressively causes the calves to cramp and take over; keep ankles neutral or slightly flexed upward.',
      'Shortening the stretch at the top by stopping halfway limits hypertrophy; let the legs extend all the way out under control.'
    ],
    safetyTips: [
      'Use the machine start-angle lever so your legs begin comfortably straight without hyperextending the knees.',
      'Avoid jerking the initial pull out of full stretch—initiate the first inch smoothly.',
      'Release the lap pad latch slowly when exiting so it does not spring up unexpectedly.'
    ],
    alternatives: ['lying-leg-curl-machine', 'standing-leg-curl-machine', 'romanian-deadlift-dumbbell'],
    beginnerTip: 'Cinch the thigh pad down nice and tight over your legs—seated curls stretch your hamstrings from the hip, making them one of the best hamstring builders.'
  },
  {
    id: 'lying-leg-curl-machine',
    name: 'Lying Leg Curl',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['hamstrings'],
    secondaryMuscles: ['calves', 'glutes'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 75,
    steps: [
      'Lie face-down on the contoured bench so your knees rest just past the bottom edge of the pad and line up with the machine pivot axis.',
      'Position the ankle roller comfortably across the back of your lower calves just above your Achilles tendons and grip the front handles.',
      'Press your hips and pelvis firmly down into the bench by lightly bracing your abs and squeezing your glutes.',
      'Curl the roller smoothly up toward your glutes through your full range of motion, pausing for a brief squeeze at the top.',
      'Lower the pad slowly back toward full extension over two to three seconds while keeping your hips pinned flat on the pad.'
    ],
    commonMistakes: [
      'Lifting the hips high off the bench as you curl shifts strain straight into the lower back and shortens the hamstrings; glue your pelvis to the pad.',
      'Jerking the weight up with momentum bounces the pad off your glutes; use a weight you can pause cleanly at the top.',
      'Letting the roller sit up on the bulky calf belly makes the pad slide; adjust the lever arm so it rests just above the heels.'
    ],
    safetyTips: [
      'If your hips still pop up at the top of each rep, reduce the weight by one or two plates until your pelvis stays completely anchored.',
      'Keep your neck relaxed by looking down at the bench rather than craning your head upward.',
      'Stop just short of slapping your knees into painful hyperextension at the bottom.'
    ],
    alternatives: ['seated-leg-curl-machine', 'standing-leg-curl-machine', 'nordic-hamstring-curl'],
    beginnerTip: 'Press your hip bones hard into the bench pad the entire set—if your butt lifts up, drop the pin one notch.'
  },
  {
    id: 'standing-leg-curl-machine',
    name: 'Standing Single-Leg Curl',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['hamstrings'],
    secondaryMuscles: ['calves', 'glutes'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Step into the standing leg curl machine, plant your supporting foot firmly, and brace your working thigh flat against the front thigh pad with your knee aligned to the pivot.',
      'Hook the back of your working ankle snugly beneath the roller pad and grip the chest and arm handles steadily.',
      'Brace your core so your lower back stays flat and your pelvis stays squarely pressed against the support pad.',
      'Curl your working heel upward toward your glute in a smooth arc, holding a strong one-second hamstring contraction at the top.',
      'Lower your leg slowly with full eccentric control until nearly straight, finishing all reps on one leg before switching sides.'
    ],
    commonMistakes: [
      'Arching the lower back and leaning forward excessively to heave the pad cheats the hamstring; keep your torso locked steady against the pads.',
      'Swinging the thigh forward off the front pad steals tension; press your working thigh smoothly into the pad the entire set.',
      'Rushing the lowering phase drops the stack with a clang; take a full two to three seconds on the way down.'
    ],
    safetyTips: [
      'Keep a tiny bend in your stationary standing knee so you do not lock it out rigidly.',
      'Train your weaker hamstring first and match reps cleanly on the stronger side.',
      'Adjust the roller arm height so it contacts just above the heel rather than mid-calf.'
    ],
    alternatives: ['lying-leg-curl-machine', 'seated-leg-curl-machine', 'single-leg-dumbbell-rdl'],
    beginnerTip: 'Press the front of your working thigh firmly into the pad so only your lower leg hinges like a clean door.'
  },
  {
    id: 'hip-abduction-machine',
    name: 'Machine Hip Abduction',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['abductors', 'glutes'],
    secondaryMuscles: [],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Sit squarely in the hip abduction machine with the outer-thigh pads rotated inward against the outside of your knees and feet resting securely on the footrests.',
      'Grip the side handles to stabilize your pelvis—sit upright against the pad or lean your torso slightly forward with a flat back for greater upper-glute emphasis.',
      'Inhale, brace your core, and drive both knees smoothly outward against the pads as wide as your hips comfortably allow.',
      'Pause for a full one-second squeeze at maximum outward spread, feeling intense contraction across the outer and upper glutes.',
      'Control the pads slowly back inward to the starting width without letting the weight stack clang.'
    ],
    commonMistakes: [
      'Using jerky momentum to bounce the legs outward quickly barely stimulates the glute medius; drive smoothly and pause at peak width.',
      'Hovering your hips completely off the seat with a rounded back strains the lumbar spine; stay seated firmly on the pad.',
      'Letting the weight yank your knees rapidly back together wastes the eccentric portion of the rep.'
    ],
    safetyTips: [
      'Start with a moderate pin weight—outer hip muscles respond best to controlled 12-to-20-rep sets with strict pauses.',
      'Keep your feet resting lightly on the pegs rather than pushing hard through your calves.',
      'Exit carefully only after the weight stack is completely resting.'
    ],
    alternatives: ['cable-hip-abduction', 'curtsy-lunge', 'glute-kickback-machine'],
    beginnerTip: 'Hold a strict one-second pause with your knees pushed wide open on every single rep to really light up your outer glutes.'
  },
  {
    id: 'hip-adduction-machine',
    name: 'Machine Hip Adduction',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['adductors'],
    secondaryMuscles: ['glutes'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Sit in the hip adduction machine with the pads rotated to face inward against the inside of your knees and thighs.',
      'Pull the range-of-motion lever to open the leg pads to a comfortable, gentle inner-thigh stretch without straining your groin.',
      'Press your lower back comfortably into the backrest, grip the side handles, and brace your midsection.',
      'Squeeze your inner thighs smoothly together until the pads meet cleanly in the center, pausing briefly at full contraction.',
      'Resist the weight slowly as you allow the pads to open back out to the starting stretch.'
    ],
    commonMistakes: [
      'Setting the start width way too wide before warming up risks an adductor strain; start conservatively and widen only as muscles warm up.',
      'Slamming the pads together forcefully in the middle relies on momentum; bring them together smoothly and hold a squeeze.',
      'Tensing the shoulders and craning the neck upward during hard reps wastes energy; stay relaxed from the waist up.'
    ],
    safetyTips: [
      'Always perform a light warm-up set before loading working weight, as inner-thigh muscles are prone to tightness.',
      'Never let the weight stack pull your legs rapidly past your comfortable hip mobility.',
      'Return the pads together before releasing the start-range pin to step out safely.'
    ],
    alternatives: ['cable-hip-adduction', 'dumbbell-sumo-squat', 'lateral-lunge-dumbbell'],
    beginnerTip: 'Pick a start width that feels like a light, comfortable stretch—never force the machine to its widest notch on set one.'
  },
  {
    id: 'glute-drive-machine',
    name: 'Glute Drive Machine',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['glutes'],
    secondaryMuscles: ['hamstrings', 'quads'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 120,
    steps: [
      'Load your desired plates onto the glute drive pegs, sit on the base pad with your upper back against the pivoted backrest, and strap the padded lap belt snugly across your hips.',
      'Plant both feet flat on the angled footplate shoulder-width apart so your shins stand roughly vertical at the top of the thrust.',
      'Grip the side handles or hold the belt sides, tuck your chin lightly, and brace your ribcage down.',
      'Drive powerfully through your heels to press your hips upward into full extension, squeezing your glutes hard for a full second at the top.',
      'Lower your hips smoothly under control until the weight nears the bottom stops without bouncing, then drive into the next rep.'
    ],
    commonMistakes: [
      'Fastening the belt too loosely lets the machine arm slap upward before engaging your hips; cinch the belt snug across the hip crease.',
      'Over-arching the lower back at lockout reduces glute focus; keep eyes forward and finish with a crisp pelvic tuck.',
      'Setting feet way down on the bottom edge of the footplate pushes the load into the quads; place feet higher and wider for maximal glute drive.'
    ],
    safetyTips: [
      'Engage the release safety handle smoothly at the top and double-check it locks back in place before unbuckling the belt.',
      'Keep your feet planted evenly so the angled footplate does not cause your heels to slip.',
      'Build up weight gradually—the smooth belt leverage makes it tempting to overload faster than your lower back is ready.'
    ],
    alternatives: ['barbell-hip-thrust', 'dumbbell-hip-thrust', 'barbell-glute-bridge'],
    beginnerTip: 'Pull the lap belt snug like an airplane seatbelt before lifting so all the resistance transfers straight into your glutes.'
  },
  {
    id: 'glute-kickback-machine',
    name: 'Machine Glute Kickback',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['glutes'],
    secondaryMuscles: ['hamstrings'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 75,
    steps: [
      'Step onto the standing platform (or kneel on the kneeling pad depending on machine design), rest your forearms on the chest/arm pads, and grip the handles firmly.',
      'Place the heel and midfoot of your working leg squarely against the rear footplate or behind the roller pad.',
      'Brace your core to lock your lower back completely neutral so your spine does not sag or arch.',
      'Drive your working leg straight backward and slightly upward by extending your hip until your glute reaches full contraction, pausing for a beat.',
      'Control the footplate slowly forward until your working knee returns roughly under your hip without banging the stack, then repeat.'
    ],
    commonMistakes: [
      'Swinging the lower back into a deep banana arch at the end of every kick steals tension from the glute and irritates the spine; stop pushing the instant your hip finishes extending.',
      'Kicking explosively backward lets the pad slam off your shoe; press smoothly through your heel.',
      'Letting the working hip twist open sideways loses pure hip-extension alignment; keep both hips pointing squarely downward.'
    ],
    safetyTips: [
      'Start with a moderate weight that allows a clean one-second hold at full extension without back arching.',
      'Keep your supporting knee softly unlocked rather than rigidly jammed straight.',
      'Finish all reps on one leg before switching to maintain even fatigue.'
    ],
    alternatives: ['cable-glute-kickback', 'glute-drive-machine', 'barbell-hip-thrust'],
    beginnerTip: 'Think of pushing a heavy door shut behind you strictly with your heel while keeping your stomach tight so your lower back never moves.'
  },

  // =========================================================================
  // LEGS & GLUTES CABLES (5)
  // =========================================================================
  {
    id: 'cable-pull-through',
    name: 'Cable Pull-Through',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['glutes', 'hamstrings'],
    secondaryMuscles: ['lower_back', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Attach a rope handle to the lowest pulley of a cable stack, straddle the cable facing away from the machine, and reach between your legs to grip the rope ends.',
      'Walk three to four steps forward until the weight stack lifts cleanly off the base, setting your feet slightly wider than shoulder-width with a soft bend in your knees.',
      'Brace your core, keep your arms completely straight, and allow the cable to pull your hands back between your thighs as you push your hips straight backward into a deep hinge.',
      'Stop once your hamstrings reach a strong stretch with a flat back and shins nearly vertical.',
      'Drive your hips powerfully forward by squeezing your glutes hard to stand tall in a straight plank without leaning backward.'
    ],
    commonMistakes: [
      'Pulling the rope upward with your arms and shoulders turns the exercise into a weird front raise; keep arms dead-straight and relaxed against your thighs.',
      'Squatting straight down instead of hinging backward removes hamstring stretch; push your hips horizontally back toward the weight stack.',
      'Loading so much weight that the cable yanks you backward off balance ruins form; pick a manageable weight and focus on a hard glute lockout.'
    ],
    safetyTips: [
      'Check behind you before walking out so you do not trip over the cable tower base.',
      'Keep your chin tucked slightly at the bottom to maintain a neutral spine.',
      'Walk carefully backward to return the weight stack to rest rather than letting go of the rope.'
    ],
    alternatives: ['kettlebell-swing', 'romanian-deadlift-dumbbell', 'banded-dumbbell-rdl'],
    beginnerTip: 'Let your arms hang completely straight like ropes—your glutes squeezing your hips forward should be the only thing moving the weight.'
  },
  {
    id: 'cable-glute-kickback',
    name: 'Cable Glute Kickback',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['glutes'],
    secondaryMuscles: ['hamstrings', 'abs'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Attach an ankle cuff to the lowest cable pulley, strap it securely around your working ankle, and face the cable column about two feet back.',
      'Hold the cable upright with both hands, lean your torso slightly forward about 20 to 30 degrees with a flat back, and soften your standing knee.',
      'Brace your abs tightly so your lower back stays locked motionless throughout the set.',
      'Sweep your cuffed leg smoothly backward (straight or slightly angled outward about 15 degrees) until your glute hits full peak squeeze, pausing for one second.',
      'Control your leg slowly back down until your foot hovers beside your standing ankle without letting the stack rest, then repeat.'
    ],
    commonMistakes: [
      'Swinging the leg way up high by arching the lumbar spine shifts the burn to your lower back; hip extension is a relatively small, crisp motion.',
      'Using momentum to kick rapidly backward removes constant cable tension; move deliberately on both the push and return.',
      'Opening the pelvis sideways away from the machine reduces direct glute max work; keep both hip bones pointed straight at the tower.'
    ],
    safetyTips: [
      'Standing with your non-working foot on a low weight plate gives your working foot clean floor clearance without scraping your shoe.',
      'Keep the weight light to moderate so you can pause cleanly at full contraction.',
      'Unclip the carabiner cleanly before walking away from the pulley.'
    ],
    alternatives: ['glute-kickback-machine', 'cable-hip-abduction', 'single-leg-glute-bridge'],
    beginnerTip: 'Stop moving your leg back the exact second your glute feels fully clenched—going any higher only bends your lower back.'
  },
  {
    id: 'cable-hip-abduction',
    name: 'Cable Hip Abduction',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['abductors', 'glutes'],
    secondaryMuscles: ['obliques'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Clip an ankle cuff to the lowest cable pulley, fasten it around your outer ankle (the leg farther from the machine), and stand sideways to the cable tower.',
      'Hold the cable column with your inside hand for solid stability and shift your weight onto your inside standing leg with a soft knee.',
      'Start with your working cuffed leg crossed slightly in front of your standing leg so the cable stays taut.',
      'Keeping your torso completely upright and toes pointing straight ahead, sweep your cuffed leg smoothly out to the side in a clean arc.',
      'Pause briefly at maximum comfortable height without leaning your torso away, then lower slowly back to the starting position.'
    ],
    commonMistakes: [
      'Tipping your upper body far away from the machine to hike your leg higher works your obliques instead of your outer glute; keep your ribcage completely still.',
      'Turning your working toes upward toward the ceiling shifts work onto the hip flexors; keep toes pointed straight ahead or very slightly inward.',
      'Swinging the leg rapidly uses inertia; control every inch of the lift and return.'
    ],
    safetyTips: [
      'Elevate your standing foot on a thin 25 lb plate so the cuffed leg sweeps cleanly across without dragging on the floor.',
      'Use light pin weights—the glute medius is a smaller muscle that fatigues quickly with strict form.',
      'Keep the working knee straight but not harshly locked.'
    ],
    alternatives: ['hip-abduction-machine', 'curtsy-lunge', 'cable-glute-kickback'],
    beginnerTip: 'Keep your upper body completely upright like a statue—your leg does not need to lift very high to fire up your outer glute.'
  },
  {
    id: 'cable-hip-adduction',
    name: 'Cable Hip Adduction',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['adductors'],
    secondaryMuscles: ['abs'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Attach an ankle cuff to the lowest cable pulley, strap it around the ankle closest to the cable tower, and stand sideways about two feet from the pulley.',
      'Hold the cable frame with your inside hand and stand tall on your outside supporting leg with a soft knee.',
      'Begin with your cuffed leg abducted gently out toward the pulley so you feel steady tension along your inner thigh.',
      'Keep your hips square and torso upright as you pull your cuffed leg smoothly downward and across the front of your standing leg.',
      'Pause briefly with a firm inner-thigh squeeze, then resist the cable slowly back out to the stretched starting position.'
    ],
    commonMistakes: [
      'Twisting your hips and swinging the leg forward turns the rep into a hip-flexor kick; move purely sideways across your midline.',
      'Leaning toward the weight stack to yank heavy plates ruins stability; lighten the weight and stay completely vertical.',
      'Allowing the cable to snap the leg rapidly outward risks straining the groin; control the eccentric slowly.'
    ],
    safetyTips: [
      'Start with a very light weight on set one to warm up the groin and inner thigh tendons safely.',
      'Stand on a low plate with your outside foot if your cuffed shoe scrapes the floor during crossover.',
      'Stop short of any sharp pulling sensation in the inner hip.'
    ],
    alternatives: ['hip-adduction-machine', 'lateral-lunge-dumbbell', 'dumbbell-sumo-squat'],
    beginnerTip: 'Use a light pin setting and focus on slowly resisting the cable as it pulls your leg back out toward the tower.'
  },
  {
    id: 'cable-goblet-squat',
    name: 'Cable Goblet Squat',
    category: 'cables',
    equipment: 'Cable Machine',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['abs', 'upper_back', 'adductors'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 90,
    steps: [
      'Attach a rope or short straight bar to a low cable pulley, grasp it with both hands, and pull it tight up against your collarbone with elbows tucked down.',
      'Step two to three feet backward facing the cable column so the cable runs at an upward angle and creates constant forward counterbalance tension.',
      'Set your feet shoulder-width apart with toes angled slightly out, brace your core, and keep your chest upright.',
      'Sit straight down between your knees into a deep squat while resisting the forward pull of the cable with your upper back and heels.',
      'Drive evenly through both feet to stand tall, keeping the attachment glued firmly against your chest the entire rep.'
    ],
    commonMistakes: [
      'Letting the cable pull your hands away from your chest rounds your shoulders forward; keep elbows tucked and rope pinned to your sternum.',
      'Standing too close to the pulley makes the cable scrape your shins; step back a couple of feet for a clean angled pull.',
      'Sitting backward onto your heels so far that your toes pop up causes instability; keep full-foot contact on the ground.'
    ],
    safetyTips: [
      'Step forward carefully to return the weight stack before letting go of the handle.',
      'Use a weight heavy enough to challenge your legs without pulling you off your feet.',
      'Maintain steady, controlled pacing so the weight stack does not bounce.'
    ],
    alternatives: ['goblet-squat', 'barbell-front-squat', 'bodyweight-squat'],
    beginnerTip: 'The angled pull of the cable lets you sit deeper and more upright than almost any other squat—great for unlocking squat depth.'
  },

  // =========================================================================
  // CALVES (6)
  // =========================================================================
  {
    id: 'standing-calf-raise-machine',
    name: 'Standing Calf Raise Machine',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['calves'],
    secondaryMuscles: [],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Adjust the shoulder pads to match your height, step onto the elevated foot block with the balls of both feet, and tuck your shoulders securely beneath the pads.',
      'Stand straight up with knees straight (just softly unlocked), abs braced, and heels hanging freely off the back edge of the block.',
      'Lower your heels slowly over two to three seconds into a deep, full Achilles and calf stretch and pause cleanly for a full second at the bottom.',
      'Drive straight up through the balls of your feet and big toes as high as possible, holding a hard peak calf squeeze at the top.',
      'Repeat smoothly without bouncing out of the bottom stretch.'
    ],
    commonMistakes: [
      'Bouncing rapidly up and down relies entirely on the springy Achilles tendon instead of actually working the calf muscle; pause dead-still for one second at the bottom.',
      'Bending and straightening the knees turns the lift into a mini squat; keep your legs completely straight throughout.',
      'Rolling outward onto the pinky toes weakens peak contraction; press firmly through the base of your big toe and second toe.'
    ],
    safetyTips: [
      'Keep your core braced and torso aligned directly over your hips so heavy shoulder-pad weight does not compress your lower back.',
      'Place enough of the forefoot on the block so your shoes cannot slip off backward under load.',
      'Stop immediately if you feel sharp pain in the Achilles tendon rather than a muscular stretch.'
    ],
    alternatives: ['leg-press-calf-raise', 'dumbbell-standing-calf-raise', 'donkey-calf-raise'],
    beginnerTip: 'Pause for one full motionless second in the bottom stretch on every single rep—cutting out the bounce makes calf training twice as effective.'
  },
  {
    id: 'seated-calf-raise-machine',
    name: 'Seated Calf Raise Machine',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['calves'],
    secondaryMuscles: [],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Sit in the seated calf machine with the balls of your feet resting firmly on the foot bar and adjust the knee pad snugly over your lower thighs just above your knees.',
      'Press up slightly through your toes to clear the front safety lever and swing the stopper handle cleanly out of the way.',
      'Lower your heels slowly all the way down until your calves reach a deep, complete stretch, holding motionless for one full second.',
      'Drive upward through the balls of your feet as high as your ankles extend, squeezing the lower calves (soleus) firmly at the top.',
      'Lower slowly back into the stretch and re-engage the safety lever securely before stepping out.'
    ],
    commonMistakes: [
      'Bouncing heavy weight quickly at the bottom uses tendon recoil instead of soleus muscle fibers; keep every bottom turnaround slow and paused.',
      'Setting the knee pad directly on top of the kneecap causes bruising and discomfort; place the pad a couple inches back on the lower thigh.',
      'Shortening the top range by stopping early limits full calf development; rise all the way up onto the balls of your feet.'
    ],
    safetyTips: [
      'Double-check that the safety latch is securely hooked back in place before letting the weight down at the end of the set.',
      'Pair seated calf raises (bent knee for soleus) with a straight-leg variation (gastrocnemius) for complete lower-leg development.',
      'Keep your posture tall rather than slouching forward over the weight lever.'
    ],
    alternatives: ['standing-calf-raise-machine', 'leg-press-calf-raise', 'single-leg-bodyweight-calf-raise'],
    beginnerTip: 'Seated calf raises target the deeper soleus muscle underneath your upper calf—keep the tempo slow with a clean pause at the bottom.'
  },
  {
    id: 'leg-press-calf-raise',
    name: 'Leg Press Calf Raise',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['calves'],
    secondaryMuscles: [],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Sit in a 45-degree or horizontal leg press machine and position the balls of your feet securely near the very bottom edge of the footplate with heels hanging free.',
      'Press the sled up to unlatch the safety catches and keep your knees straight with just a tiny soft unlock—never jammed into hyperextension.',
      'Allow the sled to flex your ankles smoothly toward you until you feel a deep calf stretch, pausing for one full second.',
      'Push the platform away strictly by extending your ankles as far as possible, driving through the big-toe side of each foot.',
      'Control the return back into the stretch and lock both safety levers securely when finished.'
    ],
    commonMistakes: [
      'Placing only the very tips of your toes on the edge risks your feet slipping off under heavy weight; keep the entire ball of each foot securely planted.',
      'Locking knees backward into painful hyperextension stresses the rear knee joint; maintain a subtle micro-bend.',
      'Pumping tiny rapid half-reps cheats the full stretch; take every rep through maximum ankle range.'
    ],
    safetyTips: [
      'Always keep the mechanical bottom safety pin set on a 45-degree leg press in case a foot slips.',
      'Wear shoes with flat, non-slick rubber soles for reliable traction against the steel plate.',
      'Slide your feet fully back onto the middle of the platform before re-racking heavy loads if needed.'
    ],
    alternatives: ['standing-calf-raise-machine', 'donkey-calf-raise', 'dumbbell-standing-calf-raise'],
    beginnerTip: 'Keep the safety stop pin engaged and make sure the full ball of your foot—not just your toes—is planted firmly on the bottom edge.'
  },
  {
    id: 'dumbbell-standing-calf-raise',
    name: 'Dumbbell Standing Calf Raise',
    category: 'free_weights',
    equipment: 'Dumbbell',
    primaryMuscles: ['calves'],
    secondaryMuscles: ['forearms'],
    trackingType: 'weight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Stand with the balls of your feet on a sturdy calf block, step edge, or stacked weight plates while holding a dumbbell in each hand at your sides (or one dumbbell while holding a rack with your free hand).',
      'Stand tall with your knees straight, core braced, and heels hanging cleanly off the back edge.',
      'Lower your heels slowly below the level of the step until your calves reach a deep stretch, pausing for one solid second.',
      'Press straight up onto the balls of your feet as high as you can, squeezing both calves hard at the peak.',
      'Lower back down under a steady two- to three-second tempo without letting momentum bounce you upward.'
    ],
    commonMistakes: [
      'Performing calf raises flat on the floor cuts off the crucial bottom stretched half of the movement; always elevate the balls of your feet.',
      'Wobbling backward and forward because of poor balance prevents hard muscle effort; hold one dumbbell and steady yourself lightly against a wall or rack.',
      'Rushing through 20 bouncy reps builds minimal muscle; use strict slow pauses instead.'
    ],
    safetyTips: [
      'Verify the block or weight plates you stand on cannot slide or tip backward when you drop your heels.',
      'Keep your ankles aligned straight rather than letting them roll outward.',
      'Set dumbbells down safely before stepping off the elevated ledge.'
    ],
    alternatives: ['standing-calf-raise-machine', 'single-leg-bodyweight-calf-raise', 'leg-press-calf-raise'],
    beginnerTip: 'Hold a single heavy dumbbell in one hand and touch a wall or rack with your other hand so balance never limits your calf burn.'
  },
  {
    id: 'single-leg-bodyweight-calf-raise',
    name: 'Single-Leg Bodyweight Calf Raise',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['calves'],
    secondaryMuscles: [],
    trackingType: 'bodyweight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 45,
    steps: [
      'Stand on the edge of a sturdy stair, plyo box, or calf block with the ball of one foot planted firmly and the other foot tucked lightly behind your working ankle.',
      'Place one hand lightly against a wall, railing, or power rack purely for balance without pulling yourself upward.',
      'Keep your working knee straight and drop your heel smoothly down below the step edge into a deep calf stretch, pausing for one second.',
      'Drive straight up onto the ball of your foot as high as possible, squeezing your calf tightly for a beat at the top.',
      'Lower slowly over two to three seconds back into full stretch, completing all reps on one leg before switching.'
    ],
    commonMistakes: [
      'Pulling upward with your supporting arm takes weight off your calf; rest just two fingertips against the wall for balance.',
      'Cutting the top height short when fatigue sets in reduces peak contraction; push all the way up through your big toe on every rep.',
      'Bouncing rapidly at the bottom turns the set into tendon springiness instead of muscle tension.'
    ],
    safetyTips: [
      'Ensure the step edge has secure grip and will not shift beneath your foot.',
      'Start with your weaker calf first and match reps cleanly on the stronger side.',
      'Hold a light dumbbell in your free hand once you can easily complete 15 strict paused reps.'
    ],
    alternatives: ['dumbbell-standing-calf-raise', 'standing-calf-raise-machine', 'seated-calf-raise-machine'],
    beginnerTip: 'Bodyweight on a single leg is surprisingly challenging—if you pause a full second at the bottom of each rep, you will feel it fast.'
  },
  {
    id: 'donkey-calf-raise',
    name: 'Donkey Calf Raise',
    category: 'machines',
    equipment: 'Machine',
    primaryMuscles: ['calves'],
    secondaryMuscles: ['hamstrings'],
    trackingType: 'weight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Step onto the foot block of a donkey calf raise machine (or set up with a dip belt hanging weight while bent over a bench) with the balls of your feet firmly planted.',
      'Hinge forward at the hips to roughly 90 degrees so your lower back rests securely under the padded lever arm and brace your forearms on the front support pad.',
      'Keep your knees straight (softly unlocked) so your calves start in a uniquely deep hip-flexed stretch.',
      'Lower your heels slowly all the way down into maximum dorsiflexion, pause for one solid second, then drive powerfully up onto the balls of your feet.',
      'Hold a hard peak squeeze at the top before controlling the descent slowly back into the stretch.'
    ],
    commonMistakes: [
      'Bending the knees during the lift eases the deep gastrocnemius stretch and turns the rep into a partial squat; keep legs straight.',
      'Letting the lower back sag or round aggressively under the pad stresses the spine; keep your abs braced and back flat.',
      'Bouncing fast out of the stretched bottom position diminishes hypertrophy and stresses the Achilles tendon.'
    ],
    safetyTips: [
      'Position the back pad solidly across your lower hips and pelvis—never high up on the mid-back.',
      'Adjust the machine pad height before loading plates so you do not have to awkwardly duck into position.',
      'Stop if you experience numbness or sharp pulling behind the knee from the stretched sciatic/hamstring line.'
    ],
    alternatives: ['standing-calf-raise-machine', 'leg-press-calf-raise', 'dumbbell-standing-calf-raise'],
    beginnerTip: 'Keep your back flat like a tabletop and pause dead-still at the bottom—the bent-hip angle stretches your upper calves deeper than standing raises.'
  },

  // =========================================================================
  // LEGS BODYWEIGHT (8)
  // =========================================================================
  {
    id: 'bodyweight-squat',
    name: 'Bodyweight Squat',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['hamstrings', 'adductors', 'abs'],
    trackingType: 'bodyweight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Stand tall with your feet roughly shoulder-width apart and toes angled slightly outward 10 to 25 degrees.',
      'Extend your arms straight out in front of you (or clasp hands at chest height) to help keep your torso balanced and upright.',
      'Brace your core, push your hips slightly back, and bend your knees smoothly to lower down between your thighs.',
      'Descend until your thighs are at least parallel to the floor while keeping both heels flat and knees tracking over your toes.',
      'Drive evenly through your full feet to stand back up tall, squeezing your glutes gently at the top.'
    ],
    commonMistakes: [
      'Letting the heels pop up onto the toes shifts balance forward; widen your stance slightly or work on ankle mobility.',
      'Allowing the knees to collapse inward toward each other strains the joints; push knees gently out over your middle toes.',
      'Rushing through shallow half-reps reduces lower-body benefit; slow down and hit full parallel depth cleanly.'
    ],
    safetyTips: [
      'Squat down to touch a sturdy chair or bench behind you if you are still building confidence with depth.',
      'Keep your chest lifted and eyes facing forward rather than staring straight down at your shoes.',
      'Exhale smoothly as you stand up to maintain steady breathing on high-rep sets.'
    ],
    alternatives: ['goblet-squat', 'wall-sit', 'cossack-squat'],
    beginnerTip: 'Reaching your arms straight out in front of you as you sit down acts like a natural counterbalance to keep your heels planted.'
  },
  {
    id: 'bodyweight-lunge',
    name: 'Bodyweight Lunge',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['hamstrings', 'adductors', 'calves'],
    trackingType: 'bodyweight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Stand tall with feet hip-width apart and place your hands on your hips or extended slightly out to the sides for balance.',
      'Take a controlled step forward (or backward for a more knee-friendly option) keeping your feet aligned on two parallel hip-width tracks.',
      'Lower your hips straight down until both knees reach approximately 90 degrees and your rear knee hovers just above the floor.',
      'Keep your torso tall, core braced, and front knee tracking directly over your middle toes with your front heel planted flat.',
      'Drive firmly through your front foot to return smoothly to the standing start position, then alternate legs.'
    ],
    commonMistakes: [
      'Stepping onto a tightrope directly in front of the back foot destroys lateral stability; keep hip-width spacing side to side.',
      'Letting the back knee smash hard onto the floor risks bruising; control the descent and stop an inch short.',
      'Folding the chest over the front knee unloads the quads; keep shoulders stacked over hips.'
    ],
    safetyTips: [
      'Switch to stepping backward (reverse lunges) if stepping forward creates front-of-knee discomfort.',
      'Lightly rest one hand on a wall or chair back while learning the balance pattern.',
      'Move smoothly rather than rushing through wobbly reps.'
    ],
    alternatives: ['dumbbell-reverse-lunge', 'dumbbell-forward-lunge', 'bodyweight-squat'],
    beginnerTip: 'Picture your feet moving along two separate train tracks rather than a single balance beam—your balance will improve instantly.'
  },
  {
    id: 'wall-sit',
    name: 'Wall Sit',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['quads'],
    secondaryMuscles: ['glutes', 'calves', 'abs'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 60,
    steps: [
      'Stand with your back flat against a smooth, sturdy wall and walk your feet forward about two feet away from the wall at shoulder-width.',
      'Slide your back smoothly down the wall until your hips and knees are both bent at crisp 90-degree angles with thighs parallel to the floor.',
      'Align your ankles directly underneath your knees with your entire foot pressed flat against the ground.',
      'Press your lower back and shoulder blades gently into the wall, let your arms hang at your sides or cross them over your chest, and hold completely still.',
      'Breathe steadily through the burn for your target duration, then push smoothly up the wall to exit safely.'
    ],
    commonMistakes: [
      'Resting hands firmly on top of your thighs lets your arms support your upper body and cheats your quads; keep hands off your legs.',
      'Sitting well above 90 degrees makes the hold much easier than intended; slide down until thighs are truly parallel to the floor.',
      'Holding your breath spikes blood pressure unnecessarily during isometric holds; take steady rhythmic breaths throughout.'
    ],
    safetyTips: [
      'Wear grippy athletic shoes so your feet cannot slide forward on slick gym floors.',
      'If deep 90-degree knee flexion irritates your knees, start slightly higher at 60 degrees and gradually work lower over weeks.',
      'Slide up cleanly or lower gently onto the floor when fatigued rather than collapsing suddenly.'
    ],
    alternatives: ['bodyweight-squat', 'leg-extension-machine', 'goblet-squat'],
    beginnerTip: 'Keep your hands off your thighs and focus on slow, calm breaths—isometric holds burn quickly but are super joint-friendly.'
  },
  {
    id: 'glute-bridge',
    name: 'Bodyweight Glute Bridge',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['glutes'],
    secondaryMuscles: ['hamstrings', 'abs'],
    trackingType: 'bodyweight_reps',
    difficulty: 'beginner',
    defaultRestSeconds: 45,
    steps: [
      'Lie flat on your back on a mat with knees bent, feet planted flat hip-width apart close to your glutes, and arms resting at your sides palms down.',
      'Flatten your lower back gently into the floor by bracing your abs and tilting your pelvis slightly upward.',
      'Drive evenly through your heels and full feet to lift your hips upward until your knees, hips, and shoulders form a straight diagonal line.',
      'Squeeze your glutes hard at the top for a full one- to two-second pause without letting your ribs flare open.',
      'Lower your hips back down slowly one smooth motion until they lightly graze the mat, then repeat.'
    ],
    commonMistakes: [
      'Thrusting the hips way too high by arching the lower back causes lumbar tightness instead of glute work; keep your ribs tucked down.',
      'Placing feet far out away from the hips shifts the contraction mostly into hamstring cramps; bring heels closer toward your glutes.',
      'Letting the knees fall inward or flop wide reduces glute stability; keep knees aligned directly over your ankles.'
    ],
    safetyTips: [
      'Keep your head and neck resting comfortably on the floor without turning sideways during the set.',
      'If your hamstrings cramp right away, scoot your heels an inch closer and focus on actively clenching your glutes before lifting.',
      'Use this exercise as both a beginner strength builder and a pre-squat warm-up.'
    ],
    alternatives: ['single-leg-glute-bridge', 'barbell-glute-bridge', 'dumbbell-hip-thrust'],
    beginnerTip: 'Before your hips even leave the mat, squeeze your glutes first and imagine tucking your tailbone slightly under—that shuts off lower-back strain.'
  },
  {
    id: 'single-leg-glute-bridge',
    name: 'Single-Leg Glute Bridge',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['glutes'],
    secondaryMuscles: ['hamstrings', 'abs', 'abductors'],
    trackingType: 'bodyweight_reps',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Lie on your back on a mat with knees bent and feet planted hip-width apart, arms resting flat at your sides for stability.',
      'Lift one leg off the floor—either hugging that knee gently toward your chest or holding the knee bent at 90 degrees—while keeping your working heel planted close to your glute.',
      'Brace your core and keep both sides of your pelvis completely level.',
      'Drive powerfully through your planted heel to elevate your hips until your working thigh aligns straight with your torso, holding a firm one-second glute squeeze at the top.',
      'Lower your hips slowly under control to lightly touch the mat, finishing all reps on one leg before switching.'
    ],
    commonMistakes: [
      'Allowing the unsupported side of the hips to sag downward twists the lower spine; keep both hip bones level to the ceiling.',
      'Pushing off the toes instead of the heel shifts tension forward into the quad; keep weight grounded through the heel and midfoot.',
      'Swinging the free leg upward for momentum cheats the working glute; hold the non-working leg completely still.'
    ],
    safetyTips: [
      'Hugging the non-working knee lightly with your hands locks the lumbar spine flat and prevents lower-back arching.',
      'Start with your weaker side first and match rep counts evenly.',
      'Stop and adjust foot distance closer if your hamstring begins cramping.'
    ],
    alternatives: ['glute-bridge', 'single-leg-hip-thrust-dumbbell', 'cable-glute-kickback'],
    beginnerTip: 'Gently hug your non-working knee toward your chest—it automatically locks your lower back flat so only your working glute lifts you.'
  },
  {
    id: 'nordic-hamstring-curl',
    name: 'Nordic Hamstring Curl',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['hamstrings'],
    secondaryMuscles: ['glutes', 'calves', 'abs'],
    trackingType: 'bodyweight_reps',
    difficulty: 'advanced',
    defaultRestSeconds: 120,
    steps: [
      'Kneel upright on a thick padded mat with your ankles anchored securely beneath a Nordic bench pad, loaded barbell, or held firmly by a partner.',
      'Extend your hips completely straight by squeezing your glutes and bracing your abs so your body forms one rigid line from knees to head.',
      'Begin leaning slowly forward from the knee joints alone, resisting gravity as hard as possible with your hamstrings through a slow three- to five-second descent.',
      'Once you can no longer hold the slow lowering, catch yourself smoothly in a push-up position with your hands as your chest nears the floor.',
      'Either pull yourself smoothly back up using your hamstrings (advanced) or give yourself a light hand push off the floor to assist back to upright kneeling.'
    ],
    commonMistakes: [
      'Bending sharply at the hips (sticking your butt backward) dramatically shortens the lever arm and removes intense hamstring tension; stay dead-straight from knees to shoulders.',
      'Free-falling forward quickly after the first 20 degrees wastes the eccentric benefit and risks catching awkwardly; fight gravity for as long as possible.',
      'Letting the lower back hyperextend instead of keeping glutes and abs locked together stresses the lumbar spine.'
    ],
    safetyTips: [
      'Use thick knee padding—kneeling under high tension on hard flooring is very uncomfortable.',
      'Loop a heavy resistance band from an overhead rack around your chest to assist both the lowering and return while building strength.',
      'Start with low volume (2 to 3 sets of 4 to 6 slow negatives) because Nordic curls produce severe hamstring soreness.'
    ],
    alternatives: ['lying-leg-curl-machine', 'seated-leg-curl-machine', 'romanian-deadlift-barbell'],
    beginnerTip: 'Do not worry about pulling yourself back up at first—slowly fighting gravity on the way down and pushing back up with your hands already builds elite hamstring strength.'
  },
  {
    id: 'sissy-squat',
    name: 'Sissy Squat',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['quads'],
    secondaryMuscles: ['abs', 'hip_flexors', 'calves'],
    trackingType: 'bodyweight_reps',
    difficulty: 'advanced',
    defaultRestSeconds: 90,
    steps: [
      'Stand tall beside a sturdy power rack upright or doorframe with feet hip-width apart and hold the support lightly with one hand for balance.',
      'Rise smoothly onto the balls of your feet, squeeze your glutes, and brace your core so your torso and thighs stay aligned in one straight line.',
      'Push your knees steadily forward and downward while leaning your straight torso backward simultaneously without breaking at the hips.',
      'Lower slowly under complete control until your knees near the floor (or to your comfortable pain-free stretch limit), feeling an intense stretch down the entire length of your quads.',
      'Drive powerfully through the balls of your feet and extend your knees smoothly to return to the tall standing start.'
    ],
    commonMistakes: [
      'Bending backward at the hips like a limbo dance turns the rep into a regular squat and ruins the extreme quad leverage; keep hips locked straight.',
      'Dropping rapidly into full knee flexion without conditioning the patellar tendons invites knee pain; build depth gradually over several weeks.',
      'Pulling hard with your supporting hand takes load away from your quads; use the upright strictly for light balance.'
    ],
    safetyTips: [
      'Always warm up your knees thoroughly with squats or light leg extensions before attempting sissy squats.',
      'Stop immediately if you feel sharp pain directly inside the kneecap rather than muscular tension across the front of the thigh.',
      'Start with partial range of motion and expand depth only as your knees feel rock-solid.'
    ],
    alternatives: ['leg-extension-machine', 'hack-squat-machine', 'pendulum-squat-machine'],
    beginnerTip: 'Hold a sturdy rack post with one hand, stay on the balls of your feet, and start with a shallow lean back until your knees adapt to the stretch.'
  },
  {
    id: 'pistol-squat',
    name: 'Pistol Squat',
    category: 'bodyweight',
    equipment: 'Bodyweight',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['hamstrings', 'abs', 'hip_flexors', 'calves'],
    trackingType: 'bodyweight_reps',
    difficulty: 'advanced',
    defaultRestSeconds: 120,
    steps: [
      'Stand tall on one working leg with your arms extended straight out in front of you and your free leg lifted straight ahead off the floor.',
      'Brace your core firmly, keep your free leg locked straight with toes pulled up so the heel clears the ground, and push your hips gently back.',
      'Bend your standing knee smoothly to lower yourself all the way down into a full deep single-leg squat while keeping your standing heel flat on the floor.',
      'Allow a slight natural forward torso lean at the very bottom to keep your center of gravity balanced over your midfoot.',
      'Drive strongly through your entire standing foot to stand smoothly back up to full lockout without touching your free foot down.'
    ],
    commonMistakes: [
      'Dropping uncontrollably into the bottom and bouncing off the calf risks knee irritation; lower slowly with full muscular control.',
      'Letting the standing heel pop up because of tight ankles throws balance forward; practice with your heel elevated on a thin plate or wearing lifting shoes.',
      'Allowing the standing knee to buckle inward under single-leg load stresses the knee; actively track the knee over your middle toes.'
    ],
    safetyTips: [
      'Progress safely by pistol squatting down to a sturdy box or holding onto a TRX strap or rack upright until you own full depth.',
      'Holding a light 5 to 10 lb weight plate straight out in front makes balance dramatically easier than pure empty-handed pistols.',
      'Never force deep single-leg flexion if you feel sharp pinching in the knee or hip.'
    ],
    alternatives: ['bulgarian-split-squat', 'single-leg-press', 'dumbbell-step-up'],
    beginnerTip: 'Start by sitting all the way down onto a knee-high bench on one leg and standing back up—gradually lower the box height as you get stronger.'
  }
];

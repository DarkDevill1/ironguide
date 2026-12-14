export const STRETCHING_MOBILITY_EXERCISES = [
  // ============================================================================
  // UPPER BODY STATIC STRETCHES (11)
  // ============================================================================
  {
    id: 'doorway-chest-stretch',
    name: 'Doorway Chest Stretch',
    category: 'stretching',
    equipment: 'Doorway',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delts', 'biceps'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Stand centered in an open doorway with one foot staggered slightly forward for balance.',
      'Place both forearms and palms flat against the doorframe with elbows bent at 90 degrees and aligned at shoulder height.',
      'Gently shift your weight onto your front foot and lean your chest forward until you feel a broad stretch across your pectorals and front shoulders.',
      'Keep your ribs tucked down and neck neutral while breathing slowly for the target hold duration.',
      'Step back gently to release tension before lowering your arms.'
    ],
    commonMistakes: [
      'Flaring the lower ribs and arching the lower back, which fakes extra depth and strains the lumbar spine instead of stretching the pecs.',
      'Letting the shoulders shrug up toward the ears, causing impingement at the front of the shoulder joint.',
      'Pushing too aggressively into the doorway, which irritates the anterior shoulder capsule.'
    ],
    safetyTips: [
      'Keep the stretch at a mild to moderate pulling sensation, never sharp pinching in the front of the shoulder.',
      'Adjust elbow height slightly lower for clavicular fibers or slightly higher for sternal fibers while keeping shoulders packed down.',
      'Exhale slowly as you lean in so your chest muscles can relax without guarding.'
    ],
    alternatives: ['floor-pec-stretch', 'lacrosse-ball-pec-release', 'band-shoulder-dislocations'],
    beginnerTip: 'Try stretching one arm at a time first so you can easily control the angle and avoid over-stretching tight front shoulders.'
  },
  {
    id: 'floor-pec-stretch',
    name: 'Floor Pec Stretch',
    category: 'stretching',
    equipment: 'Exercise Mat',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delts', 'biceps'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Lie face down on an exercise mat and extend your right arm straight out to the side at shoulder height with your palm pressed flat on the floor.',
      'Place your left hand under your left shoulder like a push-up position to control your leverage.',
      'Gently press through your left hand to roll your torso onto your right hip and side, opening your chest away from the extended arm.',
      'Bend your left knee and plant your left foot behind your right leg for stability, resting your head comfortably on the floor or a folded towel.',
      'Hold steady while breathing deeply, then roll back slowly to center and switch sides.'
    ],
    commonMistakes: [
      'Rolling too far too fast, which cranks on the anterior shoulder capsule rather than lengthening the pectoral muscle.',
      'Letting the extended shoulder hike toward the ear or lift off the mat during the roll.',
      'Holding your breath when tension builds, which keeps the chest guarded and tight.'
    ],
    safetyTips: [
      'Use your supporting hand as a brake so you can dial in the exact stretch intensity millimeter by millimeter.',
      'If you feel tingling or numbness down your arm, reduce the rotation immediately and bend the extended elbow slightly.',
      'Rest your temple on a yoga block or folded towel if your neck feels strained.'
    ],
    alternatives: ['doorway-chest-stretch', 'lacrosse-ball-pec-release', 'thoracic-open-book-rotation'],
    beginnerTip: 'Start with only a tiny roll off your stomach—even a 20-degree turn delivers a deep chest stretch when your shoulder stays glued to the floor.'
  },
  {
    id: 'cross-body-shoulder-stretch',
    name: 'Cross-Body Shoulder Stretch',
    category: 'stretching',
    equipment: 'Bodyweight',
    primaryMuscles: ['rear_delts'],
    secondaryMuscles: ['upper_back', 'side_delts'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Stand or sit tall with your chest lifted and both shoulder blades resting down and back.',
      'Bring your right arm straight across the front of your chest at roughly collarbone height.',
      'Hook your left forearm or hand just above your right elbow—avoiding pressure directly on the elbow joint.',
      'Gently draw your right arm closer to your torso while actively keeping your right shoulder depressed away from your ear.',
      'Hold the stretch smoothly for the prescribed time, then slowly release and repeat on the opposite arm.'
    ],
    commonMistakes: [
      'Rotating the entire torso with the arm, which removes tension from the posterior deltoid.',
      'Pressing directly onto the elbow joint instead of the back of the upper arm, creating joint discomfort.',
      'Allowing the stretched shoulder to elevate toward the jaw, reducing the posterior capsule stretch.'
    ],
    safetyTips: [
      'Keep your shoulders squared straight ahead throughout the hold to isolate the rear deltoid.',
      'Stop immediately if you feel pinching at the front inside crease of the shoulder joint.',
      'Breathe steadily and relax your trapezius on every exhale.'
    ],
    alternatives: ['sleeper-shoulder-stretch', 'thread-the-needle', 'arm-circles'],
    beginnerTip: 'Pin your stretched shoulder blade lightly down toward your back pocket before pulling your arm across so you feel it right in the back of the shoulder.'
  },
  {
    id: 'overhead-tricep-stretch',
    name: 'Overhead Tricep Stretch',
    category: 'stretching',
    equipment: 'Bodyweight',
    primaryMuscles: ['triceps'],
    secondaryMuscles: ['lats', 'side_delts'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Stand or sit upright with your core braced lightly and your ribcage stacked over your pelvis.',
      'Reach your right arm straight overhead, then bend your right elbow to lower your hand down toward the center of your upper back.',
      'Reach your left hand up to grasp your right elbow gently.',
      'Apply light downward and slightly inward pressure on the elbow while keeping your head upright and chin neutral.',
      'Hold for the target duration, release slowly, and switch arms.'
    ],
    commonMistakes: [
      'Pushing the head forward and looking down to make room for the arm, which strains the cervical spine.',
      'Arching the lower back aggressively to fake overhead shoulder mobility.',
      'Pulling the elbow too forcefully across the midline, causing shoulder impingement.'
    ],
    safetyTips: [
      'Brace your abs slightly so your ribs stay down while your upper arm stays close to your ear.',
      'If reaching your elbow overhead feels tight, hold a towel in both hands behind your back to assist gently.',
      'Keep the elbow pointing upward rather than flaring out to the side.'
    ],
    alternatives: ['childs-pose-lat-stretch', 'standing-lat-side-stretch', 'dead-hang-shoulder-decompression'],
    beginnerTip: 'Gently press the back of your head into your forearm as a reminder to keep your neck tall instead of slouching forward.'
  },
  {
    id: 'sleeper-shoulder-stretch',
    name: 'Sleeper Shoulder Stretch',
    category: 'stretching',
    equipment: 'Exercise Mat',
    primaryMuscles: ['rear_delts'],
    secondaryMuscles: ['upper_back'],
    trackingType: 'time',
    difficulty: 'intermediate',
    defaultRestSeconds: 30,
    steps: [
      'Lie on your right side on a mat with your head supported by a pillow or yoga block and your knees bent comfortably.',
      'Stack your right shoulder blade firmly beneath you, then roll your torso backward about 20 to 30 degrees so you are not crushing the front of the shoulder.',
      'Extend your right upper arm straight out in front of you at slightly below shoulder height and bend the elbow to 90 degrees so your forearm points toward the ceiling.',
      'Place your left hand on your right wrist and gently press your right forearm down toward the floor into internal rotation until you feel a deep stretch in the back of the shoulder.',
      'Hold gently without forcing your hand to the floor, release slowly, and switch sides.'
    ],
    commonMistakes: [
      'Lying squarely on the point of the shoulder at 90 degrees, which often causes sharp anterior shoulder pinching.',
      'Forcing the wrist all the way to the floor despite tissue tightness, irritating the rotator cuff tendons.',
      'Letting the stretched shoulder shrug up toward the ear as you press down.'
    ],
    safetyTips: [
      'Roll slightly back onto your shoulder blade before applying any downward pressure—this simple adjustment protects the front of the joint.',
      'Never push through sharp pain in the front of the shoulder; you should only feel a dull stretch in the posterior shoulder.',
      'Use minimal finger pressure and rely on slow exhales to gain range.'
    ],
    alternatives: ['cross-body-shoulder-stretch', 'thread-the-needle', 'band-shoulder-dislocations'],
    beginnerTip: 'Leaning back slightly onto your shoulder blade instead of staying dead-stacked on your side makes this stretch far safer and more comfortable.'
  },
  {
    id: 'childs-pose-lat-stretch',
    name: "Child's Pose Lat Stretch",
    category: 'stretching',
    equipment: 'Exercise Mat',
    primaryMuscles: ['lats'],
    secondaryMuscles: ['upper_back', 'lower_back', 'triceps'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Kneel on an exercise mat with your big toes touching and your knees spread slightly wider than hip-width apart.',
      'Sit your hips back toward your heels and walk both hands straight out in front of you as far as comfortable.',
      'Press your palms or outer edges of your hands gently into the floor and allow your chest and forehead to melt toward the mat.',
      'To intensify one side at a time, walk both hands diagonally to the left while anchoring your right hip down to stretch the right lat, then repeat on the opposite side.',
      'Breathe deeply into your back and side ribs throughout the hold before walking your hands back upright.'
    ],
    commonMistakes: [
      'Hunching the shoulders tightly around the ears instead of letting the armpits sink toward the floor.',
      'Lifting the hips far away from the heels when walking the hands sideways, which reduces the lat stretch.',
      'Forcing deep knee flexion despite knee discomfort instead of placing a folded towel behind the knees.'
    ],
    safetyTips: [
      'Place a rolled towel or cushion between your calves and thighs if deep knee bending feels uncomfortable.',
      'Rest your forehead on a yoga block or folded mat to keep your neck completely relaxed.',
      'Focus on slow nasal inhales that expand your ribcage outward against your thighs.'
    ],
    alternatives: ['standing-lat-side-stretch', 'dead-hang-shoulder-decompression', 'foam-roll-lats'],
    beginnerTip: 'Walk both hands to one side and place your outside hand right on top of the other to feel an immediate, unmistakable stretch down the side of your back.'
  },
  {
    id: 'standing-lat-side-stretch',
    name: 'Standing Lat Side Stretch',
    category: 'stretching',
    equipment: 'Bodyweight',
    primaryMuscles: ['lats', 'obliques'],
    secondaryMuscles: ['triceps', 'lower_back'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Stand tall with your feet hip-width apart or cross your right foot slightly behind your left foot for a deeper lateral stretch.',
      'Raise your right arm straight overhead and gently hold your right wrist with your left hand.',
      'Inhale to lengthen upward through your spine, then exhale as you bend smoothly to the left while nudging your right hip outward to the right.',
      'Keep your chest facing forward rather than collapsing downward toward the floor.',
      'Hold for the target duration while breathing into your stretched right ribcage, then return to center and switch sides.'
    ],
    commonMistakes: [
      'Twisting or collapsing the chest forward, which turns a lateral lat stretch into a hunched forward bend.',
      'Pulling aggressively on the wrist with a shrugged shoulder, straining the neck and shoulder joint.',
      'Overarching the lower back instead of keeping a gentle pelvic brace.'
    ],
    safetyTips: [
      'Imagine moving strictly between two panes of glass so your bend stays purely sideways.',
      'Keep a tiny softness in your knees to prevent locking the joints and straining the lower back.',
      'For added stability, you can also perform this while lightly holding a sturdy rack post or doorframe.'
    ],
    alternatives: ['childs-pose-lat-stretch', 'overhead-tricep-stretch', 'dead-hang-shoulder-decompression'],
    beginnerTip: 'Think about reaching UP toward the ceiling first and THEN curving sideways—this keeps your lower back happy and lengthens your whole side.'
  },
  {
    id: 'biceps-wall-stretch',
    name: 'Biceps Wall Stretch',
    category: 'stretching',
    equipment: 'Wall',
    primaryMuscles: ['biceps'],
    secondaryMuscles: ['chest', 'front_delts', 'forearms'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Stand sideways next to a wall, about an arm-length away, with your right side facing the wall.',
      'Extend your right arm straight behind you at shoulder height and press your palm flat against the wall with your fingers pointing backward or slightly downward.',
      'Keep your right elbow completely straight and your right shoulder blade pulled gently down away from your ear.',
      'Slowly rotate your chest and feet away from the wall until you feel a clear stretch along the front of your upper arm and forearm.',
      'Hold steady while breathing calmly, then unwind slowly before switching sides.'
    ],
    commonMistakes: [
      'Bending the elbow, which immediately takes the stretch off the biceps muscle.',
      'Letting the shoulder roll forward and shrug upward, pinching the front of the shoulder capsule.',
      'Turning too quickly and aggressively, which can irritate the nerve pathways running down the arm.'
    ],
    safetyTips: [
      'Stop and dial back the rotation immediately if you notice tingling, zapping, or numbness in your fingers.',
      'Lower your hand slightly below shoulder height if you feel tightness in the front of the shoulder joint.',
      'Step smoothly back toward the wall before taking your hand off to avoid a sudden snap-back.'
    ],
    alternatives: ['doorway-chest-stretch', 'wrist-flexor-stretch', 'floor-pec-stretch'],
    beginnerTip: 'Turn your fingers straight behind you (or slightly down) and keep your elbow straight—you will need only a tiny chest turn to feel your biceps lengthen.'
  },
  {
    id: 'wrist-flexor-stretch',
    name: 'Wrist Flexor Stretch',
    category: 'stretching',
    equipment: 'Bodyweight',
    primaryMuscles: ['forearms'],
    secondaryMuscles: ['biceps'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Stand or sit tall and extend your right arm straight out in front of you at shoulder height with your elbow locked straight.',
      'Turn your right palm to face away from you with your fingers pointing toward the floor.',
      'Use your left hand to grasp your right fingers—including the thumb gently if comfortable—and draw your hand back toward your body.',
      'Keep your right shoulder relaxed down and feel a steady stretch along the underside of your forearm and inner wrist.',
      'Hold for the prescribed time, release slowly, and switch arms.'
    ],
    commonMistakes: [
      'Bending the elbow during the pull, which slackens the forearm flexor muscles crossing the elbow.',
      'Yanking only on the fingertips with excessive force, irritating the finger joints instead of stretching the forearm.',
      'Hunching the shoulders up toward the ears while holding the arm extended.'
    ],
    safetyTips: [
      'Apply gentle, even pressure across the base of the fingers and palm rather than cranking individual knuckles.',
      'Ease off immediately if you feel sharp pain on the back (dorsal side) of the wrist joint.',
      'Great to perform after heavy pulling, deadlifts, or curls to relieve forearm tightness.'
    ],
    alternatives: ['wrist-extensor-stretch', 'wrist-circles-and-prep', 'biceps-wall-stretch'],
    beginnerTip: 'Keep your elbow completely straight and pull back lightly—your forearm flexors respond much better to calm, steady tension than hard yanking.'
  },
  {
    id: 'wrist-extensor-stretch',
    name: 'Wrist Extensor Stretch',
    category: 'stretching',
    equipment: 'Bodyweight',
    primaryMuscles: ['forearms'],
    secondaryMuscles: [],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Extend your right arm straight in front of you at shoulder height with your elbow straight and palm facing downward.',
      'Flex your right wrist downward so your fingers point toward the floor and the back of your hand faces forward.',
      'Place your left palm gently against the back of your right hand near the knuckles.',
      'Draw your right hand smoothly back toward your body until you feel a comfortable stretch along the top outer edge of your forearm.',
      'Hold steadily while relaxing your shoulder, then release gently and switch sides.'
    ],
    commonMistakes: [
      'Clenching the fist tightly while forcing the wrist down aggressively, which can overstretch sensitive tendons.',
      'Allowing the elbow to bend, reducing tension across the outer forearm extensors.',
      'Elevating the shoulder toward the ear throughout the hold.'
    ],
    safetyTips: [
      'Use light pressure—the extensor muscles on top of the forearm are smaller and fatigue quickly.',
      'Stop if you feel sharp pinching on the palm side of the wrist.',
      'Pair this with the Wrist Flexor Stretch to keep both sides of your forearms balanced.'
    ],
    alternatives: ['wrist-flexor-stretch', 'wrist-circles-and-prep', 'biceps-wall-stretch'],
    beginnerTip: 'Start with open, relaxed fingers before ever trying a closed fist so the stretch stays smooth and comfortable across the top of your forearm.'
  },
  {
    id: 'upper-trap-neck-stretch',
    name: 'Upper Trap Neck Stretch',
    category: 'stretching',
    equipment: 'Bodyweight',
    primaryMuscles: ['traps'],
    secondaryMuscles: ['upper_back'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Sit or stand tall with your spine stacked and both shoulders relaxed down.',
      'Reach your right hand down toward the floor or hook it gently under the edge of your seat to anchor your right shoulder blade down.',
      'Tilt your left ear directly toward your left shoulder while keeping your nose pointing straight ahead.',
      'Place your left hand lightly on top of the right side of your head, using only the natural weight of your arm to deepen the stretch along the right side of your neck and upper trap.',
      'Hold gently with slow breaths, then release your hand and bring your head smoothly back to center before switching sides.'
    ],
    commonMistakes: [
      'Pulling hard on the head with the hand, which can strain delicate cervical neck joints and nerves.',
      'Letting the opposite shoulder lift up toward the ear, canceling out the upper trapezius stretch.',
      'Slouching the upper back or jutting the chin forward instead of staying tall.'
    ],
    safetyTips: [
      'Let gravity and the resting weight of your hand do the work—never crank or bounce your neck.',
      'Stop immediately if you experience dizziness, radiating pain, or tingling down your arm.',
      'Move out of the stretch very slowly when releasing to avoid a sudden muscle spasm.'
    ],
    alternatives: ['childs-pose-lat-stretch', 'cross-body-shoulder-stretch', 'foam-roll-upper-back'],
    beginnerTip: 'Anchor your opposite hand gently behind your back or under your chair seat—you will feel a clean neck stretch without needing to pull hard on your head.'
  },

  // ============================================================================
  // LOWER BODY STATIC STRETCHES (12)
  // ============================================================================
  {
    id: 'standing-quad-stretch',
    name: 'Standing Quad Stretch',
    category: 'stretching',
    equipment: 'Bodyweight',
    primaryMuscles: ['quads'],
    secondaryMuscles: ['hip_flexors'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Stand upright near a wall or rack for light balance support with your feet together.',
      'Shift your weight onto your left leg with a soft micro-bend in the standing knee, then bend your right knee to bring your right heel toward your glute.',
      'Reach back with your right hand and grasp the top of your right foot or ankle.',
      'Keep both knees side by side pointing straight down, gently tuck your tailbone under, and squeeze your right glute to deepen the stretch down the front of your thigh.',
      'Hold steady while breathing smoothly, then lower your foot with control and switch legs.'
    ],
    commonMistakes: [
      'Allowing the bent knee to flare far out to the side or drift forward, which reduces the stretch on the rectus femoris.',
      'Arching the lower back excessively instead of tucking the pelvis neutral.',
      'Pulling the ankle sideways and twisting the knee joint.'
    ],
    safetyTips: [
      'Hold onto a wall, bench, or rack so you can relax into the stretch instead of fighting for balance.',
      'If you feel pinching in the knee, ease off how close you pull your heel to your glute or use a towel looped around your ankle.',
      'Engage your glute lightly on the stretched side to protect your lower back.'
    ],
    alternatives: ['couch-stretch', 'walking-quad-pulls', 'foam-roll-quads'],
    beginnerTip: 'Keep one hand lightly on a wall and gently squeeze the glute on the leg you are stretching—you will feel the stretch move straight into the front of your thigh.'
  },
  {
    id: 'couch-stretch',
    name: 'Couch Stretch',
    category: 'stretching',
    equipment: 'Wall',
    primaryMuscles: ['quads', 'hip_flexors'],
    secondaryMuscles: ['glutes'],
    trackingType: 'time',
    difficulty: 'intermediate',
    defaultRestSeconds: 45,
    steps: [
      'Place a folded exercise mat or foam pad right against the base of a wall or flat weight bench.',
      'Kneel on all fours facing away from the wall, slide your right knee onto the pad near the wall, and point your right shin and toes straight up the wall.',
      'Step your left foot forward into a sturdy 90-degree half-kneeling lunge position with your hands resting on the floor or your front knee.',
      'Brace your abs, squeeze your right glute firmly to tuck your pelvis under, and slowly bring your torso upright only as far as you can without arching your lower back.',
      'Hold with controlled breathing, then place your hands back down to step out safely and switch sides.'
    ],
    commonMistakes: [
      'Throwing the chest straight back against the wall by hyperextending the lower back, which causes lumbar pain and misses the hip flexor.',
      'Forgetting to squeeze the glute on the trailing leg, letting the pelvis dump forward.',
      'Placing the back knee directly on hard gym flooring without padding.'
    ],
    safetyTips: [
      'Always use a thick pad or folded mat under the kneeling knee to protect the kneecap.',
      'If upright posture is too intense, move your back knee several inches away from the wall or keep your hands on yoga blocks.',
      'Keep your breathing calm; this is an intense stretch and holding your breath spikes muscle guarding.'
    ],
    alternatives: ['kneeling-hip-flexor-stretch', 'standing-quad-stretch', 'foam-roll-quads'],
    beginnerTip: 'Start with your back knee 6 to 12 inches away from the wall and stay leaning slightly forward until your quads adapt to this deep stretch.'
  },
  {
    id: 'kneeling-hip-flexor-stretch',
    name: 'Kneeling Hip Flexor Stretch',
    category: 'stretching',
    equipment: 'Exercise Mat',
    primaryMuscles: ['hip_flexors'],
    secondaryMuscles: ['quads', 'glutes'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Kneel on a mat with your right knee down and your left foot planted flat in front of you so both knees form roughly 90-degree angles.',
      'Stack your shoulders directly over your hips and rest your hands on your hips or front thigh.',
      'Perform a posterior pelvic tilt by gently tucking your tailbone under and squeezing your right glute firmly.',
      'Maintain that pelvic tuck as you glide your hips forward just a few inches until you feel a clear stretch across the front of your right hip.',
      'Optional: raise your right arm overhead to lengthen the psoas further; hold smoothly, then switch sides.'
    ],
    commonMistakes: [
      'Lunging far forward while letting the lower back arch heavily, which jams the lumbar spine without actually stretching the hip flexor.',
      'Letting the front knee cave inward or the front heel lift off the ground.',
      'Rushing into maximum forward shift before tucking the pelvis.'
    ],
    safetyTips: [
      'Pad your kneeling knee with a folded mat or foam pad for comfort.',
      'Focus on the pelvic tuck first—a properly tucked hip needs only a 2-inch forward shift to produce a strong stretch.',
      'Keep your torso tall and core lightly engaged throughout the hold.'
    ],
    alternatives: ['couch-stretch', 'worlds-greatest-stretch', 'standing-quad-stretch'],
    beginnerTip: 'Imagine zipping up a tight pair of jeans and squeezing your back glute BEFORE shifting forward—that tiny tuck unlocks the real hip flexor stretch.'
  },
  {
    id: 'standing-hamstring-stretch',
    name: 'Standing Hamstring Stretch',
    category: 'stretching',
    equipment: 'Bodyweight',
    primaryMuscles: ['hamstrings'],
    secondaryMuscles: ['calves', 'lower_back'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Stand upright with your feet hip-width apart, then step your right foot about one foot-length forward and plant your right heel with toes pulled upward.',
      'Keep your right leg mostly straight with just a soft unlock at the knee, and bend your left supporting knee slightly.',
      'Place your hands lightly on your left thigh or hips for support while keeping your chest proud and back flat.',
      'Hinge smoothly forward from your hips—pushing your glutes straight back—until you feel an even stretch along the back of your right thigh.',
      'Hold steady while breathing deeply, then stand back up with a flat back and switch legs.'
    ],
    commonMistakes: [
      'Rounding the lower back and reaching frantically for the toes, which stresses lumbar discs instead of lengthening the hamstrings.',
      'Pressing hands directly down onto the straight knee joint.',
      'Locking the front knee aggressively backward into hyperextension.'
    ],
    safetyTips: [
      'Rest your hands only on your bent thigh or hips—never push downward onto your straight knee.',
      'Stop hinging the moment your lower back starts to round; hamstring flexibility improves fastest with a neutral spine.',
      'Ease off slightly if you feel sharp pulling directly behind the knee crease.'
    ],
    alternatives: ['seated-hamstring-stretch', 'downward-facing-dog', 'foam-roll-hamstrings'],
    beginnerTip: 'Think about sticking your tailbone out behind you with a proud chest—you do not need to touch your toes to get a fantastic hamstring stretch.'
  },
  {
    id: 'seated-hamstring-stretch',
    name: 'Seated Hamstring Stretch',
    category: 'stretching',
    equipment: 'Exercise Mat',
    primaryMuscles: ['hamstrings'],
    secondaryMuscles: ['calves', 'lower_back'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Sit tall on an exercise mat with your right leg extended straight in front of you and your left knee bent so the sole of your left foot rests against your inner right thigh.',
      'Flex your right ankle gently so your toes point upward toward the ceiling.',
      'Sit right up onto your sit bones with a long, tall spine rather than slumping backward.',
      'Hinge forward from your hips, walking your hands along your shin or looping a towel around your foot, until you feel a smooth stretch down the back of your extended thigh.',
      'Breathe slowly into the hold without bouncing, then sit tall and repeat on the opposite side.'
    ],
    commonMistakes: [
      'Slumping the shoulders and curving the entire spine just to grab the toes.',
      'Bouncing up and down (ballistic pulling), which triggers a protective tightness reflex.',
      'Letting the extended foot roll far out to the side instead of staying upright.'
    ],
    safetyTips: [
      'Sit on the edge of a folded towel or yoga block if your pelvis tilts backward when sitting on the floor.',
      'Keep a tiny micro-bend in the extended knee if you feel tension right behind the knee rather than the mid-thigh.',
      'Use a resistance band or towel looped around the foot so you can keep your chest lifted and shoulders relaxed.'
    ],
    alternatives: ['standing-hamstring-stretch', 'foam-roll-hamstrings', 'downward-facing-dog'],
    beginnerTip: 'Loop a gym towel or light band around your foot so you can lean forward with a straight back instead of hunching to reach your toes.'
  },
  {
    id: 'figure-four-glute-stretch',
    name: 'Figure-Four Glute Stretch',
    category: 'stretching',
    equipment: 'Exercise Mat',
    primaryMuscles: ['glutes'],
    secondaryMuscles: ['abductors', 'lower_back'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Lie flat on your back on a mat with both knees bent and feet planted hip-width apart.',
      'Cross your right ankle over your left thigh just above the knee, creating a figure-four shape with your legs.',
      'Flex your right foot gently to keep your ankle and knee aligned and protected.',
      'Thread your hands around the back of your left thigh and gently draw your left knee toward your chest until you feel a deep stretch in your right outer hip and glute.',
      'Keep your head, shoulders, and tailbone resting softly on the mat throughout the hold, then lower slowly and switch sides.'
    ],
    commonMistakes: [
      'Curling the tailbone and lower back completely off the mat, which decreases the hip stretch and strains the spine.',
      'Lifting the head and straining the neck to reach the back of the thigh.',
      'Allowing the crossed ankle to flop loosely, putting torque on the outside of the knee.'
    ],
    safetyTips: [
      'Keep the crossed foot lightly flexed (toes pulled back toward the shin) to stabilize the knee joint.',
      'If reaching your thigh lifts your head off the floor, wrap a towel around your thigh or place your bottom foot against a wall.',
      'This is a joint-friendly alternative whenever Pigeon Pose feels too intense on the knees.'
    ],
    alternatives: ['pigeon-pose', 'foam-roll-glutes', 'ninety-ninety-hip-switches'],
    beginnerTip: 'Keep your head and tailbone glued flat on the mat—if your hands cannot comfortably reach behind your thigh, loop a towel around it instead.'
  },
  {
    id: 'pigeon-pose',
    name: 'Pigeon Pose',
    category: 'stretching',
    equipment: 'Exercise Mat',
    primaryMuscles: ['glutes'],
    secondaryMuscles: ['hip_flexors', 'abductors'],
    trackingType: 'time',
    difficulty: 'intermediate',
    defaultRestSeconds: 45,
    steps: [
      'Start on all fours or in Downward-Facing Dog on a mat, then bring your right knee forward behind your right wrist and angle your right shin slightly diagonally across the mat.',
      'Slide your left leg straight back behind you with the top of your left foot resting flat on the floor.',
      'Square your hips toward the front of the mat by gently drawing your right hip back and rolling your left hip bone down toward the floor.',
      'Stay tall on your hands for a moderate stretch, or slowly walk your hands forward onto your forearms to deepen the stretch in your right glute and left hip flexor.',
      'Hold with slow, steady breaths, then press into your palms to step back gently and switch sides.'
    ],
    commonMistakes: [
      'Forcing the front shin completely parallel to the top of the mat, which twists and strains the knee joint.',
      'Rolling heavily onto the right hip buttock instead of keeping the pelvis level and squared.',
      'Letting the back leg drift out to the side instead of extending straight back.'
    ],
    safetyTips: [
      'Slide a folded towel or yoga block under your front hip if it hovers high off the floor—this keeps your pelvis level and knee safe.',
      'Never push through pain in the front knee; if you feel knee pressure, immediately switch to Figure-Four Glute Stretch.',
      'Keep your front foot lightly flexed to protect the knee ligaments.'
    ],
    alternatives: ['figure-four-glute-stretch', 'ninety-ninety-hip-switches', 'foam-roll-glutes'],
    beginnerTip: 'Tuck your front heel closer toward your opposite hip and slide a folded towel under your glute so your hips feel supported and your knee stays completely happy.'
  },
  {
    id: 'butterfly-adductor-stretch',
    name: 'Butterfly Adductor Stretch',
    category: 'stretching',
    equipment: 'Exercise Mat',
    primaryMuscles: ['adductors'],
    secondaryMuscles: ['hip_flexors', 'glutes'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Sit upright on an exercise mat and bring the soles of both feet together in front of you, allowing your knees to fall naturally outward.',
      'Hold onto your ankles or feet while drawing your heels to a comfortable distance from your pelvis.',
      'Lengthen up through the crown of your head so your spine stays tall rather than rounded.',
      'Gently hinge forward from your hips and allow gravity—or light forearm pressure on your inner thighs—to guide your knees closer to the floor.',
      'Hold smoothly with relaxed breathing before slowly lifting your knees back together with your hands.'
    ],
    commonMistakes: [
      'Flapping the knees rapidly up and down, which tightens the groin muscles rather than helping them lengthen.',
      'Rounding the back heavily and pulling on the toes to yank the head downward.',
      'Jamming the elbows forcefully into the knee joints instead of resting softly against the inner thighs.'
    ],
    safetyTips: [
      'Sit on a folded towel or low cushion if your knees sit high and your lower back rounds.',
      'Slide your feet slightly farther away from your body if you feel inner-knee pinching.',
      'Use your hands to gently guide your knees back together when exiting the stretch.'
    ],
    alternatives: ['frog-stretch', 'deep-squat-pry-hold', 'foam-roll-adductors'],
    beginnerTip: 'Sit on the edge of a folded mat or cushion—elevating your hips even two inches helps your knees drop naturally and keeps your spine tall.'
  },
  {
    id: 'frog-stretch',
    name: 'Frog Stretch',
    category: 'stretching',
    equipment: 'Exercise Mat',
    primaryMuscles: ['adductors'],
    secondaryMuscles: ['hip_flexors', 'glutes'],
    trackingType: 'time',
    difficulty: 'intermediate',
    defaultRestSeconds: 45,
    steps: [
      'Begin on hands and knees on a generously padded mat or two mats placed side by side.',
      'Slowly slide your knees apart as wide as comfortable while keeping your knees aligned directly with your hips.',
      'Angle your shins straight back parallel to each other and turn the inner edges of your feet flat onto the floor.',
      'Lower down onto your forearms, brace your core gently to prevent lower-back sagging, and slowly shift your hips slightly backward until you feel a deep inner-thigh stretch.',
      'Hold steady with slow exhales, then shift your weight forward onto your hands to bring your knees together carefully.'
    ],
    commonMistakes: [
      'Letting the lower back sag heavily toward the floor, which pinches the lumbar spine and hip joints.',
      'Sliding the knees wide too quickly, risking an inner-thigh groin strain.',
      'Allowing the feet to pull together behind the body instead of keeping shins parallel.'
    ],
    safetyTips: [
      'Always pad under both inner knees to avoid painful pressure on the floor.',
      'Move backward in tiny increments—even a one-inch shift dramatically increases adductor tension.',
      'Exit slowly by walking your hands forward and bringing one knee in at a time.'
    ],
    alternatives: ['butterfly-adductor-stretch', 'quadruped-rock-backs', 'foam-roll-adductors'],
    beginnerTip: 'Go slower than you think you need to—start with a modest knee width and gently rock backward just an inch at a time while exhaling.'
  },
  {
    id: 'wall-calf-stretch-gastrocnemius',
    name: 'Wall Calf Stretch (Gastrocnemius)',
    category: 'stretching',
    equipment: 'Wall',
    primaryMuscles: ['calves'],
    secondaryMuscles: ['hamstrings'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Stand facing a wall at about arm-length distance and place both palms flat against the wall at chest height.',
      'Step your right foot straight back two to three feet, keeping your right knee completely straight and both feet pointing straight ahead.',
      'Press your right heel firmly down into the floor while bending your left front knee smoothly toward the wall.',
      'Lean your hips forward in a straight line from heel to head until you feel a clear stretch high in the back of your right calf.',
      'Hold steadily without bouncing, then step forward and switch legs.'
    ],
    commonMistakes: [
      'Turning the back foot outward like a duck, which collapses the arch and bypasses a clean calf stretch.',
      'Allowing the back heel to lift off the floor, removing tension from the gastrocnemius.',
      'Bending at the waist and sticking the hips back instead of keeping the body straight.'
    ],
    safetyTips: [
      'Keep your back toes pointing dead straight toward the wall to protect the ankle and plantar fascia.',
      'Stay within a moderate stretch; aggressive bouncing can irritate the Achilles tendon.',
      'Pair this straight-knee stretch with the Bent-Knee Calf Stretch to cover both major calf muscles.'
    ],
    alternatives: ['bent-knee-calf-stretch-soleus', 'downward-facing-dog', 'foam-roll-calves'],
    beginnerTip: 'Double-check that your back toes point straight forward at the wall—turning your foot out makes the stretch feel easier only because you are cheating the calf.'
  },
  {
    id: 'bent-knee-calf-stretch-soleus',
    name: 'Bent-Knee Calf Stretch (Soleus)',
    category: 'stretching',
    equipment: 'Wall',
    primaryMuscles: ['calves'],
    secondaryMuscles: [],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Stand closer to a wall than in a standard calf stretch, placing both hands flat on the wall at chest height.',
      'Step your right foot back only about one to one-and-a-half feet with both feet pointing straight ahead.',
      'Keep your right heel firmly glued to the floor while gently bending BOTH knees, sinking your weight slightly downward.',
      'Drive your right knee forward over your right toes until you feel a deep stretch low in the calf near your Achilles tendon.',
      'Hold calmly while breathing smoothly, then straighten up and switch legs.'
    ],
    commonMistakes: [
      'Standing too far back, which forces the back heel to pop up as soon as the knee bends.',
      'Keeping the back knee straight, which shifts the stretch back to the upper calf instead of the soleus.',
      'Letting the back knee collapse inward toward the big toe.'
    ],
    safetyTips: [
      'Ensure the heel stays planted throughout the hold; shorten your stance if it lifts.',
      'Ease off immediately if you feel a sharp pinch in the very front of the ankle crease.',
      'This stretch is especially valuable for improving squat depth and running mechanics.'
    ],
    alternatives: ['wall-calf-stretch-gastrocnemius', 'ankle-dorsiflexion-rocks', 'foam-roll-calves'],
    beginnerTip: 'Take a shorter step back than you normally do for a calf stretch, then bend your back knee while keeping that heel glued to the floor.'
  },
  {
    id: 'supine-spinal-twist',
    name: 'Supine Spinal Twist',
    category: 'stretching',
    equipment: 'Exercise Mat',
    primaryMuscles: ['lower_back', 'obliques'],
    secondaryMuscles: ['glutes', 'chest'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Lie flat on your back on an exercise mat with your arms extended out to the sides in a T-shape and palms facing up.',
      'Hug your right knee in toward your chest while keeping your left leg extended straight on the floor.',
      'Use your left hand to gently guide your right knee across your body toward the floor on your left side.',
      'Keep your right shoulder blade anchored down toward the mat and turn your head softly to look toward your right hand if comfortable.',
      'Take slow, deep belly breaths as your back and hip unwind, then bring your knee back to center and repeat on the opposite side.'
    ],
    commonMistakes: [
      'Forcing the knee all the way to the floor while letting the opposite shoulder pop high off the mat.',
      'Cranking aggressively on the knee with the hand, which over-rotates the lumbar spine.',
      'Holding your breath instead of letting exhales soften your lower back and glutes.'
    ],
    safetyTips: [
      'Prioritize keeping your opposite shoulder blade heavy on the mat—your knee does not need to touch the floor.',
      'Place a pillow or yoga block under your crossing knee for gentle support if you have a sensitive lower back.',
      'Exit slowly by engaging your core lightly to roll your knee back to center.'
    ],
    alternatives: ['thoracic-open-book-rotation', 'figure-four-glute-stretch', 'cat-cow-stretch'],
    beginnerTip: 'Your knee does not need to touch the floor—let gravity gently draw it over while focusing on keeping your opposite shoulder relaxed against the mat.'
  },

  // ============================================================================
  // DYNAMIC WARM-UPS (12)
  // ============================================================================
  {
    id: 'arm-circles',
    name: 'Arm Circles',
    category: 'stretching',
    equipment: 'Bodyweight',
    primaryMuscles: ['front_delts', 'side_delts'],
    secondaryMuscles: ['rear_delts', 'upper_back', 'chest'],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Stand tall with your feet hip-width apart, core lightly braced, and both arms extended straight out to your sides at shoulder height.',
      'Begin making small, controlled forward circles from your shoulder joints while keeping your ribs down and neck relaxed.',
      'Gradually widen the circles with each rotation until you are sweeping through a full, comfortable pain-free range of motion.',
      'Complete your target reps moving forward, pause briefly, then reverse direction for an equal number of backward circles.'
    ],
    commonMistakes: [
      'Flailing the arms wildly using torso momentum, which arches the lower back and ignores shoulder control.',
      'Shrugging the shoulders up toward the ears as the circles get larger.',
      'Moving too fast without feeling smooth rotation through the shoulder blades.'
    ],
    safetyTips: [
      'Keep circles smaller at first until your shoulder joints feel warm and lubricated.',
      'Reduce the circle diameter if you hear painful clicking or feel pinching at the top of the arc.',
      'Stand with plenty of clearance from racks, walls, and nearby lifters.'
    ],
    alternatives: ['band-shoulder-dislocations', 'scapular-wall-slides', 'cross-body-shoulder-stretch'],
    beginnerTip: 'Start with tiny coin-sized circles and slowly spiral outward into giant sweeps so your shoulders warm up gradually without any joint pinching.'
  },
  {
    id: 'band-shoulder-dislocations',
    name: 'Band Shoulder Dislocations',
    category: 'stretching',
    equipment: 'Resistance Band',
    primaryMuscles: ['chest', 'front_delts'],
    secondaryMuscles: ['rear_delts', 'upper_back', 'lats'],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Stand upright holding a light resistance band (or PVC pipe) in front of your thighs with a very wide overhand grip and light outward tension.',
      'Brace your core to keep your ribcage stacked over your hips and keep both elbows straight throughout the movement.',
      'Slowly raise the band overhead and sweep it smoothly behind your body all the way down toward your lower back or glutes.',
      'Pause briefly at the back, then reverse the arc smoothly overhead and back to the front of your thighs for one full repetition.'
    ],
    commonMistakes: [
      'Gripping too narrowly, which forces the elbows to bend or causes painful impingement at the top of the shoulder.',
      'Flaring the ribs and arching the lower back aggressively as the arms pass overhead.',
      'Snapping rapidly through the tightest sticking point instead of moving slowly with control.'
    ],
    safetyTips: [
      'Always start with a much wider grip than you think you need—narrow your hands only as your shoulders genuinely open up.',
      'Using a light resistance band is more forgiving than a rigid PVC pipe because it stretches slightly through tight angles.',
      'Stop and widen your grip immediately if you feel any sharp pinch or clunk in the shoulder.'
    ],
    alternatives: ['arm-circles', 'scapular-wall-slides', 'doorway-chest-stretch'],
    beginnerTip: 'Start with your hands super wide on a light band so your arms stay completely straight as you pass overhead—zero strain, maximum mobility.'
  },
  {
    id: 'cat-cow-stretch',
    name: 'Cat-Cow Stretch',
    category: 'stretching',
    equipment: 'Exercise Mat',
    primaryMuscles: ['lower_back', 'upper_back'],
    secondaryMuscles: ['abs', 'lats'],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Position yourself on hands and knees on a mat with wrists stacked directly beneath shoulders and knees directly beneath hips.',
      'Inhale as you gently tilt your tailbone upward, let your belly soften toward the floor, draw your shoulder blades slightly back, and lift your chest and gaze forward into Cow Pose.',
      'Exhale smoothly as you tuck your tailbone under, push the floor away through your palms, round your entire spine toward the ceiling, and drop your head gently into Cat Pose.',
      'Continue alternating smoothly between Cow and Cat for the target number of reps, syncing every movement with your breath.'
    ],
    commonMistakes: [
      'Rushing through reps without coordinating breath or articulating individual segments of the spine.',
      'Cranking the neck sharply upward during Cow Pose instead of keeping a long, gentle curve.',
      'Locking out and dumping weight into the wrists rather than spreading the fingers actively.'
    ],
    safetyTips: [
      'Spread your fingers wide and press through your whole palm and knuckles to reduce wrist pressure.',
      'Stay within a comfortable, pain-free spinal range—never force deep lumbar arching if your lower back feels stiff.',
      'Make a soft fist or rest on padded handles if flat palms bother your wrists.'
    ],
    alternatives: ['quadruped-rock-backs', 'thread-the-needle', 'cobra-stretch'],
    beginnerTip: 'Start each transition from your tailbone and let the wave travel up your spine one vertebra at a time, matching one breath to each move.'
  },
  {
    id: 'thoracic-open-book-rotation',
    name: 'Thoracic Open-Book Rotation',
    category: 'stretching',
    equipment: 'Exercise Mat',
    primaryMuscles: ['upper_back', 'chest'],
    secondaryMuscles: ['obliques', 'front_delts'],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Lie on your left side on a mat with your knees bent at 90 degrees stacked in front of your hips, placing a foam roller or pillow under your top knee to anchor your pelvis.',
      'Extend both arms straight out in front of your chest with palms pressed together and your head resting comfortably on a pad or towel.',
      'Inhale to reach your right fingertips slightly forward, then exhale as you sweep your right arm smoothly up and across to open your chest toward the ceiling and floor behind you.',
      'Follow your moving hand with your eyes while keeping your top knee firmly pinned down, pause for a full breath at the open position, then close the book smoothly back to start.'
    ],
    commonMistakes: [
      'Letting the top knee lift off the floor or foam roller, which shifts rotation from the upper back into the lower back.',
      'Dropping the arm far behind the shoulder without rotating the ribcage, putting strain on the front of the shoulder.',
      'Rushing through reps instead of pausing to exhale at end range.'
    ],
    safetyTips: [
      'Pinning your top knee onto a foam roller locks your lower back safely in place so all rotation happens cleanly in the thoracic spine.',
      'Let your shoulder blade lead the rotation rather than forcing your hand to touch the floor.',
      'Keep your head supported on a folded towel so your neck stays comfortable.'
    ],
    alternatives: ['thread-the-needle', 'supine-spinal-twist', 'floor-pec-stretch'],
    beginnerTip: 'Clamp a foam roller or cushion under your top knee and never let it lift—that guarantees a safe, targeted upper-back stretch every single rep.'
  },
  {
    id: 'worlds-greatest-stretch',
    name: "World's Greatest Stretch",
    category: 'stretching',
    equipment: 'Bodyweight',
    primaryMuscles: ['hip_flexors', 'upper_back'],
    secondaryMuscles: ['hamstrings', 'glutes', 'adductors', 'chest'],
    trackingType: 'reps_only',
    difficulty: 'intermediate',
    defaultRestSeconds: 30,
    steps: [
      'Start in a high plank position, then step your right foot outside your right hand into a long, athletic runner’s lunge with your back leg extended straight and glute active.',
      'Drop your right elbow down toward the inside of your right ankle for a brief pause to open your right hip and groin.',
      'Press firmly through your left hand and rotate your torso toward your front leg, reaching your right arm straight up toward the ceiling while following your hand with your eyes.',
      'Return your right hand to the floor outside your right foot, briefly lift your hips back to straighten your front knee for a quick hamstring stretch, then step back to plank and repeat on the left side.'
    ],
    commonMistakes: [
      'Letting the back knee sag limply toward the floor instead of staying long and active through the back hip.',
      'Rushing through the rotation without planting the supporting hand firmly beneath the shoulder.',
      'Allowing the front heel to pop off the floor when lunging forward.'
    ],
    safetyTips: [
      'If stepping all the way outside your hand is tough, lower your back knee gently to the floor to modify.',
      'Keep your front knee tracking smoothly over your midfoot rather than caving inward.',
      'Move deliberately—each rep is a mini flow, not a race.'
    ],
    alternatives: ['kneeling-hip-flexor-stretch', 'thoracic-open-book-rotation', 'deep-squat-pry-hold'],
    beginnerTip: 'Rest your back knee lightly on the mat while learning the sequence so you can focus smoothly on the elbow drop and big chest rotation.'
  },
  {
    id: 'front-to-back-leg-swings',
    name: 'Front-to-Back Leg Swings',
    category: 'stretching',
    equipment: 'Wall',
    primaryMuscles: ['hamstrings', 'hip_flexors'],
    secondaryMuscles: ['glutes', 'quads'],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Stand sideways next to a wall or squat rack and place your inside hand lightly against it at chest height for balance.',
      'Shift your weight onto your inside leg with a soft knee, brace your abs lightly, and keep your torso upright.',
      'Swing your outside leg smoothly forward and upward to a comfortable height, then let momentum carry it naturally backward behind your body while squeezing your glute lightly.',
      'Keep the motion rhythmic and controlled, gradually building height over the first few reps before switching sides.'
    ],
    commonMistakes: [
      'Rounding the lower back sharply on the forward kick and overarching heavily on the back swing.',
      'Whipping the leg violently to maximum height on the very first rep with cold hamstrings.',
      'Twisting the hips open sideways instead of keeping the toes pointed mostly forward.'
    ],
    safetyTips: [
      'Start with small, easy swings for the first 3 to 4 reps before increasing range of motion.',
      'Keep your torso tall like a statue—all movement should come cleanly from the hip socket.',
      'Check behind you so you do not kick a bench, rack, or gym partner.'
    ],
    alternatives: ['side-to-side-leg-swings', 'walking-knee-hugs', 'standing-hamstring-stretch'],
    beginnerTip: 'Keep your upper body rock-steady and start with waist-high swings—letting your leg swing smoothly like a pendulum warms up your hips much better than forcing high kicks.'
  },
  {
    id: 'side-to-side-leg-swings',
    name: 'Side-to-Side Leg Swings',
    category: 'stretching',
    equipment: 'Wall',
    primaryMuscles: ['adductors', 'abductors'],
    secondaryMuscles: ['glutes', 'hip_flexors'],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Stand facing a wall or sturdy rack at arm-length distance and place both palms flat on the surface at chest height.',
      'Shift your weight onto your left leg with a slightly softened knee and brace your core to keep your chest facing straight forward.',
      'Swing your right leg smoothly across the front of your body to the left, then sweep it out to the right side with toes pointing slightly forward.',
      'Maintain a smooth, pendulum-like rhythm for your target reps, letting range grow gradually before switching legs.'
    ],
    commonMistakes: [
      'Twisting the entire pelvis and torso violently with each swing, stressing the lower back.',
      'Bending forward heavily at the waist instead of staying upright.',
      'Forcing high lateral swings before the inner thighs feel warm.'
    ],
    safetyTips: [
      'Keep your supporting foot grounded and allow a tiny pivot if needed to protect the standing knee.',
      'Begin with moderate arcs to warm the adductors and outer hip safely before swinging wider.',
      'Ensure adequate side-to-side clearance from nearby equipment.'
    ],
    alternatives: ['front-to-back-leg-swings', 'hip-circles', 'butterfly-adductor-stretch'],
    beginnerTip: 'Keep your belly button pointed straight at the wall and start with gentle, low sweeps across your front—your inner and outer hips will loosen up fast.'
  },
  {
    id: 'hip-circles',
    name: 'Standing Hip Circles',
    category: 'stretching',
    equipment: 'Bodyweight',
    primaryMuscles: ['hip_flexors', 'glutes'],
    secondaryMuscles: ['adductors', 'abductors', 'lower_back'],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Stand upright with your feet slightly wider than shoulder-width apart and place both hands lightly on your hips.',
      'Keep your knees soft and your upper chest relatively steady as you push your hips gently forward.',
      'Sweep your pelvis smoothly around in a wide, controlled circle—out to the right, back behind you, out to the left, and forward again.',
      'Complete half your repetitions clockwise, then smoothly reverse direction for an equal number of counterclockwise circles.'
    ],
    commonMistakes: [
      'Locking the knees rigidly straight, which stiffens the hips and limits pelvic movement.',
      'Whipping the hips rapidly in jerky circles instead of exploring smooth full range.',
      'Shifting the entire torso wildly instead of isolating smooth movement around the hip joints.'
    ],
    safetyTips: [
      'Move slowly through any tight spots in your hips or lower back rather than snapping past them.',
      'Keep your feet planted solidly on the floor throughout every rotation.',
      'Excellent low-impact way to lubricate the hip joints before squats or deadlifts.'
    ],
    alternatives: ['side-to-side-leg-swings', 'ninety-ninety-hip-switches', 'front-to-back-leg-swings'],
    beginnerTip: 'Imagine drawing the biggest, smoothest circle possible with your belt buckle while keeping your head relatively still above your feet.'
  },
  {
    id: 'walking-knee-hugs',
    name: 'Walking Knee Hugs',
    category: 'stretching',
    equipment: 'Bodyweight',
    primaryMuscles: ['glutes', 'hamstrings'],
    secondaryMuscles: ['hip_flexors', 'calves'],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Stand tall at the start of an open lane with space to walk forward.',
      'Step forward onto your left foot, then lift your right knee up toward your chest.',
      'Interlace your hands around your right shin just below the knee and gently pull it closer to your chest while rising tall onto your left foot (or briefly onto the ball of your foot).',
      'Hold the hug for one to two seconds while keeping your torso upright, then release smoothly, step forward onto your right foot, and repeat on the left leg.'
    ],
    commonMistakes: [
      'Hunching the upper back down to meet the knee instead of bringing the knee up to a tall chest.',
      'Rushing through steps without balancing and squeezing the standing glute for a full second.',
      'Pulling aggressively behind the knee joint instead of gripping cleanly on the upper shin.'
    ],
    safetyTips: [
      'Keep your gaze fixed straight ahead on a stationary point to stay balanced on one leg.',
      'If balancing while walking feels tricky, perform alternating knee hugs in place beside a wall or rack.',
      'Grip the front of your shin or behind your thigh if direct pressure below the kneecap feels sensitive.'
    ],
    alternatives: ['walking-quad-pulls', 'front-to-back-leg-swings', 'figure-four-glute-stretch'],
    beginnerTip: 'Bring your knee up to your chest rather than bending your chest down to your knee—staying tall wakes up your glutes and balance at the same time.'
  },
  {
    id: 'walking-quad-pulls',
    name: 'Walking Quad Pulls',
    category: 'stretching',
    equipment: 'Bodyweight',
    primaryMuscles: ['quads'],
    secondaryMuscles: ['hip_flexors', 'calves'],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Stand upright at one end of an open gym turf or walkway.',
      'Step onto your left foot, bend your right knee behind you, and catch your right ankle or top of your foot with your right hand.',
      'Draw your right heel gently toward your glute while keeping both knees close together, tucking your pelvis lightly, and reaching your left arm overhead for balance and an extra stretch.',
      'Pause for one to two seconds, release your foot softly to step forward onto your right leg, and immediately repeat on the left side.'
    ],
    commonMistakes: [
      'Letting the bent knee swing out sideways or forward instead of pointing straight down.',
      'Arching the lower back sharply as you reach the opposite arm overhead.',
      'Dropping the foot abruptly into a heavy stomp instead of placing it smoothly forward.'
    ],
    safetyTips: [
      'Fix your eyes on a spot ahead of you to steady your balance during each single-leg pause.',
      'Skip the overhead reach at first if you are still building single-leg stability.',
      'Keep each stretch brief (1–2 seconds) so muscles stay springy and primed for lifting or running.'
    ],
    alternatives: ['walking-knee-hugs', 'standing-quad-stretch', 'front-to-back-leg-swings'],
    beginnerTip: 'Squeeze the glute of the leg you are pulling for just one second before stepping forward—it protects your lower back and warms up your thighs fast.'
  },
  {
    id: 'ankle-dorsiflexion-rocks',
    name: 'Ankle Dorsiflexion Rocks',
    category: 'stretching',
    equipment: 'Bodyweight',
    primaryMuscles: ['calves'],
    secondaryMuscles: ['quads', 'hip_flexors'],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Kneel on a mat in a half-kneeling position with your left knee down and your right foot planted flat on the floor ahead of you, facing a wall if you want a visual target.',
      'Rest your hands lightly on your right thigh or hips while keeping your entire right foot—especially the heel—glued firmly to the ground.',
      'Smoothly rock your right knee forward straight over your middle toes as far as you can without your heel lifting.',
      'Pause for one to two seconds at end range feeling a stretch in the lower calf and ankle, then rock smoothly back to start and repeat for all reps before switching sides.'
    ],
    commonMistakes: [
      'Allowing the front heel to peel up off the floor, which turns ankle mobility into toe-standing.',
      'Letting the front knee cave inward toward the big toe instead of tracking over the second and third toes.',
      'Bouncing aggressively into a sharp front-of-ankle pinch.'
    ],
    safetyTips: [
      'Place your thumb or a small folded towel lightly under your heel as feedback so you notice immediately if it lifts.',
      'Stop short of any pinching sensation in the front of the ankle; aim for stretching tension in the back of the lower calf.',
      'Great to perform right before squatting to unlock deeper, more upright squat form.'
    ],
    alternatives: ['bent-knee-calf-stretch-soleus', 'deep-squat-pry-hold', 'wall-calf-stretch-gastrocnemius'],
    beginnerTip: 'Keep your front heel glued to the floor like it is superglued down, and drive your knee straight over your middle toes—not inward.'
  },
  {
    id: 'scapular-wall-slides',
    name: 'Scapular Wall Slides',
    category: 'stretching',
    equipment: 'Wall',
    primaryMuscles: ['upper_back', 'rear_delts'],
    secondaryMuscles: ['chest', 'front_delts', 'traps'],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Stand with your back against a flat wall and step your feet about 6 to 12 inches forward with a slight bend in your knees.',
      'Press your glutes, upper back, and the back of your head gently against the wall while bracing your abs so your lower back stays near neutral.',
      'Raise your arms to a goalpost position with elbows bent 90 degrees, trying to keep the backs of your elbows, forearms, and wrists touching or close to the wall.',
      'Slowly slide your arms upward overhead as far as you can without your lower ribs flaring off the wall or shoulders shrugging, then pull your elbows smoothly back down to start.'
    ],
    commonMistakes: [
      'Arching the lower back massively away from the wall just to force the wrists flat against it.',
      'Shrugging the upper traps toward the ears as the arms glide overhead.',
      'Rushing up and down without feeling the shoulder blades rotate smoothly around the ribcage.'
    ],
    safetyTips: [
      'If your wrists cannot touch the wall without rib flare, step your feet slightly farther forward or let your hands hover an inch off the wall.',
      'Move only as high as you can maintain pain-free shoulder movement and a quiet ribcage.',
      'Fantastic drill before overhead pressing, bench pressing, or pull-ups.'
    ],
    alternatives: ['band-shoulder-dislocations', 'arm-circles', 'doorway-chest-stretch'],
    beginnerTip: 'Keep your lower ribs gently tucked down against the wall—even if your arms only slide halfway up at first, clean form opens your shoulders much faster.'
  },

  // ============================================================================
  // JOINT MOBILITY & SPINE (8)
  // ============================================================================
  {
    id: 'ninety-ninety-hip-switches',
    name: '90/90 Hip Switches',
    category: 'stretching',
    equipment: 'Exercise Mat',
    primaryMuscles: ['glutes', 'hip_flexors'],
    secondaryMuscles: ['adductors', 'abductors'],
    trackingType: 'reps_only',
    difficulty: 'intermediate',
    defaultRestSeconds: 30,
    steps: [
      'Sit on an exercise mat with your right leg in front of you bent to 90 degrees (outer thigh on the floor) and your left leg out to the side bent to 90 degrees (inner thigh on the floor).',
      'Place your hands lightly on the floor behind you for support—or hold them out in front of your chest for an added mobility challenge—while sitting tall.',
      'Keeping your heels planted roughly in place, lift both knees smoothly up and rotate both hips together like windshield wipers until you land in the mirror-image 90/90 position facing the opposite direction.',
      'Pause briefly to settle tall into the new side, then switch smoothly back to the starting side for one full repetition.'
    ],
    commonMistakes: [
      'Slumping far backward onto the hands and rounding the spine while swinging the legs loosely.',
      'Allowing the knees to collapse together quickly instead of actively opening the lead knee first.',
      'Forcing a hands-free switch before having the hip strength, causing painful hip pinching.'
    ],
    safetyTips: [
      'Start with both hands planted behind you to unload the hips until your rotation feels smooth and effortless.',
      'Sit on a thin folded mat or cushion if your hips feel jammed or cramped at the bottom.',
      'Keep movements slow and deliberate so both internal and external hip rotation get trained safely.'
    ],
    alternatives: ['hip-circles', 'pigeon-pose', 'figure-four-glute-stretch'],
    beginnerTip: 'Plant both hands comfortably behind you like a kickstand at first—supporting your torso lets your hip sockets rotate smoothly without cramping.'
  },
  {
    id: 'deep-squat-pry-hold',
    name: 'Deep Squat Pry Hold',
    category: 'stretching',
    equipment: 'Bodyweight',
    primaryMuscles: ['adductors', 'glutes'],
    secondaryMuscles: ['calves', 'hip_flexors', 'lower_back'],
    trackingType: 'time',
    difficulty: 'intermediate',
    defaultRestSeconds: 45,
    steps: [
      'Stand with your feet slightly wider than shoulder-width apart and toes turned slightly outward to your natural squat stance.',
      'Drop down smoothly into the bottom of a deep bodyweight squat while keeping both heels flat on the floor.',
      'Bring your palms together in front of your chest and wedge both elbows gently against the insides of your knees.',
      'Press your elbows lightly outward to pry your hips open while lifting your chest tall and breathing deeply into your belly and hips.',
      'Shift gently from ankle to ankle if desired, then stand smoothly back up when the timer finishes.'
    ],
    commonMistakes: [
      'Letting the heels pop high off the floor and collapsing forward onto the toes.',
      'Allowing the knees to cave inward and the upper back to round heavily.',
      'Holding the breath while fighting tightness in the hips and ankles.'
    ],
    safetyTips: [
      'If your heels lift, place small 2.5 lb plates or a rolled mat beneath your heels, or lightly hold onto a squat rack post in front of you.',
      'Ease out immediately if you feel sharp pinching in the front of your hips or inside your knees.',
      'Use gentle, steady elbow pressure rather than forcefully shoving your knees apart.'
    ],
    alternatives: ['ankle-dorsiflexion-rocks', 'butterfly-adductor-stretch', 'worlds-greatest-stretch'],
    beginnerTip: 'Hold lightly onto a sturdy rack post or doorframe in front of you so you can keep your heels flat and sit tall while your hips and ankles loosen up.'
  },
  {
    id: 'thread-the-needle',
    name: 'Thread the Needle',
    category: 'stretching',
    equipment: 'Exercise Mat',
    primaryMuscles: ['upper_back', 'rear_delts'],
    secondaryMuscles: ['lats', 'obliques'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Start on hands and knees on an exercise mat with wrists under shoulders and knees directly beneath hips.',
      'Inhale to lift your right arm out to the side and slightly up toward the ceiling, opening your chest smoothly.',
      'Exhale as you slide your right arm underneath your left arm palm-up, lowering the back of your right shoulder and right temple gently onto the mat.',
      'Keep your hips stacked over your knees while pressing lightly into your left hand—or walking your left fingertips forward—to deepen the upper-back twist.',
      'Hold with slow breaths, then press through your left palm to unwind smoothly and repeat on the opposite side.'
    ],
    commonMistakes: [
      'Letting the hips sway far sideways away from the twist, which reduces thoracic rotation.',
      'Dumping heavy body weight straight onto the neck instead of resting gently on the outer shoulder and side of the head.',
      'Rushing into the floor without first lengthening the spine.'
    ],
    safetyTips: [
      'Place a folded towel under your head and shoulder if the floor feels too far away or firm.',
      'Keep most of your weight balanced across your knees and supporting shoulder—never crank your neck.',
      'Exhale slowly into your upper back to help stubborn mid-back stiffness melt away.'
    ],
    alternatives: ['thoracic-open-book-rotation', 'cat-cow-stretch', 'cross-body-shoulder-stretch'],
    beginnerTip: 'Focus on keeping your hips parked directly above your knees while sliding your arm through—that keeps the twist right where you want it in your upper back.'
  },
  {
    id: 'cobra-stretch',
    name: 'Cobra Stretch',
    category: 'stretching',
    equipment: 'Exercise Mat',
    primaryMuscles: ['abs', 'hip_flexors'],
    secondaryMuscles: ['chest', 'lower_back'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Lie face down on an exercise mat with your legs extended straight behind you and the tops of your feet resting flat on the floor.',
      'Place your palms flat under your shoulders with your elbows tucked neatly close to your ribcage.',
      'Engage your glutes lightly and press smoothly through your hands to lift your chest upward, keeping your hips and pelvis grounded on the mat.',
      'Draw your shoulders down and back away from your ears and lengthen forward through your sternum rather than crunching straight into your lower back.',
      'Hold for the target duration while breathing smoothly, then lower your chest back down with control.'
    ],
    commonMistakes: [
      'Shrugging the shoulders up around the ears, creating tension in the neck and upper traps.',
      'Locking the elbows aggressively and jamming all the bend into the lower back.',
      'Throwing the head far backward and compressing the back of the neck.'
    ],
    safetyTips: [
      'If full Cobra feels pinch-y in your lower back, rest comfortably on your forearms (Sphinx position) instead.',
      'Keep a slight bend in your elbows so your chest stays broad and your lumbar spine stays supported.',
      'Stop immediately if you feel sharp pain or pinching in the lower spine.'
    ],
    alternatives: ['cat-cow-stretch', 'downward-facing-dog', 'kneeling-hip-flexor-stretch'],
    beginnerTip: 'Start on your elbows and forearms first if your lower back feels tight—pull your chest forward between your shoulders instead of pushing as high as possible.'
  },
  {
    id: 'downward-facing-dog',
    name: 'Downward-Facing Dog',
    category: 'stretching',
    equipment: 'Exercise Mat',
    primaryMuscles: ['hamstrings', 'calves'],
    secondaryMuscles: ['lats', 'upper_back', 'front_delts'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Start on hands and knees on a non-slip mat with fingers spread wide and toes tucked firmly under.',
      'Press strongly through your palms and knuckles as you lift your knees off the mat and drive your hips high and back into an inverted V-shape.',
      'Lengthen your spine by pressing your chest gently toward your thighs while keeping your shoulders broad and relaxed away from your ears.',
      'Allow your heels to sink naturally toward the floor—keeping a slight bend in your knees if your hamstrings are tight—and optionally pedal one heel down at a time.',
      'Hold steadily with calm, even breaths before gently lowering your knees back to the mat.'
    ],
    commonMistakes: [
      'Forcing the legs straight and heels down at the cost of rounding the upper and lower back heavily.',
      'Collapsing weight forward into the wrists instead of pushing the hips upward and backward.',
      'Looking forward toward the hands, which crunches the back of the neck.'
    ],
    safetyTips: [
      'Prioritize a long, straight back over flat heels—bending your knees slightly immediately improves spinal alignment.',
      'Press through the base of your index fingers and thumbs to keep weight evenly distributed across your wrists.',
      'Avoid holding for long stretches if you feel dizziness from the mild inversion.'
    ],
    alternatives: ['standing-hamstring-stretch', 'wall-calf-stretch-gastrocnemius', 'childs-pose-lat-stretch'],
    beginnerTip: 'Bend your knees slightly and push your hips up toward the ceiling first—straightening your back is far more important than getting your heels to touch the floor.'
  },
  {
    id: 'quadruped-rock-backs',
    name: 'Quadruped Rock-Backs',
    category: 'stretching',
    equipment: 'Exercise Mat',
    primaryMuscles: ['adductors', 'glutes'],
    secondaryMuscles: ['lower_back', 'hip_flexors'],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Start on hands and knees on a mat with wrists under shoulders and knees set slightly wider than hip-width apart (or extend one leg straight out to the side for an adductor variation).',
      'Find a neutral, flat spine with your core lightly braced and gaze directed softly between your hands.',
      'Inhale as you slowly push through your palms to rock your hips straight back toward your heels, stopping right before your lower back begins to tuck under and round.',
      'Pause for a second at your deepest neutral hip crease, then exhale smoothly as you glide your hips forward back over your knees and repeat.'
    ],
    commonMistakes: [
      'Rounding the lower back sharply (butt wink) at the bottom of the rock instead of stopping at neutral.',
      'Rocking quickly back and forth without keeping the spine braced and steady.',
      'Shrugging the shoulders up as you push back toward the heels.'
    ],
    safetyTips: [
      'Stop your backward travel the exact moment your lower back starts to curl—this trains clean squat depth mechanics.',
      'Pad your knees with a folded mat for extra comfort.',
      'To target one inner thigh at a time, extend one leg straight out to the side with the foot flat while rocking gently back.'
    ],
    alternatives: ['frog-stretch', 'cat-cow-stretch', 'deep-squat-pry-hold'],
    beginnerTip: 'This is basically an unloaded squat on the floor—stop rocking back right before your lower back rounds to teach your hips deep, pain-free squat mobility.'
  },
  {
    id: 'dead-hang-shoulder-decompression',
    name: 'Dead Hang Shoulder Decompression',
    category: 'stretching',
    equipment: 'Pull-Up Bar',
    primaryMuscles: ['lats', 'forearms'],
    secondaryMuscles: ['upper_back', 'chest', 'lower_back'],
    trackingType: 'time',
    difficulty: 'intermediate',
    defaultRestSeconds: 60,
    steps: [
      'Stand beneath a sturdy pull-up bar (using a box or step if needed) and grip the bar slightly wider than shoulder-width with an overhand grip.',
      'Slowly transfer your weight onto your hands, keeping your feet lightly touching a box at first if you are easing into shoulder decompression.',
      'Once comfortable, allow your feet to lift off and let your body hang straight with your arms fully extended and your ribs softly tucked down.',
      'Relax your shoulders slightly upward toward your ears—or alternate with light active shoulder-blade engagement—while taking slow, deep breaths as your spine and lats lengthen.',
      'Step gently back onto the box or bend your knees to land softly when releasing.'
    ],
    commonMistakes: [
      'Jumping down abruptly from a fully relaxed hang, which jars the shoulders or knees.',
      'Letting the lower back arch heavily with feet crossed far behind the body.',
      'Hanging completely limp right away despite a history of unstable or painful shoulders.'
    ],
    safetyTips: [
      'If full bodyweight hanging feels intense on your shoulders or grip, keep your toes lightly resting on a bench or box to support part of your weight.',
      'Stop immediately if you feel sharp pinching in the top or front of the shoulder joint.',
      'Start with short 15 to 20 second holds and build hang time gradually over several weeks.'
    ],
    alternatives: ['childs-pose-lat-stretch', 'standing-lat-side-stretch', 'foam-roll-lats'],
    beginnerTip: 'Keep your toes lightly touching a plyo box or step beneath you at first—you still get a wonderful spine and lat stretch while letting your grip and shoulders adapt gradually.'
  },
  {
    id: 'wrist-circles-and-prep',
    name: 'Wrist Circles & Floor Prep',
    category: 'stretching',
    equipment: 'Exercise Mat',
    primaryMuscles: ['forearms'],
    secondaryMuscles: [],
    trackingType: 'reps_only',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Begin kneeling on a mat with your hands planted flat beneath your shoulders and fingers spread wide, pointing straight forward.',
      'Keeping your elbows straight and palms grounded, slowly circle your shoulders clockwise around your wrists to load each angle of the wrist joint gently.',
      'Reverse direction for an equal number of counterclockwise circles, moving smoothly through mild stretching tension.',
      'Finish by sitting back onto your heels, interlacing your fingers together, and rolling your wrists through slow, smooth figure-eight circles in both directions.'
    ],
    commonMistakes: [
      'Shifting too much body weight far forward over cold wrists on the first circle.',
      'Letting the base of the palms peel up off the mat as you circle forward.',
      'Rushing through tiny jerky circles instead of smooth, controlled rotations.'
    ],
    safetyTips: [
      'Keep your knees closer to your hands to make the drill lighter, or step knees slightly back for more gentle loading.',
      'Stay well below sharp joint pain; wrist prep should feel warm and mildly stretchy.',
      'Ideal 60-second warm-up before push-ups, front squats, bench press, or planks.'
    ],
    alternatives: ['wrist-flexor-stretch', 'wrist-extensor-stretch', 'cat-cow-stretch'],
    beginnerTip: 'Place your knees close to your hands so less weight rests on your wrists, and make slow, smooth circles before doing push-ups or front squats.'
  },

  // ============================================================================
  // FOAM ROLLING & MYOFASCIAL RELEASE (9)
  // ============================================================================
  {
    id: 'foam-roll-quads',
    name: 'Foam Roll Quads',
    category: 'stretching',
    equipment: 'Foam Roller',
    primaryMuscles: ['quads'],
    secondaryMuscles: ['hip_flexors'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Lie face down on a mat in a forearm plank position with a foam roller positioned crosswise beneath the front of your thighs.',
      'Brace your core gently so your lower back does not sag toward the floor.',
      'Use your forearms to glide your body slowly forward and backward, rolling from just below your hip crease down to just above your kneecaps.',
      'Rotate your legs slightly inward and outward to cover the inner and outer quad muscles, pausing 15 to 20 seconds on tender spots while breathing deeply.',
      'Avoid rolling directly over the kneecap or bony hip joint, then carefully lower your knees to step off.'
    ],
    commonMistakes: [
      'Rolling rapidly back and forth like a rolling pin instead of moving slowly and pausing on tight spots.',
      'Letting the lower back collapse into a deep sag while supporting yourself on your forearms.',
      'Rolling directly over the kneecap joint, which irritates bony tissue.'
    ],
    safetyTips: [
      'Keep tension at a tolerable 6 out of 10—clenching your teeth and holding your breath prevents the muscle from releasing.',
      'Roll both quads at once to reduce pressure, or cross one leg over the other only if you want more intensity.',
      'Maintain a light abdominal brace throughout to protect your lower back.'
    ],
    alternatives: ['standing-quad-stretch', 'couch-stretch', 'foam-roll-it-band-tfl'],
    beginnerTip: 'Roll both thighs at the same time on a softer foam roller and move slowly—about one inch per second—pausing to exhale whenever you find a tight knot.'
  },
  {
    id: 'foam-roll-hamstrings',
    name: 'Foam Roll Hamstrings',
    category: 'stretching',
    equipment: 'Foam Roller',
    primaryMuscles: ['hamstrings'],
    secondaryMuscles: ['glutes'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Sit on the floor with a foam roller positioned under the back of your right thigh and your left foot planted flat on the floor for support.',
      'Place both hands behind you on the mat with fingers pointing slightly outward and press up to lift your hips off the ground.',
      'Roll slowly from just above the back of your right knee up to the base of your right glute.',
      'Turn your toes slightly inward and outward to hit both the medial and lateral hamstring muscles, pausing on tender areas with slow breaths before switching legs.'
    ],
    commonMistakes: [
      'Rolling into the hollow directly behind the knee joint, where sensitive nerves and blood vessels lie.',
      'Shrugging the shoulders heavily into the ears while propping yourself up on your hands.',
      'Moving too fast without letting the dense hamstring tissue actually soften.'
    ],
    safetyTips: [
      'Keep your supporting foot planted on the ground to control how much bodyweight rests on the roller.',
      'If your wrists tire easily, take brief breaks or roll both hamstrings together with hips closer to the floor.',
      'Avoid rolling straight onto the bony sit bone at the top of the thigh.'
    ],
    alternatives: ['standing-hamstring-stretch', 'seated-hamstring-stretch', 'foam-roll-glutes'],
    beginnerTip: 'Keep your opposite foot planted on the floor as a kickstand so you can dial the pressure up or down easily while turning your leg slightly left and right.'
  },
  {
    id: 'foam-roll-glutes',
    name: 'Foam Roll Glutes',
    category: 'stretching',
    equipment: 'Foam Roller',
    primaryMuscles: ['glutes'],
    secondaryMuscles: ['abductors'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Sit directly on top of a foam roller with your knees bent, feet planted on the floor, and hands resting behind you for balance.',
      'Cross your right ankle over your left knee in a figure-four position to expose the deep right glute and piriformis muscles.',
      'Lean your weight slightly onto your right hip cheek and roll slowly back and forth across the fleshy outer-upper portion of your glute.',
      'When you find a tender trigger point, pause for 15 to 20 seconds and take slow exhales before continuing, then switch to your left glute.'
    ],
    commonMistakes: [
      'Rolling directly over the bony tailbone or lower spine instead of tilting onto the muscular glute cheek.',
      'Holding your breath when hitting a deep piriformis knot.',
      'Rolling rapidly without pausing to let the deep hip rotators release.'
    ],
    safetyTips: [
      'Stop and shift slightly if you feel sharp, shooting, or tingling nerve pain down the back of your leg (sciatic nerve irritation).',
      'If crossing your ankle over your knee feels too intense, keep both feet flat on the floor and simply tilt onto one hip.',
      'Pair this with Figure-Four Glute Stretch afterward to lock in your new hip mobility.'
    ],
    alternatives: ['figure-four-glute-stretch', 'pigeon-pose', 'foam-roll-it-band-tfl'],
    beginnerTip: 'Keep both feet on the floor and just lean gently onto one cheek first; cross your ankle over your knee only when you are ready for deeper pressure.'
  },
  {
    id: 'foam-roll-calves',
    name: 'Foam Roll Calves',
    category: 'stretching',
    equipment: 'Foam Roller',
    primaryMuscles: ['calves'],
    secondaryMuscles: [],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Sit on a mat with your legs extended and place a foam roller crosswise beneath your right calf.',
      'Plant your left foot flat on the floor (or stack your left ankle over your right shin for added pressure) and support your torso with both hands behind you.',
      'Lift your hips slightly off the floor and roll slowly from just above your Achilles tendon up to just below the back of your knee.',
      'Rotate your foot gently inward and outward to massage the inner, center, and outer calf fibers, pausing on tight spots to flex and point your ankle a few times before switching sides.'
    ],
    commonMistakes: [
      'Rolling directly over the tender back of the knee joint or grinding hard on the thin Achilles tendon.',
      'Breezing quickly up and down the center line without angling to hit the inner and outer calf.',
      'Collapsing your shoulders toward your ears while supporting yourself on your hands.'
    ],
    safetyTips: [
      'Leave your hips resting on the floor if lifting yourself up bothers your wrists or makes pressure too sharp.',
      'Adding gentle ankle circles while paused on a tight calf spot helps release sticky tissue effectively.',
      'Stop if you experience sharp tingling or numbness in your foot.'
    ],
    alternatives: ['wall-calf-stretch-gastrocnemius', 'bent-knee-calf-stretch-soleus', 'ankle-dorsiflexion-rocks'],
    beginnerTip: 'When you find a tender spot in your calf, stop rolling and slowly point and flex your foot five times—it loosens tight calves fast with less discomfort.'
  },
  {
    id: 'foam-roll-it-band-tfl',
    name: 'Foam Roll TFL & Outer Thigh',
    category: 'stretching',
    equipment: 'Foam Roller',
    primaryMuscles: ['abductors', 'quads'],
    secondaryMuscles: ['glutes', 'hip_flexors'],
    trackingType: 'time',
    difficulty: 'intermediate',
    defaultRestSeconds: 30,
    steps: [
      'Lie on your right side on a mat with a foam roller placed just below your right outer hip bone (the TFL pocket) and prop your torso up on your right forearm.',
      'Cross your left leg over in front of your right leg and plant your left foot firmly on the floor so you can offload bodyweight easily.',
      'Roll slowly over the muscular TFL near the front-outer hip pocket, then angle slightly forward onto the outer quad edge as you glide partway down the thigh—avoiding aggressive grinding directly on the bony outer knee.',
      'Take slow, calm breaths on tight spots without tensing up, then carefully roll off and switch sides.'
    ],
    commonMistakes: [
      'Putting 100 percent of your bodyweight straight onto the dense IT band tendon, causing intense pain and bruising without meaningful release.',
      'Rolling right over the bony prominence of the outer hip or outer knee.',
      'Letting the supporting shoulder collapse toward the ear.'
    ],
    safetyTips: [
      'Focus primarily on the muscular TFL at the top outer hip and the outer quad just in front of the IT band rather than smashing the tendon itself.',
      'Use your top foot and free hand to take significant weight off the roller so discomfort stays manageable.',
      'Keep your shoulder packed and elbow stacked directly under your shoulder.'
    ],
    alternatives: ['foam-roll-quads', 'foam-roll-glutes', 'figure-four-glute-stretch'],
    beginnerTip: 'Focus mostly on the fleshy pocket right at the top outer corner of your hip and keep your top foot planted firmly on the floor so you never crush the side of your thigh.'
  },
  {
    id: 'foam-roll-upper-back',
    name: 'Foam Roll Upper Back',
    category: 'stretching',
    equipment: 'Foam Roller',
    primaryMuscles: ['upper_back'],
    secondaryMuscles: ['lats', 'traps'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Lie on your back with knees bent, feet flat on the floor, and a foam roller positioned crosswise beneath your mid-upper back (right around your shoulder blades).',
      'Give yourself a hug across your chest—or interlace your fingers behind your head with elbows pointing slightly upward—to spread your shoulder blades apart and expose the upper-back muscles.',
      'Lift your hips slightly off the floor, brace your core lightly, and roll slowly up and down between the top of your shoulder blades and the bottom of your ribcage.',
      'Pause on stiff upper-back segments with hips lowered to the floor and perform a few gentle thoracic extensions over the roller while exhaling.'
    ],
    commonMistakes: [
      'Rolling down into the unsupported lower back (lumbar spine), which forces the lumbar muscles to spasm protectively.',
      'Dropping the head sharply backward and straining the neck.',
      'Rolling with arms down at the sides so the shoulder blades block access to the upper-back muscles.'
    ],
    safetyTips: [
      'Stay strictly on the ribcage-supported thoracic spine—never roll directly onto your lower back or neck.',
      'Support the base of your skull gently with your hands so your neck stays neutral and relaxed.',
      'Keep your lower ribs lightly braced during extensions so movement comes from your upper back, not your waist.'
    ],
    alternatives: ['thoracic-open-book-rotation', 'thread-the-needle', 'cat-cow-stretch'],
    beginnerTip: 'Stop rolling as soon as you reach the bottom of your ribcage—your upper back loves the foam roller, while your lower back is much happier with gentle twists and stretches.'
  },
  {
    id: 'foam-roll-lats',
    name: 'Foam Roll Lats',
    category: 'stretching',
    equipment: 'Foam Roller',
    primaryMuscles: ['lats'],
    secondaryMuscles: ['rear_delts', 'upper_back'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Lie on your right side on a mat with a foam roller placed crosswise just beneath your right armpit along the outer side of your upper back.',
      'Extend your right arm straight overhead along the floor with your thumb pointing up, and rest your left hand on the mat in front of you for control.',
      'Bend your knees comfortably and lean slightly backward about 20 degrees so the roller catches the thick muscular belly of your lat rather than your bare ribs.',
      'Roll slowly up and down a few inches between your armpit and mid-ribcage, pausing on tight knots with slow exhales before switching sides.'
    ],
    commonMistakes: [
      'Rolling too low down onto the unprotected floating ribs, which feels sharp and uncomfortable.',
      'Lying straight on the side without tilting slightly back onto the lat muscle.',
      'Holding the breath when hitting tender tissue near the back of the armpit.'
    ],
    safetyTips: [
      'Use your top hand and feet to control pressure—the lat near the shoulder blade is often surprisingly tender.',
      'Stop immediately if you feel tingling or numbness running down your extended arm.',
      'Follow up with Child’s Pose Lat Stretch or overhead reaches to capitalize on your fresh shoulder mobility.'
    ],
    alternatives: ['childs-pose-lat-stretch', 'standing-lat-side-stretch', 'dead-hang-shoulder-decompression'],
    beginnerTip: 'Roll slightly back onto the fleshy edge behind your armpit rather than directly on your side ribs, and use your free hand on the floor to lighten the pressure.'
  },
  {
    id: 'lacrosse-ball-pec-release',
    name: 'Lacrosse Ball Pec Release',
    category: 'stretching',
    equipment: 'Lacrosse Ball',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delts'],
    trackingType: 'time',
    difficulty: 'intermediate',
    defaultRestSeconds: 30,
    steps: [
      'Stand facing a flat wall or doorway corner and place a lacrosse ball (or tennis ball) against the fleshy area of your right chest, just below your collarbone and inside your front shoulder.',
      'Lean your chest gently into the wall to pin the ball securely in place while keeping your knees soft and shoulders relaxed.',
      'Move slowly in tiny circles or side-to-side sweeps across the pectoral muscle to locate tight, tender bands.',
      'When you find a tight spot, hold steady pressure while slowly raising your right arm overhead or sweeping it out to the side 4 to 5 times, then switch sides.'
    ],
    commonMistakes: [
      'Pinning the ball directly on top of the collarbone or the bony front of the shoulder joint.',
      'Leaning hard into the wall until the pain makes you tense your entire shoulder.',
      'Rolling directly over the deep armpit crease where sensitive nerves and lymph nodes sit.'
    ],
    safetyTips: [
      'Start with a softer tennis ball if a firm lacrosse ball feels overly intense at first.',
      'Move the ball immediately if you feel tingling, pulsing, or numbness radiating into your arm or fingers.',
      'Keep your breathing slow and relaxed so the chest fibers actually let go.'
    ],
    alternatives: ['doorway-chest-stretch', 'floor-pec-stretch', 'band-shoulder-dislocations'],
    beginnerTip: 'Use a tennis ball against a wall first—it gives you total control over how hard you lean in and avoids the awkwardness of pinning a ball on the floor.'
  },
  {
    id: 'foam-roll-adductors',
    name: 'Foam Roll Adductors',
    category: 'stretching',
    equipment: 'Foam Roller',
    primaryMuscles: ['adductors'],
    secondaryMuscles: ['hip_flexors'],
    trackingType: 'time',
    difficulty: 'beginner',
    defaultRestSeconds: 30,
    steps: [
      'Lie face down on a mat propped up on your forearms with a foam roller placed lengthwise (parallel to your body) just outside your right thigh.',
      'Bend your right knee to about 90 degrees and drape the inside of your right thigh smoothly over the foam roller.',
      'Brace your core lightly so your lower back stays neutral, then slowly shift your body side to side to roll from just inside your knee up toward your upper inner thigh.',
      'Pause for 15 to 20 seconds on tender adductor bands while exhaling calmly, avoiding the very sensitive groin crease, then switch sides.'
    ],
    commonMistakes: [
      'Rolling directly over the bony inner knee joint.',
      'Letting the lower back sag heavily toward the floor while shifting side to side.',
      'Moving too fast over tight spots instead of letting the inner thigh relax.'
    ],
    safetyTips: [
      'Keep your opposite leg straight on the floor to help control how much pressure drops onto the roller.',
      'Stop short of the deep groin crease where major blood vessels and nerves pass close to the surface.',
      'Great preparation before wide-stance squats, sumo deadlifts, or lateral lunges.'
    ],
    alternatives: ['butterfly-adductor-stretch', 'frog-stretch', 'foam-roll-quads'],
    beginnerTip: 'Line the foam roller up parallel to your body and hike one bent knee up over it—moving side to side feels much more natural and gentle than rolling front to back.'
  }
];

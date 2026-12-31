import { ChainNode, Drill, PhaseInfo, SymptomKey } from '../types';

export const SYMPTOM_META: Record<
  SymptomKey,
  {
    label: string;
    short: string;
    lowLabel: string;
    highLabel: string;
    color: string;
    badgeBg: string;
  }
> = {
  leftForearm: {
    label: 'Left Forearm Inflammation',
    short: 'L Forearm',
    lowLabel: 'Calm / Pain-Free',
    highLabel: 'Inflamed / Sharp',
    color: '#fb7185',
    badgeBg: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  },
  leftQuad: {
    label: 'Left Quad Squat Pain',
    short: 'L Quad',
    lowLabel: 'Smooth / Pain-Free',
    highLabel: 'High Shear / Pain',
    color: '#fbbf24',
    badgeBg: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  },
  leftAdductor: {
    label: 'Left Adductor Disconnection',
    short: 'L Adductor',
    lowLabel: 'Strong / Engaged',
    highLabel: 'Dormant / Offline',
    color: '#34d399',
    badgeBg: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  },
  lowerBack: {
    label: 'Lower Back Tightness',
    short: 'Low Back',
    lowLabel: 'Loose / Stacked',
    highLabel: 'Gripping / Tight',
    color: '#60a5fa',
    badgeBg: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  },
  leftTrap: {
    label: 'Left Upper Trap Tightness',
    short: 'L Trap',
    lowLabel: 'Quiet / Dropped',
    highLabel: 'Elevated / Knotted',
    color: '#c084fc',
    badgeBg: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
  },
};

export const PHASES: PhaseInfo[] = [
  {
    id: 1,
    weeks: 'Weeks 1–4',
    title: 'Phase 1: The Global Reset',
    tagline: 'Stack Ribcage Over Pelvis · Quiet the Left Trap & Forearm · Wake the Left Adductor',
    objective:
      'Restore 3D alignment of your thorax and pelvis through targeted exhalation mechanics. Before loading heavy squats or pulling movements, we turn off chronically gripping tissues (lower back, left trap, left forearm flexors) and re-establish neural drive to your dormant left adductor and left hamstring.',
    progressionCriteria: [
      'Feel clear left inner-thigh (adductor) + left hamstring engagement during 90/90 & sidelying drills without lower back cramping',
      'Left shoulder internal rotation improves by ≥ 10° and left forearm daily irritation drops below 4/10',
      'Wall-supported heels-elevated squat feels smooth with ≤ 2/10 left quad discomfort',
    ],
    accentColor: '#34d399',
  },
  {
    id: 2,
    weeks: 'Weeks 5–8',
    title: 'Phase 2: Asymmetrical Occupancy',
    tagline: 'Own Left Hip Internal Rotation · Load Left Adductor · Upwardly Rotate Left Scapula',
    objective:
      'Directly unwind the Left AIC / Right BC bias by teaching your nervous system how to shift center of mass cleanly onto your left hip socket. We open restricted left hip internal rotation, build true left adductor strength, and let your left serratus replace your upper trap and forearm grip.',
    progressionCriteria: [
      'Left vs Right seated hip internal rotation within 5°–8° of symmetry',
      'Complete 3×25s short-lever left Copenhagen holds with zero groin pinch or low-back tension',
      'Heels-elevated goblet squat reaches full depth with whole-foot left pressure and pain-free left quad',
    ],
    accentColor: '#60a5fa',
  },
  {
    id: 3,
    weeks: 'Weeks 9–12',
    title: 'Phase 3: Athletic Integration',
    tagline: 'Lock In Pain-Free Loaded Squats · Forearm-Safe Pulling · Permanent Movement Space',
    objective:
      'Translate your restored alignment into real compound strength. You will load deep squats, split squats, overhead presses, and rows while maintaining a quiet ribcage, active left adductor, and relaxed left forearm—making pain-free mechanics your automatic default.',
    progressionCriteria: [
      'Loaded tempo squats & left-front split squats completely pain-free in the left quad',
      'Full pulling & pressing sessions completed with calm, un-inflamed left forearm',
      '5-minute pre-workout primer maintains symmetry effortlessly week to week',
    ],
    accentColor: '#f59e0b',
  },
];

export const KINETIC_CHAIN_NODES: ChainNode[] = [
  {
    id: 'left-adductor',
    symptomKey: 'leftAdductor',
    label: 'Left Adductor (Inhibited Root)',
    shortLabel: 'L Adductor',
    role: 'root',
    severityDefault: 7,
    x: 184,
    y: 302,
    summary:
      'The missing anchor of your entire left side. In a Left AIC pelvic bias, the left hemipelvis tips forward and externally rotates, lengthening and turning off the left adductor.',
    biomechanics:
      'Your left adductor magnus & longus are responsible for pulling the left pelvis back into true internal rotation and keeping your center of mass stacked over your left midfoot. When the pelvis shifts right (classic human asymmetry amplified by habit/training), the left adductor goes offline—forcing every link above and below it to improvise stability.',
    whyLocalFails:
      'Passively stretching your groin makes an already lengthened, inhibited left adductor even less capable of stabilizing your pelvis.',
    upstreamLink: 'Pelvic orientation shifted right / left hemipelvis stuck forward & externally rotated.',
    downstreamEffect:
      'Triggers lumbar gripping (lower back tightness) and forces the left quad to absorb squat shear.',
    targetDrills: ['sidelying-left-adductor', '90-90-hip-lift', 'copenhagen-short-lever', 'standing-left-hip-shift'],
  },
  {
    id: 'pelvis-lumbar',
    symptomKey: 'lowerBack',
    label: 'Pelvis & Lower Back (Gripping Bridge)',
    shortLabel: 'Low Back',
    role: 'bridge',
    severityDefault: 6,
    x: 162,
    y: 238,
    summary:
      'Chronically tight lumbar erectors and left QL acting as emergency brakes because the pelvis lacks posterior tilt and left adductor support.',
    biomechanics:
      'Without the left adductor and left hamstring anchoring the pelvis from underneath, the pelvis tips anteriorly. Your lower back muscles shorten and stay perpetually "on" to hold your torso upright—creating a compressed posterior chain and blocking true hip flexion.',
    whyLocalFails:
      'Massage guns, lumbar twists, and foam rolling give 20 minutes of relief because your brain immediately re-tightens the low back the moment you stand up without pelvic stack.',
    upstreamLink: 'Dormant left adductor + unstacked diaphragm/ribcage flare.',
    downstreamEffect:
      'Locks the left hip out of internal rotation (hurting squats) and twists the thoracic spine upward into the left trap.',
    targetDrills: ['90-90-hip-lift', 'all-fours-belly-lift', 'staggered-left-rdl'],
  },
  {
    id: 'left-quad',
    symptomKey: 'leftQuad',
    label: 'Left Quad (Squat Shear Overload)',
    shortLabel: 'L Quad',
    role: 'symptom',
    severityDefault: 7,
    x: 196,
    y: 356,
    summary:
      'Takes excessive eccentric shear during squats because your left hip cannot internally rotate or shift weight back into the left heel and glute.',
    biomechanics:
      'To descend cleanly into a squat (60°–100° hip flexion), your hip MUST internally rotate. Because your left hip is stuck externally rotated and your left adductor is offline, your center of mass stays trapped forward over the front of your left knee and thigh—overloading the rectus femoris, VMO, and quad tendon on every rep.',
    whyLocalFails:
      'Couch stretches and quad rolling don’t restore left hip internal rotation; the moment you squat, the femur still lacks space in the socket and dumps load back into the quad.',
    upstreamLink: 'Left hip IR restriction + offline left adductor + anterior pelvic tilt.',
    downstreamEffect:
      'Painful squats, subconscious right hip shift during lifts, reinforcing the entire asymmetry.',
    targetDrills: ['wall-supported-squat-reset', 'sidelying-left-adductor', 'heels-elevated-goblet-shift', 'left-rfess-contralateral'],
  },
  {
    id: 'left-ribcage-trap',
    symptomKey: 'leftTrap',
    label: 'Left Ribcage & Upper Trap (Compensatory Anchor)',
    shortLabel: 'L Trap / Ribs',
    role: 'bridge',
    severityDefault: 6,
    x: 196,
    y: 126,
    summary:
      'To counter-rotate your chest forward over a right-shifted pelvis, your left lower ribs flare while your left upper trap & neck muscles hijack breathing and shoulder elevation.',
    biomechanics:
      'Your scapula can only glide cleanly if the ribcage underneath it is rounded and stacked. When the left lower ribcage flares anteriorly and the left upper back compresses, the left shoulder blade loses its flat seat (winging/anterior tilt). Your left upper trap chronically fires to suspend the arm and pull air into the upper chest.',
    whyLocalFails:
      'Pulling your head to the right to stretch the left trap actually pulls on an already lengthened, overloaded muscle trying to hold up a malpositioned shoulder girdle.',
    upstreamLink: 'Thoracic counter-rotation compensating for the right-oriented pelvis & flared left ribs.',
    downstreamEffect:
      'Starves the left shoulder of true internal rotation and scapular stability—passing mechanical stress directly down into the left elbow and forearm.',
    targetDrills: ['all-fours-belly-lift', '90-90-hip-lift', 'foam-roller-wall-slide', 'left-landmine-press'],
  },
  {
    id: 'left-forearm',
    symptomKey: 'leftForearm',
    label: 'Left Forearm (Downstream Inflammation · Priority)',
    shortLabel: 'L Forearm',
    role: 'priority',
    severityDefault: 8,
    x: 242,
    y: 222,
    summary:
      'Your most annoying symptom—and the final whip-end of the left-sided chain. Overworked because the left shoulder & ribcage cannot stabilize rotation proximally.',
    biomechanics:
      'Two converging mechanisms inflame your left forearm: (1) Lost left shoulder internal rotation & scapular stability forces your forearm flexors/extensors to "death-grip" and absorb rotational torque during every lift, carry, or desk task; (2) Elevated left first rib & tight upper trap/scalenes create neural tension down the brachial plexus into the forearm.',
    whyLocalFails:
      'Ice, wrist braces, and endless forearm rolling calm tissue for an hour, but as long as the left scapula is unseated and shoulder IR is blocked, every rep re-inflames the same tendons.',
    upstreamLink: 'Flared left ribcage → elevated/tight left trap → restricted left shoulder IR & scapular stability.',
    downstreamEffect:
      'Persistent flexor/extensor tendinopathy, gripping fatigue, and hesitation on upper-body training.',
    targetDrills: ['supine-shoulder-ir-offload', 'all-fours-belly-lift', 'foam-roller-wall-slide', 'strap-assisted-row'],
  },
];

export const DRILLS: Drill[] = [
  // ===================== PHASE 1 =====================
  {
    id: '90-90-hip-lift',
    phase: 1,
    name: '90/90 Hip Lift with Pillow Squeeze & Long Exhale',
    subtitle: 'The cornerstone Conor Harris / PRI global reset for ribcage-pelvis stack',
    category: 'Respiration & Stack',
    durationMinutes: 4,
    sets: 2,
    repsOrBreaths: '5 full slow breaths / set',
    visualType: 'ninety-ninety',
    targetSymptoms: ['lowerBack', 'leftAdductor', 'leftTrap'],
    whyForYou:
      'Instantly shuts off your gripping lower back and left upper trap by restoring posterior pelvic tilt and dropping your flared left lower ribs, while gently firing both your left hamstring and left adductor.',
    setupSteps: [
      'Lie on your back with feet flat on a wall (or heels resting on the edge of your bed/couch in a tight room), hips and knees bent to 90°. Place a folded pillow or rolled-up hoodie between your knees (no ball needed).',
      'Drag your heels gently DOWN the wall (without moving your feet) until you feel the backs of your thighs (especially LEFT hamstring) engage and your tailbone curls 1 inch off the floor—keep your lower back completely flat and relaxed.',
      'Lightly squeeze the block between your knees (about 30% effort—do not clench) to wake up your left inner thigh.',
      'Reach both arms gently toward the ceiling (or keep forearms resting on your lower ribs if your left forearm feels sensitive) so your shoulder blades wrap slightly around your ribs.',
      'Perform 5 slow, complete breathing cycles: silent nasal inhale → long sighing exhale until lower ribs drop down and side abs turn on → 3-second pause.',
    ],
    shouldFeel: [
      'Left hamstring (back of thigh) and left inner thigh (adductor) working at a smooth 4/10 effort',
      'Lower ribs dropping down and inward on the exhale; gentle side-ab (oblique) tension',
      'Lower back feeling wide, heavy, and completely turned OFF against the floor',
    ],
    avoidCues: [
      'Do NOT lift your lower back off the floor (this is NOT a glute bridge)',
      'Do NOT shrug your left shoulder toward your ear or clench your jaw/fists',
      'Do NOT feel quads cramping—if quads fire, press heels more gently down the wall',
    ],
    forearmSafeMod:
      'Keep hands open and completely relaxed (no gripping a balloon if holding it irritates your forearm—use pursed-lip exhale instead).',
    homeSetup:
      'Zero gear · Small space: Rest heels on your bed/couch edge or a clear strip of bedroom wall, and squeeze a folded pillow or rolled hoodie between your knees.',
    gymWarmupDose: '1 priming set × 4 slow breaths (~90 sec)',
    gymWarmupCue:
      'Run on a gym turf mat with feet on a weight bench or wall + foam roller between knees right before touching any weights.',
    breathing: {
      inhaleSec: 4,
      exhaleSec: 6,
      pauseSec: 3,
      breathsPerSet: 5,
      cueInhale: 'Silent nasal inhale into upper/mid back — keep abs lightly braced',
      cueExhale: 'Long fog-a-mirror sigh — feel left ribs drop down & tailbone stay tucked',
      cuePause: 'Hold empty — sense left hamstring, left adductor & quiet low back',
    },
    isDailyReset: true,
    isForearmSOS: false,
  },
  {
    id: 'sidelying-left-adductor',
    phase: 1,
    name: 'Right Sidelying Left Adductor Pullback',
    subtitle: 'Directly wakes up your dormant left adductor & pulls the left hip into internal rotation',
    category: 'Left Adductor & Hip IR',
    durationMinutes: 4,
    sets: 2,
    repsOrBreaths: '5 full breaths / set (Left side only)',
    visualType: 'sidelying-adductor',
    targetSymptoms: ['leftAdductor', 'leftQuad', 'lowerBack'],
    whyForYou:
      'Because your left hip is stuck anteriorly tilted and externally rotated, your left adductor is offline. This exact asymmetrical drill shifts your left femur straight back into the socket—unlocking left hip internal rotation so squats stop dumping into your left quad.',
    setupSteps: [
      'Lie on your RIGHT side with your back lightly touching a wall (or aligned straight) and head supported on a pillow so your neck & left trap stay completely relaxed.',
      'Bend hips to ~70° and knees to ~90°. Place a rolled towel or bolster under your RIGHT waist/ribs so your spine stays level, and place a small pillow/block between your knees.',
      'Keep your LEFT hip stacked slightly behind your right hip: gently slide your LEFT knee BACKWARD 1–2 inches (gliding your left femur into the hip socket) without rolling your torso back.',
      'Press your LEFT inner knee gently DOWN into the pillow while keeping your left foot slightly lifted higher than your knee (creating pure hip internal rotation).',
      'Hold this position for 5 slow breathing cycles—on every exhale, let your left ribs drop and deepen the left inner-thigh squeeze slightly.',
    ],
    shouldFeel: [
      'Deep, unmistakable engagement high in your LEFT inner thigh (left adductor)',
      'Left outer hip (glute med) lightly stabilizing as the knee slides back',
      'Zero pinching in the front of the left hip or left quad',
    ],
    avoidCues: [
      'Do NOT roll your chest open backward—keep left shoulder stacked softly over right',
      'Do NOT arch your lower back to pull the knee back; initiate strictly from the hip crease',
      'Do NOT push your left arm hard into the floor (keep left wrist/forearm completely unloaded)',
    ],
    forearmSafeMod:
      'Rest your left arm gently on a pillow in front of your chest with palm open—zero weight through the left wrist or forearm.',
    homeSetup:
      'Zero gear · Small space: Do this directly on a rug, mat, or even a firm mattress using a regular bed pillow between your knees and a rolled bath towel under your right waist.',
    gymWarmupDose: '1–2 priming sets × 4 breaths (Left side only · ~2 min)',
    gymWarmupCue:
      'Fast pre-squat switch-on: lie on a gym mat with a yoga block or rolled sweatshirt between knees—immediately wakes up your left adductor before loading.',
    breathing: {
      inhaleSec: 4,
      exhaleSec: 6,
      pauseSec: 3,
      breathsPerSet: 5,
      cueInhale: 'Soft nasal inhale — expand left upper back while holding knee pullback',
      cueExhale: 'Long exhale — drop left ribs & gently deepen left inner-thigh press',
      cuePause: 'Pause 3s — feel left adductor holding the pelvis back in space',
    },
    isDailyReset: true,
    isPreSquat: true,
  },
  {
    id: 'all-fours-belly-lift',
    phase: 1,
    name: 'All-Fours Belly Lift (Forearm-Safe Fist or Elbow Variant)',
    subtitle: 'Opens compressed left posterior ribcage & instantly shuts off your left upper trap',
    category: 'Ribcage & Scapula',
    durationMinutes: 3,
    sets: 2,
    repsOrBreaths: '5 slow breaths / set',
    visualType: 'all-fours-reach',
    targetSymptoms: ['leftTrap', 'leftForearm', 'lowerBack'],
    whyForYou:
      'Your left trap is tight because your left upper back is compressed and your left shoulder blade cannot wrap around the ribcage. Reaching gently into the floor expands the left posterior thorax, seats the left scapula, and takes the neural choke off your left forearm.',
    setupSteps: [
      'Set up on hands and knees—OR use the Forearm-Safe Modification: rest on your ELBOWS/FOREARMS on a thick folded mat or elevated couch cushion so there is zero wrist extension stress on your inflamed left forearm.',
      'Gently tuck your tailbone under (soft cat-back in the lower back—just 20%, not a max crunch) so your lower back flattens.',
      'Softly push your chest AWAY from the floor through your elbows/forearms until your upper back rounds smoothly and your shoulder blades glide forward around your ribcage.',
      'Shift 55% of your weight gently toward your LEFT side and look straight down between your elbows (keep neck long and jaw loose).',
      'Breathe slowly: exhale fully to pull your belly button away from your waistband, pause 3 seconds, then inhale silently feeling air expand between your shoulder blades (especially left side).',
    ],
    shouldFeel: [
      'Gentle wrapping sensation under your LEFT armpit (serratus anterior)',
      'Expansion across your upper back between the shoulder blades on every inhale',
      'Immediate drop in tension across the top of your left shoulder / upper trap',
    ],
    avoidCues: [
      'Do NOT extend your left wrist flat on a hard floor if it aggravates your left forearm—use elbows on a cushion!',
      'Do NOT look forward/up (that cranks the left upper trap back on)',
      'Do NOT aggressively round your neck or clench your fists',
    ],
    forearmSafeMod:
      'CRITICAL FOR YOU: Perform this resting on your forearms/elbows (sphinx-quadruped on a yoga mat or bench) with palms face-up or neutral, completely bypassing left wrist extension & forearm flexor load.',
    homeSetup:
      'Zero gear · Small space: Fold a bath towel or couch cushion under your elbows on a 4×3 ft floor spot—zero equipment needed.',
    gymWarmupDose: '1 priming set × 5 breaths (~90 sec)',
    gymWarmupCue:
      'Rest elbows on a folded turf mat or padded bench right before upper-body work to open your left upper back and turn off your left trap.',
    breathing: {
      inhaleSec: 4,
      exhaleSec: 6,
      pauseSec: 3,
      breathsPerSet: 5,
      cueInhale: 'Silent inhale — fill the space behind your LEFT shoulder blade',
      cueExhale: 'Long exhale — gently press left elbow down & lift belly away from belt',
      cuePause: 'Pause 3s — feel serratus under left armpit, neck completely heavy',
    },
    isDailyReset: true,
    isForearmSOS: true,
  },
  {
    id: 'supine-shoulder-ir-offload',
    phase: 1,
    name: 'Ribcage-Stacked Left Shoulder IR & Forearm Nerve Glide',
    subtitle: 'Restores proximal left shoulder internal rotation so your forearm stops over-stabilizing',
    category: 'Forearm & Shoulder Offload',
    durationMinutes: 4,
    sets: 2,
    repsOrBreaths: '6 slow reps + 4 breaths',
    visualType: 'supine-shoulder-ir',
    targetSymptoms: ['leftForearm', 'leftTrap'],
    whyForYou:
      'Directly addresses your most annoying issue. When left shoulder internal rotation is blocked, every arm movement dumps rotational strain into your forearm tendons. Stacking the ribcage first unlocks pain-free shoulder IR and glides the radial/median nerves smoothly.',
    setupSteps: [
      'Lie on your back with knees bent, feet flat on the floor. Exhale slowly to drop your lower ribs down so your mid-back rests heavy on the mat.',
      'Place your LEFT upper arm out at ~60° from your side (not full 90° if that pinches) with a small folded towel under the left elbow so the humerus is level with the torso, elbow bent 90°.',
      'Place your right hand lightly on the front of your left shoulder to ensure the shoulder head does NOT pop forward off the floor.',
      'On a slow exhale, gently rotate your left forearm downward toward your hip (internal rotation) ONLY as far as it goes while keeping the back of your shoulder heavy and zero front-shoulder pinch.',
      'At your comfortable end-range, keep your left wrist completely neutral and gently open & close your fingers 3 times (soft tendon/nerve glide—no squeezing!), then slowly return to vertical.',
    ],
    shouldFeel: [
      'Mild, deep rotational stretch in the BACK of your left shoulder capsule',
      'Left ribcage staying flat and quiet on the floor throughout the movement',
      'A gentle "unwinding" relief down your left forearm without sharp pulling',
    ],
    avoidCues: [
      'NEVER force the hand down toward the floor if the front of the shoulder rolls forward or pinches',
      'Do NOT flex or extend the wrist aggressively—keep wrist neutral if forearm is actively inflamed',
      'Do NOT flare your lower ribs off the mat as the arm rotates down',
    ],
    forearmSafeMod:
      'Zero grip load. If nerve glide feels zingy/sharp (>3/10), reduce shoulder IR angle by 10° and simply breathe softly at a pain-free angle.',
    homeSetup:
      'Zero gear · Small space: Lie on your bedroom floor or rug with one folded hand towel under your left elbow—fits in a single body length.',
    gymWarmupDose: '1 set × 6 slow reps + 3 breaths (~2 min)',
    gymWarmupCue:
      'Essential before ANY upper-body gym session: use a folded gym towel under your left elbow on a mat to unlock left shoulder IR before gripping bars.',
    breathing: {
      inhaleSec: 4,
      exhaleSec: 6,
      pauseSec: 2,
      breathsPerSet: 4,
      cueInhale: 'Inhale gently at vertical — feel back of left shoulder sink into mat',
      cueExhale: 'Slow exhale — rotate left forearm down smoothly while ribs stay down',
      cuePause: 'Soft open-hand glide at pain-free end range',
    },
    isDailyReset: true,
    isForearmSOS: true,
  },
  {
    id: 'wall-supported-squat-reset',
    phase: 1,
    name: 'Wall-Supported Heels-Elevated Exhale Squat',
    subtitle: 'Re-patterns squat depth away from your left quad and into your left heel & glute',
    category: 'Squat & Load Integration',
    durationMinutes: 3,
    sets: 2,
    repsOrBreaths: '5 slow squats (exhale on descent)',
    visualType: 'wall-squat',
    targetSymptoms: ['leftQuad', 'leftAdductor', 'lowerBack'],
    whyForYou:
      'Elevating your heels 1–1.5 inches instantly unlocks pelvic posterior tilt and hip internal rotation without forcing your ankles or lower back to compensate. Reaching forward shifts your center of mass BACK so your left quad finally stops taking violent shear.',
    setupSteps: [
      'Place a 1–1.5 inch heel wedge (books, weight plates, or rolled mat) under your heels, standing ~1 foot away from a wall with your lower back lightly resting against the wall.',
      'Stand shoulder-width, toes pointing straight ahead or slightly out (~10°). Feel your ENTIRE left foot—especially left inner heel and big-toe base.',
      'Reach both arms straight out in front of you (light counterbalance—palms facing each other, shoulders relaxed down away from ears).',
      'Inhale softly at the top. Exhale slowly as you slide down the wall into a comfortable depth (stop above any left quad pain), consciously keeping weight heavy in your LEFT heel and feeling your left inner thigh guide the knee straight.',
      'Pause at the bottom for 1 quiet nasal inhale into your upper back, then exhale and push smoothly through your whole left foot to stand.',
    ],
    shouldFeel: [
      'Even pressure through your LEFT heel & midfoot (not pitching forward onto toes)',
      'Glutes, hamstrings, and inner thighs sharing the squat load evenly with quads',
      'Dramatically reduced (or zero) sharp tension in your left quad compared to flat squats',
    ],
    avoidCues: [
      'Do NOT let your lower back peel off the wall into an arch as you descend',
      'Do NOT shift your hips to the right—keep your belt buckle centered over your left inner heel',
      'Do NOT push through sharp left quad pain; limit depth to your pain-free zone first',
    ],
    forearmSafeMod:
      'Bodyweight only—arms reach forward empty-handed with soft fingers so your left forearm gets zero load.',
    homeSetup:
      'Zero gear · Small space: Use a narrow strip of door/wall and stand your heels on two matching hardcover books or a tightly rolled bath towel.',
    gymWarmupDose: '1–2 warmup sets × 5 slow reps (~2 min)',
    gymWarmupCue:
      'Use a gym squat wedge or two 10 lb plates under your heels against a pillar/wall as your final squat groove check before stepping under load.',
    isDailyReset: false,
    isPreSquat: true,
  },

  // ===================== PHASE 2 =====================
  {
    id: 'standing-left-hip-shift',
    phase: 2,
    name: 'Standing Wall-Assisted Left Hip Shift',
    subtitle: 'Teaches your nervous system to occupy your left hip cleanly under gravity',
    category: 'Left Adductor & Hip IR',
    durationMinutes: 4,
    sets: 3,
    repsOrBreaths: '5 full breaths / set (Left stance)',
    visualType: 'standing-hip-shift',
    targetSymptoms: ['leftAdductor', 'leftQuad', 'lowerBack'],
    whyForYou:
      'Bridges floor drills to standing life. You learn to load your left hip into genuine internal rotation while your right side unlocks—fixing the root asymmetry before adding barbell or dumbbell weight.',
    setupSteps: [
      'Stand sideways ~12 inches from a wall with your LEFT side closest to the wall (or face a wall with fingertips resting lightly for balance).',
      'Step your RIGHT foot slightly back onto the ball of your foot (staggered kickstand—80% weight on your LEFT foot).',
      'Soften your left knee slightly (15° bend), tuck your pelvis gently underneath you, and slide your LEFT hip straight back into the hip pocket (imagine closing a car door behind your left glute while keeping your left knee facing forward).',
      'Reach your RIGHT arm forward slightly across your midline (this gently rotates your ribcage left over your loaded left hip—unwinding Right BC + Left AIC at once!).',
      'Hold and take 5 slow breaths, feeling your left arch, left adductor, and left outer glute light up together.',
    ],
    shouldFeel: [
      'Deep burn in your LEFT outer hip (glute med) + LEFT inner thigh (adductor)',
      'Full, heavy left heel and big-toe-mound contact on the floor',
      'Lower back completely quiet and relaxed',
    ],
    avoidCues: [
      'Do NOT let your left knee cave inward past your big toe—the hip shifts back while knee stays stable',
      'Do NOT lean your torso sideways over the left leg; keep nose centered over left midfoot',
      'Do NOT let your left arch collapse flat',
    ],
    forearmSafeMod:
      'No weights needed. If using fingertips on a wall for balance, keep touch feather-light with neutral wrist.',
    homeSetup:
      'Zero gear · Small space: Stand next to any bedroom wall, closet door, or dresser—takes less than 2×2 ft of standing room.',
    gymWarmupDose: '2 quick sets × 4 breaths (Left leg · ~2 min)',
    gymWarmupCue:
      'Best standing pre-squat primer on the gym floor: stand next to the squat rack upright to lock in left hip internal rotation before your warm-up sets.',
    breathing: {
      inhaleSec: 4,
      exhaleSec: 6,
      pauseSec: 3,
      breathsPerSet: 5,
      cueInhale: 'Nasal inhale — keep weight heavy on left heel & left inner arch',
      cueExhale: 'Long exhale — reach right arm slightly further, feel left glute & adductor lock in',
      cuePause: 'Hold 3s — own your left hip without hiking your left shoulder',
    },
    isPreSquat: true,
  },
  {
    id: 'staggered-left-rdl',
    phase: 2,
    name: 'Staggered-Stance Left-Forward Hinge (Contralateral Reach)',
    subtitle: 'Loads left hip internal rotation & hamstring without lumbar gripping',
    category: 'Left Adductor & Hip IR',
    durationMinutes: 5,
    sets: 3,
    repsOrBreaths: '8 slow reps (Left leg forward)',
    visualType: 'staggered-rdl',
    targetSymptoms: ['leftAdductor', 'lowerBack', 'leftQuad'],
    whyForYou:
      'Builds true eccentric capacity in your left hamstring, glute, and adductor magnus so your lower back stops guarding and your squats gain a rock-solid posterior counterbalance.',
    setupSteps: [
      'Stand with your LEFT foot flat and full weight (~80%), RIGHT foot placed back in a kickstand with heel lifted.',
      'Soften the left knee (~15–20°) and exhale lightly to stack your ribs over your pelvis.',
      'Hinge your hips straight back (think "left sit-bone traveling straight back to the wall behind you") while reaching your RIGHT hand gently toward the outside of your left shin.',
      'Keep your left big toe anchored firmly into the floor—don’t let your weight roll onto the outside edge of your left foot.',
      'Pause 1 second at mid-shin feeling a deep left hamstring + inner-thigh stretch, then drive through your left heel to stand tall without hyperextending your lower back.',
    ],
    shouldFeel: [
      'Strong tension in your LEFT hamstring, glute, and high inner thigh',
      'Smooth, effortless hip hinge with zero pinching in the lower back',
    ],
    avoidCues: [
      'Do NOT hold heavy dumbbells in your LEFT hand yet—hold any optional light weight ONLY in your RIGHT hand (contralateral load helps your biomechanics AND protects your left forearm!)',
      'Do NOT lock out the left knee straight',
      'Do NOT flare your ribs or arch your back at the top',
    ],
    forearmSafeMod:
      'Double win: holding a light kettlebell/dumbbell in your RIGHT hand only both restores left hip internal rotation AND gives your left forearm 100% rest!',
    homeSetup:
      'Zero gear · Small space: Do bodyweight reaching your right hand toward your left shin, or hold a filled 1L water bottle / loaded backpack in your RIGHT hand only.',
    gymWarmupDose: '2 priming sets × 6 slow reps (Light KB in R hand · ~2.5 min)',
    gymWarmupCue:
      'Grab a light 15–25 lb kettlebell in your RIGHT hand only right next to the rack to groove left hip internal rotation & hamstring load before squats or deadlifts.',
  },
  {
    id: 'copenhagen-short-lever',
    phase: 2,
    name: 'Short-Lever Left Copenhagen Adductor Isometric',
    subtitle: 'Builds lasting structural strength & neural drive in your dormant left adductor',
    category: 'Left Adductor & Hip IR',
    durationMinutes: 4,
    sets: 3,
    repsOrBreaths: '20–30 sec holds (Left side top)',
    visualType: 'copenhagen',
    targetSymptoms: ['leftAdductor', 'leftQuad', 'lowerBack'],
    whyForYou:
      'Once your left adductor wakes up in Phase 1, it needs real strength so it stays online under squat loads. Short-lever (knee on bench) builds massive adductor capacity safely without groin strain.',
    setupSteps: [
      'Lie on your RIGHT side next to a sturdy bench or couch (right forearm on a folded mat—your LEFT forearm is completely free and unloaded!).',
      'Place your LEFT inner knee & lower thigh on top of the bench (short lever—easier on the knee and groin than ankle-on-bench).',
      'Exhale softly to align ribs over pelvis, then press your LEFT inner knee firmly down into the bench to lift your hips into a straight side plank.',
      'Keep your bottom (right) knee slightly bent and hovering 1 inch off the floor (or lightly touching for assistance in Week 5).',
      'Breathe calmly through your nose for 20–30 seconds—never hold your breath.',
    ],
    shouldFeel: [
      'Solid, clean muscular work along the entire LEFT inner thigh (adductor)',
      'Gentle side-core stability without lower-back arching',
    ],
    avoidCues: [
      'Do NOT let your hips sag backward or twist open',
      'Do NOT shrug your right shoulder—push the mat away cleanly with your right elbow',
      'Stop if you feel sharp groin pinching; start with bottom foot lightly resting on floor',
    ],
    forearmSafeMod:
      '100% left-forearm free! Because you lie on your RIGHT forearm, your left arm rests relaxed along your left hip.',
    homeSetup:
      'Zero gear · Small space: Rest your left inner knee on the sturdy edge of a couch or low bed frame—or if space is super tight, lie on the floor and squeeze a thick folded pillow hard between knees for 3×20s.',
    gymWarmupDose: '2 priming holds × 15–20 sec (Left side top · ~2 min)',
    gymWarmupCue:
      'Use any flat weight bench right before squatting—20 seconds of left adductor tension immediately stabilizes your left knee track for your working sets.',
  },
  {
    id: 'foam-roller-wall-slide',
    phase: 2,
    name: 'Foam Roller Wall Slide with Exhale & Serratus Reach',
    subtitle: 'Re-teaches left scapular upward rotation without left upper trap or forearm gripping',
    category: 'Ribcage & Scapula',
    durationMinutes: 4,
    sets: 3,
    repsOrBreaths: '8 slow reps (pause & breathe at top)',
    visualType: 'wall-slide',
    targetSymptoms: ['leftTrap', 'leftForearm'],
    whyForYou:
      'Directly retrains your left shoulder blade to glide smoothly upward around your ribcage. When serratus anterior & lower trap do their job, your left upper trap turns off and your left forearm stops compensating during upper-body work.',
    setupSteps: [
      'Stand facing a wall in a gentle staggered stance (left foot slightly back or even), holding a foam roller horizontally against the wall with the pinky-side edges of your forearms—palms facing each other, fingers completely relaxed and open.',
      'Exhale softly to drop your lower ribs down (keep abs lightly on so you don’t arch your back).',
      'Gently press your forearms forward into the roller (protracting shoulder blades slightly around the ribs) and roll smoothly UP the wall as high as you can without shrugging your left shoulder.',
      'At the top (~120°–140° elevation), pause and take 1 quiet nasal inhale into your upper back, then exhale and roll slowly back down while keeping tension under your left armpit.',
    ],
    shouldFeel: [
      'Warm fatigue directly under your LEFT armpit / side ribcage (serratus anterior)',
      'Smooth glide along the shoulder blade with a quiet, soft left upper trap',
    ],
    avoidCues: [
      'Do NOT clench your fists or press through your wrists—use the bony pinky edge of your mid-forearm',
      'Do NOT flare your lower ribs off the stack as arms go overhead',
      'Do NOT shrug your left ear toward your shoulder; stop slightly lower if the trap kicks in',
    ],
    forearmSafeMod:
      'Place a soft towel over the foam roller if direct pressure on the left forearm muscle belly feels tender; keep wrists dead-straight and fingers open.',
    homeSetup:
      'Zero gear · Small space: No foam roller needed! Place a folded smooth hand towel (or wear long sleeves) against a closed door or wall and slide the pinky edges of your forearms upward.',
    gymWarmupDose: '2 priming sets × 6 slow reps (~2 min)',
    gymWarmupCue:
      'Grab a gym foam roller at any wall right before pressing or pulling to fire your left serratus and keep your left upper trap quiet.',
    isForearmSOS: true,
  },
  {
    id: 'heels-elevated-goblet-shift',
    phase: 2,
    name: 'Heels-Elevated Counterbalance Squat (Left Midfoot Bias)',
    subtitle: 'Builds deep, smooth squat mechanics with zero left quad pain or forearm strain',
    category: 'Squat & Load Integration',
    durationMinutes: 5,
    sets: 3,
    repsOrBreaths: '8 slow reps (3s down, 1s pause)',
    visualType: 'goblet-squat',
    targetSymptoms: ['leftQuad', 'leftAdductor', 'lowerBack'],
    whyForYou:
      'Moves you off the wall into freestanding squats. Using a heel wedge + light anterior counterbalance shifts your center of mass cleanly backward, allowing true left hip internal rotation and full depth without quad overload.',
    setupSteps: [
      'Stand with heels elevated 1–1.5 inches on a squat wedge or plates. Hold a light counterbalance (5–15 lb) cradled in the crooks of your elbows (Zercher hold) OR crossed at your chest—keeping your left forearm completely relaxed.',
      'Before descending, exhale softly to drop your ribs over your pelvis and feel your full LEFT heel + big-toe base.',
      'Descend over 3 slow seconds, imagining your knees gliding forward while your hips drop straight down between your heels (not folding forward at the waist).',
      'Focus subtly on keeping your left inner thigh engaged so the left knee tracks cleanly over the 2nd/3rd toe without drifting out or collapsing in.',
      'Pause 1 second at your pain-free bottom depth, then drive smoothly upward through both heels.',
    ],
    shouldFeel: [
      'Balanced work across glutes, inner thighs, and quads—smooth, zero sharp left quad pull',
      'Upright torso with ribs staying stacked over pelvis',
    ],
    avoidCues: [
      'Do NOT grip a heavy goblet dumbbell tightly with your left fingers—use a Zercher cradle or light plate hug!',
      'Do NOT bounce out of the bottom or shift hips right to escape the left leg',
    ],
    forearmSafeMod:
      'Use a Zercher cradle (weight resting in the crooks of your elbows, palms relaxed) or a backpack worn on the front of your torso—100% zero grip strain on your left forearm.',
    homeSetup:
      'Zero gear · Small space: Heels on 2 thick books or rolled towel, hugging a pillow or lightly loaded backpack in your elbows—needs only standing space.',
    gymWarmupDose: '2 warmup sets × 6 tempo reps (~2.5 min)',
    gymWarmupCue:
      'Stand on a squat wedge or 10 lb plates and cradle a light kettlebell/plate in your elbow crooks (Zercher) to groove smooth, quad-pain-free depth before barbell squats.',
  },

  // ===================== PHASE 3 =====================
  {
    id: 'tempo-heels-elevated-squat',
    phase: 3,
    name: 'Heels-Elevated Zercher / Front Squat (3-1-1 Tempo)',
    subtitle: 'Full athletic squat integration with stacked ribs & forearm-friendly loading',
    category: 'Squat & Load Integration',
    durationMinutes: 8,
    sets: 3,
    repsOrBreaths: '6–8 reps @ 3-1-1 tempo',
    visualType: 'goblet-squat',
    targetSymptoms: ['leftQuad', 'leftAdductor', 'lowerBack'],
    whyForYou:
      'Locks in your restored left hip internal rotation and left adductor co-contraction under genuine athletic load. Front/Zercher loading naturally encourages posterior ribcage expansion and upright stacked mechanics—protecting both your left quad and left forearm.',
    setupSteps: [
      'Set heels on a 0.75–1 inch wedge (gradually tapering elevation as hip IR symmetry holds). Cradle a barbell or EZ bar in a padded Zercher hold OR cross-arm front rack.',
      'Take a quiet exhale at the top to stack ribcage over pelvis before initiating the descent.',
      'Lower for a controlled 3 seconds, maintaining even whole-foot pressure on your LEFT foot and gentle left inner-thigh tracking.',
      'Pause 1 full second at the bottom without relaxing your stack, then drive up strongly for 1 second, exhaling through the sticking point.',
    ],
    shouldFeel: [
      'Powerful, symmetric leg drive from glutes, adductors, and quads together',
      'Zero sharp left quad shear; zero lower-back butt-wink or tightness',
    ],
    avoidCues: [
      'Do NOT crank your wrists into forced front-rack extension if your left forearm is still sensitive—stick to cross-arm front rack or padded Zercher!',
      'Do NOT rush the bottom transition',
    ],
    forearmSafeMod:
      'Cross-arm front rack (bar resting on front delts, arms crossed lightly on top) or padded Zercher hold completely eliminates wrist extension and forearm flexor strain.',
    homeSetup:
      'Zero gear · Small space: Wear a loaded backpack on your chest (front-hug) with heels on thick books for slow 3-1-1 tempo reps.',
    gymWarmupDose: '2 ramp-up sets × 5 reps (Empty bar / light Zercher · ~3 min)',
    gymWarmupCue:
      'Use this directly as your first 2 barbell ramp-up sets with heels on plates and cross-arm front rack or padded Zercher hold.',
  },
  {
    id: 'left-rfess-contralateral',
    phase: 3,
    name: 'Left-Front Split Squat with Contralateral Load',
    subtitle: 'Locks in unilateral left hip internal rotation, adductor strength & quad resilience',
    category: 'Squat & Load Integration',
    durationMinutes: 6,
    sets: 3,
    repsOrBreaths: '8 reps / side (start with Left)',
    visualType: 'split-squat',
    targetSymptoms: ['leftQuad', 'leftAdductor', 'lowerBack'],
    whyForYou:
      'Holding load in your RIGHT hand while your LEFT leg is forward creates a natural rotational pull into left hip internal rotation—forcing your left adductor and glute to stabilize your knee while keeping your left hand completely free of weight.',
    setupSteps: [
      'Take a split stance with your LEFT foot forward (optionally elevate the front heel 0.5 inch initially) and right foot resting comfortably behind you on the floor or low 6-inch pad.',
      'Hold a dumbbell or kettlebell in your RIGHT hand only (contralateral load). Let your left arm hang softly with an open hand.',
      'Exhale softly to stack your ribs directly over your left hip (slight 10° forward torso lean aligned with front shin).',
      'Lower straight down until your right knee hovers above the floor, keeping your left heel heavy and feeling your left glute + inner thigh catch the bottom.',
      'Drive through your left midfoot/heel to rise smoothly.',
    ],
    shouldFeel: [
      'Deep, rewarding burn in your LEFT glute, inner thigh, and balanced quad',
      'Rock-solid left knee tracking with zero front-of-thigh pain',
    ],
    avoidCues: [
      'Do NOT let your lower back arch as the back hip extends',
      'Do NOT elevate the back foot too high (stay on the floor or a low 4–6 inch block first)',
    ],
    forearmSafeMod:
      'When training the left front leg, the weight is held solely in your RIGHT hand—zero load on the left forearm. When switching legs, use a lifting strap on the left hand or do bodyweight tempo reps.',
    homeSetup:
      'Zero gear · Small space: Bodyweight tempo reps (3s down) or hold a heavy backpack/water jug in your RIGHT hand only while left leg is in front.',
    gymWarmupDose: '1–2 priming sets × 6 reps (Light DB in R hand · ~2 min)',
    gymWarmupCue:
      'Quick unilateral groove check before heavy lower-body work—keeps weight strictly in the right hand when left leg is forward.',
  },
  {
    id: 'left-landmine-press',
    phase: 3,
    name: 'Half-Kneeling Left Landmine Press (Ribcage Quiet)',
    subtitle: 'Integrates left upward scapular rotation & serratus power under load',
    category: 'Ribcage & Scapula',
    durationMinutes: 5,
    sets: 3,
    repsOrBreaths: '8–10 smooth reps (Left arm)',
    visualType: 'landmine-press',
    targetSymptoms: ['leftTrap', 'leftForearm'],
    whyForYou:
      'The angled arc of a landmine press is the gold standard in Conor Harris’s methodology for restoring scapular upward rotation without overhead impingement—giving your left upper trap a permanent reason to relax.',
    setupSteps: [
      'Kneel on your LEFT knee (right foot planted forward) in front of a landmine barbell or anchored resistance band.',
      'Rest the end of the bar in the heel of your LEFT palm (open-palm push or neutral grip—do NOT death-grip the sleeve).',
      'Exhale to drop your left lower ribs down and gently tuck your left glute under.',
      'Press smoothly upward and forward along the natural arc, letting your left shoulder blade glide around your ribcage at the top (full reach without shrugging!).',
      'Control the return slowly, stopping when your elbow aligns with your ribcage (don’t let the shoulder dump forward).',
    ],
    shouldFeel: [
      'Serratus anterior under your left armpit + left shoulder working harmoniously',
      'Left upper trap staying noticeably soft and quiet even at lockout',
    ],
    avoidCues: [
      'Do NOT squeeze the bar hard with your left fingers—push cleanly through the heel of your palm with a neutral wrist',
      'Do NOT lean back and flare your ribs to finish the rep',
    ],
    forearmSafeMod:
      'Keep your left wrist stacked straight over the forearm bone and push via the heel of your palm (open/soft fingers) rather than clenching.',
    homeSetup:
      'Zero gear · Small space: Do a half-kneeling isometric wall press at a 45° upward angle against a doorframe/wall using the heel of your open left palm.',
    gymWarmupDose: '1–2 light sets × 8 reps (Empty landmine bar · ~2 min)',
    gymWarmupCue:
      'Empty-bar landmine press right before bench/overhead day—wakes up left upward scapular rotation while keeping left upper trap off.',
  },
  {
    id: 'strap-assisted-row',
    phase: 3,
    name: 'Strap-Assisted Single-Arm Row with Thoracic Reach',
    subtitle: 'Rebuilds full-chain pulling strength while protecting your left forearm',
    category: 'Forearm & Shoulder Offload',
    durationMinutes: 5,
    sets: 3,
    repsOrBreaths: '10 controlled reps / side',
    visualType: 'cable-row',
    targetSymptoms: ['leftForearm', 'leftTrap', 'lowerBack'],
    whyForYou:
      'Pulling is usually what flares up left forearm inflammation the worst. Using a cuff/lifting strap removes grip demand completely so you can restore left thoracic expansion on the reach and clean scapular retraction on the pull.',
    setupSteps: [
      'Attach an ankle/wrist cuff OR loop a lifting strap around a cable/band handle so your LEFT forearm flexors do NOT have to grip.',
      'Stand in a soft athletic stance (or half-kneeling) facing the anchor. Let the cable gently pull your LEFT arm forward into a comfortable reach—inhaling into your left upper back.',
      'Exhale and draw your left elbow smoothly back toward your hip (not straight up toward your ear), letting your chest rotate gently left by ~15°.',
      'Stop when your elbow aligns with your torso—avoid jamming your shoulder blade sharply backward or hiking your left trap.',
    ],
    shouldFeel: [
      'Mid-back, lat, and posterior shoulder doing 100% of the work',
      'Left forearm staying remarkably calm and un-pumped',
    ],
    avoidCues: [
      'Do NOT pull without a strap/cuff until left forearm inflammation has been 0–1/10 for 3+ consecutive weeks',
      'Do NOT curl your wrist inward at the end of the row (classic forearm tendinopathy trigger)',
    ],
    forearmSafeMod:
      'Use a wrist cuff / figure-8 strap attached above the wrist so your fingers can stay completely relaxed throughout all 10 reps.',
    homeSetup:
      'Zero gear · Small space: Hook a sturdy bath towel around a closed doorknob or banister, wrap it around your left wrist/forearm (open fingers!), and do gentle isometric mid-back pulls.',
    gymWarmupDose: '1–2 light activation sets × 8 reps (Wrist cuff/strap · ~2 min)',
    gymWarmupCue:
      'Clip an ankle/wrist cuff onto a low cable stack right before back/pull workouts so your mid-back fires cleanly with zero left forearm gripping.',
  },
];

export interface GymWarmupPreset {
  id: 'lower' | 'upper' | 'full';
  label: string;
  shortLabel: string;
  durationMin: number;
  tagline: string;
  drillIds: string[];
}

export const GYM_WARMUP_PRESETS: GymWarmupPreset[] = [
  {
    id: 'lower',
    label: 'Lower / Squat Warmup',
    shortLabel: 'Lower / Squat',
    durationMin: 8,
    tagline: 'Wake up left adductor, open left hip IR, and groove heels-elevated squat depth before hitting the rack.',
    drillIds: [
      'sidelying-left-adductor',
      'standing-left-hip-shift',
      'copenhagen-short-lever',
      'heels-elevated-goblet-shift',
    ],
  },
  {
    id: 'upper',
    label: 'Upper / Forearm-Safe Warmup',
    shortLabel: 'Upper / Pull',
    durationMin: 7,
    tagline: 'Open left posterior ribcage, quiet left upper trap, unlock left shoulder IR, and prime mid-back with zero forearm grip.',
    drillIds: [
      'all-fours-belly-lift',
      'supine-shoulder-ir-offload',
      'foam-roller-wall-slide',
      'strap-assisted-row',
    ],
  },
  {
    id: 'full',
    label: 'Full-Body Express Warmup',
    shortLabel: 'Full Body',
    durationMin: 8,
    tagline: 'Fast 4-drill stack covering ribcage-pelvis reset, left hip IR, left serratus, and clean squat mechanics.',
    drillIds: [
      '90-90-hip-lift',
      'standing-left-hip-shift',
      'foam-roller-wall-slide',
      'heels-elevated-goblet-shift',
    ],
  },
];

export interface SelfTestGuide {
  id: string;
  name: string;
  whatItMeasures: string;
  whyItMattersForYou: string;
  howToTest: string[];
  idealTarget: string;
}

export const SELF_TEST_GUIDES: SelfTestGuide[] = [
  {
    id: 'hip-ir',
    name: 'Seated Hip Internal Rotation (Left vs Right)',
    whatItMeasures: 'How cleanly your femur rotates inward inside the hip socket at 90° flexion.',
    whyItMattersForYou:
      'Left hip IR restriction is the #1 mechanical driver of your left quad pain during squats and dormant left adductor.',
    howToTest: [
      'Sit tall on the edge of a firm bench/table with knees bent 90° and feet hanging freely.',
      'Keep both thighs glued flat to the bench (do NOT hike your hip or lean your torso sideways!).',
      'Swing your LEFT foot OUTWARD (away from midline) as far as it comfortably goes—estimate the angle of your shin from vertical (0°–50°).',
      'Repeat on your RIGHT leg and compare the gap.',
    ],
    idealTarget: '35°–45° bilaterally, with Left within 5° of Right.',
  },
  {
    id: 'shoulder-ir',
    name: 'Supine 90/90 Shoulder Internal Rotation (Left vs Right)',
    whatItMeasures: 'True glenohumeral internal rotation decoupled from ribcage flare.',
    whyItMattersForYou:
      'Restricted left shoulder IR forces your left forearm flexors & extensors to absorb rotational torque—directly driving your left forearm inflammation.',
    howToTest: [
      'Lie flat on your back with knees bent and lower ribs gently exhaled down.',
      'Place your upper arm straight out to the side (90°), elbow bent 90° pointing toward the ceiling.',
      'Place your opposite hand on the front of the test shoulder. Slowly rotate your forearm DOWN toward your hip/floor.',
      'STOP the instant you feel the front of your shoulder lift or tip into your hand. Estimate angle from vertical (0° = straight up, 90° = flat on floor).',
    ],
    idealTarget: '60°–70° bilaterally without front-shoulder tipping.',
  },
  {
    id: 'slr',
    name: 'Active Straight Leg Raise (Left vs Right)',
    whatItMeasures: 'Pelvic neutrality, anterior tilt tension, and true hamstring length.',
    whyItMattersForYou:
      'A low or asymmetric left SLR signals your pelvis is tipped anteriorly and your lower back is gripping to stabilize.',
    howToTest: [
      'Lie flat on your back with both legs straight and toes pulled gently toward your shins.',
      'Keep your right leg heavy on the floor and lift your LEFT leg straight up without bending the knee or flattening/arching your lower back forcefully.',
      'Note the angle from the floor (0°–90°). Repeat on the Right side.',
    ],
    idealTarget: '70°–80° symmetrically with zero lower-back tension.',
  },
  {
    id: 'squat-wedge-test',
    name: 'Flat vs. Heels-Elevated Squat Quad Test',
    whatItMeasures: 'Whether posterior center-of-mass shift & hip IR immediately offload your left quad.',
    whyItMattersForYou:
      'Conor Harris’s fastest real-time confirmation: if elevating your heels 1.5 inches + reaching forward drops your left quad pain immediately, you have 100% confirmed it’s a positional/center-of-mass issue—not a permanently damaged knee/quad.',
    howToTest: [
      'Perform 2 slow bodyweight squats flat-footed. Rate left quad discomfort (0–10).',
      'Now place 1.5 inches under your heels (two books or plates), exhale lightly to drop ribs, reach arms straight forward, and perform 2 slow squats.',
      'Rate left quad discomfort (0–10) and note the difference!',
    ],
    idealTarget: 'Heels-elevated squat drops pain by ≥ 2–4 points immediately, progressing to 0/10 flat.',
  },
];

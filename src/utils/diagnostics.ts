import { AssessmentRecord, DiagnosticProfile, DiagnosticVerdict, HypothesisScore } from '../types';

export const DEFAULT_DIAGNOSTIC: DiagnosticProfile = {
  completedOnce: false,
  forearmPinpointLoad: 'untested',
  quadPainLocation: 'untested',
  neckAffectsForearm: 'untested',
  nerveRedFlags: false,
  retestLowerResponse: 'untested',
  retestUpperResponse: 'untested',
};

export function evaluateDiagnostics(
  diag: DiagnosticProfile,
  latest: AssessmentRecord | null
): DiagnosticVerdict {
  const checks = [
    diag.forearmPinpointLoad !== 'untested',
    diag.quadPainLocation !== 'untested',
    diag.neckAffectsForearm !== 'untested',
    diag.retestLowerResponse !== 'untested',
    diag.retestUpperResponse !== 'untested',
  ];
  const completedChecks = checks.filter(Boolean).length;
  const totalChecks = checks.length;

  const hipGap = latest ? latest.rightHipIR - latest.leftHipIR : 0;
  const shoulderGap = latest ? latest.rightShoulderIR - latest.leftShoulderIR : 0;
  const squatRelief = latest ? latest.flatSquatQuadPain - latest.heelsUpSquatQuadPain : 0;
  const bothHipsTight = latest ? latest.leftHipIR < 28 && latest.rightHipIR < 28 : false;
  const reversedHip = latest ? latest.leftHipIR - latest.rightHipIR >= 8 : false;

  // 1. Hypothesis A: Classic Left AIC / Right BC Positional Chain
  let leftAicScore = 35;
  const leftAicFor: string[] = [];
  const leftAicAgainst: string[] = [];

  if (hipGap >= 8) {
    leftAicScore += 20;
    leftAicFor.push(`Left Hip IR is ${hipGap}° more restricted than Right (${latest?.leftHipIR}° vs ${latest?.rightHipIR}°).`);
  } else if (reversedHip) {
    leftAicScore -= 25;
    leftAicAgainst.push(`Your Right Hip IR (${latest?.rightHipIR}°) is actually tighter than your Left (${latest?.leftHipIR}°) — opposite of classic Left AIC.`);
  } else if (latest) {
    leftAicAgainst.push(`Hip IR is relatively symmetric (${latest.leftHipIR}° L vs ${latest.rightHipIR}° R).`);
  }

  if (shoulderGap >= 10) {
    leftAicScore += 15;
    leftAicFor.push(`Left Shoulder IR lags Right by ${shoulderGap}° (${latest?.leftShoulderIR}° vs ${latest?.rightShoulderIR}°).`);
  }
  if (squatRelief >= 2) {
    leftAicScore += 15;
    leftAicFor.push(`Heels-elevated squat immediately dropped left quad pain by ${squatRelief} pts.`);
  } else if (latest && latest.flatSquatQuadPain >= 4 && squatRelief <= 0) {
    leftAicScore -= 15;
    leftAicAgainst.push('Elevating heels did not reduce left quad squat pain.');
  }
  if (diag.retestLowerResponse === 'improved') {
    leftAicScore += 20;
    leftAicFor.push('Live Retest PASSED: Left adductor / hip reset gave immediate squat or ROM relief.');
  } else if (diag.retestLowerResponse === 'no-change') {
    leftAicScore -= 18;
    leftAicAgainst.push('Live Retest: Lower-body positional reset produced no immediate change.');
  } else if (diag.retestLowerResponse === 'worse') {
    leftAicScore -= 30;
    leftAicAgainst.push('Live Retest WARNING: Left adductor pullback felt worse or pinched front hip.');
  }
  if (diag.retestUpperResponse === 'improved') {
    leftAicScore += 15;
    leftAicFor.push('Live Retest PASSED: Ribcage expansion softened left trap / shoulder immediately.');
  } else if (diag.retestUpperResponse === 'no-change' || diag.retestUpperResponse === 'worse') {
    leftAicScore -= 15;
    leftAicAgainst.push('Live Retest: Ribcage/scapula reset did not ease upper-chain tension.');
  }
  leftAicScore = Math.max(5, Math.min(98, leftAicScore));

  // 2. Hypothesis B: Bilateral Extension / Symmetric Stiffness (Not Left-Only)
  let bilatScore = 20;
  const bilatFor: string[] = [];
  const bilatAgainst: string[] = [];
  if (bothHipsTight) {
    bilatScore += 35;
    bilatFor.push(`Both hips lack internal rotation (${latest?.leftHipIR}° L, ${latest?.rightHipIR}° R) — points to bilateral pelvic extension.`);
  }
  if (latest?.ribFlare === 'wide-bilateral') {
    bilatScore += 25;
    bilatFor.push('Both lower rib margins are flared wide (wide ISA / global extension).');
  }
  if (Math.abs(hipGap) < 6 && Math.abs(shoulderGap) < 8 && latest) {
    bilatScore += 15;
    bilatFor.push('Left-to-right joint angles are fairly symmetric rather than strongly one-sided.');
  }
  if (reversedHip) {
    bilatScore += 20;
    bilatFor.push('Asymmetry is inverted relative to standard Left AIC; avoid forcing aggressive left-only shifts.');
  }
  if (bilatFor.length === 0) {
    bilatAgainst.push('Your measurements currently lean more asymmetrical than bilaterally stiff.');
  }
  bilatScore = Math.max(5, Math.min(95, bilatScore));

  // 3. Hypothesis C: Local Tendon / Tissue Overload (Tendinopathy)
  let tendonScore = 20;
  const tendonFor: string[] = [];
  const tendonAgainst: string[] = [];
  if (diag.forearmPinpointLoad === 'sharp') {
    tendonScore += 45;
    tendonFor.push('Resisted wrist extension/flexion reproduces sharp pinpoint forearm/elbow pain even when shoulder is relaxed (classic epicondylopathy sign).');
  } else if (diag.forearmPinpointLoad === 'mild') {
    tendonScore += 22;
    tendonFor.push('Mild localized forearm tenderness under isolated wrist load.');
  } else if (diag.forearmPinpointLoad === 'none') {
    tendonScore -= 10;
    tendonAgainst.push('Isolated wrist loading did not trigger pinpoint forearm pain.');
  }

  if (diag.quadPainLocation === 'tendon-kneecap') {
    tendonScore += 25;
    tendonFor.push('Left quad pain is pinpoint just above/below the kneecap (patellar/quad tendon load sensitivity).');
  } else if (diag.quadPainLocation === 'deep-joint') {
    tendonScore += 20;
    tendonFor.push('Deep intra-articular knee pain warrants a sports PT/orthopedic screen rather than assuming pure hip mechanics.');
  } else if (diag.quadPainLocation === 'thigh-hip') {
    tendonAgainst.push('Diffuse mid-thigh/front-hip tightness fits positional overload more than focal tendonitis.');
  }

  if (latest && latest.flatSquatQuadPain >= 4 && squatRelief <= 0) {
    tendonScore += 18;
    tendonFor.push('Heel wedge did not relieve squat pain — tissue load tolerance may be the limiting factor.');
  }
  if (diag.retestLowerResponse === 'no-change' || diag.retestUpperResponse === 'no-change') {
    tendonScore += 12;
    tendonFor.push('Breathing/positional drills alone did not produce immediate local relief.');
  }
  tendonScore = Math.max(5, Math.min(96, tendonScore));

  // 4. Hypothesis D: Cervical / Brachial Neural Tension
  let neuralScore = 10;
  const neuralFor: string[] = [];
  const neuralAgainst: string[] = [];
  if (diag.nerveRedFlags) {
    neuralScore += 65;
    neuralFor.push('RED FLAG REPORTED: Numbness, tingling, electric zings, grip weakness, or night throbbing points to nerve irritation (cervical C5–C8, thoracic outlet, or radial/cubital tunnel).');
  } else {
    neuralAgainst.push('No numbness, tingling, electric zings, or grip-loss red flags reported.');
  }
  if (diag.neckAffectsForearm === 'yes') {
    neuralScore += 30;
    neuralFor.push('Neck movement or left trap/scalene pressure directly alters left forearm symptoms (upstream neural/cervical referral).');
  } else if (diag.neckAffectsForearm === 'no') {
    neuralAgainst.push('Neck movement does not directly reproduce or alter forearm pain.');
  }
  neuralScore = Math.max(5, Math.min(98, neuralScore));

  const hypotheses: HypothesisScore[] = [
    {
      id: 'left-aic',
      title: 'Left AIC / Right BC Positional Chain',
      subtitle: 'Conor Harris framework — pelvis/ribcage asymmetry driving left-chain overload',
      confidence: leftAicScore,
      status: leftAicScore >= 60 ? 'primary' : leftAicScore >= 40 ? 'secondary' : 'unlikely',
      evidenceFor: leftAicFor.length ? leftAicFor : ['Matches your reported left-sided symptom cluster prior to live retesting.'],
      evidenceAgainst: leftAicAgainst,
      actionPlan:
        'Stay on the Phase 1 → 3 Left-Chain program. Re-check Hip IR & Shoulder IR weekly to verify steady gains.',
    },
    {
      id: 'local-tendon',
      title: 'Local Tendinopathy (Forearm &/or Quad Tendon)',
      subtitle: 'Direct tendon overload (epicondylopathy / quad tendonitis) independent of or layered on posture',
      confidence: tendonScore,
      status: tendonScore >= 55 ? 'primary' : tendonScore >= 35 ? 'secondary' : 'unlikely',
      evidenceFor: tendonFor.length ? tendonFor : ['No strong focal tendon triggers logged yet.'],
      evidenceAgainst: tendonAgainst,
      actionPlan:
        'Breathing & ribcage resets alone won’t remodel an angry tendon. Keep zero-grip modifications for 2–3 weeks AND add gentle, pain-free local isometric holds (e.g., 3×30–45s light 30% wrist extensor/flexor isometrics or Spanish-squat/wall-sit quad isometrics at ≤2/10 pain), or see a sports PT for graded tendon loading.',
    },
    {
      id: 'cervical-neural',
      title: 'Cervical / Brachial Nerve Involvement',
      subtitle: 'C5–C8 neck referral, scalene/first-rib compression, or peripheral forearm nerve irritation',
      confidence: neuralScore,
      status: diag.nerveRedFlags ? 'red-flag' : neuralScore >= 45 ? 'primary' : neuralScore >= 25 ? 'secondary' : 'unlikely',
      evidenceFor: neuralFor.length ? neuralFor : ['No cervical-to-forearm or nerve symptoms reported.'],
      evidenceAgainst: neuralAgainst,
      actionPlan: diag.nerveRedFlags
        ? 'PAUSE aggressive stretching, heavy upper-body lifting, and forceful nerve glides. Book a physical therapist or sports medicine physician exam to clear cervical disc / brachial plexus / cubital or radial tunnel involvement.'
        : 'Keep neck relaxed during all drills, avoid aggressive upper-trap stretching, and monitor whether ribcage decompression reduces forearm tension.',
    },
    {
      id: 'bilateral-ext',
      title: 'Bilateral Extension / Inverted Pattern',
      subtitle: 'Both sides extended/stiff—or right side more restricted than left (not classic Left AIC)',
      confidence: bilatScore,
      status: bilatScore >= 55 ? 'primary' : bilatScore >= 35 ? 'secondary' : 'unlikely',
      evidenceFor: bilatFor.length ? bilatFor : ['No strong bilateral-only or inverted-pattern signs right now.'],
      evidenceAgainst: bilatAgainst,
      actionPlan:
        reversedHip
          ? 'Do NOT force aggressive left-only adductor pullbacks if your right hip is tighter or front-left hip pinches! Stick to bilateral 90/90 breathing, All-Fours Belly Lift, and symmetric heels-elevated squats until evaluated.'
          : 'Emphasize bilateral exhalation (90/90 Hip Lift both sides, Wall-Supported Heels-Elevated Squat) before unilateral left-shift drills.',
    },
  ];
  hypotheses.sort((a, b) => b.confidence - a.confidence);

  // Determine overall verdict
  let overallStatus: DiagnosticVerdict['overallStatus'] = 'unverified';
  let headline = 'Assumptions Not Yet Verified — Run 3-Min Screen';
  let summary =
    'Your app starts with the Left AIC / Right BC hypothesis. Complete the 5 quick checks below (especially the live Test → Drill → Retest) to confirm whether that model fits you—or if a local tendon, bilateral, or nerve factor is actually driving your symptoms.';

  if (diag.nerveRedFlags) {
    overallStatus = 'clinical-caution';
    headline = 'Clinical Caution: Possible Nerve / Cervical Component';
    summary =
      'Because you flagged nerve symptoms (numbness, tingling, electric zings, grip weakness, or night throbbing), do NOT assume this is purely muscular posture. Pause intense upper-body loading and get a sports PT or physician evaluation first.';
  } else if (completedChecks >= 3) {
    if (leftAicScore >= 60 && tendonScore < 55 && !reversedHip) {
      overallStatus = 'confirmed';
      headline = 'Left-Chain Positional Hypothesis Confirmed';
      summary =
        'Your joint asymmetry, squat wedge response, and live retests strongly validate the Conor Harris Left AIC / Right BC model. Follow Phase 1 → 3 with confidence and retest weekly.';
    } else if (leftAicScore >= 50 && tendonScore >= 55) {
      overallStatus = 'mixed';
      headline = 'Mixed Pattern: Positional Asymmetry + Local Tendon Overload';
      summary =
        'You show BOTH upstream left-chain asymmetry AND localized tendon sensitivity (especially in the forearm or kneecap). Keep the positional resets so you stop re-irritating the area, AND pair them with direct, pain-free local tendon offloading/isometrics rather than expecting breathing drills alone to fix the tendon.';
    } else {
      overallStatus = 'challenged';
      headline = 'Left-AIC Assumption Challenged — Pivot Recommended';
      summary =
        'Your test results do NOT cleanly fit a standard Left AIC pattern (either the live retests gave no relief/pinched, your asymmetry is inverted/bilateral, or symptoms behave like local tendon/joint irritation). Review the top-ranked hypothesis below before forcing left-only drills.';
    }
  }

  return {
    overallStatus,
    headline,
    summary,
    hypotheses,
    completedChecks,
    totalChecks,
  };
}

import React from 'react';
import { DRILLS } from '../data/biomechanics';
import { DiagnosticProfile, DiagnosticVerdict, Drill } from '../types';
import {
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  HelpCircle,
  Play,
  ShieldAlert,
  Stethoscope,
} from 'lucide-react';

interface DiagnosticLayerProps {
  diagnostic: DiagnosticProfile;
  verdict: DiagnosticVerdict;
  onUpdateDiagnostic: (patch: Partial<DiagnosticProfile>) => void;
  onStartTestDrill: (drill: Drill) => void;
  onFinishToToday: () => void;
}

export const DiagnosticLayer: React.FC<DiagnosticLayerProps> = ({
  diagnostic,
  verdict,
  onUpdateDiagnostic,
  onStartTestDrill,
  onFinishToToday,
}) => {
  const lowerTestDrill = DRILLS.find((d) => d.id === 'sidelying-left-adductor');
  const upperTestDrill = DRILLS.find((d) => d.id === 'all-fours-belly-lift');

  const bannerTheme = {
    unverified: {
      box: 'border-sky-500/30 bg-sky-500/[0.07]',
      badge: 'bg-sky-500/20 text-sky-200 border-sky-400/35',
      icon: <HelpCircle className="h-4 w-4 text-sky-300 shrink-0" />,
      tag: `UNVERIFIED (${verdict.completedChecks}/${verdict.totalChecks} CHECKS)`,
    },
    confirmed: {
      box: 'border-emerald-500/35 bg-emerald-500/[0.08]',
      badge: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/35',
      icon: <CheckCircle2 className="h-4 w-4 text-emerald-300 shrink-0" />,
      tag: 'HYPOTHESIS CONFIRMED',
    },
    mixed: {
      box: 'border-amber-500/35 bg-amber-500/[0.08]',
      badge: 'bg-amber-500/20 text-amber-200 border-amber-400/35',
      icon: <AlertTriangle className="h-4 w-4 text-amber-300 shrink-0" />,
      tag: 'MIXED: POSITIONAL + LOCAL TENDON',
    },
    challenged: {
      box: 'border-rose-500/35 bg-rose-500/[0.08]',
      badge: 'bg-rose-500/20 text-rose-200 border-rose-400/35',
      icon: <ShieldAlert className="h-4 w-4 text-rose-300 shrink-0" />,
      tag: 'ASSUMPTION CHALLENGED',
    },
    'clinical-caution': {
      box: 'border-rose-500/50 bg-rose-500/[0.14]',
      badge: 'bg-rose-500/30 text-rose-100 border-rose-400/50',
      icon: <AlertOctagon className="h-4 w-4 text-rose-300 shrink-0" />,
      tag: 'CLINICAL CAUTION · RED FLAG',
    },
  }[verdict.overallStatus];

  const choiceBtn = (active: boolean, tone: 'default' | 'warn' | 'good' = 'default') => {
    if (!active) {
      return 'rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-xs text-zinc-400 hover:border-white/20 hover:text-zinc-200 transition-colors text-left';
    }
    if (tone === 'warn') {
      return 'rounded-lg border border-rose-400/50 bg-rose-500/20 px-3 py-2 text-xs font-semibold text-rose-100 text-left';
    }
    if (tone === 'good') {
      return 'rounded-lg border border-emerald-400/50 bg-emerald-500/20 px-3 py-2 text-xs font-semibold text-emerald-100 text-left';
    }
    return 'rounded-lg border border-sky-400/50 bg-sky-500/20 px-3 py-2 text-xs font-semibold text-sky-100 text-left';
  };

  return (
    <div className="space-y-6">
      {/* One-Time Setup Header */}
      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#141A23] via-[#11151B] to-[#0D1117] p-4 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-mono text-emerald-300">
              <FlaskConical className="h-3.5 w-3.5 shrink-0" />
              ONE-TIME DIAGNOSTIC SCREEN · ~3 MIN
            </div>
            <h1 className="mt-2.5 font-serif text-2xl sm:text-3xl font-medium leading-tight text-white">
              Verify Your Pattern Before Starting
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-zinc-400">
              Test whether your left-sided symptoms fit the Left AIC / Right BC chain—or if a local tendon, bilateral stiffness, or nerve factor needs a different focus. Once done, this tab clears out and you’ll open straight to <strong>Today</strong>.
            </p>
          </div>
          <button
            type="button"
            onClick={onFinishToToday}
            className="self-start sm:self-center shrink-0 text-xs font-medium text-zinc-400 hover:text-zinc-200 underline underline-offset-4"
          >
            Skip to Today →
          </button>
        </div>
      </div>

      {/* Live Diagnostic Verdict Banner */}
      <div className={`rounded-2xl border p-4 sm:p-5 ${bannerTheme.box}`}>
        <div className="flex flex-wrap items-center gap-2">
          {bannerTheme.icon}
          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${bannerTheme.badge}`}
          >
            {bannerTheme.tag}
          </span>
        </div>
        <h3 className="mt-2.5 font-serif text-xl sm:text-2xl font-medium leading-snug text-white">
          {verdict.headline}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-zinc-200/90">
          {verdict.summary}
        </p>
      </div>

      {/* Main Grid: Falsification Self-Checks + Competing Hypotheses */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Interactive Falsification Checks */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400 px-1">
            <FlaskConical className="h-3.5 w-3.5 text-sky-400" />
            Step 1: Test Whether the Left-AIC Assumption Fits You
          </div>

          {/* Check 1: Forearm Local Tendon Provocation */}
          <div className="rounded-2xl border border-white/10 bg-[#11151B] p-4 space-y-2.5">
            <div className="text-sm font-semibold text-white">
              1. Isolated Forearm Load Test (Tendon vs. Shoulder)
            </div>
            <p className="text-xs leading-relaxed text-zinc-400">
              Sit relaxed with your left elbow bent at your side (ribs quiet, shoulder relaxed). Gently resist lifting your left wrist/middle finger upward—or curling your wrist inward—against your right hand at ~30% effort.
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 pt-1">
              <button
                type="button"
                onClick={() => onUpdateDiagnostic({ forearmPinpointLoad: 'none' })}
                className={choiceBtn(diagnostic.forearmPinpointLoad === 'none', 'good')}
              >
                No local pain
              </button>
              <button
                type="button"
                onClick={() => onUpdateDiagnostic({ forearmPinpointLoad: 'mild' })}
                className={choiceBtn(diagnostic.forearmPinpointLoad === 'mild')}
              >
                Mild ache / tight
              </button>
              <button
                type="button"
                onClick={() => onUpdateDiagnostic({ forearmPinpointLoad: 'sharp' })}
                className={choiceBtn(diagnostic.forearmPinpointLoad === 'sharp', 'warn')}
              >
                Sharp pinpoint pain
              </button>
            </div>
          </div>

          {/* Check 2: Left Quad Squat Pain Location */}
          <div className="rounded-2xl border border-white/10 bg-[#11151B] p-4 space-y-2.5">
            <div className="text-sm font-semibold text-white">
              2. Where Exactly Is the Left Quad Squat Pain?
            </div>
            <div className="grid grid-cols-1 gap-2 pt-1">
              <button
                type="button"
                onClick={() => onUpdateDiagnostic({ quadPainLocation: 'thigh-hip' })}
                className={choiceBtn(diagnostic.quadPainLocation === 'thigh-hip', 'good')}
              >
                Mid-thigh, front of hip, or diffuse quad tightness/overload
              </button>
              <button
                type="button"
                onClick={() => onUpdateDiagnostic({ quadPainLocation: 'tendon-kneecap' })}
                className={choiceBtn(diagnostic.quadPainLocation === 'tendon-kneecap')}
              >
                Pinpoint soreness right above or below the kneecap (quad/patellar tendon)
              </button>
              <button
                type="button"
                onClick={() => onUpdateDiagnostic({ quadPainLocation: 'deep-joint' })}
                className={choiceBtn(diagnostic.quadPainLocation === 'deep-joint', 'warn')}
              >
                Sharp pain deep inside the knee joint, catching, or swelling
              </button>
            </div>
          </div>

          {/* Check 3: Neck/Trap -> Forearm Link + Red Flag Screen */}
          <div className="rounded-2xl border border-white/10 bg-[#11151B] p-4 space-y-3">
            <div className="text-sm font-semibold text-white">
              3. Cervical / Nerve Referral Screen
            </div>
            <p className="text-xs leading-relaxed text-zinc-400">
              Does gently turning/tilting your neck left or pressing firmly on your left upper trap/side neck change or reproduce your left forearm symptoms?
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onUpdateDiagnostic({ neckAffectsForearm: 'no' })}
                className={choiceBtn(diagnostic.neckAffectsForearm === 'no', 'good')}
              >
                No — independent
              </button>
              <button
                type="button"
                onClick={() => onUpdateDiagnostic({ neckAffectsForearm: 'yes' })}
                className={choiceBtn(diagnostic.neckAffectsForearm === 'yes', 'warn')}
              >
                Yes — feels linked
              </button>
            </div>

            <label className="flex items-start gap-3 rounded-xl border border-rose-500/25 bg-rose-500/[0.06] p-3 cursor-pointer">
              <input
                type="checkbox"
                checked={diagnostic.nerveRedFlags}
                onChange={(e) => onUpdateDiagnostic({ nerveRedFlags: e.target.checked })}
                className="mt-1 h-4 w-4 accent-rose-500 shrink-0"
              />
              <span className="text-xs leading-relaxed text-rose-100/90">
                <strong>Red-Flag Check:</strong> I experience numbness, tingling/pins-and-needles in fingers, electric zings down the arm, sudden grip weakness, or throbbing night pain.
              </span>
            </label>
          </div>

          {/* Check 4 & 5: Live Test -> Drill -> Retest Verifier */}
          <div className="rounded-2xl border border-emerald-500/25 bg-[#11151B] p-4 space-y-4">
            <div>
              <div className="text-sm font-semibold text-white">
                4. Live Truth Test: Drill → Immediate Retest
              </div>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                The fastest way to falsify a biomechanical assumption: run a 2-minute reset drill and immediately retest. Positional drivers respond immediately; purely structural/tendon issues usually don’t.
              </p>
            </div>

            {/* Lower Retest */}
            <div className="space-y-2 rounded-xl border border-white/8 bg-black/25 p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-zinc-200">
                  Lower Chain: After Left Adductor Pullback
                </span>
                {lowerTestDrill && (
                  <button
                    type="button"
                    onClick={() => onStartTestDrill(lowerTestDrill)}
                    className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 border border-emerald-500/35 px-2.5 py-1 text-[11px] font-semibold text-emerald-200 hover:bg-emerald-500 hover:text-black"
                  >
                    <Play className="h-3 w-3 fill-current" />
                    Test Drill (2m)
                  </button>
                )}
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => onUpdateDiagnostic({ retestLowerResponse: 'improved' })}
                  className={choiceBtn(diagnostic.retestLowerResponse === 'improved', 'good')}
                >
                  Clear relief
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateDiagnostic({ retestLowerResponse: 'no-change' })}
                  className={choiceBtn(diagnostic.retestLowerResponse === 'no-change')}
                >
                  No change
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateDiagnostic({ retestLowerResponse: 'worse' })}
                  className={choiceBtn(diagnostic.retestLowerResponse === 'worse', 'warn')}
                >
                  Pinched / worse
                </button>
              </div>
            </div>

            {/* Upper Retest */}
            <div className="space-y-2 rounded-xl border border-white/8 bg-black/25 p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-zinc-200">
                  Upper Chain: After Elbow All-Fours Belly Lift
                </span>
                {upperTestDrill && (
                  <button
                    type="button"
                    onClick={() => onStartTestDrill(upperTestDrill)}
                    className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 border border-emerald-500/35 px-2.5 py-1 text-[11px] font-semibold text-emerald-200 hover:bg-emerald-500 hover:text-black"
                  >
                    <Play className="h-3 w-3 fill-current" />
                    Test Drill (2m)
                  </button>
                )}
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => onUpdateDiagnostic({ retestUpperResponse: 'improved' })}
                  className={choiceBtn(diagnostic.retestUpperResponse === 'improved', 'good')}
                >
                  Trap/arm eased
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateDiagnostic({ retestUpperResponse: 'no-change' })}
                  className={choiceBtn(diagnostic.retestUpperResponse === 'no-change')}
                >
                  No change
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateDiagnostic({ retestUpperResponse: 'worse' })}
                  className={choiceBtn(diagnostic.retestUpperResponse === 'worse', 'warn')}
                >
                  Felt worse
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Competing Hypothesis Scoreboard */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400 px-1">
            <Stethoscope className="h-3.5 w-3.5 text-emerald-400" />
            Step 2: Competing Hypotheses (Ranked by Your Data)
          </div>

          <div className="space-y-3.5">
            {verdict.hypotheses.map((hyp) => {
              const barColor =
                hyp.status === 'red-flag'
                  ? 'bg-rose-500'
                  : hyp.id === 'left-aic'
                    ? 'bg-emerald-400'
                    : hyp.id === 'local-tendon'
                      ? 'bg-amber-400'
                      : hyp.id === 'cervical-neural'
                        ? 'bg-rose-400'
                        : 'bg-sky-400';

              const borderCls =
                hyp.status === 'red-flag'
                  ? 'border-rose-500/50 bg-rose-500/[0.07]'
                  : hyp.status === 'primary'
                    ? 'border-white/20 bg-[#141922]'
                    : 'border-white/8 bg-[#11151B]';

              return (
                <div key={hyp.id} className={`rounded-2xl border p-4 space-y-3 ${borderCls}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-semibold text-white">{hyp.title}</h4>
                      <p className="text-xs text-zinc-400 mt-0.5">{hyp.subtitle}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-mono text-lg font-bold text-white">
                        {hyp.confidence}%
                      </div>
                      <div className="font-mono text-[10px] uppercase text-zinc-400">
                        {hyp.status === 'red-flag'
                          ? 'RED FLAG'
                          : hyp.status === 'primary'
                            ? 'HIGH FIT'
                            : hyp.status === 'secondary'
                              ? 'POSSIBLE'
                              : 'LOW FIT'}
                      </div>
                    </div>
                  </div>

                  {/* Confidence Bar */}
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                      style={{ width: `${hyp.confidence}%` }}
                    />
                  </div>

                  {/* Evidence Lists */}
                  <div className="space-y-1.5 text-xs">
                    {hyp.evidenceFor.map((e, i) => (
                      <div key={i} className="text-zinc-200 leading-relaxed">
                        <span className="text-emerald-400 font-mono mr-1.5">+</span>
                        {e}
                      </div>
                    ))}
                    {hyp.evidenceAgainst.map((e, i) => (
                      <div key={i} className="text-zinc-400 leading-relaxed">
                        <span className="text-zinc-500 font-mono mr-1.5">−</span>
                        {e}
                      </div>
                    ))}
                  </div>

                  {/* Concrete Action Plan */}
                  <div className="rounded-xl border border-white/8 bg-black/30 p-3 text-xs leading-relaxed text-zinc-200">
                    <strong className="text-white">If this is yours: </strong>
                    {hyp.actionPlan}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Complete & Proceed CTA */}
      <div className="rounded-2xl border border-emerald-500/30 bg-[#11151B] p-4 sm:p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-sm font-semibold text-white">
            Ready to start your tailored routine?
          </div>
          <p className="text-xs text-zinc-400 mt-0.5">
            Your diagnostic results are saved locally. You can always re-run this screen anytime from the <strong>Assess</strong> tab.
          </p>
        </div>
        <button
          type="button"
          onClick={onFinishToToday}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-black hover:bg-emerald-400 transition-colors shrink-0"
        >
          <span>Lock In Baseline &amp; Go to Today</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

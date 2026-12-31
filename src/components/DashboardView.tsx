import React, { useMemo, useRef, useState } from 'react';
import { DRILLS, GYM_WARMUP_PRESETS, PHASES, SYMPTOM_META } from '../data/biomechanics';
import { AdaptiveCoachFlag } from '../hooks/useProgramState';
import {
  AssessmentRecord,
  DailyCheckIn,
  DiagnosticVerdict,
  Drill,
  EnvironmentMode,
  GymWarmupFocus,
  PhaseId,
  SymptomKey,
} from '../types';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Download,
  Dumbbell,
  Flame,
  FlaskConical,
  HeartPulse,
  Home,
  Play,
  ShieldAlert,
  Sparkles,
  Upload,
  Zap,
} from 'lucide-react';

interface DashboardViewProps {
  currentPhase: PhaseId;
  environmentMode: EnvironmentMode;
  gymWarmupFocus: GymWarmupFocus;
  todayLog: DailyCheckIn;
  dailyLogs: Record<string, DailyCheckIn>;
  assessments: AssessmentRecord[];
  streakDays: number;
  adaptiveFlags: AdaptiveCoachFlag[];
  diagnosticVerdict: DiagnosticVerdict;
  onSetEnvironmentMode: (mode: EnvironmentMode) => void;
  onSetGymWarmupFocus: (focus: GymWarmupFocus) => void;
  onToggleDrillComplete: (drillId: string, minutes: number) => void;
  onUpdateTodaySymptoms: (
    patch: Partial<Record<SymptomKey, number>>,
    notes?: { squatPainNote?: string; forearmTrigger?: string }
  ) => void;
  onStartGuidedSingle: (drill: Drill) => void;
  onStartGuidedPlaylist: (title: string, drills: Drill[]) => void;
  onNavigateTab: (tab: 'dashboard' | 'map' | 'program' | 'assessment') => void;
  onExportJSON: () => string;
  onImportJSON: (raw: string) => boolean;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  currentPhase,
  environmentMode,
  gymWarmupFocus,
  todayLog,
  dailyLogs,
  assessments,
  streakDays,
  adaptiveFlags,
  diagnosticVerdict,
  onSetEnvironmentMode,
  onSetGymWarmupFocus,
  onToggleDrillComplete,
  onUpdateTodaySymptoms,
  onStartGuidedSingle,
  onStartGuidedPlaylist,
  onNavigateTab,
  onExportJSON,
  onImportJSON,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [importStatus, setImportStatus] = useState<string | null>(null);

  const phaseInfo = PHASES.find((p) => p.id === currentPhase) || PHASES[0];
  const activeGymPreset =
    GYM_WARMUP_PRESETS.find((p) => p.id === gymWarmupFocus) || GYM_WARMUP_PRESETS[0];

  const todayDrills = useMemo(() => {
    if (environmentMode === 'gym') {
      return activeGymPreset.drillIds
        .map((id) => DRILLS.find((d) => d.id === id))
        .filter(Boolean) as Drill[];
    }
    return DRILLS.filter((d) => d.phase === currentPhase);
  }, [currentPhase, environmentMode, activeGymPreset]);

  const isGym = environmentMode === 'gym';
  const sessionMinutes = isGym
    ? activeGymPreset.durationMin
    : todayDrills.reduce((s, d) => s + d.durationMinutes, 0);

  const forearmSOSDrills = useMemo(
    () => DRILLS.filter((d) => d.isForearmSOS),
    []
  );

  const preSquatDrills = useMemo(
    () => DRILLS.filter((d) => d.isPreSquat),
    []
  );

  const completedInPhaseCount = todayDrills.filter((d) =>
    todayLog.completedDrillIds.includes(d.id)
  ).length;
  const progressPct =
    todayDrills.length > 0
      ? Math.round((completedInPhaseCount / todayDrills.length) * 100)
      : 0;

  // Build recent symptom history for SVG sparkline chart (up to last 10 logged days)
  const historyPoints = useMemo(() => {
    const sortedDates = Object.keys(dailyLogs).sort().slice(-10);
    return sortedDates.map((date) => {
      const s = dailyLogs[date].symptoms;
      const avg =
        (s.leftForearm + s.leftQuad + s.leftAdductor + s.lowerBack + s.leftTrap) / 5;
      return {
        date: date.slice(5),
        forearm: s.leftForearm,
        quad: s.leftQuad,
        avg: Number(avg.toFixed(1)),
      };
    });
  }, [dailyLogs]);

  const latestAssessment = assessments[assessments.length - 1];

  const handleDownloadBackup = () => {
    const blob = new Blob([onExportJSON()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `return-to-form-backup-${todayLog.date}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleUploadBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportJSON(String(reader.result || ''));
      setImportStatus(ok ? 'Backup restored!' : 'Invalid backup file.');
      setTimeout(() => setImportStatus(null), 3000);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      {/* Environment Mode Bar: At Home vs Gym Warmup */}
      <div className="rounded-2xl border border-white/10 bg-[#11151B] p-2">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onSetEnvironmentMode('home')}
            className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-left transition-all ${
              !isGym
                ? 'bg-emerald-500/20 text-emerald-100 ring-1 ring-emerald-400/45'
                : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
            }`}
          >
            <Home className={`h-4 w-4 shrink-0 ${!isGym ? 'text-emerald-300' : 'text-zinc-500'}`} />
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-semibold leading-tight">At Home</div>
              <div className="text-[10px] sm:text-[11px] opacity-75 leading-tight">
                No ball · Small space
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSetEnvironmentMode('gym')}
            className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-left transition-all ${
              isGym
                ? 'bg-sky-500/20 text-sky-100 ring-1 ring-sky-400/45'
                : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
            }`}
          >
            <Dumbbell className={`h-4 w-4 shrink-0 ${isGym ? 'text-sky-300' : 'text-zinc-500'}`} />
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-semibold leading-tight">Gym Warmup</div>
              <div className="text-[10px] sm:text-[11px] opacity-75 leading-tight">
                Fast 7–8m pre-lift
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Top Hero Card */}
      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#141A23] via-[#11151B] to-[#0D1117] p-4 sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-mono ${
                isGym
                  ? 'border-sky-400/30 bg-sky-400/10 text-sky-300'
                  : 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span>
                {isGym
                  ? `GYM WARMUP · ${activeGymPreset.shortLabel.toUpperCase()}`
                  : `AT HOME · PHASE ${phaseInfo.id} (${phaseInfo.weeks.toUpperCase()})`}
              </span>
            </div>

            <h1 className="mt-3 font-serif text-2xl font-medium leading-tight tracking-tight text-white sm:text-4xl">
              {isGym
                ? `${activeGymPreset.label} (~${activeGymPreset.durationMin} min)`
                : 'Movement is Space. Reset Your Left Chain.'}
            </h1>

            <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
              {isGym ? (
                activeGymPreset.tagline
              ) : (
                <>
                  Zero-equipment small-space routine (uses only a <span className="text-zinc-200">folded pillow, bath towel, wall/bed edge &amp; 2 books</span> — no ball needed) targeting your left adductor → low back → left quad → left trap → left forearm chain.
                </>
              )}
            </p>

            {/* Gym Focus Selector Pills */}
            {isGym && (
              <div className="mt-3.5 grid grid-cols-3 gap-1.5 sm:inline-flex sm:flex-wrap">
                {GYM_WARMUP_PRESETS.map((preset) => {
                  const active = preset.id === gymWarmupFocus;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => onSetGymWarmupFocus(preset.id)}
                      className={`rounded-lg border px-2.5 py-2 text-[11px] sm:text-xs font-semibold transition-all ${
                        active
                          ? 'border-sky-400/50 bg-sky-500/20 text-sky-100'
                          : 'border-white/10 bg-black/30 text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      {preset.shortLabel}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                onClick={() =>
                  onStartGuidedPlaylist(
                    isGym
                      ? `Gym ${activeGymPreset.label}`
                      : `At-Home ${phaseInfo.title}`,
                    todayDrills
                  )
                }
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-black transition-colors ${
                  isGym
                    ? 'bg-sky-400 hover:bg-sky-300'
                    : 'bg-emerald-500 hover:bg-emerald-400'
                }`}
              >
                <Play className="h-4 w-4 fill-current shrink-0" />
                <span>
                  {isGym
                    ? `Start ${activeGymPreset.shortLabel} Warmup (~${sessionMinutes} min)`
                    : `Start At-Home Reset (~${sessionMinutes} min)`}
                </span>
              </button>
              <button
                onClick={() => onNavigateTab('map')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium text-zinc-200 hover:bg-white/10 transition-colors"
              >
                <span>Explore Left-Chain Map</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* Right: Live Daily Progress Stats */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 shrink-0 lg:w-[320px]">
            <div className="rounded-xl border border-white/10 bg-black/35 p-3 text-center">
              <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                Today
              </div>
              <div className="mt-1 font-mono text-xl sm:text-2xl font-bold text-emerald-300">
                {progressPct}%
              </div>
              <div className="mt-0.5 text-[11px] text-zinc-500 whitespace-nowrap">
                {completedInPhaseCount}/{todayDrills.length} done
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/35 p-3 text-center">
              <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                Streak
              </div>
              <div className="mt-1 flex items-center justify-center gap-1 font-mono text-xl sm:text-2xl font-bold text-amber-300">
                <Flame className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                {streakDays}
              </div>
              <div className="mt-0.5 text-[11px] text-zinc-500">
                {streakDays === 1 ? 'day' : 'days'}
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/35 p-3 text-center">
              <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                Hip IR Gap
              </div>
              <div className="mt-1 font-mono text-xl sm:text-2xl font-bold text-sky-300">
                {latestAssessment
                  ? `${Math.abs(latestAssessment.rightHipIR - latestAssessment.leftHipIR)}°`
                  : '—'}
              </div>
              <div className="mt-0.5 text-[11px] text-zinc-500">L vs R</div>
            </div>
          </div>
        </div>
      </div>

      {/* Diagnostic Layer Status Strip */}
      <div
        className={`rounded-2xl border p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between ${
          diagnosticVerdict.overallStatus === 'clinical-caution' ||
          diagnosticVerdict.overallStatus === 'challenged'
            ? 'border-rose-500/40 bg-rose-500/[0.08]'
            : diagnosticVerdict.overallStatus === 'mixed'
              ? 'border-amber-500/35 bg-amber-500/[0.07]'
              : diagnosticVerdict.overallStatus === 'confirmed'
                ? 'border-emerald-500/30 bg-emerald-500/[0.06]'
                : 'border-sky-500/30 bg-sky-500/[0.06]'
        }`}
      >
        <div className="flex items-start gap-3">
          <FlaskConical
            className={`h-4 w-4 shrink-0 mt-0.5 ${
              diagnosticVerdict.overallStatus === 'clinical-caution' ||
              diagnosticVerdict.overallStatus === 'challenged'
                ? 'text-rose-300'
                : diagnosticVerdict.overallStatus === 'confirmed'
                  ? 'text-emerald-300'
                  : 'text-sky-300'
            }`}
          />
          <div>
            <div className="text-xs font-semibold text-white">
              Diagnostic Layer: {diagnosticVerdict.headline}
            </div>
            <p className="mt-0.5 text-xs leading-relaxed text-zinc-300">
              Top match: <strong>{diagnosticVerdict.hypotheses[0]?.title}</strong> ({diagnosticVerdict.hypotheses[0]?.confidence}%).{' '}
              {diagnosticVerdict.overallStatus === 'unverified'
                ? 'Run the 3-min differential screen to confirm or rule out local tendon / nerve / inverted patterns.'
                : 'Review competing hypotheses anytime in the Assess tab.'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigateTab('assessment')}
          className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
        >
          <span>
            {diagnosticVerdict.overallStatus === 'unverified'
              ? 'Verify Assumptions'
              : 'Open Diagnostic'}
          </span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Quick-Launch SOS / Primer Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Forearm Flare-Up SOS */}
        <div className="rounded-2xl border border-rose-500/30 bg-gradient-to-br from-rose-500/[0.09] to-[#11151B] p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 border border-rose-400/30 px-2.5 py-0.5 text-[10px] font-mono text-rose-200">
                <ShieldAlert className="h-3 w-3 shrink-0" />
                PRIORITY · ZERO GRIP
              </span>
              <span className="font-mono text-xs text-rose-200/80">~9 min</span>
            </div>
            <h3 className="mt-2.5 font-serif text-lg sm:text-xl font-medium leading-snug text-white">
              Left Forearm &amp; Trap Flare-Up SOS
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
              Unloads the left ribcage, turns off the left upper trap, and restores left shoulder internal rotation with zero wrist or grip load.
            </p>
          </div>
          <button
            onClick={() =>
              onStartGuidedPlaylist('Left Forearm & Trap Flare-Up SOS', forearmSOSDrills)
            }
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-rose-500/20 border border-rose-400/40 px-4 py-2.5 text-xs font-semibold text-rose-100 hover:bg-rose-500 hover:text-black transition-colors"
          >
            <Play className="h-3.5 w-3.5 fill-current shrink-0" />
            Launch Forearm SOS ({forearmSOSDrills.length} drills)
          </button>
        </div>

        {/* Pre-Squat Left-Chain Primer */}
        <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-amber-500/[0.08] to-[#11151B] p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 border border-amber-400/30 px-2.5 py-0.5 text-[10px] font-mono text-amber-200">
                <Zap className="h-3 w-3 shrink-0" />
                PRE-SQUAT PRIMER
              </span>
              <span className="font-mono text-xs text-amber-200/80">~8 min</span>
            </div>
            <h3 className="mt-2.5 font-serif text-lg sm:text-xl font-medium leading-snug text-white">
              Pain-Free Squat Left-Adductor Primer
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
              Wakes up your dormant left adductor, unlocks left hip internal rotation, and shifts squat weight back into your left heel to unload your left quad.
            </p>
          </div>
          <button
            onClick={() =>
              onStartGuidedPlaylist('Pre-Squat Left-Adductor Primer', preSquatDrills)
            }
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500/20 border border-amber-400/40 px-4 py-2.5 text-xs font-semibold text-amber-100 hover:bg-amber-500 hover:text-black transition-colors"
          >
            <Play className="h-3.5 w-3.5 fill-current shrink-0" />
            Launch Pre-Squat Primer ({preSquatDrills.length} drills)
          </button>
        </div>
      </div>

      {/* Main Two-Column Grid: Today's Checklist + Daily Symptom Check-In */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Today's Routine Checklist & Adaptive Coaching Flags */}
        <div className="lg:col-span-7 space-y-6">
          {/* Today's Drills */}
          <div className="rounded-2xl border border-white/10 bg-[#11151B] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="font-serif text-xl font-medium text-white">
                  {isGym ? `${activeGymPreset.label} Flow` : 'At-Home Small-Space Checklist'}
                </h2>
                <p className="text-xs text-zinc-400">
                  {isGym
                    ? 'Fast priming doses right before your working sets — don’t fatigue yourself'
                    : `${phaseInfo.title} · Zero ball or gym gear required`}
                </p>
              </div>
              <button
                onClick={() => onNavigateTab('program')}
                className="text-xs font-medium text-emerald-300 hover:text-emerald-200"
              >
                All Phases →
              </button>
            </div>

            <div className="space-y-3">
              {todayDrills.map((drill) => {
                const done = todayLog.completedDrillIds.includes(drill.id);
                return (
                  <div
                    key={drill.id}
                    className={`flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border p-3.5 transition-all ${
                      done
                        ? 'border-emerald-500/35 bg-emerald-500/[0.06]'
                        : 'border-white/8 bg-black/25 hover:border-white/15'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0 flex-1">
                      <button
                        onClick={() => onToggleDrillComplete(drill.id, drill.durationMinutes)}
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                          done
                            ? 'border-emerald-400 bg-emerald-500 text-black'
                            : 'border-white/25 bg-black/40 text-transparent hover:border-emerald-400/60'
                        }`}
                        aria-label={`Toggle ${drill.name}`}
                      >
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      </button>
                      <div className="min-w-0 flex-1">
                        <div
                          className={`text-sm font-medium leading-snug ${
                            done ? 'text-emerald-200 line-through opacity-80' : 'text-white'
                          }`}
                        >
                          {drill.name}
                        </div>
                        <div className="mt-1 text-xs font-medium text-zinc-300">
                          {isGym
                            ? drill.gymWarmupDose
                            : `${drill.sets} sets · ${drill.repsOrBreaths} · ${drill.durationMinutes} min`}
                        </div>
                        <div
                          className={`mt-1.5 text-[11px] leading-relaxed ${
                            isGym ? 'text-sky-300/85' : 'text-emerald-300/80'
                          }`}
                        >
                          {isGym ? drill.gymWarmupCue : drill.homeSetup}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => onStartGuidedSingle(drill)}
                      className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-zinc-200 hover:border-emerald-400/40 hover:bg-emerald-400/15 hover:text-emerald-200 transition-colors"
                    >
                      <Play className="h-3 w-3 fill-current" />
                      Start Guided
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Adaptive Coaching Flags */}
          <div className="rounded-2xl border border-white/10 bg-[#11151B] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Activity className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Live Coaching Signals</span>
              </div>
              <button
                onClick={() => onNavigateTab('assessment')}
                className="text-xs text-sky-300 hover:text-sky-200"
              >
                Update Metrics →
              </button>
            </div>

            <div className="space-y-3">
              {adaptiveFlags.map((flag) => {
                const style =
                  flag.severity === 'high'
                    ? 'border-rose-500/30 bg-rose-500/[0.06]'
                    : flag.severity === 'medium'
                      ? 'border-amber-500/30 bg-amber-500/[0.06]'
                      : 'border-emerald-500/30 bg-emerald-500/[0.06]';
                const targetDrill = flag.recommendedDrillId
                  ? DRILLS.find((d) => d.id === flag.recommendedDrillId)
                  : undefined;

                return (
                  <div key={flag.id} className={`rounded-xl border p-3.5 ${style}`}>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="space-y-1">
                        <div className="flex items-start gap-1.5 text-xs font-semibold leading-snug text-white">
                          {flag.severity === 'positive' ? (
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          ) : (
                            <AlertTriangle
                              className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${
                                flag.severity === 'high' ? 'text-rose-400' : 'text-amber-400'
                              }`}
                            />
                          )}
                          <span>{flag.title}</span>
                        </div>
                        <p className="text-xs leading-relaxed text-zinc-300">
                          {flag.detail}
                        </p>
                      </div>
                      {targetDrill && (
                        <button
                          onClick={() => onStartGuidedSingle(targetDrill)}
                          className="w-full sm:w-auto shrink-0 rounded-lg bg-white/10 px-3 py-2 text-xs font-medium text-white hover:bg-white/20 text-center"
                        >
                          Do Drill
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Daily Symptom Pulse + Trend Chart */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-white/10 bg-[#11151B] p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <HeartPulse className="h-4 w-4 text-rose-400" />
                <h2 className="font-serif text-xl font-medium text-white">
                  Daily Left-Chain Pulse
                </h2>
              </div>
              <span className="font-mono text-xs text-zinc-400">{todayLog.date}</span>
            </div>

            <div className="space-y-4">
              {(Object.keys(SYMPTOM_META) as SymptomKey[]).map((key) => {
                const meta = SYMPTOM_META[key];
                const val = todayLog.symptoms[key];
                return (
                  <div key={key}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-medium text-zinc-200">{meta.label}</span>
                      <span className="font-mono font-semibold" style={{ color: meta.color }}>
                        {val}/10
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={10}
                      value={val}
                      onChange={(e) =>
                        onUpdateTodaySymptoms({ [key]: Number(e.target.value) })
                      }
                      className="w-full"
                    />
                    <div className="flex justify-between text-[10px] text-zinc-500 mt-0.5">
                      <span>{meta.lowLabel}</span>
                      <span>{meta.highLabel}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Trigger Logger */}
            <div className="mt-4 pt-4 border-t border-white/8 space-y-2.5">
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                  Today’s Forearm Trigger / Note
                </label>
                <input
                  type="text"
                  value={todayLog.forearmTrigger || ''}
                  onChange={(e) =>
                    onUpdateTodaySymptoms({}, { forearmTrigger: e.target.value })
                  }
                  placeholder="e.g., Mouse work, pull-ups, gripping dumbbells..."
                  className="w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-emerald-400/50 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Trend Sparkline Card */}
          <div className="rounded-2xl border border-white/10 bg-[#11151B] p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="text-sm font-semibold text-white">
                Symptom Trend (Lower = Better)
              </div>
              <div className="flex items-center gap-3 text-[11px]">
                <span className="inline-flex items-center gap-1 text-rose-300">
                  <span className="h-2 w-2 rounded-full bg-rose-400" /> Forearm
                </span>
                <span className="inline-flex items-center gap-1 text-amber-300">
                  <span className="h-2 w-2 rounded-full bg-amber-400" /> Quad
                </span>
                <span className="inline-flex items-center gap-1 text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" /> Avg
                </span>
              </div>
            </div>

            <svg viewBox="0 0 320 120" className="w-full h-auto rounded-xl bg-black/30 p-2">
              {[0, 2.5, 5, 7.5, 10].map((level) => {
                const y = 100 - level * 8.5;
                return (
                  <g key={level}>
                    <line
                      x1="24"
                      y1={y}
                      x2="306"
                      y2={y}
                      stroke="rgba(255,255,255,0.06)"
                      strokeWidth="1"
                    />
                    {level % 5 === 0 && (
                      <text x="6" y={y + 3} fontSize="8" fill="#71717a" fontFamily="monospace">
                        {level}
                      </text>
                    )}
                  </g>
                );
              })}

              {historyPoints.length === 1 ? (
                <g>
                  <circle cx="165" cy={100 - historyPoints[0].forearm * 8.5} r="4.5" fill="#fb7185" />
                  <circle cx="165" cy={100 - historyPoints[0].quad * 8.5} r="4.5" fill="#fbbf24" />
                  <circle cx="165" cy={100 - historyPoints[0].avg * 8.5} r="4.5" fill="#34d399" />
                  <text x="165" y="114" textAnchor="middle" fontSize="8.5" fill="#a1a1aa" fontFamily="monospace">
                    Day 1 ({historyPoints[0].date}) · Check in daily to plot trend
                  </text>
                </g>
              ) : (
                <>
                  {(
                    [
                      { key: 'forearm', color: '#fb7185' },
                      { key: 'quad', color: '#fbbf24' },
                      { key: 'avg', color: '#34d399' },
                    ] as const
                  ).map(({ key, color }) => {
                    const pts = historyPoints
                      .map((p, idx) => {
                        const x =
                          32 +
                          (idx / Math.max(1, historyPoints.length - 1)) * 268;
                        const y = 100 - p[key] * 8.5;
                        return `${x},${y}`;
                      })
                      .join(' ');
                    return (
                      <g key={key}>
                        <polyline
                          points={pts}
                          fill="none"
                          stroke={color}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        {historyPoints.map((p, idx) => {
                          const x =
                            32 +
                            (idx / Math.max(1, historyPoints.length - 1)) * 268;
                          const y = 100 - p[key] * 8.5;
                          return <circle key={idx} cx={x} cy={y} r="3" fill={color} />;
                        })}
                      </g>
                    );
                  })}
                </>
              )}
            </svg>

            {/* Local Backup Controls */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-3.5">
              <span className="text-[11px] text-zinc-500">
                {importStatus || 'All logs auto-saved locally'}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleDownloadBackup}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px] text-zinc-300 hover:bg-white/10"
                >
                  <Download className="h-3 w-3" />
                  Export JSON
                </button>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px] text-zinc-300 hover:bg-white/10"
                >
                  <Upload className="h-3 w-3" />
                  Import
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json"
                  onChange={handleUploadBackup}
                  className="hidden"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Responsible Medical Note */}
      <div className="rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3 text-[11px] leading-relaxed text-zinc-500">
        <strong className="text-zinc-400">Educational Biomechanics Note:</strong> This personal web app is inspired by postural restoration &amp; Conor Harris’s <em>Return to Form</em> biomechanical framework and is intended for self-guided movement education and tracking. It is not a medical diagnosis. If your left forearm inflammation includes numbness, tingling, sharp electric nerve pain, swelling, or night pain, consult a licensed physical therapist or sports medicine physician.
      </div>
    </div>
  );
};

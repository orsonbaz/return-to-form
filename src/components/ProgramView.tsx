import React, { useState } from 'react';
import { DRILLS, PHASES, SYMPTOM_META } from '../data/biomechanics';
import { Drill, EnvironmentMode, PhaseId } from '../types';
import { DrillIllustration } from './DrillIllustration';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Dumbbell,
  Home,
  Play,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

interface ProgramViewProps {
  activePhase: PhaseId;
  environmentMode: EnvironmentMode;
  completedTodayIds: string[];
  onSetActivePhase: (phase: PhaseId) => void;
  onSetEnvironmentMode: (mode: EnvironmentMode) => void;
  onToggleDrillComplete: (drillId: string, minutes: number) => void;
  onStartGuidedSingle: (drill: Drill) => void;
  onStartGuidedPlaylist: (title: string, drills: Drill[]) => void;
}

export const ProgramView: React.FC<ProgramViewProps> = ({
  activePhase,
  environmentMode,
  completedTodayIds,
  onSetActivePhase,
  onSetEnvironmentMode,
  onToggleDrillComplete,
  onStartGuidedSingle,
  onStartGuidedPlaylist,
}) => {
  const [viewingPhase, setViewingPhase] = useState<PhaseId>(activePhase);
  const [expandedId, setExpandedId] = useState<string | null>(DRILLS[0].id);

  const phaseInfo = PHASES.find((p) => p.id === viewingPhase) || PHASES[0];
  const phaseDrills = DRILLS.filter((d) => d.phase === viewingPhase);
  const totalPhaseMinutes = phaseDrills.reduce((sum, d) => sum + d.durationMinutes, 0);
  const isGym = environmentMode === 'gym';

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-white/10 bg-[#11151B] p-3">
        <div className="text-xs text-zinc-400 px-1">
          Showing <strong className="text-white">{isGym ? 'Gym Warmup' : 'At-Home (No Gear)'}</strong> cues for all 3 phases:
        </div>
        <div className="grid grid-cols-2 sm:inline-flex rounded-xl border border-white/10 bg-black/40 p-1 gap-1">
          <button
            type="button"
            onClick={() => onSetEnvironmentMode('home')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              !isGym ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/40' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Home className="h-3.5 w-3.5" />
            At Home
          </button>
          <button
            type="button"
            onClick={() => onSetEnvironmentMode('gym')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              isGym ? 'bg-sky-500/20 text-sky-200 ring-1 ring-sky-400/40' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Dumbbell className="h-3.5 w-3.5" />
            Gym Warmup
          </button>
        </div>
      </div>
      {/* 3-Phase Stepper */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {PHASES.map((phase) => {
          const isViewing = phase.id === viewingPhase;
          const isActive = phase.id === activePhase;
          return (
            <button
              key={phase.id}
              onClick={() => {
                setViewingPhase(phase.id);
                const first = DRILLS.find((d) => d.phase === phase.id);
                if (first) setExpandedId(first.id);
              }}
              className={`rounded-2xl border p-4 text-left transition-all ${
                isViewing
                  ? 'border-emerald-400/50 bg-emerald-400/[0.08]'
                  : 'border-white/10 bg-[#11151B] hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  {phase.weeks}
                </span>
                {isActive && (
                  <span className="rounded-full bg-emerald-500/20 border border-emerald-400/40 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                    CURRENT PHASE
                  </span>
                )}
              </div>
              <div className="mt-1.5 font-serif text-lg font-medium text-white">
                {phase.title}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400 line-clamp-2">
                {phase.tagline}
              </p>
            </button>
          );
        })}
      </div>

      {/* Phase Overview Card */}
      <div className="rounded-2xl border border-white/10 bg-[#11151B] p-4 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span>{phaseInfo.weeks} · {phaseDrills.length} Drills · ~{totalPhaseMinutes} Min</span>
            </div>
            <h2 className="mt-2 font-serif text-xl sm:text-2xl font-medium leading-snug text-white">
              {phaseInfo.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              {phaseInfo.objective}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 shrink-0">
            {viewingPhase !== activePhase && (
              <button
                onClick={() => onSetActivePhase(viewingPhase)}
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:bg-white/10 transition-colors text-center"
              >
                Set as My Active Phase
              </button>
            )}
            <button
              onClick={() => onStartGuidedPlaylist(phaseInfo.title, phaseDrills)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-black hover:bg-emerald-400 transition-colors"
            >
              <Play className="h-3.5 w-3.5 fill-current shrink-0" />
              Run Full Phase {viewingPhase} Routine
            </button>
          </div>
        </div>

        {/* Progression Gate Criteria */}
        <div className="mt-5 rounded-xl border border-white/8 bg-black/30 p-4">
          <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
            Ready to Progress Out of Phase {viewingPhase} When:
          </div>
          <div className="mt-2.5 grid grid-cols-1 gap-2 md:grid-cols-3">
            {phaseInfo.progressionCriteria.map((crit, i) => (
              <div key={i} className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                <span>{crit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Drill Cards */}
      <div className="space-y-3.5">
        {phaseDrills.map((drill, index) => {
          const isDone = completedTodayIds.includes(drill.id);
          const isExpanded = expandedId === drill.id;

          return (
            <div
              key={drill.id}
              className={`rounded-2xl border transition-all overflow-hidden ${
                isDone
                  ? 'border-emerald-500/35 bg-emerald-500/[0.04]'
                  : 'border-white/10 bg-[#11151B]'
              }`}
            >
              {/* Card Header Row */}
              <div className="flex flex-col gap-3.5 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  <button
                    onClick={() => onToggleDrillComplete(drill.id, drill.durationMinutes)}
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isDone
                        ? 'border-emerald-400 bg-emerald-500 text-black'
                        : 'border-white/25 bg-black/30 text-transparent hover:border-emerald-400/60'
                    }`}
                    title={isDone ? 'Completed today' : 'Mark completed today'}
                  >
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-mono text-[11px] text-emerald-400/90">
                        0{index + 1}
                      </span>
                      <span className="text-[11px] font-medium text-zinc-400">
                        {drill.category}
                      </span>
                    </div>

                    <button
                      onClick={() => setExpandedId(isExpanded ? null : drill.id)}
                      className="mt-1 block text-left font-medium text-[15px] sm:text-base leading-snug text-white hover:text-emerald-200 transition-colors"
                    >
                      {drill.name}
                    </button>

                    <div className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-zinc-400">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                      <span>{drill.durationMinutes} min · {drill.sets} sets × {drill.repsOrBreaths}</span>
                    </div>

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {drill.targetSymptoms.map((s) => (
                        <span
                          key={s}
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${SYMPTOM_META[s].badgeBg}`}
                        >
                          {SYMPTOM_META[s].short}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 sm:pl-2">
                  <button
                    onClick={() => onStartGuidedSingle(drill)}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/35 px-4 py-2.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-500 hover:text-black transition-colors"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    Start Guided
                  </button>
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : drill.id)}
                    className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-xs font-medium text-zinc-300 hover:text-white"
                    aria-label="Toggle drill details"
                  >
                    <span className="sm:hidden">{isExpanded ? 'Hide' : 'Details'}</span>
                    {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Expanded Coaching Detail */}
              {isExpanded && (
                <div className="border-t border-white/8 bg-[#0D1117]/70 p-4 sm:p-5">
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    <div className="lg:col-span-5 space-y-3">
                      <DrillIllustration type={drill.visualType} drillName={drill.name} />
                      <div
                        className={`rounded-xl border p-3 ${
                          isGym
                            ? 'border-sky-500/30 bg-sky-500/[0.07]'
                            : 'border-emerald-500/25 bg-emerald-500/[0.06]'
                        }`}
                      >
                        <div
                          className={`flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider ${
                            isGym ? 'text-sky-300' : 'text-emerald-300'
                          }`}
                        >
                          {isGym ? <Dumbbell className="h-3.5 w-3.5" /> : <Home className="h-3.5 w-3.5" />}
                          {isGym ? `Gym Warmup · ${drill.gymWarmupDose}` : 'At-Home Small-Space Setup'}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-200">
                          {isGym ? drill.gymWarmupCue : drill.homeSetup}
                        </p>
                      </div>
                      <div className="rounded-xl border border-rose-500/25 bg-rose-500/[0.06] p-3">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-rose-300">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          Forearm-Safe Modification
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-rose-100/85">
                          {drill.forearmSafeMod}
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-7 space-y-4">
                      <div>
                        <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-300">
                          Why This Drill Targets Your Left Side
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-zinc-300">
                          {drill.whyForYou}
                        </p>
                      </div>

                      <div>
                        <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                          Setup &amp; Execution
                        </div>
                        <ol className="space-y-1.5 text-xs leading-relaxed text-zinc-200">
                          {drill.setupSteps.map((step, i) => (
                            <li key={i} className="flex gap-2">
                              <span className="font-mono text-emerald-400">{i + 1}.</span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04] p-3">
                          <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-300">
                            Target Sensation (Good)
                          </div>
                          <ul className="mt-1.5 space-y-1 text-xs text-emerald-100/85">
                            {drill.shouldFeel.map((f, i) => (
                              <li key={i}>• {f}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.04] p-3">
                          <div className="text-[10px] font-mono uppercase tracking-wider text-amber-300">
                            Avoid / Red Flags
                          </div>
                          <ul className="mt-1.5 space-y-1 text-xs text-amber-100/85">
                            {drill.avoidCues.map((a, i) => (
                              <li key={i}>• {a}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

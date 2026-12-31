import React, { useEffect, useRef, useState } from 'react';
import { Drill, EnvironmentMode } from '../types';
import { SYMPTOM_META } from '../data/biomechanics';
import { DrillIllustration } from './DrillIllustration';
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Dumbbell,
  Home,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Volume2,
  VolumeX,
  Wind,
  X,
} from 'lucide-react';

interface GuidedSessionModalProps {
  title: string;
  drills: Drill[];
  environmentMode: EnvironmentMode;
  initialIndex?: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onCompleteDrill: (drillId: string, minutes: number) => void;
  onClose: () => void;
}

type BreathPhase = 'inhale' | 'exhale' | 'pause';

function playTone(freq: number, duration = 0.14) {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration + 0.02);
    setTimeout(() => ctx.close().catch(() => {}), (duration + 0.1) * 1000);
  } catch {
    // Ignore audio context restrictions
  }
}

export const GuidedSessionModal: React.FC<GuidedSessionModalProps> = ({
  title,
  drills,
  environmentMode,
  initialIndex = 0,
  soundEnabled,
  onToggleSound,
  onCompleteDrill,
  onClose,
}) => {
  const isGym = environmentMode === 'gym';
  const [drillIdx, setDrillIdx] = useState(initialIndex);
  const drill = drills[drillIdx] || drills[0];

  // Breathing Pacer State
  const [running, setRunning] = useState(false);
  const [breathPhase, setBreathPhase] = useState<BreathPhase>('inhale');
  const [phaseSecLeft, setPhaseSecLeft] = useState<number>(drill.breathing?.inhaleSec ?? 4);
  const [currentBreath, setCurrentBreath] = useState(1);
  const [currentSet, setCurrentSet] = useState(1);

  // Generic Timer for non-breathing drills (e.g. 30s Copenhagen or tempo set)
  const [stopwatchSec, setStopwatchSec] = useState(0);
  const [stopwatchRunning, setStopwatchRunning] = useState(false);

  const soundRef = useRef(soundEnabled);
  soundRef.current = soundEnabled;

  // Reset timers whenever drill changes
  useEffect(() => {
    setRunning(false);
    setBreathPhase('inhale');
    setPhaseSecLeft(drill.breathing?.inhaleSec ?? 4);
    setCurrentBreath(1);
    setCurrentSet(1);
    setStopwatchSec(0);
    setStopwatchRunning(false);
  }, [drill.id, drill.breathing?.inhaleSec]);

  // Breathing interval ticker
  useEffect(() => {
    if (!running || !drill.breathing) return;
    const bp = drill.breathing;

    const timer = window.setInterval(() => {
      setPhaseSecLeft((prev) => {
        if (prev > 1) return prev - 1;

        // Transition phase
        if (breathPhase === 'inhale') {
          setBreathPhase('exhale');
          if (soundRef.current) playTone(392, 0.16);
          return bp.exhaleSec;
        }
        if (breathPhase === 'exhale') {
          setBreathPhase('pause');
          if (soundRef.current) playTone(329.6, 0.14);
          return bp.pauseSec;
        }
        // Pause finished -> next breath or next set
        if (currentBreath < bp.breathsPerSet) {
          setCurrentBreath((b) => b + 1);
          setBreathPhase('inhale');
          if (soundRef.current) playTone(523.25, 0.16);
          return bp.inhaleSec;
        }
        if (currentSet < drill.sets) {
          setCurrentSet((s) => s + 1);
          setCurrentBreath(1);
          setBreathPhase('inhale');
          setRunning(false);
          if (soundRef.current) playTone(659.25, 0.25);
          return bp.inhaleSec;
        }
        // All sets complete
        setRunning(false);
        if (soundRef.current) playTone(783.99, 0.35);
        return bp.inhaleSec;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [running, breathPhase, currentBreath, currentSet, drill.breathing, drill.sets]);

  // Stopwatch ticker for non-breathing drills
  useEffect(() => {
    if (!stopwatchRunning) return;
    const timer = window.setInterval(() => {
      setStopwatchSec((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [stopwatchRunning]);

  const handleCompleteAndAdvance = () => {
    onCompleteDrill(drill.id, drill.durationMinutes);
    if (drillIdx < drills.length - 1) {
      setDrillIdx((i) => i + 1);
    } else {
      onClose();
    }
  };

  const resetPacer = () => {
    setRunning(false);
    setBreathPhase('inhale');
    setPhaseSecLeft(drill.breathing?.inhaleSec ?? 4);
    setCurrentBreath(1);
    setCurrentSet(1);
  };

  const bp = drill.breathing;
  const phaseCue = bp
    ? breathPhase === 'inhale'
      ? bp.cueInhale
      : breathPhase === 'exhale'
        ? bp.cueExhale
        : bp.cuePause
    : '';

  const ringScale =
    !bp || !running
      ? 'scale-100'
      : breathPhase === 'inhale'
        ? 'scale-110'
        : breathPhase === 'exhale'
          ? 'scale-90'
          : 'scale-95';

  const ringColor =
    breathPhase === 'inhale'
      ? 'border-sky-400/70 bg-sky-400/10 text-sky-200'
      : breathPhase === 'exhale'
        ? 'border-emerald-400/80 bg-emerald-400/15 text-emerald-200'
        : 'border-amber-400/70 bg-amber-400/10 text-amber-200';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-5">
      <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col rounded-2xl border border-white/15 bg-[#10141A] shadow-2xl overflow-hidden">
        {/* Top Session Bar */}
        <div className="shrink-0 flex items-start sm:items-center justify-between gap-3 border-b border-white/10 bg-[#0C1015] px-4 sm:px-5 py-3.5">
          <div className="flex items-start sm:items-center gap-2.5 min-w-0">
            <span className="mt-0.5 sm:mt-0 rounded-md bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 font-mono text-[11px] text-emerald-300 shrink-0">
              {drillIdx + 1}/{drills.length}
            </span>
            <div className="min-w-0">
              <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 truncate">
                {title}
              </div>
              <h3 className="text-sm sm:text-base font-semibold leading-snug text-white">
                {drill.name}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onToggleSound}
              title={soundEnabled ? 'Mute breathing chimes' : 'Enable breathing chimes'}
              className="rounded-lg border border-white/10 bg-white/5 p-2 text-zinc-300 hover:bg-white/10"
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4 text-zinc-500" />}
            </button>
            <button
              onClick={onClose}
              className="rounded-lg border border-white/10 bg-white/5 p-2 text-zinc-300 hover:bg-white/10"
              aria-label="Close guided session"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Playlist Stepper (if > 1 drill) */}
        {drills.length > 1 && (
          <div className="flex gap-1.5 border-b border-white/8 bg-[#0D1117] px-5 py-2 overflow-x-auto">
            {drills.map((d, idx) => (
              <button
                key={d.id}
                onClick={() => setDrillIdx(idx)}
                className={`shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  idx === drillIdx
                    ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/40'
                    : idx < drillIdx
                      ? 'bg-white/5 text-zinc-400'
                      : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {idx + 1}. {d.name.split('(')[0].trim().slice(0, 26)}
              </button>
            ))}
          </div>
        )}

        {/* Main Content Grid */}
        <div className="flex-1 min-h-0 overflow-y-auto grid grid-cols-1 gap-5 p-5 md:grid-cols-12">
          {/* Left Column: Visual + Breathing Pacer / Timer */}
          <div className="md:col-span-5 space-y-4">
            <DrillIllustration type={drill.visualType} drillName={drill.name} />

            {/* At-Home vs Gym Warmup Context Cue */}
            <div
              className={`rounded-xl border p-3.5 ${
                isGym
                  ? 'border-sky-500/30 bg-sky-500/[0.08]'
                  : 'border-emerald-500/30 bg-emerald-500/[0.07]'
              }`}
            >
              <div
                className={`flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider ${
                  isGym ? 'text-sky-300' : 'text-emerald-300'
                }`}
              >
                {isGym ? <Dumbbell className="h-3.5 w-3.5" /> : <Home className="h-3.5 w-3.5" />}
                {isGym ? `Gym Warmup · ${drill.gymWarmupDose}` : 'At-Home Setup (No Gear)'}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-zinc-200">
                {isGym ? drill.gymWarmupCue : drill.homeSetup}
              </p>
            </div>

            {/* Forearm Safe Callout */}
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/[0.07] p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-rose-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                Left Forearm Protection Cue
              </div>
              <p className="mt-1 text-xs leading-relaxed text-rose-100/90">
                {drill.forearmSafeMod}
              </p>
            </div>

            {/* Interactive Breathing Pacer OR Isometric/Tempo Stopwatch */}
            {bp ? (
              <div className="rounded-2xl border border-white/10 bg-[#0B0E11] p-4 text-center">
                <div className="flex items-center justify-between text-xs text-zinc-400 mb-3">
                  <span className="inline-flex items-center gap-1 font-mono text-emerald-300">
                    <Wind className="h-3.5 w-3.5" />
                    BREATH PACER
                  </span>
                  <span className="font-mono">
                    Set {currentSet}/{drill.sets} · Breath {currentBreath}/{bp.breathsPerSet}
                  </span>
                </div>

                <div className="flex flex-col items-center py-2">
                  <div
                    className={`flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 transition-all duration-1000 ${ringColor} ${ringScale}`}
                  >
                    <span className="font-mono text-[11px] uppercase tracking-widest opacity-80">
                      {breathPhase}
                    </span>
                    <span className="font-mono text-3xl font-bold text-white">
                      {phaseSecLeft}s
                    </span>
                  </div>

                  <p className="mt-3 min-h-[36px] text-xs leading-relaxed text-zinc-300 px-2">
                    {phaseCue}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-center gap-2">
                  <button
                    onClick={() => {
                      if (!running && soundEnabled) playTone(523.25, 0.14);
                      setRunning((r) => !r);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-black hover:bg-emerald-400 transition-colors"
                  >
                    {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
                    {running ? 'Pause Pacer' : 'Start Guided Breaths'}
                  </button>
                  <button
                    onClick={resetPacer}
                    className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-zinc-300 hover:bg-white/10"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-white/10 bg-[#0B0E11] p-4 text-center">
                <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
                  <span className="font-mono text-sky-300">SET &amp; HOLD TIMER</span>
                  <span className="font-mono">
                    {drill.sets} sets · {drill.repsOrBreaths}
                  </span>
                </div>
                <div className="font-mono text-4xl font-semibold text-white my-3">
                  {String(Math.floor(stopwatchSec / 60)).padStart(2, '0')}:
                  {String(stopwatchSec % 60).padStart(2, '0')}
                </div>
                <div className="flex items-center justify-center gap-2">
                  <button
                    onClick={() => setStopwatchRunning((r) => !r)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-black hover:bg-sky-400"
                  >
                    {stopwatchRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
                    {stopwatchRunning ? 'Pause' : 'Start Timer'}
                  </button>
                  <button
                    onClick={() => {
                      setStopwatchRunning(false);
                      setStopwatchSec(0);
                    }}
                    className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-zinc-300 hover:bg-white/10"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Coaching Cues & Setup */}
          <div className="md:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-white/8 px-2 py-0.5 font-mono text-xs text-zinc-300">
                Phase {drill.phase}
              </span>
              <span className="rounded-md bg-white/8 px-2 py-0.5 text-xs text-zinc-300">
                {drill.sets} sets × {drill.repsOrBreaths}
              </span>
              {drill.targetSymptoms.map((s) => (
                <span
                  key={s}
                  className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${SYMPTOM_META[s].badgeBg}`}
                >
                  {SYMPTOM_META[s].short}
                </span>
              ))}
            </div>

            <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-300">
                Why This Fixes Your Left Chain
              </div>
              <p className="mt-1 text-sm leading-relaxed text-zinc-300">
                {drill.whyForYou}
              </p>
            </div>

            {/* Step-by-Step Setup */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                Step-by-Step Setup
              </h4>
              <ol className="space-y-2">
                {drill.setupSteps.map((step, i) => (
                  <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-zinc-200">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 font-mono text-[11px] text-emerald-300 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Should Feel vs Avoid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  What You SHOULD Feel
                </div>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-emerald-100/85">
                  {drill.shouldFeel.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.05] p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-amber-300">
                  <AlertCircle className="h-3.5 w-3.5" />
                  Compensations to AVOID
                </div>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-amber-100/85">
                  {drill.avoidCues.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Action Bar */}
        <div className="shrink-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-t border-white/10 bg-[#0C1015] px-4 sm:px-5 py-3.5">
          <div className="text-[11px] sm:text-xs text-zinc-400">
            Move gently — biomechanics resets work at 3–5/10 effort, never forced straining.
          </div>
          <button
            onClick={handleCompleteAndAdvance}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-black hover:bg-emerald-400 transition-colors shrink-0"
          >
            <CheckCircle2 className="h-4 w-4" />
            {drillIdx < drills.length - 1 ? 'Log Complete & Next Drill' : 'Complete & Finish Session'}
            {drillIdx < drills.length - 1 && <ChevronRight className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};

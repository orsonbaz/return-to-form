import React, { useState } from 'react';
import { SELF_TEST_GUIDES, SYMPTOM_META } from '../data/biomechanics';
import {
  AssessmentRecord,
  DiagnosticProfile,
  DiagnosticVerdict,
  Drill,
  SymptomKey,
} from '../types';
import { getTodayISO } from '../hooks/useProgramState';
import { DiagnosticLayer } from './DiagnosticLayer';
import {
  CheckCircle2,
  ClipboardCheck,
  FlaskConical,
  HelpCircle,
  Save,
  TrendingUp,
} from 'lucide-react';

interface AssessmentViewProps {
  assessments: AssessmentRecord[];
  latestAssessment: AssessmentRecord | null;
  diagnostic: DiagnosticProfile;
  diagnosticVerdict: DiagnosticVerdict;
  onUpdateDiagnostic: (patch: Partial<DiagnosticProfile>) => void;
  onSaveAssessment: (record: Omit<AssessmentRecord, 'id'>) => void;
  onStartTestDrill: (drill: Drill) => void;
}

export const AssessmentView: React.FC<AssessmentViewProps> = ({
  assessments,
  latestAssessment,
  diagnostic,
  diagnosticVerdict,
  onUpdateDiagnostic,
  onSaveAssessment,
  onStartTestDrill,
}) => {
  const [subTab, setSubTab] = useState<'diagnostic' | 'rom'>('diagnostic');
  const [openGuideId, setOpenGuideId] = useState<string | null>('hip-ir');
  const [savedToast, setSavedToast] = useState(false);

  const [leftHipIR, setLeftHipIR] = useState(latestAssessment?.leftHipIR ?? 22);
  const [rightHipIR, setRightHipIR] = useState(latestAssessment?.rightHipIR ?? 38);
  const [leftShoulderIR, setLeftShoulderIR] = useState(latestAssessment?.leftShoulderIR ?? 42);
  const [rightShoulderIR, setRightShoulderIR] = useState(latestAssessment?.rightShoulderIR ?? 64);
  const [leftSLR, setLeftSLR] = useState(latestAssessment?.leftSLR ?? 58);
  const [rightSLR, setRightSLR] = useState(latestAssessment?.rightSLR ?? 72);
  const [ribFlare, setRibFlare] = useState<AssessmentRecord['ribFlare']>(
    latestAssessment?.ribFlare ?? 'flared-left'
  );
  const [flatSquatQuadPain, setFlatSquatQuadPain] = useState(
    latestAssessment?.flatSquatQuadPain ?? 7
  );
  const [heelsUpSquatQuadPain, setHeelsUpSquatQuadPain] = useState(
    latestAssessment?.heelsUpSquatQuadPain ?? 3
  );
  const [symptoms, setSymptoms] = useState<Record<SymptomKey, number>>(
    latestAssessment?.symptoms ?? {
      leftForearm: 8,
      leftQuad: 7,
      leftAdductor: 7,
      lowerBack: 6,
      leftTrap: 6,
    }
  );
  const [notes, setNotes] = useState('');

  const hipDelta = rightHipIR - leftHipIR;
  const shoulderDelta = rightShoulderIR - leftShoulderIR;
  const squatRelief = flatSquatQuadPain - heelsUpSquatQuadPain;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveAssessment({
      date: getTodayISO(),
      weekNumber: assessments.length + 1,
      leftHipIR,
      rightHipIR,
      leftShoulderIR,
      rightShoulderIR,
      leftSLR,
      rightSLR,
      ribFlare,
      flatSquatQuadPain,
      heelsUpSquatQuadPain,
      forearmPain: symptoms.leftForearm,
      symptoms,
      notes: notes.trim() || 'Weekly biomechanical reassessment logged.',
    });
    setNotes('');
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header + Sub-Tab Switcher */}
      <div className="rounded-2xl border border-white/10 bg-[#11151B] p-4 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-sky-400/10 px-2.5 py-1 text-[11px] font-mono text-sky-300">
              <ClipboardCheck className="h-3.5 w-3.5 shrink-0" />
              DIAGNOSTIC &amp; RETEST ENGINE
            </div>
            <h2 className="mt-2.5 font-serif text-2xl font-medium leading-snug text-white">
              Verify Assumptions &amp; Track ROM
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-zinc-400">
              Don’t blindly trust the Left-AIC hypothesis. Run the Differential Diagnostic to test competing explanations (local tendinopathy, bilateral stiffness, cervical nerve tension), and log Left vs. Right ROM weekly.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:inline-flex shrink-0 rounded-xl border border-white/10 bg-black/40 p-1 gap-1">
            <button
              type="button"
              onClick={() => setSubTab('diagnostic')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                subTab === 'diagnostic'
                  ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/40'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <FlaskConical className="h-3.5 w-3.5" />
              Differential Check
            </button>
            <button
              type="button"
              onClick={() => setSubTab('rom')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                subTab === 'rom'
                  ? 'bg-sky-500/20 text-sky-200 ring-1 ring-sky-400/40'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <ClipboardCheck className="h-3.5 w-3.5" />
              ROM &amp; Weekly Log
            </button>
          </div>
        </div>
      </div>

      {subTab === 'diagnostic' ? (
        <DiagnosticLayer
          diagnostic={diagnostic}
          verdict={diagnosticVerdict}
          onUpdateDiagnostic={onUpdateDiagnostic}
          onStartTestDrill={onStartTestDrill}
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Guided How-To Test Cards */}
        <div className="lg:col-span-5 space-y-3">
          <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 px-1">
            Step-by-Step Self-Test Protocols
          </div>
          {SELF_TEST_GUIDES.map((guide) => {
            const open = openGuideId === guide.id;
            return (
              <div
                key={guide.id}
                className="rounded-2xl border border-white/10 bg-[#11151B] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenGuideId(open ? null : guide.id)}
                  className="flex w-full items-center justify-between gap-3 p-4 text-left hover:bg-white/[0.02]"
                >
                  <div>
                    <div className="text-sm font-semibold text-white">{guide.name}</div>
                    <div className="text-xs text-zinc-400 mt-0.5">{guide.whatItMeasures}</div>
                  </div>
                  <HelpCircle className={`h-4 w-4 shrink-0 ${open ? 'text-emerald-400' : 'text-zinc-500'}`} />
                </button>
                {open && (
                  <div className="border-t border-white/8 bg-black/25 p-4 space-y-3">
                    <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-2.5 text-xs text-emerald-200/90">
                      <strong>Why it matters for you:</strong> {guide.whyItMattersForYou}
                    </div>
                    <ol className="space-y-1.5 text-xs text-zinc-300 leading-relaxed">
                      {guide.howToTest.map((step, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="font-mono text-sky-400">{i + 1}.</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                    <div className="text-[11px] font-mono text-zinc-400">
                      Target: <span className="text-white">{guide.idealTarget}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right: Interactive Assessment Input Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-5 rounded-2xl border border-white/10 bg-[#11151B] p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-serif text-xl font-medium text-white">
              Log Your Measurements
            </h3>
            <span className="font-mono text-xs text-zinc-400">
              Check-In #{assessments.length + 1} · {getTodayISO()}
            </span>
          </div>

          {/* 1. Hip Internal Rotation */}
          <div className="rounded-xl border border-white/8 bg-black/25 p-4 space-y-3">
            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-sm font-medium text-white">1. Seated Hip Internal Rotation</span>
              <span
                className={`self-start sm:self-auto font-mono text-xs px-2 py-0.5 rounded ${
                  hipDelta >= 10
                    ? 'bg-amber-500/20 text-amber-300'
                    : 'bg-emerald-500/20 text-emerald-300'
                }`}
              >
                {hipDelta > 0 ? `Left −${hipDelta}° restricted` : hipDelta < 0 ? `Right −${Math.abs(hipDelta)}°` : 'Symmetric'}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <div className="flex justify-between text-xs text-zinc-300 mb-1">
                  <span>Left Hip IR</span>
                  <span className="font-mono text-emerald-300">{leftHipIR}°</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={55}
                  value={leftHipIR}
                  onChange={(e) => setLeftHipIR(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs text-zinc-300 mb-1">
                  <span>Right Hip IR</span>
                  <span className="font-mono text-zinc-200">{rightHipIR}°</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={55}
                  value={rightHipIR}
                  onChange={(e) => setRightHipIR(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* 2. Shoulder Internal Rotation */}
          <div className="rounded-xl border border-white/8 bg-black/25 p-4 space-y-3">
            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-sm font-medium text-white">2. Supine 90/90 Shoulder Internal Rotation</span>
              <span
                className={`self-start sm:self-auto font-mono text-xs px-2 py-0.5 rounded ${
                  shoulderDelta >= 12
                    ? 'bg-rose-500/20 text-rose-300'
                    : 'bg-emerald-500/20 text-emerald-300'
                }`}
              >
                {shoulderDelta > 0 ? `Left −${shoulderDelta}° (Forearm Risk)` : 'Balanced'}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <div className="flex justify-between text-xs text-zinc-300 mb-1">
                  <span>Left Shoulder IR</span>
                  <span className="font-mono text-rose-300">{leftShoulderIR}°</span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={85}
                  value={leftShoulderIR}
                  onChange={(e) => setLeftShoulderIR(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs text-zinc-300 mb-1">
                  <span>Right Shoulder IR</span>
                  <span className="font-mono text-zinc-200">{rightShoulderIR}°</span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={85}
                  value={rightShoulderIR}
                  onChange={(e) => setRightShoulderIR(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* 3. Active Straight Leg Raise + Rib Flare */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-white/8 bg-black/25 p-4 space-y-2.5">
              <span className="text-sm font-medium text-white">3. Active Straight Leg Raise</span>
              <div>
                <div className="flex justify-between text-xs text-zinc-300 mb-1">
                  <span>Left SLR</span>
                  <span className="font-mono text-sky-300">{leftSLR}°</span>
                </div>
                <input
                  type="range"
                  min={30}
                  max={90}
                  value={leftSLR}
                  onChange={(e) => setLeftSLR(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs text-zinc-300 mb-1">
                  <span>Right SLR</span>
                  <span className="font-mono text-zinc-200">{rightSLR}°</span>
                </div>
                <input
                  type="range"
                  min={30}
                  max={90}
                  value={rightSLR}
                  onChange={(e) => setRightSLR(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>

            <div className="rounded-xl border border-white/8 bg-black/25 p-4 space-y-2.5">
              <span className="text-sm font-medium text-white">4. Ribcage / Left Flare Check</span>
              <div className="space-y-1.5 pt-1">
                {(
                  [
                    { id: 'flared-left', label: 'Left lower ribs protrude more than right' },
                    { id: 'wide-bilateral', label: 'Both lower rib edges flared wide' },
                    { id: 'neutral-stacked', label: 'Both ribs drop down evenly on exhale' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setRibFlare(opt.id)}
                    className={`w-full rounded-lg border px-2.5 py-2 text-left text-xs transition-colors ${
                      ribFlare === opt.id
                        ? 'border-emerald-400/50 bg-emerald-400/15 text-emerald-200'
                        : 'border-white/10 bg-white/[0.02] text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 5. Flat vs Heels-Elevated Squat Diagnostic */}
          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.05] p-4 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-sm font-medium text-white">
                5. Squat Wedge Diagnostic (Left Quad Pain)
              </span>
              {squatRelief > 0 && (
                <span className="font-mono text-xs rounded bg-emerald-500/20 text-emerald-300 px-2 py-0.5">
                  Wedge Relief: −{squatRelief} pts (Positional Issue Confirmed!)
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <div className="flex justify-between text-xs text-zinc-300 mb-1">
                  <span>Flat-Footed Squat Quad Pain</span>
                  <span className="font-mono text-amber-300">{flatSquatQuadPain}/10</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={10}
                  value={flatSquatQuadPain}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setFlatSquatQuadPain(val);
                    setSymptoms((s) => ({ ...s, leftQuad: val }));
                  }}
                  className="w-full"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs text-zinc-300 mb-1">
                  <span>1.5&quot; Heels-Elevated + Reach Pain</span>
                  <span className="font-mono text-emerald-300">{heelsUpSquatQuadPain}/10</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={10}
                  value={heelsUpSquatQuadPain}
                  onChange={(e) => setHeelsUpSquatQuadPain(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* 6. All 5 Symptom Ratings */}
          <div className="rounded-xl border border-white/8 bg-black/25 p-4 space-y-3">
            <span className="text-sm font-medium text-white">
              6. Current Left-Chain Symptom Snapshot (0 = Best, 10 = Worst)
            </span>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(Object.keys(SYMPTOM_META) as SymptomKey[]).map((key) => (
                <div key={key}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-zinc-300">{SYMPTOM_META[key].label}</span>
                    <span className="font-mono font-semibold" style={{ color: SYMPTOM_META[key].color }}>
                      {symptoms[key]}/10
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={10}
                    value={symptoms[key]}
                    onChange={(e) =>
                      setSymptoms((prev) => ({ ...prev, [key]: Number(e.target.value) }))
                    }
                    className="w-full"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
              Reassessment Notes (What Felt Better After Drills?)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., After Right Sidelying Left Adductor Pullback, left squat depth felt much smoother and left forearm felt lighter..."
              className="w-full rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-400/50 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between gap-3 pt-1">
            {savedToast ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                Assessment saved &amp; adaptive coaching flags updated!
              </span>
            ) : (
              <span className="text-xs text-zinc-500">
                Stored privately in your browser (localStorage).
              </span>
            )}
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-black hover:bg-emerald-400 transition-colors"
            >
              <Save className="h-4 w-4" />
              Save Reassessment
            </button>
          </div>
        </form>
      </div>

      {/* Assessment History Table */}
      <div className="rounded-2xl border border-white/10 bg-[#11151B] p-6">
        <div className="flex items-center gap-2 text-sm font-semibold text-white mb-4">
          <TrendingUp className="h-4 w-4 text-emerald-400" />
          Reassessment History ({assessments.length} {assessments.length === 1 ? 'Entry' : 'Entries'})
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 font-mono text-[11px] uppercase text-zinc-400">
                <th className="pb-2.5 pr-4">Date</th>
                <th className="pb-2.5 pr-4">Hip IR (L/R)</th>
                <th className="pb-2.5 pr-4">Shoulder IR (L/R)</th>
                <th className="pb-2.5 pr-4">Squat Pain (Flat→Wedge)</th>
                <th className="pb-2.5 pr-4">L Forearm</th>
                <th className="pb-2.5">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-zinc-300">
              {[...assessments].reverse().map((a) => (
                <tr key={a.id} className="hover:bg-white/[0.02]">
                  <td className="py-3 pr-4 font-mono whitespace-nowrap">{a.date}</td>
                  <td className="py-3 pr-4 font-mono whitespace-nowrap">
                    <span className="text-emerald-300">{a.leftHipIR}°</span> / {a.rightHipIR}°
                  </td>
                  <td className="py-3 pr-4 font-mono whitespace-nowrap">
                    <span className="text-rose-300">{a.leftShoulderIR}°</span> / {a.rightShoulderIR}°
                  </td>
                  <td className="py-3 pr-4 font-mono whitespace-nowrap">
                    <span className="text-amber-300">{a.flatSquatQuadPain}</span> →{' '}
                    <span className="text-emerald-300">{a.heelsUpSquatQuadPain}</span>
                  </td>
                  <td className="py-3 pr-4 font-mono">
                    <span className="text-rose-300 font-semibold">{a.forearmPain}/10</span>
                  </td>
                  <td className="py-3 text-zinc-400 max-w-xs">{a.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
        </>
      )}
    </div>
  );
};

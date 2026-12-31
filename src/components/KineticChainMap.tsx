import React, { useState } from 'react';
import { KINETIC_CHAIN_NODES, DRILLS, SYMPTOM_META } from '../data/biomechanics';
import { ChainNode, Drill, SymptomKey } from '../types';
import { AlertTriangle, ArrowDownRight, ArrowUpRight, CheckCircle2, Play, ShieldAlert, Sparkles } from 'lucide-react';

interface KineticChainMapProps {
  currentSymptoms: Record<SymptomKey, number>;
  onSelectDrill: (drill: Drill) => void;
}

export const KineticChainMap: React.FC<KineticChainMapProps> = ({
  currentSymptoms,
  onSelectDrill,
}) => {
  const [selectedId, setSelectedId] = useState<string>('left-forearm');
  const [mode, setMode] = useState<'compensated' | 'stacked'>('compensated');

  const selectedNode: ChainNode =
    KINETIC_CHAIN_NODES.find((n) => n.id === selectedId) || KINETIC_CHAIN_NODES[0];

  const linkedDrills = selectedNode.targetDrills
    .map((id) => DRILLS.find((d) => d.id === id))
    .filter(Boolean) as Drill[];

  const isComp = mode === 'compensated';

  const getRoleBadge = (role: ChainNode['role']) => {
    switch (role) {
      case 'root':
        return { text: 'INHIBITED ROOT', cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35' };
      case 'priority':
        return { text: 'PRIORITY SYMPTOM', cls: 'bg-rose-500/15 text-rose-300 border-rose-500/40' };
      case 'bridge':
        return { text: 'COMPENSATORY BRIDGE', cls: 'bg-sky-500/15 text-sky-300 border-sky-500/35' };
      case 'symptom':
        return { text: 'DOWNSTREAM OVERLOAD', cls: 'bg-amber-500/15 text-amber-300 border-amber-500/35' };
    }
  };

  const roleBadge = getRoleBadge(selectedNode.role);
  const severity = currentSymptoms[selectedNode.symptomKey] ?? selectedNode.severityDefault;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#141921] via-[#11151B] to-[#0E1217] p-4 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-mono tracking-wide text-emerald-300">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              LEFT AIC / RIGHT BC CASCADE
            </div>
            <h2 className="mt-2.5 font-serif text-2xl font-medium leading-snug tracking-tight text-white md:text-3xl">
              Why All 5 Issues Are Connected on Your Left Side
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">
              You don’t have five separate injuries. One asymmetrical alignment pattern links your{' '}
              <span className="text-emerald-300 font-medium">left adductor</span>,{' '}
              <span className="text-sky-300 font-medium">lower back</span>,{' '}
              <span className="text-amber-300 font-medium">left quad</span>,{' '}
              <span className="text-purple-300 font-medium">left trap</span>, and{' '}
              <span className="text-rose-300 font-medium">left forearm</span>. Tap any node below to inspect the chain.
            </p>
          </div>

          {/* Interactive Posture State Switcher */}
          <div className="grid grid-cols-2 sm:inline-flex shrink-0 rounded-xl border border-white/10 bg-black/40 p-1">
            <button
              onClick={() => setMode('compensated')}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                isComp
                  ? 'bg-rose-500/20 text-rose-200 ring-1 ring-rose-400/40'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Current Pattern
            </button>
            <button
              onClick={() => setMode('stacked')}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                !isComp
                  ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/40'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Stacked Target
            </button>
          </div>
        </div>
      </div>

      {/* Main Split: Interactive Anatomical Map + Diagnostic Dossier */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: Interactive SVG Diagram */}
        <div className="lg:col-span-5 lg:sticky lg:top-20 rounded-2xl border border-white/10 bg-[#11151B] p-4 sm:p-5 flex flex-col items-center relative overflow-hidden">
          <div className="w-full space-y-2 mb-2">
            <div className="flex justify-center">
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider ${
                  isComp
                    ? 'border-rose-400/30 bg-rose-500/10 text-rose-300'
                    : 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300'
                }`}
              >
                {isComp ? 'Anterior View · Asymmetrical Bias' : 'Anterior View · Stacked Neutral'}
              </span>
            </div>
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-zinc-500 px-1">
              <span>← Right Side</span>
              <span className="text-emerald-400/90">Left Side (Yours) →</span>
            </div>
          </div>

          <svg
            viewBox="0 0 320 500"
            className="w-full max-w-[330px] h-auto select-none"
            role="img"
            aria-label="Interactive Left-Side Kinetic Chain Biomechanics Diagram"
          >
            <defs>
              <radialGradient id="nodeGlowRose" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fb7185" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#fb7185" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="nodeGlowEmerald" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
              </radialGradient>
              <marker id="arrowChain" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill={isComp ? '#fb7185' : '#34d399'} />
              </marker>
            </defs>

            {/* Subtle Reference Midline & Grid */}
            <line x1="160" y1="20" x2="160" y2="480" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
            <line x1="40" y1="145" x2="280" y2="145" stroke="rgba(255,255,255,0.04)" />
            <line x1="40" y1="255" x2="280" y2="255" stroke="rgba(255,255,255,0.04)" />

            {/* Stylized Human Silhouette (Anterior View: viewer's right = person's LEFT side) */}
            <g className="transition-all duration-700">
              {/* Head */}
              <ellipse cx="160" cy="54" rx="23" ry="28" fill="#18202A" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
              {/* Neck */}
              <path d="M148 80 L146 104 L174 104 L172 80 Z" fill="#18202A" stroke="rgba(255,255,255,0.18)" strokeWidth="1.2" />

              {/* Shoulders & Torso (slightly elevated LEFT shoulder / flared left ribs in compensated mode) */}
              <path
                d={
                  isComp
                    ? 'M146 104 L106 118 Q94 124 92 140 L106 238 L120 264 L204 260 L216 234 L228 134 Q226 114 212 108 L174 100 Z'
                    : 'M146 104 L106 114 Q94 120 94 136 L108 238 L120 262 L200 262 L212 238 L226 136 Q226 120 214 114 L174 104 Z'
                }
                fill="#151C24"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.5"
              />

              {/* Ribcage Overlay — shows Left Lower Rib Flare in compensated mode */}
              <path
                d={
                  isComp
                    ? 'M122 126 Q160 118 202 122 L208 194 Q182 204 162 184 Q142 194 118 190 Z'
                    : 'M124 124 Q160 118 196 124 L196 190 Q160 196 124 190 Z'
                }
                fill={isComp ? 'rgba(192,132,252,0.09)' : 'rgba(52,211,153,0.10)'}
                stroke={isComp ? 'rgba(192,132,252,0.55)' : 'rgba(52,211,153,0.6)'}
                strokeWidth="1.4"
                strokeDasharray={isComp ? '3 2' : 'none'}
              />

              {/* Pelvic Tilt Line — tilted in compensated mode, level in stacked mode */}
              <path
                d={
                  isComp
                    ? 'M116 244 L208 258 L196 286 L122 280 Z'
                    : 'M118 248 L202 248 L196 282 L124 282 Z'
                }
                fill={isComp ? 'rgba(96,165,250,0.12)' : 'rgba(52,211,153,0.12)'}
                stroke={isComp ? '#60a5fa' : '#34d399'}
                strokeWidth="1.6"
              />

              {/* Right Arm (Viewer Left) */}
              <path
                d="M96 130 L74 206 L64 282 L76 286 L92 212 L108 148 Z"
                fill="#151C24"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="1.4"
              />

              {/* Left Arm (Viewer Right — Highlighted Forearm Zone) */}
              <path
                d={
                  isComp
                    ? 'M224 126 L248 200 L262 278 L246 282 L230 206 L212 146 Z'
                    : 'M224 130 L244 206 L254 282 L242 286 L228 212 L212 148 Z'
                }
                fill={isComp ? 'rgba(251,113,133,0.12)' : '#151C24'}
                stroke={isComp ? 'rgba(251,113,133,0.55)' : 'rgba(255,255,255,0.22)'}
                strokeWidth="1.5"
              />

              {/* Right Leg (Viewer Left) */}
              <path
                d="M122 280 L114 388 L118 474 L142 474 L148 386 L156 284 Z"
                fill="#151C24"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="1.4"
              />

              {/* Left Leg (Viewer Right — Highlighted Adductor + Quad) */}
              <path
                d="M164 284 L172 386 L178 474 L204 474 L208 386 L202 282 Z"
                fill={isComp ? 'rgba(251,191,36,0.08)' : '#151C24'}
                stroke={isComp ? 'rgba(251,191,36,0.45)' : 'rgba(255,255,255,0.22)'}
                strokeWidth="1.5"
              />
            </g>

            {/* Kinetic Cascade Flow Curves */}
            <g fill="none" strokeWidth="2" strokeLinecap="round">
              {/* Root: Left Adductor -> Pelvis/Low Back */}
              <path
                d="M184 294 Q170 272 164 248"
                stroke={isComp ? '#34d399' : '#34d399'}
                strokeDasharray="4 3"
                markerEnd="url(#arrowChain)"
                opacity="0.85"
              />
              {/* Pelvis -> Left Quad (Downstream Squat Overload) */}
              <path
                d="M188 310 Q198 330 196 346"
                stroke={isComp ? '#fbbf24' : '#34d399'}
                strokeDasharray="4 3"
                markerEnd="url(#arrowChain)"
                opacity="0.85"
              />
              {/* Pelvis -> Left Ribcage / Upper Trap (Ascending Counter-Rotation) */}
              <path
                d="M168 228 Q198 182 196 136"
                stroke={isComp ? '#c084fc' : '#34d399'}
                strokeDasharray="4 3"
                markerEnd="url(#arrowChain)"
                opacity="0.85"
              />
              {/* Left Trap/Shoulder -> Left Forearm (Final Whip-End) */}
              <path
                d="M206 132 Q238 158 242 210"
                stroke={isComp ? '#fb7185' : '#34d399'}
                strokeDasharray="4 3"
                markerEnd="url(#arrowChain)"
                opacity="0.95"
              />
            </g>

            {/* Annotation Callouts in Diagram */}
            {isComp ? (
              <g className="text-[9px] font-mono" fill="#a1a1aa">
                <text x="10" y="158" fill="#c084fc">L Ribs Flared ↑</text>
                <text x="10" y="206" fill="#60a5fa">Pelvis Tipped →</text>
                <text x="10" y="314" fill="#34d399">L Adductor Offline</text>
              </g>
            ) : (
              <g className="text-[9px] font-mono" fill="#34d399">
                <text x="10" y="158">Ribs Stacked ✓</text>
                <text x="10" y="206">Pelvis Level ✓</text>
                <text x="10" y="314">L Hip IR Open ✓</text>
              </g>
            )}

            {/* Interactive Nodes */}
            {KINETIC_CHAIN_NODES.map((node) => {
              const isSelected = node.id === selectedId;
              const nodeColor = isComp ? SYMPTOM_META[node.symptomKey].color : '#34d399';
              const nodeScore = currentSymptoms[node.symptomKey] ?? node.severityDefault;

              // Explicit collision-free label pill coordinates for every node
              const pillPos: Record<string, { x: number; y: number; w: number }> = {
                'left-ribcage-trap': { x: 214, y: 117, w: 78 },
                'left-forearm': { x: 220, y: 242, w: 74 },
                'pelvis-lumbar': { x: 64, y: 229, w: 74 },
                'left-adductor': { x: 204, y: 293, w: 76 },
                'left-quad': { x: 214, y: 347, w: 66 },
              };
              const pill = pillPos[node.id] || { x: node.x + 16, y: node.y - 9, w: 74 };

              return (
                <g
                  key={node.id}
                  onClick={() => setSelectedId(node.id)}
                  className="cursor-pointer group"
                >
                  {/* Pulsing Halo */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isSelected ? 22 : 15}
                    fill={node.role === 'priority' && isComp ? 'url(#nodeGlowRose)' : 'url(#nodeGlowEmerald)'}
                    className={isSelected ? 'animate-pulse-slow' : 'opacity-60 group-hover:opacity-100'}
                  />
                  {/* Outer Ring */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isSelected ? 12 : 9.5}
                    fill="#0B0E11"
                    stroke={nodeColor}
                    strokeWidth={isSelected ? 2.6 : 1.8}
                  />
                  {/* Score inside node */}
                  <text
                    x={node.x}
                    y={node.y + 3.5}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="9"
                    fontWeight="700"
                    className="font-mono pointer-events-none"
                  >
                    {isComp ? nodeScore : '✓'}
                  </text>
                  {/* Node Label Pill */}
                  <g className="pointer-events-none">
                    <rect
                      x={pill.x}
                      y={pill.y}
                      width={pill.w}
                      height="18"
                      rx="5"
                      fill={isSelected ? 'rgba(20,25,33,0.96)' : 'rgba(11,14,17,0.88)'}
                      stroke={isSelected ? nodeColor : 'rgba(255,255,255,0.16)'}
                      strokeWidth="1"
                    />
                    <text
                      x={pill.x + pill.w / 2}
                      y={pill.y + 12}
                      textAnchor="middle"
                      fill={isSelected ? '#ffffff' : '#d4d4d8'}
                      fontSize="8.5"
                      fontWeight={isSelected ? '600' : '500'}
                    >
                      {node.shortLabel}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>

          {/* Node Quick-Select Pills */}
          <div className="mt-3 flex flex-wrap justify-center gap-1.5 w-full">
            {KINETIC_CHAIN_NODES.map((node) => {
              const active = node.id === selectedId;
              return (
                <button
                  key={node.id}
                  onClick={() => setSelectedId(node.id)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all border ${
                    active
                      ? 'bg-white/10 text-white border-white/25'
                      : 'bg-transparent text-zinc-400 border-white/5 hover:border-white/15 hover:text-zinc-200'
                  }`}
                >
                  {node.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Detailed Biomechanical Breakdown for Selected Node */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="rounded-2xl border border-white/10 bg-[#11151B] p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wider ${roleBadge.cls}`}>
                  {selectedNode.role === 'priority' && <ShieldAlert className="h-3 w-3" />}
                  {roleBadge.text}
                </span>
                <h3 className="mt-2.5 font-serif text-2xl font-medium text-white">
                  {selectedNode.label}
                </h3>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/35 px-3.5 py-2 text-right">
                <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                  Current Rating
                </div>
                <div
                  className="font-mono text-2xl font-semibold"
                  style={{ color: SYMPTOM_META[selectedNode.symptomKey].color }}
                >
                  {severity}
                  <span className="text-sm text-zinc-500">/10</span>
                </div>
              </div>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {selectedNode.summary}
            </p>

            {/* Biomechanics Mechanism */}
            <div className="mt-5 rounded-xl border border-white/8 bg-white/[0.02] p-4">
              <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-300">
                What’s Happening Biomechanically
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                {selectedNode.biomechanics}
              </p>
            </div>

            {/* Why Local Stretching Fails */}
            <div className="mt-3 rounded-xl border border-amber-500/20 bg-amber-500/[0.05] p-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300">
                <AlertTriangle className="h-3.5 w-3.5" />
                Why Local Stretching / Rolling Alone Fails
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-amber-100/85">
                {selectedNode.whyLocalFails}
              </p>
            </div>

            {/* Upstream / Downstream Links */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/8 bg-black/25 p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-sky-300">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  Upstream Cause
                </div>
                <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                  {selectedNode.upstreamLink}
                </p>
              </div>
              <div className="rounded-xl border border-white/8 bg-black/25 p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-rose-300">
                  <ArrowDownRight className="h-3.5 w-3.5" />
                  Downstream Effect
                </div>
                <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                  {selectedNode.downstreamEffect}
                </p>
              </div>
            </div>
          </div>

          {/* Targeted Drills Card */}
          <div className="rounded-2xl border border-white/10 bg-[#11151B] p-6">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold text-white">
                Direct Drills Targeting This Link
              </h4>
              <span className="text-xs text-zinc-400">
                Click any drill to launch guided session
              </span>
            </div>
            <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {linkedDrills.map((drill) => (
                <button
                  key={drill.id}
                  onClick={() => onSelectDrill(drill)}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-left transition-all hover:border-emerald-400/40 hover:bg-emerald-400/[0.06]"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
                        Phase {drill.phase}
                      </span>
                      <span className="text-[11px] text-zinc-400">
                        {drill.durationMinutes} min
                      </span>
                    </div>
                    <div className="mt-1 text-sm font-medium text-white group-hover:text-emerald-200">
                      {drill.name}
                    </div>
                  </div>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300 group-hover:bg-emerald-500 group-hover:text-black transition-colors">
                    <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-lg bg-emerald-500/5 border border-emerald-500/15 p-3 text-xs text-emerald-200/80">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
              <span>
                <strong>Core Return-to-Form Principle:</strong> Always fix the stack (ribcage over pelvis) and awaken the left adductor <em>before</em> loading squats or upper-body pulls. When proximal joints regain space, distal inflammation calms down naturally.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

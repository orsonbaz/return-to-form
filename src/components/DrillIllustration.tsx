import React from 'react';
import { DrillVisualType } from '../types';

interface DrillIllustrationProps {
  type: DrillVisualType;
  className?: string;
}

export const DrillIllustration: React.FC<DrillIllustrationProps> = ({ type, className = '' }) => {
  return (
    <svg
      viewBox="0 0 280 155"
      className={`w-full h-auto rounded-xl bg-[#0D1117] border border-white/10 ${className}`}
      role="img"
      aria-label={`Biomechanics setup illustration for ${type}`}
    >
      <defs>
        <marker id="cueEmerald" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
        </marker>
        <marker id="cueSky" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#60a5fa" />
        </marker>
        <marker id="cueAmber" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24" />
        </marker>
      </defs>

      {/* Floor line */}
      <line x1="14" y1="136" x2="266" y2="136" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />

      {type === 'ninety-ninety' && (
        <g>
          {/* Wall */}
          <line x1="226" y1="16" x2="226" y2="136" stroke="rgba(255,255,255,0.28)" strokeWidth="2.5" />
          {/* Head & Torso supine */}
          <circle cx="56" cy="120" r="11" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.8" />
          <line x1="68" y1="126" x2="148" y2="128" stroke="#E2E8F0" strokeWidth="6" strokeLinecap="round" />
          {/* Slight tailbone curl */}
          <path d="M148 128 Q160 124 164 114" stroke="#34d399" strokeWidth="6" fill="none" strokeLinecap="round" />
          {/* Thighs vertical 90 deg */}
          <line x1="164" y1="114" x2="164" y2="54" stroke="#E2E8F0" strokeWidth="5.5" strokeLinecap="round" />
          {/* Shins horizontal to wall */}
          <line x1="164" y1="54" x2="223" y2="54" stroke="#E2E8F0" strokeWidth="5" strokeLinecap="round" />
          {/* Yoga block between knees */}
          <rect x="155" y="45" width="18" height="18" rx="4" fill="rgba(52,211,153,0.22)" stroke="#34d399" strokeWidth="1.5" />
          {/* Arms reaching gently up */}
          <line x1="92" y1="124" x2="92" y2="74" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
          {/* Cues */}
          <path d="M214 58 L214 82" stroke="#fbbf24" strokeWidth="2" markerEnd="url(#cueAmber)" />
          <text x="174" y="92" fill="#fbbf24" fontSize="8.5" fontFamily="monospace">Drag heels ↓</text>
          <path d="M110 100 Q116 116 126 120" stroke="#34d399" strokeWidth="1.8" fill="none" markerEnd="url(#cueEmerald)" />
          <text x="20" y="34" fill="#34d399" fontSize="9" fontFamily="monospace">Ribs drop on exhale · Low back flat</text>
        </g>
      )}

      {type === 'sidelying-adductor' && (
        <g>
          {/* Pillow under head & waist towel */}
          <rect x="30" y="122" width="26" height="12" rx="4" fill="rgba(96,165,250,0.2)" stroke="#60a5fa" strokeWidth="1.2" />
          <rect x="86" y="126" width="28" height="9" rx="3" fill="rgba(96,165,250,0.18)" stroke="#60a5fa" strokeWidth="1" />
          {/* Head & Torso sidelying */}
          <circle cx="44" cy="112" r="10" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.8" />
          <line x1="56" y1="115" x2="144" y2="116" stroke="#E2E8F0" strokeWidth="6" strokeLinecap="round" />
          {/* Right bottom leg forward */}
          <polyline points="144,116 196,94 204,132" fill="none" stroke="#64748B" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Pillow between knees */}
          <ellipse cx="186" cy="84" rx="12" ry="7" fill="rgba(52,211,153,0.2)" stroke="#34d399" strokeWidth="1.3" />
          {/* Left top leg pulled BACK into hip IR */}
          <polyline points="144,112 178,74 226,64" fill="none" stroke="#34d399" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Pullback vector arrow */}
          <path d="M188 64 L154 64" stroke="#34d399" strokeWidth="2.2" markerEnd="url(#cueEmerald)" />
          <text x="122" y="42" fill="#34d399" fontSize="9" fontFamily="monospace">Slide L knee BACK + press down</text>
          <text x="184" y="114" fill="#60a5fa" fontSize="8" fontFamily="monospace">L foot slightly ↑</text>
        </g>
      )}

      {type === 'all-fours-reach' && (
        <g>
          {/* Cushion under elbows (Forearm-Safe!) */}
          <rect x="172" y="124" width="44" height="11" rx="4" fill="rgba(251,113,133,0.18)" stroke="#fb7185" strokeWidth="1.3" />
          {/* Legs kneeling */}
          <polyline points="62,132 104,132 104,76" fill="none" stroke="#E2E8F0" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Rounded mid/upper back */}
          <path d="M104 76 Q148 56 194 74" fill="none" stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
          {/* Head relaxed down */}
          <circle cx="212" cy="88" r="10" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.6" />
          {/* Forearms on cushion */}
          <polyline points="186,76 186,124 214,124" fill="none" stroke="#E2E8F0" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
          {/* Posterior expansion arrows */}
          <path d="M150 56 L150 32" stroke="#34d399" strokeWidth="2" markerEnd="url(#cueEmerald)" />
          <text x="20" y="26" fill="#34d399" fontSize="9" fontFamily="monospace">Expand LEFT upper back ↑</text>
          <text x="150" y="149" fill="#fb7185" fontSize="8" fontFamily="monospace">Elbows on pad (0 wrist load)</text>
        </g>
      )}

      {type === 'supine-shoulder-ir' && (
        <g>
          {/* Supine top-down schematic */}
          <rect x="44" y="54" width="108" height="48" rx="14" fill="#151C24" stroke="#94A3B8" strokeWidth="1.6" />
          <circle cx="34" cy="78" r="12" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.6" />
          {/* Towel under left elbow */}
          <rect x="82" y="106" width="22" height="10" rx="3" fill="rgba(96,165,250,0.2)" stroke="#60a5fa" strokeWidth="1.2" />
          {/* Left arm out at 60 deg rotating into IR */}
          <line x1="78" y1="98" x2="108" y2="122" stroke="#E2E8F0" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="108" y1="122" x2="152" y2="112" stroke="#fb7185" strokeWidth="5" strokeLinecap="round" />
          {/* Rotation arc */}
          <path d="M126 98 Q148 98 156 112" fill="none" stroke="#34d399" strokeWidth="2" strokeDasharray="3 2" markerEnd="url(#cueEmerald)" />
          <text x="166" y="76" fill="#34d399" fontSize="8.8" fontFamily="monospace">Gentle L Shoulder IR</text>
          <text x="166" y="92" fill="#fb7185" fontSize="8.5" fontFamily="monospace">Neutral wrist · Open hand</text>
          <text x="20" y="28" fill="#60a5fa" fontSize="8.8" fontFamily="monospace">Keep front shoulder heavy &amp; ribs flat</text>
        </g>
      )}

      {type === 'wall-squat' && (
        <g>
          {/* Wall */}
          <line x1="78" y1="14" x2="78" y2="136" stroke="rgba(255,255,255,0.28)" strokeWidth="2.5" />
          {/* Heel wedge */}
          <polygon points="110,136 136,136 110,124" fill="rgba(251,191,36,0.3)" stroke="#fbbf24" strokeWidth="1.4" />
          {/* Person squatting against wall */}
          <circle cx="94" cy="42" r="10" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.8" />
          <line x1="88" y1="54" x2="88" y2="96" stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
          {/* Thighs & shins */}
          <polyline points="88,96 144,92 126,130" fill="none" stroke="#E2E8F0" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Arms reaching forward */}
          <line x1="90" y1="62" x2="156" y2="62" stroke="#60a5fa" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M158 62 L182 62" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#cueSky)" />
          <text x="162" y="48" fill="#60a5fa" fontSize="8.5" fontFamily="monospace">Reach forward</text>
          <text x="148" y="126" fill="#fbbf24" fontSize="8.5" fontFamily="monospace">1.5&quot; heel wedge</text>
          <text x="16" y="30" fill="#34d399" fontSize="8.5" fontFamily="monospace">Back flat</text>
        </g>
      )}

      {type === 'standing-hip-shift' && (
        <g>
          {/* Wall */}
          <line x1="226" y1="16" x2="226" y2="136" stroke="rgba(255,255,255,0.28)" strokeWidth="2.5" />
          {/* Standing figure shifting left hip back */}
          <circle cx="136" cy="30" r="10" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.8" />
          <line x1="136" y1="42" x2="128" y2="84" stroke="#E2E8F0" strokeWidth="5.5" strokeLinecap="round" />
          {/* Left stance leg loaded */}
          <polyline points="128,84 140,108 138,134" fill="none" stroke="#34d399" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Right kickstand leg back */}
          <polyline points="128,84 106,112 96,134" fill="none" stroke="#64748B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Right arm reaching forward */}
          <line x1="136" y1="54" x2="188" y2="62" stroke="#60a5fa" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M120 82 L90 82" stroke="#34d399" strokeWidth="2.2" markerEnd="url(#cueEmerald)" />
          <text x="20" y="74" fill="#34d399" fontSize="8.8" fontFamily="monospace">L Hip back</text>
          <text x="150" y="42" fill="#60a5fa" fontSize="8.5" fontFamily="monospace">Reach R arm →</text>
        </g>
      )}

      {type === 'staggered-rdl' && (
        <g>
          <circle cx="182" cy="48" r="10" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.8" />
          {/* Hinged torso */}
          <line x1="172" y1="54" x2="112" y2="76" stroke="#E2E8F0" strokeWidth="5.5" strokeLinecap="round" />
          {/* Left front leg loaded */}
          <polyline points="112,76 144,104 142,134" fill="none" stroke="#34d399" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Right kickstand */}
          <polyline points="112,76 92,110 82,134" fill="none" stroke="#64748B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Right arm reaching down with light weight */}
          <line x1="164" y1="58" x2="162" y2="108" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
          <circle cx="162" cy="114" r="7" fill="rgba(251,191,36,0.28)" stroke="#fbbf24" strokeWidth="1.5" />
          <path d="M104 74 L74 74" stroke="#34d399" strokeWidth="2" markerEnd="url(#cueEmerald)" />
          <text x="18" y="64" fill="#34d399" fontSize="8.5" fontFamily="monospace">L hip hinges back</text>
          <text x="176" y="118" fill="#fbbf24" fontSize="8.2" fontFamily="monospace">Weight in R hand only</text>
        </g>
      )}

      {type === 'copenhagen' && (
        <g>
          {/* Bench */}
          <rect x="176" y="88" width="76" height="48" rx="4" fill="#161E29" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
          {/* Right forearm on floor */}
          <polyline points="72,96 72,134 94,134" fill="none" stroke="#94A3B8" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Straight side plank */}
          <circle cx="52" cy="86" r="10" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.8" />
          <line x1="64" y1="90" x2="196" y2="86" stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
          {/* Bottom leg hovering */}
          <line x1="142" y1="94" x2="188" y2="112" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
          <path d="M192 84 L192 106" stroke="#fbbf24" strokeWidth="2" markerEnd="url(#cueAmber)" />
          <text x="20" y="32" fill="#34d399" fontSize="8.8" fontFamily="monospace">Press L inner knee into bench</text>
          <text x="20" y="48" fill="#60a5fa" fontSize="8.3" fontFamily="monospace">L arm rests free (0 left forearm load)</text>
        </g>
      )}

      {type === 'wall-slide' && (
        <g>
          {/* Wall */}
          <line x1="196" y1="12" x2="196" y2="136" stroke="rgba(255,255,255,0.28)" strokeWidth="2.5" />
          {/* Foam roller */}
          <circle cx="186" cy="52" r="9" fill="rgba(52,211,153,0.22)" stroke="#34d399" strokeWidth="1.6" />
          {/* Person facing wall */}
          <circle cx="128" cy="34" r="10" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.8" />
          <line x1="128" y1="46" x2="126" y2="92" stroke="#E2E8F0" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="126" y1="92" x2="134" y2="134" stroke="#E2E8F0" strokeWidth="5" strokeLinecap="round" />
          <line x1="126" y1="92" x2="112" y2="134" stroke="#64748B" strokeWidth="4.2" strokeLinecap="round" />
          {/* Forearms pressing roller upward */}
          <polyline points="130,56 160,64 180,52" fill="none" stroke="#34d399" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M186 38 L186 18" stroke="#34d399" strokeWidth="2" markerEnd="url(#cueEmerald)" />
          <text x="16" y="34" fill="#34d399" fontSize="8.8" fontFamily="monospace">Roll UP · Open hands</text>
          <text x="16" y="50" fill="#60a5fa" fontSize="8.2" fontFamily="monospace">Ribs down · Serratus on</text>
        </g>
      )}

      {type === 'goblet-squat' && (
        <g>
          {/* Heel wedge */}
          <polygon points="108,136 138,136 108,124" fill="rgba(251,191,36,0.3)" stroke="#fbbf24" strokeWidth="1.4" />
          {/* Deep upright squat */}
          <circle cx="136" cy="40" r="10" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.8" />
          <line x1="132" y1="52" x2="116" y2="98" stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
          <polyline points="116,98 164,96 130,130" fill="none" stroke="#E2E8F0" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Zercher cradle weight in elbows */}
          <polyline points="130,60 156,74 166,64" fill="none" stroke="#60a5fa" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="162" cy="70" r="7" fill="rgba(251,191,36,0.28)" stroke="#fbbf24" strokeWidth="1.5" />
          <text x="18" y="32" fill="#34d399" fontSize="8.8" fontFamily="monospace">Upright stack · L heel heavy</text>
          <text x="174" y="74" fill="#fbbf24" fontSize="8.2" fontFamily="monospace">Zercher cradle</text>
          <text x="174" y="86" fill="#94A3B8" fontSize="7.8" fontFamily="monospace">(0 forearm grip)</text>
        </g>
      )}

      {type === 'split-squat' && (
        <g>
          {/* Torso */}
          <circle cx="144" cy="34" r="10" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.8" />
          <line x1="142" y1="46" x2="132" y2="88" stroke="#E2E8F0" strokeWidth="5.5" strokeLinecap="round" />
          {/* Left Front Leg */}
          <polyline points="132,88 176,94 176,134" fill="none" stroke="#34d399" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Right Back Leg */}
          <polyline points="132,88 108,124 76,128" fill="none" stroke="#64748B" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Contralateral R-hand weight */}
          <line x1="140" y1="56" x2="146" y2="104" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
          <rect x="139" y="104" width="14" height="10" rx="2" fill="rgba(251,191,36,0.3)" stroke="#fbbf24" strokeWidth="1.4" />
          <text x="16" y="30" fill="#34d399" fontSize="8.8" fontFamily="monospace">Left leg front · Weight in R hand</text>
          <text x="16" y="46" fill="#60a5fa" fontSize="8.2" fontFamily="monospace">Drives natural L hip IR</text>
        </g>
      )}

      {type === 'landmine-press' && (
        <g>
          {/* Anchor & Landmine bar */}
          <circle cx="238" cy="134" r="5" fill="#94A3B8" />
          <line x1="238" y1="134" x2="152" y2="38" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
          {/* Half-kneeling figure */}
          <circle cx="106" cy="40" r="10" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.8" />
          <line x1="106" y1="52" x2="106" y2="96" stroke="#E2E8F0" strokeWidth="5.5" strokeLinecap="round" />
          <polyline points="106,96 106,134 74,134" fill="none" stroke="#64748B" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="106,96 144,98 144,134" fill="none" stroke="#E2E8F0" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Left pressing arm */}
          <line x1="110" y1="58" x2="152" y2="38" stroke="#34d399" strokeWidth="4.8" strokeLinecap="round" />
          <path d="M162 32 L182 20" stroke="#34d399" strokeWidth="2" markerEnd="url(#cueEmerald)" />
          <text x="14" y="28" fill="#34d399" fontSize="8.6" fontFamily="monospace">Press via palm heel</text>
          <text x="14" y="42" fill="#60a5fa" fontSize="8.2" fontFamily="monospace">L ribs stay down</text>
        </g>
      )}

      {type === 'cable-row' && (
        <g>
          {/* Cable anchor */}
          <line x1="246" y1="20" x2="246" y2="136" stroke="rgba(255,255,255,0.22)" strokeWidth="2.5" />
          <line x1="246" y1="74" x2="156" y2="74" stroke="#60a5fa" strokeWidth="2" strokeDasharray="4 2" />
          {/* Cuff on wrist */}
          <rect x="148" y="68" width="12" height="12" rx="3" fill="rgba(251,113,133,0.3)" stroke="#fb7185" strokeWidth="1.5" />
          {/* Standing figure */}
          <circle cx="98" cy="36" r="10" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.8" />
          <line x1="98" y1="48" x2="96" y2="92" stroke="#E2E8F0" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="96" y1="92" x2="108" y2="134" stroke="#E2E8F0" strokeWidth="5" strokeLinecap="round" />
          <line x1="96" y1="92" x2="82" y2="134" stroke="#64748B" strokeWidth="4.5" strokeLinecap="round" />
          {/* Pulling arm */}
          <polyline points="100,58 124,78 152,74" fill="none" stroke="#34d399" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M126 60 L98 60" stroke="#34d399" strokeWidth="2" markerEnd="url(#cueEmerald)" />
          <text x="16" y="24" fill="#fb7185" fontSize="8.6" fontFamily="monospace">Wrist cuff / strap (0 grip)</text>
          <text x="16" y="38" fill="#34d399" fontSize="8.3" fontFamily="monospace">Gentle thoracic rotation</text>
        </g>
      )}
    </svg>
  );
};

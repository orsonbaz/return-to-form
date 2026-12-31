import React, { useState } from 'react';
import { DrillVisualType } from '../types';
import { Pose3DViewer } from './Pose3DViewer';
import { ExternalLink, Eye, Move3D } from 'lucide-react';

interface DrillIllustrationProps {
  type: DrillVisualType;
  drillName?: string;
  className?: string;
}

const STUDIO_RENDERS: Partial<
  Record<DrillVisualType, { src: string; flipX?: boolean; caption: string }>
> = {
  'ninety-ninety': {
    src: './drills/ninety-ninety.jpg',
    caption: '3/4 View · Feet on wall, block between knees, L inner thigh & hamstring active',
  },
  'sidelying-adductor': {
    src: './drills/sidelying-adductor.jpg',
    caption: '3/4 View · Lie on RIGHT side, shift TOP (L) knee back, lift L foot slightly',
  },
  'all-fours-reach': {
    src: './drills/all-fours-reach.jpg',
    caption: '3/4 View · Elbows on bolster (0 wrist load), expand L posterior ribcage',
  },
  'supine-shoulder-ir': {
    src: './drills/supine-shoulder-ir.jpg',
    caption: '3/4 View · Ribs flat, towel under L arm, gentle L shoulder IR, forearm relaxed',
  },
  'wall-squat': {
    src: './drills/wall-squat.jpg',
    caption: '3/4 View · Back flat on wall, heels on 1.5" wedge, arms forward, L heel heavy',
  },
  'goblet-squat': {
    src: './drills/goblet-squat.jpg',
    flipX: true, // Mirrors so anatomical LEFT glute/heel are highlighted in foreground!
    caption: '3/4 View · Heels elevated, Zercher elbow cradle (0 grip), L heel & glute loaded',
  },
};

const VIDEO_QUERIES: Record<DrillVisualType, string> = {
  'ninety-ninety': 'Conor Harris 90 90 hip lift breathing',
  'sidelying-adductor': 'Conor Harris PRI right sidelying left adductor pullback',
  'all-fours-reach': 'Conor Harris all fours belly lift breathing',
  'supine-shoulder-ir': 'Conor Harris shoulder internal rotation supine ribcage',
  'wall-squat': 'Conor Harris heels elevated wall squat',
  'standing-hip-shift': 'Conor Harris standing left hip shift',
  'staggered-rdl': 'Conor Harris staggered stance RDL hip internal rotation',
  copenhagen: 'Conor Harris short lever Copenhagen adductor',
  'wall-slide': 'Conor Harris foam roller wall slide serratus',
  'goblet-squat': 'Conor Harris heels elevated goblet Zercher squat',
  'split-squat': 'Conor Harris contralateral split squat hip internal rotation',
  'landmine-press': 'Conor Harris half kneeling landmine press',
  'cable-row': 'Conor Harris single arm cable row thoracic rotation',
};

export const DrillIllustration: React.FC<DrillIllustrationProps> = ({
  type,
  drillName,
  className = '',
}) => {
  const studio = STUDIO_RENDERS[type];
  const [viewMode, setViewMode] = useState<'studio' | 'orbit'>(
    studio ? 'studio' : 'orbit'
  );

  const ytUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
    VIDEO_QUERIES[type] || `Conor Harris ${drillName || type}`
  )}`;

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="relative">
        {viewMode === 'studio' && studio ? (
          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0D1117]">
            <img
              src={studio.src}
              alt={drillName || type}
              loading="lazy"
              className={`block w-full aspect-video object-cover ${
                studio.flipX ? '-scale-x-100' : ''
              }`}
            />
            <div className="border-t border-white/10 bg-[#0B0E14] px-3 py-2 text-[11px] leading-snug text-zinc-300">
              {studio.caption}
            </div>
          </div>
        ) : (
          <Pose3DViewer type={type} />
        )}

        {/* Mode Toggle Pill (when studio render is also available) */}
        {studio && (
          <div className="absolute right-2.5 top-2.5 flex rounded-lg border border-white/15 bg-black/70 p-0.5 backdrop-blur-md">
            <button
              type="button"
              onClick={() => setViewMode('studio')}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-semibold transition-colors ${
                viewMode === 'studio'
                  ? 'bg-emerald-500 text-black'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              <Eye className="h-3 w-3" />
              3D Render
            </button>
            <button
              type="button"
              onClick={() => setViewMode('orbit')}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-semibold transition-colors ${
                viewMode === 'orbit'
                  ? 'bg-emerald-500 text-black'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              <Move3D className="h-3 w-3" />
              360°
            </button>
          </div>
        )}
      </div>

      {/* 1-Tap Video Demo Reference Link */}
      <a
        href={ytUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-zinc-300 hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-emerald-200 transition-colors"
      >
        <span>Watch Conor Harris / PRI Video Demo</span>
        <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" />
      </a>
    </div>
  );
};

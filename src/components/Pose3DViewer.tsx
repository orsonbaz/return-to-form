import React, { useEffect, useRef, useState } from 'react';
import { DrillVisualType } from '../types';
import { Move3D, RotateCcw } from 'lucide-react';

type Vec3 = [number, number, number]; // x: right(+), y: up(+), z: forward(+)

interface Segment {
  a: Vec3;
  b: Vec3;
  r: number; // capsule radius
  color: string;
  highlight?: boolean;
  isProp?: boolean;
}

interface BoxProp {
  center: Vec3;
  size: Vec3; // width(x), height(y), depth(z)
  color: string;
  stroke: string;
}

interface PoseData {
  defaultYaw: number;
  defaultPitch: number;
  targetY: number;
  zoom: number;
  cue: string;
  highlightLabel: string;
  segments: Segment[];
  head: { pos: Vec3; r: number };
  props: BoxProp[];
}

// Helper to build anatomically grounded 3D human poses
// Coordinate convention: X = athlete's LEFT is (+X), RIGHT is (-X); Y = UP (+Y); Z = FORWARD (+Z)
function buildPose(type: DrillVisualType): PoseData {
  const SLATE = '#64748b';
  const SLATE_DARK = '#475569';
  const TORSO = '#526071';
  const LEFT_EMERALD = '#34d399';
  const LEFT_SOFT = '#6ee7b7';
  const FORE_CORAL = '#fb7185';
  const AMBER = '#f59e0b';
  const TEAL = '#2dd4bf';

  switch (type) {
    case 'standing-hip-shift': {
      // Athlete standing: Left foot flat forward (+X, +Z), Right foot kickstand behind (-X, -Z)
      // Left hip shifted back (+X, -0.08Z), Right arm reaching forward across midline
      const pelvisL: Vec3 = [0.16, 0.94, -0.08];
      const pelvisR: Vec3 = [-0.14, 0.96, 0.04];
      const chestC: Vec3 = [0.02, 1.38, 0.02];
      const shL: Vec3 = [0.22, 1.44, -0.02];
      const shR: Vec3 = [-0.20, 1.44, 0.08];
      const kneeL: Vec3 = [0.16, 0.50, 0.14];
      const ankleL: Vec3 = [0.16, 0.06, 0.10];
      const kneeR: Vec3 = [-0.18, 0.48, -0.14];
      const ankleR: Vec3 = [-0.18, 0.12, -0.34];
      return {
        defaultYaw: -0.68,
        defaultPitch: 0.22,
        targetY: 0.92,
        zoom: 1.0,
        cue: 'Shift L hip back · Weight heavy on L heel · Reach R arm forward',
        highlightLabel: 'Left Glute Med & Left Adductor',
        head: { pos: [0.02, 1.66, 0.06], r: 0.12 },
        props: [
          // Wall to athlete's left/front reference
          { center: [0.68, 1.0, 0.0], size: [0.06, 2.0, 1.2], color: 'rgba(148,163,184,0.14)', stroke: 'rgba(148,163,184,0.35)' },
        ],
        segments: [
          // Torso & Pelvis
          { a: pelvisR, b: pelvisL, r: 0.11, color: TORSO },
          { a: [0.02, 0.95, -0.02], b: chestC, r: 0.14, color: TORSO },
          { a: shR, b: shL, r: 0.09, color: TORSO },
          // Right Leg (kickstand back)
          { a: pelvisR, b: kneeR, r: 0.085, color: SLATE_DARK },
          { a: kneeR, b: ankleR, r: 0.065, color: SLATE_DARK },
          { a: ankleR, b: [-0.18, 0.04, -0.22], r: 0.05, color: SLATE_DARK },
          // Left Leg (loaded stance — highlighted!)
          { a: pelvisL, b: kneeL, r: 0.095, color: LEFT_EMERALD, highlight: true },
          { a: kneeL, b: ankleL, r: 0.07, color: LEFT_SOFT },
          { a: ankleL, b: [0.16, 0.04, 0.26], r: 0.055, color: LEFT_EMERALD, highlight: true },
          // Left Arm (relaxed at side)
          { a: shL, b: [0.28, 1.14, -0.04], r: 0.055, color: SLATE },
          { a: [0.28, 1.14, -0.04], b: [0.26, 0.88, 0.04], r: 0.045, color: SLATE },
          // Right Arm (contralateral reach across midline!)
          { a: shR, b: [-0.12, 1.36, 0.34], r: 0.055, color: '#60a5fa' },
          { a: [-0.12, 1.36, 0.34], b: [0.04, 1.34, 0.58], r: 0.045, color: '#93c5fd' },
        ],
      };
    }

    case 'staggered-rdl': {
      // Athlete hinged at hips, Left foot planted flat forward (+X, +Z), Right kickstand behind (-X, -Z)
      // Kettlebell hanging straight down in RIGHT hand ONLY (contralateral load!)
      const pelvisL: Vec3 = [0.15, 0.88, -0.22];
      const pelvisR: Vec3 = [-0.15, 0.88, -0.20];
      const chestC: Vec3 = [0.0, 1.16, 0.24];
      const shL: Vec3 = [0.21, 1.18, 0.26];
      const shR: Vec3 = [-0.20, 1.16, 0.30];
      const kneeL: Vec3 = [0.15, 0.48, 0.06];
      const ankleL: Vec3 = [0.15, 0.05, 0.04];
      const kneeR: Vec3 = [-0.18, 0.44, -0.24];
      const ankleR: Vec3 = [-0.18, 0.12, -0.44];
      const handR: Vec3 = [-0.04, 0.44, 0.30];
      return {
        defaultYaw: -0.78,
        defaultPitch: 0.22,
        targetY: 0.78,
        zoom: 1.02,
        cue: 'Hinge L hip back · Kettlebell in RIGHT hand only · L forearm 100% free',
        highlightLabel: 'Left Hamstring, Glute & Adductor',
        head: { pos: [0.0, 1.28, 0.48], r: 0.115 },
        props: [
          // Kettlebell in RIGHT hand
          { center: [-0.04, 0.31, 0.30], size: [0.18, 0.20, 0.18], color: 'rgba(245,158,11,0.72)', stroke: '#fbbf24' },
        ],
        segments: [
          { a: pelvisR, b: pelvisL, r: 0.11, color: TORSO },
          { a: [0.0, 0.88, -0.21], b: chestC, r: 0.135, color: TORSO },
          { a: shR, b: shL, r: 0.085, color: TORSO },
          // Right Leg (kickstand)
          { a: pelvisR, b: kneeR, r: 0.085, color: SLATE_DARK },
          { a: kneeR, b: ankleR, r: 0.065, color: SLATE_DARK },
          // Left Leg (loaded hinge — highlighted!)
          { a: pelvisL, b: kneeL, r: 0.095, color: LEFT_EMERALD, highlight: true },
          { a: kneeL, b: ankleL, r: 0.07, color: LEFT_SOFT },
          { a: ankleL, b: [0.15, 0.04, 0.22], r: 0.055, color: LEFT_EMERALD, highlight: true },
          // Left Arm (relaxed, empty, behind/side)
          { a: shL, b: [0.28, 0.92, 0.14], r: 0.055, color: SLATE },
          { a: [0.28, 0.92, 0.14], b: [0.24, 0.68, 0.10], r: 0.045, color: SLATE },
          // Right Arm (holding kettlebell straight down)
          { a: shR, b: [-0.12, 0.82, 0.30], r: 0.055, color: AMBER },
          { a: [-0.12, 0.82, 0.30], b: handR, r: 0.048, color: AMBER },
        ],
      };
    }

    case 'copenhagen': {
      // Side plank resting on RIGHT forearm on floor; LEFT side facing UP!
      // Body aligned along X axis: Head at -X, Feet at +X; Front facing +Z
      // TOP (LEFT) inner knee resting on bench; bottom (RIGHT) leg hovering under bench
      return {
        defaultYaw: 0.42,
        defaultPitch: 0.28,
        targetY: 0.48,
        zoom: 1.05,
        cue: 'Lie on RIGHT forearm · Press TOP (L) inner knee into bench · L arm free',
        highlightLabel: 'Top (Left) Inner Thigh Adductor',
        head: { pos: [-0.74, 0.56, 0.02], r: 0.11 },
        props: [
          // Gym bench on right (+X)
          { center: [0.58, 0.24, 0.0], size: [0.68, 0.46, 0.44], color: 'rgba(51,65,85,0.68)', stroke: 'rgba(148,163,184,0.45)' },
        ],
        segments: [
          // Right supporting forearm on floor mat
          { a: [-0.52, 0.44, 0.0], b: [-0.54, 0.08, 0.02], r: 0.055, color: SLATE },
          { a: [-0.54, 0.08, 0.02], b: [-0.54, 0.06, 0.26], r: 0.048, color: SLATE },
          // Torso horizontal side plank
          { a: [-0.54, 0.52, 0.0], b: [0.02, 0.52, 0.0], r: 0.125, color: TORSO },
          // Top Left Arm resting gently along hip (zero load!)
          { a: [-0.48, 0.64, 0.0], b: [-0.18, 0.66, 0.02], r: 0.05, color: SLATE },
          { a: [-0.18, 0.66, 0.02], b: [0.08, 0.62, 0.06], r: 0.045, color: SLATE },
          // TOP LEFT LEG resting inner knee on bench (highlighted!)
          { a: [0.02, 0.56, 0.0], b: [0.46, 0.54, 0.0], r: 0.09, color: LEFT_EMERALD, highlight: true },
          { a: [0.46, 0.54, 0.0], b: [0.84, 0.52, -0.04], r: 0.065, color: LEFT_SOFT },
          // BOTTOM RIGHT LEG hovering bent under bench
          { a: [0.02, 0.42, -0.02], b: [0.36, 0.24, 0.16], r: 0.08, color: SLATE_DARK },
          { a: [0.36, 0.24, 0.16], b: [0.56, 0.18, -0.10], r: 0.06, color: SLATE_DARK },
        ],
      };
    }

    case 'wall-slide': {
      // Athlete facing wall (+Z), forearms pressing teal foam roller UP along wall
      const shL: Vec3 = [0.21, 1.44, 0.0];
      const shR: Vec3 = [-0.21, 1.44, 0.0];
      return {
        defaultYaw: -2.35, // 3/4 rear-left angle so scapula & wall contact shine!
        defaultPitch: 0.18,
        targetY: 1.05,
        zoom: 0.96,
        cue: 'Forearms press roller UP wall · Open relaxed hands · Ribs stacked down',
        highlightLabel: 'Left Serratus & Scapular Upward Rotation',
        head: { pos: [0.0, 1.66, 0.02], r: 0.115 },
        props: [
          // Vertical wall in front (+Z)
          { center: [0.0, 1.05, 0.54], size: [1.3, 2.1, 0.06], color: 'rgba(148,163,184,0.16)', stroke: 'rgba(148,163,184,0.38)' },
          // Horizontal teal foam roller on wall
          { center: [0.0, 1.68, 0.44], size: [0.64, 0.13, 0.13], color: 'rgba(45,212,191,0.55)', stroke: TEAL },
        ],
        segments: [
          { a: [-0.14, 0.96, 0.0], b: [0.14, 0.96, 0.0], r: 0.105, color: TORSO },
          { a: [0.0, 0.96, 0.0], b: [0.0, 1.40, 0.0], r: 0.135, color: TORSO },
          { a: shR, b: shL, r: 0.09, color: TORSO },
          // Legs staggered softly
          { a: [-0.14, 0.94, 0.0], b: [-0.15, 0.48, 0.06], r: 0.085, color: SLATE_DARK },
          { a: [-0.15, 0.48, 0.06], b: [-0.15, 0.04, 0.04], r: 0.065, color: SLATE_DARK },
          { a: [0.14, 0.94, 0.0], b: [0.15, 0.48, -0.06], r: 0.085, color: SLATE },
          { a: [0.15, 0.48, -0.06], b: [0.15, 0.04, -0.14], r: 0.065, color: SLATE },
          // Right arm on roller
          { a: shR, b: [-0.20, 1.46, 0.34], r: 0.055, color: SLATE },
          { a: [-0.20, 1.46, 0.34], b: [-0.18, 1.72, 0.38], r: 0.048, color: SLATE },
          // Left arm & serratus highlighted!
          { a: shL, b: [0.20, 1.46, 0.34], r: 0.062, color: LEFT_EMERALD, highlight: true },
          { a: [0.20, 1.46, 0.34], b: [0.18, 1.72, 0.38], r: 0.05, color: LEFT_SOFT },
        ],
      };
    }

    case 'split-squat': {
      // Left leg forward (+X, +Z), Right knee hovering back (-X, -Z), Dumbbell in RIGHT hand ONLY
      const pelvisL: Vec3 = [0.15, 0.62, 0.0];
      const pelvisR: Vec3 = [-0.15, 0.62, 0.0];
      const shL: Vec3 = [0.20, 1.12, 0.10];
      const shR: Vec3 = [-0.20, 1.12, 0.10];
      return {
        defaultYaw: -0.74,
        defaultPitch: 0.22,
        targetY: 0.68,
        zoom: 1.05,
        cue: 'Left leg forward · Weight in RIGHT hand only · Drives natural L hip IR',
        highlightLabel: 'Left Glute & Left Inner Thigh',
        head: { pos: [0.0, 1.34, 0.14], r: 0.115 },
        props: [
          // Dumbbell in RIGHT hand
          { center: [-0.26, 0.44, 0.12], size: [0.14, 0.14, 0.28], color: 'rgba(245,158,11,0.75)', stroke: '#fbbf24' },
        ],
        segments: [
          { a: pelvisR, b: pelvisL, r: 0.105, color: TORSO },
          { a: [0.0, 0.62, 0.0], b: [0.0, 1.08, 0.09], r: 0.135, color: TORSO },
          { a: shR, b: shL, r: 0.085, color: TORSO },
          // Left Front Leg (loaded — highlighted!)
          { a: pelvisL, b: [0.16, 0.56, 0.44], r: 0.095, color: LEFT_EMERALD, highlight: true },
          { a: [0.16, 0.56, 0.44], b: [0.16, 0.06, 0.36], r: 0.072, color: LEFT_SOFT },
          { a: [0.16, 0.06, 0.36], b: [0.16, 0.04, 0.52], r: 0.055, color: LEFT_EMERALD, highlight: true },
          // Right Back Leg hovering
          { a: pelvisR, b: [-0.16, 0.14, -0.14], r: 0.085, color: SLATE_DARK },
          { a: [-0.16, 0.14, -0.14], b: [-0.16, 0.12, -0.56], r: 0.065, color: SLATE_DARK },
          // Left arm empty & relaxed
          { a: shL, b: [0.28, 0.84, 0.06], r: 0.052, color: SLATE },
          { a: [0.28, 0.84, 0.06], b: [0.26, 0.58, 0.10], r: 0.045, color: SLATE },
          // Right arm holding dumbbell
          { a: shR, b: [-0.26, 0.80, 0.11], r: 0.055, color: AMBER },
          { a: [-0.26, 0.80, 0.11], b: [-0.26, 0.50, 0.12], r: 0.048, color: AMBER },
        ],
      };
    }

    case 'landmine-press': {
      // Half-kneeling on LEFT knee, RIGHT foot planted forward, LEFT arm pressing angled barbell UP
      const shL: Vec3 = [0.20, 1.06, 0.0];
      const shR: Vec3 = [-0.20, 1.06, 0.0];
      const handL: Vec3 = [0.20, 1.54, 0.38];
      return {
        defaultYaw: -0.78,
        defaultPitch: 0.2,
        targetY: 0.82,
        zoom: 0.96,
        cue: 'Kneel on L knee · Press via palm heel (0 clench) · Keep L ribs down',
        highlightLabel: 'Left Serratus & Upward Scapular Glide',
        head: { pos: [0.0, 1.28, 0.02], r: 0.115 },
        props: [
          // Landmine floor anchor
          { center: [0.20, 0.06, 1.04], size: [0.18, 0.12, 0.18], color: 'rgba(148,163,184,0.45)', stroke: '#cbd5e1' },
        ],
        segments: [
          // Angled landmine barbell (prop segment)
          { a: [0.20, 0.08, 1.04], b: [0.20, 1.62, 0.34], r: 0.032, color: AMBER, isProp: true },
          // Torso
          { a: [-0.14, 0.58, 0.0], b: [0.14, 0.58, 0.0], r: 0.105, color: TORSO },
          { a: [0.0, 0.58, 0.0], b: [0.0, 1.02, 0.0], r: 0.135, color: TORSO },
          { a: shR, b: shL, r: 0.085, color: TORSO },
          // Left kneeling leg
          { a: [0.14, 0.56, 0.0], b: [0.15, 0.08, -0.02], r: 0.085, color: SLATE },
          { a: [0.15, 0.08, -0.02], b: [0.15, 0.08, -0.44], r: 0.065, color: SLATE },
          // Right front foot
          { a: [-0.14, 0.56, 0.0], b: [-0.15, 0.52, 0.44], r: 0.085, color: SLATE_DARK },
          { a: [-0.15, 0.52, 0.44], b: [-0.15, 0.05, 0.44], r: 0.065, color: SLATE_DARK },
          // Right arm resting softly on right thigh/side
          { a: shR, b: [-0.28, 0.78, 0.04], r: 0.052, color: SLATE_DARK },
          { a: [-0.28, 0.78, 0.04], b: [-0.22, 0.56, 0.24], r: 0.045, color: SLATE_DARK },
          // Left pressing arm (highlighted!)
          { a: shL, b: [0.22, 1.30, 0.18], r: 0.062, color: LEFT_EMERALD, highlight: true },
          { a: [0.22, 1.30, 0.18], b: handL, r: 0.05, color: LEFT_SOFT },
        ],
      };
    }

    case 'cable-row': {
      // Standing staggered facing cable tower (+Z); rose wrist cuff around LEFT wrist; zero gripping
      const shL: Vec3 = [0.22, 1.38, -0.06];
      const shR: Vec3 = [-0.20, 1.38, 0.08];
      const elbowL: Vec3 = [0.30, 1.12, -0.18];
      const wristL: Vec3 = [0.22, 1.12, 0.14];
      return {
        defaultYaw: -2.25, // 3/4 rear-left angle
        defaultPitch: 0.2,
        targetY: 0.96,
        zoom: 0.96,
        cue: 'Rose wrist cuff takes 100% load · Fingers open · Draw L elbow back smoothly',
        highlightLabel: 'Left Lat, Mid-Back & Calm Forearm',
        head: { pos: [0.0, 1.60, 0.04], r: 0.115 },
        props: [
          // Cable column ahead (+Z)
          { center: [0.22, 1.0, 1.05], size: [0.24, 2.0, 0.24], color: 'rgba(51,65,85,0.6)', stroke: 'rgba(148,163,184,0.45)' },
          // Wrist cuff on left wrist
          { center: wristL, size: [0.11, 0.11, 0.11], color: 'rgba(251,113,133,0.75)', stroke: FORE_CORAL },
        ],
        segments: [
          // Cable line
          { a: wristL, b: [0.22, 1.12, 0.94], r: 0.016, color: '#60a5fa', isProp: true },
          // Torso slightly rotated left
          { a: [-0.14, 0.92, 0.0], b: [0.14, 0.92, 0.0], r: 0.105, color: TORSO },
          { a: [0.0, 0.92, 0.0], b: [0.01, 1.35, 0.01], r: 0.135, color: TORSO },
          { a: shR, b: shL, r: 0.09, color: LEFT_EMERALD, highlight: true },
          // Legs athletic stance
          { a: [-0.14, 0.90, 0.0], b: [-0.16, 0.48, 0.14], r: 0.085, color: SLATE_DARK },
          { a: [-0.16, 0.48, 0.14], b: [-0.16, 0.05, 0.12], r: 0.065, color: SLATE_DARK },
          { a: [0.14, 0.90, 0.0], b: [0.16, 0.48, -0.10], r: 0.085, color: SLATE },
          { a: [0.16, 0.48, -0.10], b: [0.16, 0.05, -0.18], r: 0.065, color: SLATE },
          // Right arm relaxed counterbalance
          { a: shR, b: [-0.26, 1.12, 0.22], r: 0.052, color: SLATE_DARK },
          { a: [-0.26, 1.12, 0.22], b: [-0.20, 1.04, 0.42], r: 0.045, color: SLATE_DARK },
          // Left pulling arm (highlighted lat/upper arm + coral forearm cuff)
          { a: shL, b: elbowL, r: 0.062, color: LEFT_EMERALD, highlight: true },
          { a: elbowL, b: wristL, r: 0.048, color: FORE_CORAL },
        ],
      };
    }

    // Fallback 3D poses for the 6 drills that also have photorealistic studio renders (when user toggles Interactive 360°)
    case 'ninety-ninety':
      return {
        defaultYaw: -0.6,
        defaultPitch: 0.34,
        targetY: 0.42,
        zoom: 1.05,
        cue: 'Feet flat on wall · 90/90 hips & knees · Squeeze block softly · Low back flat',
        highlightLabel: 'Left Hamstring & Left Adductor',
        head: { pos: [-0.74, 0.12, 0.0], r: 0.11 },
        props: [
          { center: [0.76, 0.65, 0.0], size: [0.06, 1.3, 0.9], color: 'rgba(148,163,184,0.16)', stroke: 'rgba(148,163,184,0.4)' },
          { center: [0.16, 0.64, 0.0], size: [0.16, 0.16, 0.22], color: 'rgba(45,212,191,0.55)', stroke: TEAL },
        ],
        segments: [
          { a: [-0.54, 0.12, 0.0], b: [0.10, 0.15, 0.0], r: 0.125, color: TORSO },
          { a: [0.12, 0.16, -0.14], b: [0.14, 0.64, -0.14], r: 0.085, color: SLATE_DARK },
          { a: [0.14, 0.64, -0.14], b: [0.70, 0.64, -0.14], r: 0.065, color: SLATE_DARK },
          { a: [0.12, 0.16, 0.14], b: [0.14, 0.64, 0.14], r: 0.095, color: LEFT_EMERALD, highlight: true },
          { a: [0.14, 0.64, 0.14], b: [0.70, 0.64, 0.14], r: 0.068, color: LEFT_SOFT },
          { a: [-0.46, 0.16, 0.18], b: [-0.44, 0.68, 0.18], r: 0.05, color: SLATE },
          { a: [-0.46, 0.16, -0.18], b: [-0.44, 0.68, -0.18], r: 0.05, color: SLATE_DARK },
        ],
      };

    case 'sidelying-adductor':
      return {
        defaultYaw: 0.35,
        defaultPitch: 0.42,
        targetY: 0.25,
        zoom: 1.08,
        cue: 'Lie on RIGHT side · Shift TOP (L) knee back 2 in · Lift L foot slightly',
        highlightLabel: 'Left Inner Thigh Adductor',
        head: { pos: [-0.74, 0.18, 0.0], r: 0.11 },
        props: [
          { center: [0.34, 0.18, 0.34], size: [0.22, 0.14, 0.18], color: 'rgba(45,212,191,0.55)', stroke: TEAL },
        ],
        segments: [
          { a: [-0.54, 0.18, 0.0], b: [0.06, 0.18, 0.0], r: 0.125, color: TORSO },
          { a: [0.06, 0.12, 0.0], b: [0.40, 0.10, 0.36], r: 0.085, color: SLATE_DARK },
          { a: [0.40, 0.10, 0.36], b: [0.78, 0.08, 0.14], r: 0.065, color: SLATE_DARK },
          { a: [0.06, 0.28, 0.0], b: [0.26, 0.28, 0.34], r: 0.095, color: LEFT_EMERALD, highlight: true },
          { a: [0.26, 0.28, 0.34], b: [0.72, 0.38, 0.18], r: 0.068, color: LEFT_SOFT },
        ],
      };

    case 'all-fours-reach':
      return {
        defaultYaw: -0.65,
        defaultPitch: 0.25,
        targetY: 0.44,
        zoom: 1.08,
        cue: 'Elbows on cushion (0 wrist load) · Round upper back · Expand L ribs',
        highlightLabel: 'Left Posterior Ribcage & Serratus',
        head: { pos: [0.56, 0.42, 0.0], r: 0.11 },
        props: [
          { center: [0.46, 0.08, 0.0], size: [0.42, 0.14, 0.56], color: 'rgba(71,85,105,0.75)', stroke: '#94a3b8' },
        ],
        segments: [
          { a: [-0.30, 0.56, 0.0], b: [0.34, 0.62, 0.0], r: 0.135, color: LEFT_EMERALD, highlight: true },
          { a: [-0.30, 0.52, 0.14], b: [-0.30, 0.08, 0.14], r: 0.085, color: SLATE },
          { a: [-0.30, 0.08, 0.14], b: [-0.72, 0.08, 0.14], r: 0.065, color: SLATE },
          { a: [-0.30, 0.52, -0.14], b: [-0.30, 0.08, -0.14], r: 0.085, color: SLATE_DARK },
          { a: [-0.30, 0.08, -0.14], b: [-0.72, 0.08, -0.14], r: 0.065, color: SLATE_DARK },
          { a: [0.32, 0.56, 0.18], b: [0.34, 0.16, 0.18], r: 0.055, color: LEFT_SOFT },
          { a: [0.34, 0.16, 0.18], b: [0.58, 0.16, 0.18], r: 0.048, color: FORE_CORAL },
          { a: [0.32, 0.56, -0.18], b: [0.34, 0.16, -0.18], r: 0.055, color: SLATE_DARK },
          { a: [0.34, 0.16, -0.18], b: [0.58, 0.16, -0.18], r: 0.048, color: SLATE_DARK },
        ],
      };

    case 'supine-shoulder-ir':
      return {
        defaultYaw: 0.55,
        defaultPitch: 0.52,
        targetY: 0.22,
        zoom: 1.08,
        cue: 'Ribs flat · L elbow on towel at 60° · Gently rotate L forearm down',
        highlightLabel: 'Left Shoulder IR & Forearm Decompression',
        head: { pos: [-0.74, 0.14, 0.0], r: 0.11 },
        props: [
          { center: [-0.38, 0.08, 0.36], size: [0.22, 0.10, 0.22], color: 'rgba(148,163,184,0.45)', stroke: '#cbd5e1' },
        ],
        segments: [
          { a: [-0.54, 0.13, 0.0], b: [0.08, 0.13, 0.0], r: 0.125, color: TORSO },
          { a: [0.08, 0.13, 0.14], b: [0.44, 0.46, 0.14], r: 0.085, color: SLATE },
          { a: [0.44, 0.46, 0.14], b: [0.76, 0.06, 0.14], r: 0.065, color: SLATE },
          { a: [0.08, 0.13, -0.14], b: [0.44, 0.46, -0.14], r: 0.085, color: SLATE_DARK },
          { a: [0.44, 0.46, -0.14], b: [0.76, 0.06, -0.14], r: 0.065, color: SLATE_DARK },
          { a: [-0.46, 0.15, 0.18], b: [-0.34, 0.14, 0.44], r: 0.058, color: LEFT_EMERALD, highlight: true },
          { a: [-0.34, 0.14, 0.44], b: [-0.04, 0.18, 0.40], r: 0.048, color: FORE_CORAL },
        ],
      };

    case 'wall-squat':
    case 'goblet-squat':
    default:
      return {
        defaultYaw: -0.68,
        defaultPitch: 0.22,
        targetY: 0.68,
        zoom: 1.04,
        cue: 'Heels on 1.5" wedge · Upright stacked ribs · Heavy L heel · Zero grip',
        highlightLabel: 'Left Glute, Heel & Inner Thigh',
        head: { pos: [0.0, 1.32, 0.04], r: 0.115 },
        props: [
          { center: [0.0, 0.05, 0.0], size: [0.58, 0.08, 0.24], color: 'rgba(245,158,11,0.65)', stroke: '#fbbf24' },
          ...(type === 'wall-squat'
            ? [{ center: [0.0, 0.9, -0.26] as Vec3, size: [1.0, 1.8, 0.06] as Vec3, color: 'rgba(148,163,184,0.16)', stroke: 'rgba(148,163,184,0.38)' }]
            : [{ center: [0.0, 0.92, 0.34] as Vec3, size: [0.18, 0.18, 0.18] as Vec3, color: 'rgba(245,158,11,0.75)', stroke: '#fbbf24' }]),
        ],
        segments: [
          { a: [-0.15, 0.56, -0.10], b: [0.15, 0.56, -0.10], r: 0.11, color: TORSO },
          { a: [0.0, 0.56, -0.10], b: [0.0, 1.06, 0.0], r: 0.14, color: TORSO },
          { a: [-0.20, 1.08, 0.0], b: [0.20, 1.08, 0.0], r: 0.085, color: TORSO },
          { a: [-0.16, 0.56, -0.10], b: [-0.20, 0.52, 0.34], r: 0.088, color: SLATE_DARK },
          { a: [-0.20, 0.52, 0.34], b: [-0.18, 0.08, 0.06], r: 0.068, color: SLATE_DARK },
          { a: [0.16, 0.56, -0.10], b: [0.20, 0.52, 0.34], r: 0.095, color: LEFT_EMERALD, highlight: true },
          { a: [0.20, 0.52, 0.34], b: [0.18, 0.08, 0.06], r: 0.07, color: LEFT_SOFT },
          { a: [0.20, 1.04, 0.02], b: [0.20, 0.96, 0.42], r: 0.052, color: SLATE },
          { a: [-0.20, 1.04, 0.02], b: [-0.20, 0.96, 0.42], r: 0.052, color: SLATE_DARK },
        ],
      };
  }
}

interface Pose3DViewerProps {
  type: DrillVisualType;
}

export const Pose3DViewer: React.FC<Pose3DViewerProps> = ({ type }) => {
  const pose = buildPose(type);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [yaw, setYaw] = useState(pose.defaultYaw);
  const [pitch, setPitch] = useState(pose.defaultPitch);
  const dragRef = useRef<{ active: boolean; x: number; y: number; yaw: number; pitch: number }>({
    active: false,
    x: 0,
    y: 0,
    yaw: pose.defaultYaw,
    pitch: pose.defaultPitch,
  });

  useEffect(() => {
    setYaw(pose.defaultYaw);
    setPitch(pose.defaultPitch);
  }, [type, pose.defaultYaw, pose.defaultPitch]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = 560;
    const H = 315;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Background radial studio gradient
    const bg = ctx.createRadialGradient(W * 0.5, H * 0.42, 20, W * 0.5, H * 0.5, W * 0.72);
    bg.addColorStop(0, '#18202c');
    bg.addColorStop(1, '#0b0e14');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);
    const camDist = 3.25 / pose.zoom;
    const focal = 415;

    const project = (v: Vec3): { x: number; y: number; z: number; scale: number } => {
      const px = v[0];
      const py = v[1] - pose.targetY;
      const pz = v[2];
      // Rotate around Y (yaw)
      const rx = px * cosY + pz * sinY;
      const rz1 = -px * sinY + pz * cosY;
      // Rotate around X (pitch)
      const ry = py * cosP - rz1 * sinP;
      const rz = py * sinP + rz1 * cosP;
      const depth = camDist - rz;
      const scale = focal / Math.max(0.6, depth);
      return { x: W / 2 + rx * scale, y: H * 0.52 - ry * scale, z: rz, scale };
    };

    // Draw perspective 3D studio floor grid (y = 0)
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    const gridN = 6;
    const step = 0.35;
    for (let i = -gridN; i <= gridN; i++) {
      const a1 = project([i * step, 0, -gridN * step]);
      const b1 = project([i * step, 0, gridN * step]);
      ctx.beginPath();
      ctx.moveTo(a1.x, a1.y);
      ctx.lineTo(b1.x, b1.y);
      ctx.stroke();

      const a2 = project([-gridN * step, 0, i * step]);
      const b2 = project([gridN * step, 0, i * step]);
      ctx.beginPath();
      ctx.moveTo(a2.x, a2.y);
      ctx.lineTo(b2.x, b2.y);
      ctx.stroke();
    }

    // Cast soft floor shadows for every body segment onto y = 0.005
    ctx.save();
    ctx.lineCap = 'round';
    for (const seg of pose.segments) {
      if (seg.isProp) continue;
      const sa = project([seg.a[0], 0.005, seg.a[2]]);
      const sb = project([seg.b[0], 0.005, seg.b[2]]);
      ctx.strokeStyle = 'rgba(0,0,0,0.42)';
      ctx.lineWidth = Math.max(4, seg.r * ((sa.scale + sb.scale) * 0.85));
      ctx.beginPath();
      ctx.moveTo(sa.x, sa.y);
      ctx.lineTo(sb.x, sb.y);
      ctx.stroke();
    }
    ctx.restore();

    // Collect drawable 3D primitives for depth sorting (Painter's Algorithm: back-to-front)
    type DrawItem = { depth: number; draw: () => void };
    const queue: DrawItem[] = [];

    // 3D Box Props
    for (const box of pose.props) {
      const [cx, cy, cz] = box.center;
      const [hx, hy, hz] = [box.size[0] / 2, box.size[1] / 2, box.size[2] / 2];
      const verts: Vec3[] = [
        [cx - hx, cy - hy, cz - hz],
        [cx + hx, cy - hy, cz - hz],
        [cx + hx, cy + hy, cz - hz],
        [cx - hx, cy + hy, cz - hz],
        [cx - hx, cy - hy, cz + hz],
        [cx + hx, cy - hy, cz + hz],
        [cx + hx, cy + hy, cz + hz],
        [cx - hx, cy + hy, cz + hz],
      ];
      const faces = [
        [0, 1, 2, 3],
        [4, 5, 6, 7],
        [0, 1, 5, 4],
        [2, 3, 7, 6],
        [0, 3, 7, 4],
        [1, 2, 6, 5],
      ];
      const projV = verts.map(project);
      for (const f of faces) {
        const avgZ = (projV[f[0]].z + projV[f[1]].z + projV[f[2]].z + projV[f[3]].z) / 4;
        queue.push({
          depth: avgZ,
          draw: () => {
            ctx.beginPath();
            ctx.moveTo(projV[f[0]].x, projV[f[0]].y);
            ctx.lineTo(projV[f[1]].x, projV[f[1]].y);
            ctx.lineTo(projV[f[2]].x, projV[f[2]].y);
            ctx.lineTo(projV[f[3]].x, projV[f[3]].y);
            ctx.closePath();
            ctx.fillStyle = box.color;
            ctx.fill();
            ctx.strokeStyle = box.stroke;
            ctx.lineWidth = 1;
            ctx.stroke();
          },
        });
      }
    }

    // 3D Volumetric Shaded Limbs / Capsules
    for (const seg of pose.segments) {
      const pa = project(seg.a);
      const pb = project(seg.b);
      const avgZ = (pa.z + pb.z) / 2;
      const radiusPx = Math.max(3, seg.r * ((pa.scale + pb.scale) * 0.5) * 1.45);
      queue.push({
        depth: avgZ,
        draw: () => {
          ctx.save();
          ctx.lineCap = 'round';
          // Subtle emerald glow if highlighted working limb
          if (seg.highlight) {
            ctx.shadowColor = 'rgba(52, 211, 153, 0.55)';
            ctx.shadowBlur = 16;
          }
          // Outer dark contour for crisp depth occlusion
          ctx.strokeStyle = 'rgba(9, 13, 18, 0.78)';
          ctx.lineWidth = radiusPx * 2 + 2.5;
          ctx.beginPath();
          ctx.moveTo(pa.x, pa.y);
          ctx.lineTo(pb.x, pb.y);
          ctx.stroke();

          // Shaded cylindrical body
          const dx = pb.x - pa.x;
          const dy = pb.y - pa.y;
          const len = Math.hypot(dx, dy) || 1;
          const nx = -dy / len;
          const ny = dx / len;
          const midX = (pa.x + pb.x) / 2;
          const midY = (pa.y + pb.y) / 2;
          const grad = ctx.createLinearGradient(
            midX - nx * radiusPx,
            midY - ny * radiusPx,
            midX + nx * radiusPx,
            midY + ny * radiusPx
          );
          grad.addColorStop(0, seg.color);
          grad.addColorStop(0.45, seg.highlight ? '#a7f3d0' : '#94a3b8');
          grad.addColorStop(1, '#1e293b');
          ctx.strokeStyle = grad;
          ctx.lineWidth = radiusPx * 2;
          ctx.beginPath();
          ctx.moveTo(pa.x, pa.y);
          ctx.lineTo(pb.x, pb.y);
          ctx.stroke();

          // Specular rim highlight
          ctx.shadowBlur = 0;
          ctx.strokeStyle = 'rgba(255,255,255,0.22)';
          ctx.lineWidth = Math.max(1.5, radiusPx * 0.35);
          ctx.beginPath();
          ctx.moveTo(pa.x - nx * radiusPx * 0.35, pa.y - ny * radiusPx * 0.35);
          ctx.lineTo(pb.x - nx * radiusPx * 0.35, pb.y - ny * radiusPx * 0.35);
          ctx.stroke();
          ctx.restore();
        },
      });
    }

    // 3D Head Sphere
    const ph = project(pose.head.pos);
    const headR = pose.head.r * ph.scale * 1.15;
    queue.push({
      depth: ph.z,
      draw: () => {
        const g = ctx.createRadialGradient(
          ph.x - headR * 0.3,
          ph.y - headR * 0.3,
          headR * 0.1,
          ph.x,
          ph.y,
          headR
        );
        g.addColorStop(0, '#cbd5e1');
        g.addColorStop(0.55, '#64748b');
        g.addColorStop(1, '#1e293b');
        ctx.beginPath();
        ctx.arc(ph.x, ph.y, headR, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
        ctx.strokeStyle = 'rgba(9,13,18,0.7)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      },
    });

    // Sort back-to-front (smaller z is farther away)
    queue.sort((a, b) => a.depth - b.depth);
    for (const item of queue) item.draw();
  }, [yaw, pitch, pose]);

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { active: true, x: e.clientX, y: e.clientY, yaw, pitch };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    setYaw(dragRef.current.yaw + dx * 0.012);
    setPitch(Math.max(-0.2, Math.min(1.05, dragRef.current.pitch + dy * 0.008)));
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0D1117]">
      <canvas
        ref={canvasRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="block w-full aspect-video cursor-grab active:cursor-grabbing touch-none select-none"
        aria-label={`Interactive 3D pose model for ${type}`}
      />

      {/* Top-left Drag Hint */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-md bg-black/60 backdrop-blur px-2 py-1 text-[10px] font-mono text-zinc-200 border border-white/10">
        <Move3D className="h-3 w-3 text-emerald-400" />
        Drag to rotate 360°
      </div>

      {/* Bottom Camera Presets */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0B0E14] px-3 py-2">
        <div className="flex items-center gap-1.5 text-[11px] text-emerald-300 font-medium">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shrink-0" />
          <span className="leading-tight">{pose.highlightLabel}</span>
        </div>
        <div className="flex items-center gap-1">
          {(
            [
              { label: '3/4', y: pose.defaultYaw, p: pose.defaultPitch },
              { label: 'Side', y: -1.55, p: 0.12 },
              { label: 'Front', y: 0.0, p: 0.15 },
            ] as const
          ).map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setYaw(preset.y);
                setPitch(preset.p);
              }}
              className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-zinc-300 hover:bg-white/15"
            >
              {preset.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setYaw(pose.defaultYaw);
              setPitch(pose.defaultPitch);
            }}
            title="Reset camera"
            className="rounded border border-white/10 bg-white/5 p-1 text-zinc-400 hover:text-white"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  );
};

export type PhaseId = 1 | 2 | 3;

export type EnvironmentMode = 'home' | 'gym';

export type GymWarmupFocus = 'lower' | 'upper' | 'full';

export type SymptomKey =
  | 'leftForearm'
  | 'leftQuad'
  | 'leftAdductor'
  | 'lowerBack'
  | 'leftTrap';

export interface ChainNode {
  id: string;
  symptomKey: SymptomKey;
  label: string;
  shortLabel: string;
  role: 'root' | 'bridge' | 'symptom' | 'priority';
  severityDefault: number; // 0-10
  x: number; // SVG coords on 320x520 viewBox
  y: number;
  summary: string;
  biomechanics: string;
  whyLocalFails: string;
  upstreamLink: string;
  downstreamEffect: string;
  targetDrills: string[];
}

export interface BreathingPattern {
  inhaleSec: number;
  exhaleSec: number;
  pauseSec: number;
  breathsPerSet: number;
  cueInhale: string;
  cueExhale: string;
  cuePause: string;
}

export type DrillVisualType =
  | 'ninety-ninety'
  | 'sidelying-adductor'
  | 'all-fours-reach'
  | 'supine-shoulder-ir'
  | 'wall-squat'
  | 'standing-hip-shift'
  | 'staggered-rdl'
  | 'copenhagen'
  | 'wall-slide'
  | 'goblet-squat'
  | 'split-squat'
  | 'landmine-press'
  | 'cable-row';

export interface Drill {
  id: string;
  phase: PhaseId;
  name: string;
  subtitle: string;
  category: 'Respiration & Stack' | 'Left Adductor & Hip IR' | 'Ribcage & Scapula' | 'Forearm & Shoulder Offload' | 'Squat & Load Integration';
  durationMinutes: number;
  sets: number;
  repsOrBreaths: string;
  visualType: DrillVisualType;
  targetSymptoms: SymptomKey[];
  whyForYou: string;
  setupSteps: string[];
  shouldFeel: string[];
  avoidCues: string[];
  forearmSafeMod: string;
  homeSetup: string;
  gymWarmupDose: string;
  gymWarmupCue: string;
  breathing?: BreathingPattern;
  isDailyReset?: boolean;
  isPreSquat?: boolean;
  isForearmSOS?: boolean;
}

export interface PhaseInfo {
  id: PhaseId;
  weeks: string;
  title: string;
  tagline: string;
  objective: string;
  progressionCriteria: string[];
  accentColor: string;
}

export interface AssessmentRecord {
  id: string;
  date: string; // ISO date YYYY-MM-DD
  weekNumber: number;
  leftHipIR: number; // degrees (ideal ~35-45)
  rightHipIR: number;
  leftShoulderIR: number; // degrees (ideal ~60-70)
  rightShoulderIR: number;
  leftSLR: number; // active straight leg raise degrees (ideal ~70-80)
  rightSLR: number;
  ribFlare: 'flared-left' | 'wide-bilateral' | 'neutral-stacked';
  flatSquatQuadPain: number; // 0-10
  heelsUpSquatQuadPain: number; // 0-10
  forearmPain: number; // 0-10
  symptoms: Record<SymptomKey, number>; // 0-10 (note: for leftAdductor, higher = more dormant/disconnected)
  notes: string;
}

export interface DailyCheckIn {
  date: string; // YYYY-MM-DD
  completedDrillIds: string[];
  symptoms: Record<SymptomKey, number>;
  squatPainNote?: string;
  forearmTrigger?: string;
  sessionMinutes: number;
}

export interface DiagnosticProfile {
  completedOnce?: boolean;
  forearmPinpointLoad: 'untested' | 'none' | 'mild' | 'sharp';
  quadPainLocation: 'untested' | 'thigh-hip' | 'tendon-kneecap' | 'deep-joint';
  neckAffectsForearm: 'untested' | 'no' | 'yes';
  nerveRedFlags: boolean; // numbness, tingling, electric zings, night throbbing, grip loss
  retestLowerResponse: 'untested' | 'improved' | 'no-change' | 'worse';
  retestUpperResponse: 'untested' | 'improved' | 'no-change' | 'worse';
}

export interface HypothesisScore {
  id: 'left-aic' | 'bilateral-ext' | 'local-tendon' | 'cervical-neural';
  title: string;
  subtitle: string;
  confidence: number; // 0-100
  status: 'primary' | 'secondary' | 'unlikely' | 'red-flag';
  evidenceFor: string[];
  evidenceAgainst: string[];
  actionPlan: string;
}

export interface DiagnosticVerdict {
  overallStatus: 'unverified' | 'confirmed' | 'mixed' | 'challenged' | 'clinical-caution';
  headline: string;
  summary: string;
  hypotheses: HypothesisScore[];
  completedChecks: number;
  totalChecks: number;
}

export interface AppState {
  currentPhase: PhaseId;
  environmentMode: EnvironmentMode;
  gymWarmupFocus: GymWarmupFocus;
  startDate: string;
  assessments: AssessmentRecord[];
  dailyLogs: Record<string, DailyCheckIn>; // keyed by YYYY-MM-DD
  diagnostic: DiagnosticProfile;
  soundEnabled: boolean;
}

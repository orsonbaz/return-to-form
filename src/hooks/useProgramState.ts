import { useEffect, useMemo, useState } from 'react';
import {
  AppState,
  AssessmentRecord,
  DailyCheckIn,
  DiagnosticProfile,
  EnvironmentMode,
  GymWarmupFocus,
  PhaseId,
  SymptomKey,
} from '../types';
import { DEFAULT_DIAGNOSTIC, evaluateDiagnostics } from '../utils/diagnostics';

const STORAGE_KEY = 'rtf_personal_biomechanics_v1';

export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const DEFAULT_SYMPTOMS: Record<SymptomKey, number> = {
  leftForearm: 8,
  leftQuad: 7,
  leftAdductor: 7,
  lowerBack: 6,
  leftTrap: 6,
};

function createInitialState(): AppState {
  const today = getTodayISO();
  return {
    currentPhase: 1,
    environmentMode: 'home',
    gymWarmupFocus: 'lower',
    startDate: today,
    soundEnabled: true,
    assessments: [
      {
        id: 'baseline-initial',
        date: today,
        weekNumber: 1,
        leftHipIR: 22,
        rightHipIR: 38,
        leftShoulderIR: 42,
        rightShoulderIR: 64,
        leftSLR: 58,
        rightSLR: 72,
        ribFlare: 'flared-left',
        flatSquatQuadPain: 7,
        heelsUpSquatQuadPain: 3,
        forearmPain: 8,
        symptoms: { ...DEFAULT_SYMPTOMS },
        notes:
          'Initial intake baseline modeled on your reported left-sided kinetic chain (left forearm inflammation, left quad squat pain, inactive left adductor, low back & left trap tightness). Run the Self-Assessment tab to enter your exact angles!',
      },
    ],
    dailyLogs: {
      [today]: {
        date: today,
        completedDrillIds: [],
        symptoms: { ...DEFAULT_SYMPTOMS },
        sessionMinutes: 0,
      },
    },
    diagnostic: { ...DEFAULT_DIAGNOSTIC },
  };
}

export interface AdaptiveCoachFlag {
  id: string;
  severity: 'high' | 'medium' | 'positive';
  title: string;
  detail: string;
  recommendedDrillId?: string;
}

export function useProgramState() {
  const [state, setState] = useState<AppState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AppState;
        if (parsed && parsed.currentPhase && parsed.dailyLogs) {
          return {
            ...parsed,
            environmentMode: parsed.environmentMode || 'home',
            gymWarmupFocus: parsed.gymWarmupFocus || 'lower',
            diagnostic: { ...DEFAULT_DIAGNOSTIC, ...(parsed.diagnostic || {}) },
          };
        }
      }
    } catch {
      // Fallback to initial state
    }
    return createInitialState();
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const today = getTodayISO();

  const latestAssessment = useMemo<AssessmentRecord | null>(() => {
    if (state.assessments.length === 0) return null;
    return state.assessments[state.assessments.length - 1];
  }, [state.assessments]);

  const todayLog = useMemo<DailyCheckIn>(() => {
    if (state.dailyLogs[today]) return state.dailyLogs[today];
    return {
      date: today,
      completedDrillIds: [],
      symptoms: latestAssessment
        ? { ...latestAssessment.symptoms }
        : { ...DEFAULT_SYMPTOMS },
      sessionMinutes: 0,
    };
  }, [state.dailyLogs, today, latestAssessment]);

  const streakDays = useMemo(() => {
    let count = 0;
    const cursor = new Date();
    for (let i = 0; i < 90; i++) {
      const y = cursor.getFullYear();
      const m = String(cursor.getMonth() + 1).padStart(2, '0');
      const d = String(cursor.getDate()).padStart(2, '0');
      const iso = `${y}-${m}-${d}`;
      const log = state.dailyLogs[iso];
      if (log && log.completedDrillIds.length > 0) {
        count++;
        cursor.setDate(cursor.getDate() - 1);
      } else if (i === 0) {
        // Allow today not finished yet; check yesterday
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    }
    return count;
  }, [state.dailyLogs]);

  const adaptiveFlags = useMemo<AdaptiveCoachFlag[]>(() => {
    const flags: AdaptiveCoachFlag[] = [];
    const currentSymptoms = todayLog.symptoms;
    const assess = latestAssessment;

    if (currentSymptoms.leftForearm >= 6) {
      flags.push({
        id: 'forearm-shield',
        severity: 'high',
        title: 'Forearm Protection Mode Active',
        detail:
          'Left forearm irritation is elevated (≥6/10). Use elbow/cushion modifications on All-Fours drills, zero-grip Zercher/contralateral holds, and run the 5-Min Forearm SOS before any upper-body or desk work.',
        recommendedDrillId: 'supine-shoulder-ir-offload',
      });
    }

    if (assess && assess.rightHipIR - assess.leftHipIR >= 10) {
      flags.push({
        id: 'hip-ir-gap',
        severity: 'high',
        title: `Left Hip IR Deficit (${assess.leftHipIR}° L vs ${assess.rightHipIR}° R)`,
        detail:
          'Your left hip lacks internal rotation compared to your right. Prioritize Right Sidelying Left Adductor Pullback daily—this is the mechanical key to unlocking pain-free squats.',
        recommendedDrillId: 'sidelying-left-adductor',
      });
    }

    if (assess && assess.rightShoulderIR - assess.leftShoulderIR >= 12) {
      flags.push({
        id: 'shoulder-ir-gap',
        severity: 'medium',
        title: `Left Shoulder IR Deficit (${assess.leftShoulderIR}° L vs ${assess.rightShoulderIR}° R)`,
        detail:
          'Restricted left glenohumeral internal rotation is forcing your left forearm flexors/extensors to stabilize your arm. Stack your ribcage first, then gently restore shoulder IR.',
        recommendedDrillId: 'supine-shoulder-ir-offload',
      });
    }

    if (assess && assess.flatSquatQuadPain - assess.heelsUpSquatQuadPain >= 2) {
      flags.push({
        id: 'wedge-confirmed',
        severity: 'positive',
        title: `Heel-Elevation Quad Relief Confirmed (−${assess.flatSquatQuadPain - assess.heelsUpSquatQuadPain} pain pts)`,
        detail:
          'Elevating your heels significantly lowers left quad pain, proving your pain is driven by anterior center-of-mass and hip IR restriction rather than structural knee damage. Train squats heels-elevated while rebuilding left adductor torque.',
        recommendedDrillId: 'wall-supported-squat-reset',
      });
    }

    if (flags.length === 0) {
      flags.push({
        id: 'balanced-progress',
        severity: 'positive',
        title: 'Left-Chain Symmetry Trending Strong',
        detail:
          'Your latest readings show steady symmetry and calm forearm/quad levels. Keep stacking breaths and progress into loaded Phase 2–3 work.',
      });
    }

    return flags;
  }, [todayLog.symptoms, latestAssessment]);

  const diagnosticVerdict = useMemo(
    () => evaluateDiagnostics(state.diagnostic, latestAssessment),
    [state.diagnostic, latestAssessment]
  );

  const setCurrentPhase = (phase: PhaseId) => {
    setState((prev) => ({ ...prev, currentPhase: phase }));
  };

  const updateDiagnostic = (patch: Partial<DiagnosticProfile>) => {
    setState((prev) => ({
      ...prev,
      diagnostic: { ...prev.diagnostic, ...patch },
    }));
  };

  const setEnvironmentMode = (environmentMode: EnvironmentMode) => {
    setState((prev) => ({ ...prev, environmentMode }));
  };

  const setGymWarmupFocus = (gymWarmupFocus: GymWarmupFocus) => {
    setState((prev) => ({ ...prev, gymWarmupFocus }));
  };

  const toggleSound = () => {
    setState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  };

  const toggleDrillComplete = (drillId: string, minutes: number) => {
    setState((prev) => {
      const existing = prev.dailyLogs[today] || {
        date: today,
        completedDrillIds: [],
        symptoms: latestAssessment
          ? { ...latestAssessment.symptoms }
          : { ...DEFAULT_SYMPTOMS },
        sessionMinutes: 0,
      };
      const already = existing.completedDrillIds.includes(drillId);
      const nextIds = already
        ? existing.completedDrillIds.filter((id) => id !== drillId)
        : [...existing.completedDrillIds, drillId];
      const nextMins = Math.max(0, existing.sessionMinutes + (already ? -minutes : minutes));

      return {
        ...prev,
        dailyLogs: {
          ...prev.dailyLogs,
          [today]: {
            ...existing,
            completedDrillIds: nextIds,
            sessionMinutes: nextMins,
          },
        },
      };
    });
  };

  const markDrillComplete = (drillId: string, minutes: number) => {
    setState((prev) => {
      const existing = prev.dailyLogs[today] || {
        date: today,
        completedDrillIds: [],
        symptoms: latestAssessment
          ? { ...latestAssessment.symptoms }
          : { ...DEFAULT_SYMPTOMS },
        sessionMinutes: 0,
      };
      if (existing.completedDrillIds.includes(drillId)) return prev;
      return {
        ...prev,
        dailyLogs: {
          ...prev.dailyLogs,
          [today]: {
            ...existing,
            completedDrillIds: [...existing.completedDrillIds, drillId],
            sessionMinutes: existing.sessionMinutes + minutes,
          },
        },
      };
    });
  };

  const updateTodaySymptoms = (
    patch: Partial<Record<SymptomKey, number>>,
    notes?: { squatPainNote?: string; forearmTrigger?: string }
  ) => {
    setState((prev) => {
      const existing = prev.dailyLogs[today] || {
        date: today,
        completedDrillIds: [],
        symptoms: latestAssessment
          ? { ...latestAssessment.symptoms }
          : { ...DEFAULT_SYMPTOMS },
        sessionMinutes: 0,
      };
      return {
        ...prev,
        dailyLogs: {
          ...prev.dailyLogs,
          [today]: {
            ...existing,
            symptoms: { ...existing.symptoms, ...patch },
            ...(notes || {}),
          },
        },
      };
    });
  };

  const addAssessment = (record: Omit<AssessmentRecord, 'id'>) => {
    const newRecord: AssessmentRecord = {
      ...record,
      id: `assess-${Date.now()}`,
    };
    setState((prev) => {
      const existingToday = prev.dailyLogs[record.date] || {
        date: record.date,
        completedDrillIds: [],
        symptoms: { ...record.symptoms },
        sessionMinutes: 0,
      };
      return {
        ...prev,
        assessments: [...prev.assessments, newRecord],
        dailyLogs: {
          ...prev.dailyLogs,
          [record.date]: {
            ...existingToday,
            symptoms: { ...record.symptoms },
          },
        },
      };
    });
  };

  const exportStateJSON = () => {
    return JSON.stringify(state, null, 2);
  };

  const importStateJSON = (raw: string): boolean => {
    try {
      const parsed = JSON.parse(raw) as AppState;
      if (parsed && parsed.currentPhase && parsed.dailyLogs && Array.isArray(parsed.assessments)) {
        setState(parsed);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const resetAllData = () => {
    setState(createInitialState());
  };

  return {
    state,
    today,
    todayLog,
    latestAssessment,
    streakDays,
    adaptiveFlags,
    diagnosticVerdict,
    setCurrentPhase,
    updateDiagnostic,
    setEnvironmentMode,
    setGymWarmupFocus,
    toggleSound,
    toggleDrillComplete,
    markDrillComplete,
    updateTodaySymptoms,
    addAssessment,
    exportStateJSON,
    importStateJSON,
    resetAllData,
  };
}

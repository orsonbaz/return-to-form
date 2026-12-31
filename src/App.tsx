import React, { useState } from 'react';
import { useProgramState } from './hooks/useProgramState';
import { DashboardView } from './components/DashboardView';
import { KineticChainMap } from './components/KineticChainMap';
import { ProgramView } from './components/ProgramView';
import { AssessmentView } from './components/AssessmentView';
import { DiagnosticLayer } from './components/DiagnosticLayer';
import { GuidedSessionModal } from './components/GuidedSessionModal';
import { Drill } from './types';
import {
  Activity,
  ClipboardCheck,
  Compass,
  FlaskConical,
  Layers,
  Volume2,
  VolumeX,
} from 'lucide-react';

type TabId = 'diagnostic' | 'dashboard' | 'map' | 'program' | 'assessment';

export function App() {
  const {
    state,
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
  } = useProgramState();

  const showDiagnosticTab = !state.diagnostic.completedOnce;
  const [activeTab, setActiveTab] = useState<TabId>(
    showDiagnosticTab ? 'diagnostic' : 'dashboard'
  );
  const [guidedSession, setGuidedSession] = useState<{
    title: string;
    drills: Drill[];
  } | null>(null);

  const openSingleDrill = (drill: Drill) => {
    setGuidedSession({ title: `Phase ${drill.phase} · ${drill.category}`, drills: [drill] });
  };

  const openPlaylist = (title: string, drills: Drill[]) => {
    if (drills.length === 0) return;
    setGuidedSession({ title, drills });
  };

  const handleCompleteDiagnostic = () => {
    updateDiagnostic({ completedOnce: true });
    setActiveTab('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReopenDiagnostic = () => {
    setActiveTab('diagnostic');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: { id: TabId; label: string; mobileLabel: string; icon: React.ReactNode }[] = [
    ...(showDiagnosticTab || activeTab === 'diagnostic'
      ? [
          {
            id: 'diagnostic' as const,
            label: 'Diagnostic',
            mobileLabel: 'Screen',
            icon: <FlaskConical className="h-4 w-4" />,
          },
        ]
      : []),
    { id: 'dashboard', label: 'Today', mobileLabel: 'Today', icon: <Activity className="h-4 w-4" /> },
    { id: 'map', label: 'Left-Chain Map', mobileLabel: 'Chain', icon: <Compass className="h-4 w-4" /> },
    { id: 'program', label: '12-Week Program', mobileLabel: 'Program', icon: <Layers className="h-4 w-4" /> },
    { id: 'assessment', label: 'Self-Assessment', mobileLabel: 'Assess', icon: <ClipboardCheck className="h-4 w-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#0B0E11] text-[#ECEAE4] flex flex-col">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B0E11]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          {/* Brand */}
          <button
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 text-black font-serif text-lg font-bold shadow-lg shadow-emerald-500/15">
              R
            </div>
            <div>
              <div className="font-serif text-base font-semibold leading-tight text-white group-hover:text-emerald-200 transition-colors">
                Return to Form
              </div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                Left-Chain Biomechanics OS
              </div>
            </div>
          </button>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden lg:flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-1">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`whitespace-nowrap inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/35'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04]'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline-flex whitespace-nowrap items-center rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-[11px] text-zinc-300">
              Phase {state.currentPhase} / 3
            </span>
            <button
              onClick={toggleSound}
              title={state.soundEnabled ? 'Breathing audio cues ON' : 'Breathing audio cues OFF'}
              className="rounded-lg border border-white/10 bg-white/5 p-2 text-zinc-300 hover:bg-white/10"
            >
              {state.soundEnabled ? (
                <Volume2 className="h-4 w-4 text-emerald-300" />
              ) : (
                <VolumeX className="h-4 w-4 text-zinc-500" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Nav Bar */}
        <div
          className={`grid ${
            navItems.length === 5 ? 'grid-cols-5' : 'grid-cols-4'
          } lg:hidden border-t border-white/8 px-2 py-1.5 gap-1`}
        >
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 rounded-lg px-2 py-2 text-[11px] font-semibold transition-all ${
                  active
                    ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/35'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {item.icon}
                <span className="sm:hidden">{item.mobileLabel}</span>
                <span className="hidden sm:inline whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {activeTab === 'diagnostic' && (
          <DiagnosticLayer
            diagnostic={state.diagnostic}
            verdict={diagnosticVerdict}
            onUpdateDiagnostic={updateDiagnostic}
            onStartTestDrill={openSingleDrill}
            onFinishToToday={handleCompleteDiagnostic}
          />
        )}

        {activeTab === 'dashboard' && (
          <DashboardView
            currentPhase={state.currentPhase}
            environmentMode={state.environmentMode}
            gymWarmupFocus={state.gymWarmupFocus}
            todayLog={todayLog}
            dailyLogs={state.dailyLogs}
            assessments={state.assessments}
            streakDays={streakDays}
            adaptiveFlags={adaptiveFlags}
            onSetEnvironmentMode={setEnvironmentMode}
            onSetGymWarmupFocus={setGymWarmupFocus}
            onToggleDrillComplete={toggleDrillComplete}
            onUpdateTodaySymptoms={updateTodaySymptoms}
            onStartGuidedSingle={openSingleDrill}
            onStartGuidedPlaylist={openPlaylist}
            onNavigateTab={setActiveTab}
            onExportJSON={exportStateJSON}
            onImportJSON={importStateJSON}
          />
        )}

        {activeTab === 'map' && (
          <KineticChainMap
            currentSymptoms={todayLog.symptoms}
            onSelectDrill={openSingleDrill}
          />
        )}

        {activeTab === 'program' && (
          <ProgramView
            activePhase={state.currentPhase}
            environmentMode={state.environmentMode}
            completedTodayIds={todayLog.completedDrillIds}
            onSetActivePhase={setCurrentPhase}
            onSetEnvironmentMode={setEnvironmentMode}
            onToggleDrillComplete={toggleDrillComplete}
            onStartGuidedSingle={openSingleDrill}
            onStartGuidedPlaylist={openPlaylist}
          />
        )}

        {activeTab === 'assessment' && (
          <AssessmentView
            assessments={state.assessments}
            latestAssessment={latestAssessment}
            diagnosticVerdict={diagnosticVerdict}
            onSaveAssessment={addAssessment}
            onOpenDiagnostic={handleReopenDiagnostic}
          />
        )}
      </main>

      {/* Guided Session Overlay Modal */}
      {guidedSession && (
        <GuidedSessionModal
          title={guidedSession.title}
          drills={guidedSession.drills}
          environmentMode={state.environmentMode}
          soundEnabled={state.soundEnabled}
          onToggleSound={toggleSound}
          onCompleteDrill={markDrillComplete}
          onClose={() => setGuidedSession(null)}
        />
      )}
    </div>
  );
}

export default App;

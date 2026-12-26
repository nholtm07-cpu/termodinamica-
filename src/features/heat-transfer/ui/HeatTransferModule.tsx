import React, { useEffect, useMemo, useState } from 'react';
import { BookMarked, BookOpen, ClipboardCheck, Flame } from 'lucide-react';
import { clonePresetInputs } from '../data/book-presets';
import type { HeatExchangerFlowMode } from '../domain/cases/C05';
import type { HeatCaseId, LearningMode, Parameter } from '../domain/models';
import { evaluateHeatCase } from '../domain/solver';
import { HEAT_LESSONS } from '../content/lessons';
import { ExamWorkshop } from './ExamWorkshop';
import { HeatCoursePage } from './HeatCoursePage';
import { HeatLabPage } from './HeatLabPage';
import { HeatReferencePage } from './HeatReferencePage';

export type HeatSubTab = 'course' | 'workshop' | 'labs' | 'reference';

export interface HeatLocalProgress {
  completedLessons: string[];
  solvedCases: string[];
  lastLessonId: string;
}

const HT_STORAGE_KEY = 'fluidotermo.heatTransfer.progress.v1';

export function loadHTProgress(): HeatLocalProgress {
  try {
    const raw = window.localStorage.getItem(HT_STORAGE_KEY);
    if (!raw) return { completedLessons: [], solvedCases: [], lastLessonId: 'HT-00' };
    const parsed = JSON.parse(raw) as Partial<HeatLocalProgress>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      solvedCases: Array.isArray(parsed.solvedCases) ? parsed.solvedCases : [],
      lastLessonId: typeof parsed.lastLessonId === 'string' ? parsed.lastLessonId : 'HT-00',
    };
  } catch {
    return { completedLessons: [], solvedCases: [], lastLessonId: 'HT-00' };
  }
}

interface HeatTransferModuleProps {
  initialSubTab?: HeatSubTab;
  onChangeSubTab?: (tab: HeatSubTab) => void;
  controlledCaseId?: HeatCaseId;
  onChangeCaseId?: (cid: HeatCaseId) => void;
  controlledProgress?: HeatLocalProgress;
  onSelectLesson?: (id: string) => void;
  onToggleLessonComplete?: (id: string) => void;
  onMarkCaseSolved?: (cid: HeatCaseId) => void;
}

export const HeatTransferModule: React.FC<HeatTransferModuleProps> = ({
  initialSubTab = 'workshop',
  onChangeSubTab,
  controlledCaseId,
  onChangeCaseId,
  controlledProgress,
  onSelectLesson,
  onToggleLessonComplete,
  onMarkCaseSolved,
}) => {
  const [subTab, setSubTab] = useState<HeatSubTab>(initialSubTab);
  const [internalCaseId, setInternalCaseId] = useState<HeatCaseId>(controlledCaseId ?? 'TC-C01');
  const [mode, setMode] = useState<LearningMode>('guiado');
  const [flowMode, setFlowMode] = useState<HeatExchangerFlowMode>('counterflow');
  const [playbackTimeSec, setPlaybackTimeSec] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const [inputsByCase, setInputsByCase] = useState<Record<HeatCaseId, Record<string, Parameter>>>(() => ({
    'TC-C01': clonePresetInputs('TC-C01'),
    'TC-C02': clonePresetInputs('TC-C02'),
    'TC-C03': clonePresetInputs('TC-C03'),
    'TC-C04': clonePresetInputs('TC-C04'),
    'TC-C05': clonePresetInputs('TC-C05'),
  }));

  const [internalProgress, setInternalProgress] = useState<HeatLocalProgress>(() => loadHTProgress());

  const activeCaseId = controlledCaseId ?? internalCaseId;
  const progress = controlledProgress ?? internalProgress;

  useEffect(() => {
    if (controlledProgress) return;
    try {
      window.localStorage.setItem(HT_STORAGE_KEY, JSON.stringify(internalProgress));
    } catch {
      // Ignorar cuota en navegador privado
    }
  }, [internalProgress, controlledProgress]);

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  useEffect(() => {
    if (controlledCaseId) {
      setIsPlaying(false);
      setInternalCaseId(controlledCaseId);
    }
  }, [controlledCaseId]);

  const selectSubTab = (next: HeatSubTab) => {
    setSubTab(next);
    onChangeSubTab?.(next);
  };

  const handleSelectCase = (cid: HeatCaseId) => {
    setIsPlaying(false);
    setInternalCaseId(cid);
    onChangeCaseId?.(cid);
  };

  const handleSelectLesson = (id: string) => {
    if (onSelectLesson) {
      onSelectLesson(id);
    } else {
      setInternalProgress((p) => ({ ...p, lastLessonId: id }));
    }
  };

  const handleToggleLessonComplete = (id: string) => {
    if (onToggleLessonComplete) {
      onToggleLessonComplete(id);
    } else {
      setInternalProgress((p) => ({
        ...p,
        completedLessons: p.completedLessons.includes(id)
          ? p.completedLessons.filter((l) => l !== id)
          : [...p.completedLessons, id],
      }));
    }
  };

  const handleMarkCaseSolved = (cid: HeatCaseId) => {
    if (onMarkCaseSolved) {
      onMarkCaseSolved(cid);
    } else {
      setInternalProgress((p) =>
        p.solvedCases.includes(cid) ? p : { ...p, solvedCases: [...p.solvedCases, cid] }
      );
    }
  };

  const activeInputs = inputsByCase[activeCaseId];
  const evaluation = useMemo(
    () =>
      evaluateHeatCase(activeCaseId, activeInputs, {
        playbackTimeSec,
        flowMode,
      }),
    [activeCaseId, activeInputs, playbackTimeSec, flowMode]
  );

  const handleChangeParam = (id: string, value: number) => {
    setInputsByCase((prev) => ({
      ...prev,
      [activeCaseId]: {
        ...prev[activeCaseId],
        [id]: {
          ...prev[activeCaseId][id],
          value,
          source: 'student_modified',
        },
      },
    }));
  };

  const handleRestoreBook = () => {
    setIsPlaying(false);
    setPlaybackTimeSec(0);
    if (activeCaseId === 'TC-C05') setFlowMode('counterflow');
    setInputsByCase((prev) => ({
      ...prev,
      [activeCaseId]: clonePresetInputs(activeCaseId),
    }));
  };

  const navButtons: Array<{
    id: HeatSubTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'course', label: 'Lecciones (9)', icon: BookOpen },
    { id: 'labs', label: 'Simuladores (5)', icon: Flame },
    { id: 'reference', label: 'Tablas y Formulario SI', icon: BookMarked },
    { id: 'workshop', label: 'Casos tipo certamen (5)', icon: ClipboardCheck },
  ];

  return (
    <div className="space-y-6">
      {/* Barra compacta de cambio rápido dentro de Transferencia de Calor */}
      <div className="ft-panel p-3 flex flex-wrap items-center justify-between gap-3">
        <nav
          aria-label="Categorías de Transferencia de Calor"
          className="flex flex-wrap items-center gap-1.5"
        >
          {navButtons.map((b) => {
            const Icon = b.icon;
            const active = subTab === b.id;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => selectSubTab(b.id)}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#38BDF8] text-[#06101C] border-[#38BDF8]'
                    : 'bg-[#0D121A] text-[#D4DCE7] border-white/[0.12] hover:border-[#38BDF8]/60 hover:text-[#F4F6FA]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                {b.label}
              </button>
            );
          })}
        </nav>

        <div className="text-xs font-mono-num text-[#A8B3C5] px-2">
          Progreso Calor:{' '}
          <strong className="text-[#F4F6FA]">
            {progress.completedLessons.length}/{HEAT_LESSONS.length}
          </strong>{' '}
          lecciones · <strong className="text-[#34D399]">{progress.solvedCases.length}/5</strong> casos
        </div>
      </div>

      {subTab === 'course' && (
        <HeatCoursePage
          selectedLessonId={progress.lastLessonId}
          onSelectLesson={handleSelectLesson}
          completedLessons={progress.completedLessons}
          onToggleComplete={handleToggleLessonComplete}
          onOpenCaseInWorkshop={(cid) => {
            handleSelectCase(cid);
            selectSubTab('workshop');
          }}
        />
      )}

      {subTab === 'workshop' && (
        <ExamWorkshop
          activeCaseId={activeCaseId}
          onSelectCase={handleSelectCase}
          mode={mode}
          onChangeMode={setMode}
          inputs={activeInputs}
          evaluation={evaluation}
          flowMode={flowMode}
          onChangeFlowMode={setFlowMode}
          onChangeParam={handleChangeParam}
          onRestoreBook={handleRestoreBook}
          onOpenLabForCase={(cid) => {
            handleSelectCase(cid);
            selectSubTab('labs');
          }}
          onMarkCaseSolved={handleMarkCaseSolved}
          solvedCases={progress.solvedCases}
        />
      )}

      {subTab === 'labs' && (
        <HeatLabPage
          activeCaseId={activeCaseId}
          onSelectCase={handleSelectCase}
          inputs={activeInputs}
          evaluation={evaluation}
          flowMode={flowMode}
          onChangeFlowMode={setFlowMode}
          playbackTimeSec={playbackTimeSec}
          isPlaying={isPlaying}
          onTogglePlay={() => setIsPlaying((p) => !p)}
          onResetPlayback={() => {
            setIsPlaying(false);
            setPlaybackTimeSec(0);
          }}
          onScrubTime={setPlaybackTimeSec}
          onChangeParam={handleChangeParam}
          onRestoreBook={handleRestoreBook}
        />
      )}

      {subTab === 'reference' && (
        <HeatReferencePage
          completedLessonsCount={progress.completedLessons.length}
          totalLessonsCount={HEAT_LESSONS.length}
          solvedCasesCount={progress.solvedCases.length}
        />
      )}
    </div>
  );
};

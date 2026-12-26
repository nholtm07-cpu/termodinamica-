/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import { CourseLandingPage } from './components/CourseLandingPage';
import { HomeDashboard } from './components/HomeDashboard';
import { InternalViewShell } from './components/InternalViewShell';
import { SearchModal } from './components/SearchModal';
import { SyllabusDrawer } from './components/SyllabusDrawer';
import { TopBar, type NavSectionId } from './components/TopBar';
import { EXERCISE_BANK, type ExerciseItem } from './content/mec110/exercises';
import { LESSONS } from './content/mec110/lessons';
import type { DepthLevel, LocalProgressSnapshot } from './core/contracts';
import {
  ALL_CATALOG_ITEMS,
  COURSE_ROUTE_MAP,
  INVENTORY_TOTALS,
  getAdjacentCatalogItems,
  getCourseIdFromRoute,
  resolveActiveCatalogItem,
  type ActiveTab,
  type CatalogItem,
  type CategoryId,
  type CourseId,
} from './data/site-content';
import type { HeatCaseId } from './features/heat-transfer/domain/models';
import {
  HeatTransferModule,
  loadHTProgress,
  type HeatLocalProgress,
  type HeatSubTab,
} from './features/heat-transfer/ui/HeatTransferModule';
import { Mec120View } from './features/mec120/Mec120View';
import { CertamenView } from './features/thermo/exercises/CertamenView';
import { CatedraView } from './features/thermo/lessons/CatedraView';
import { BraytonSimulator } from './features/thermo/simulators/BraytonSimulator';
import { CarnotRefrigSimulator } from './features/thermo/simulators/CarnotRefrigSimulator';
import { MolecularSimulator } from './features/thermo/simulators/MolecularSimulator';
import { RankineSimulator } from './features/thermo/simulators/RankineSimulator';
import { SteamTablesAndTools } from './features/thermo/tools/SteamTablesAndTools';

export type { ActiveTab };

const STORAGE_KEY = 'fluidotermo.mec110.progress.v1';
const HT_STORAGE_KEY = 'fluidotermo.heatTransfer.progress.v1';
const EXTRA_DONE_KEY = 'fluidotermo.completed.uids.v1';
const LAST_VISITED_KEY = 'fluidotermo.lastVisited.uid.v1';

const DEFAULT_PROGRESS: LocalProgressSnapshot = {
  completedLessons: [],
  solvedExercises: {},
  errorNotebook: [],
  preferredDepth: 'desde-cero',
  lastLessonId: 'T00.01',
};

function loadProgress(): LocalProgressSnapshot {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<LocalProgressSnapshot>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      solvedExercises: parsed.solvedExercises ?? {},
      errorNotebook: Array.isArray(parsed.errorNotebook) ? parsed.errorNotebook : [],
      preferredDepth: parsed.preferredDepth ?? 'desde-cero',
      lastLessonId: parsed.lastLessonId ?? 'T00.01',
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function loadStringArray(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function loadLastVisitedUid(): string | null {
  try {
    return window.localStorage.getItem(LAST_VISITED_KEY);
  } catch {
    return null;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [courseLandingCategory, setCourseLandingCategory] = useState<CategoryId | undefined>(
    undefined
  );
  const [mec110ExerciseId, setMec110ExerciseId] = useState<string>(EXERCISE_BANK[0].id);
  const [heatCaseId, setHeatCaseId] = useState<HeatCaseId>('TC-C01');

  const [progress, setProgress] = useState<LocalProgressSnapshot>(() => loadProgress());
  const [heatProgress, setHeatProgress] = useState<HeatLocalProgress>(() => loadHTProgress());
  const [extraCompletedUids, setExtraCompletedUids] = useState<string[]>(() =>
    loadStringArray(EXTRA_DONE_KEY)
  );
  const [lastVisitedUid, setLastVisitedUid] = useState<string | null>(() => loadLastVisitedUid());

  const [galleryTab, setGalleryTab] = useState<CategoryId>('simulators');
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [syllabusDrawerOpen, setSyllabusDrawerOpen] = useState(false);

  // Atajo global Ctrl+K / Cmd+K para buscador Spotlight
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Persistencia local sincronizada
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignorar cuota excedida
    }
  }, [progress]);

  useEffect(() => {
    try {
      window.localStorage.setItem(HT_STORAGE_KEY, JSON.stringify(heatProgress));
    } catch {
      // Ignorar cuota excedida
    }
  }, [heatProgress]);

  useEffect(() => {
    try {
      window.localStorage.setItem(EXTRA_DONE_KEY, JSON.stringify(extraCompletedUids));
    } catch {
      // Ignorar cuota excedida
    }
  }, [extraCompletedUids]);

  useEffect(() => {
    if (!lastVisitedUid) return;
    try {
      window.localStorage.setItem(LAST_VISITED_KEY, lastVisitedUid);
    } catch {
      // Ignorar cuota excedida
    }
  }, [lastVisitedUid]);

  const activeCourseLanding = getCourseIdFromRoute(activeTab);

  const activeItem = useMemo(
    () =>
      resolveActiveCatalogItem({
        activeTab,
        mec110LessonId: progress.lastLessonId || LESSONS[0].id,
        mec110ExerciseId,
        heatLessonId: heatProgress.lastLessonId || 'HT-00',
        heatCaseId,
      }),
    [activeTab, progress.lastLessonId, mec110ExerciseId, heatProgress.lastLessonId, heatCaseId]
  );

  const adjacent = useMemo(
    () => (activeItem ? getAdjacentCatalogItems(activeItem.uid) : { prev: null, next: null }),
    [activeItem]
  );

  // Reinicio inmediato de desplazamiento en cada cambio de vista o recurso
  const viewKey = activeItem ? activeItem.uid : activeTab;
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.scrollTop = 0;
  }, [viewKey]);

  // Conjunto unificado de recursos completados
  const completedUids = useMemo(() => {
    const set = new Set<string>(extraCompletedUids);
    for (const id of progress.completedLessons) {
      set.add(`mec110:lesson:${id}`);
    }
    for (const [exId, entry] of Object.entries(progress.solvedExercises)) {
      if (entry.correct) set.add(`mec110:exam:${exId}`);
    }
    for (const id of heatProgress.completedLessons) {
      set.add(`heat:lesson:${id}`);
    }
    for (const cid of heatProgress.solvedCases) {
      set.add(`heat:exam:${cid}`);
    }
    return set;
  }, [progress, heatProgress, extraCompletedUids]);

  const lastVisitedItem = useMemo(
    () => ALL_CATALOG_ITEMS.find((i) => i.uid === lastVisitedUid) ?? null,
    [lastVisitedUid]
  );

  const activeNavSection: NavSectionId = useMemo(() => {
    if (activeTab === 'home') return 'home';
    if (activeCourseLanding) return activeCourseLanding;
    if (activeItem?.category === 'simulators') return 'simulators';
    if (activeItem?.category === 'exams') return 'exams';
    if (activeItem) return activeItem.courseId;
    return 'home';
  }, [activeTab, activeCourseLanding, activeItem]);

  const navigateToItem = (item: CatalogItem) => {
    setLastVisitedUid(item.uid);
    if (item.tab === 'catedra' && item.entityId) {
      setProgress((prev) => ({ ...prev, lastLessonId: item.entityId! }));
    } else if (item.tab === 'certamen' && item.entityId) {
      setMec110ExerciseId(item.entityId);
    } else if (item.tab === 'heat-course' && item.entityId) {
      setHeatProgress((prev) => ({ ...prev, lastLessonId: item.entityId! }));
    } else if ((item.tab === 'heat-labs' || item.tab === 'heat-workshop') && item.entityId) {
      setHeatCaseId(item.entityId as HeatCaseId);
    }
    setActiveTab(item.tab);
    setSyllabusDrawerOpen(false);
    setSearchModalOpen(false);
  };

  const goHome = () => {
    setActiveTab('home');
    setSyllabusDrawerOpen(false);
  };

  const openCourseLanding = (courseId: CourseId, category?: CategoryId) => {
    setCourseLandingCategory(category);
    setActiveTab(COURSE_ROUTE_MAP[courseId]);
    setSyllabusDrawerOpen(false);
  };

  const openHomeGallerySection = (category: CategoryId) => {
    setGalleryTab(category);
    setActiveTab('home');
    setSyllabusDrawerOpen(false);
    window.requestAnimationFrame(() => {
      const target = document.getElementById('herramientas');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const toggleMec110LessonComplete = (id: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(id);
      return {
        ...prev,
        completedLessons: exists
          ? prev.completedLessons.filter((l) => l !== id)
          : [...prev.completedLessons, id],
      };
    });
  };

  const toggleHeatLessonComplete = (id: string) => {
    setHeatProgress((prev) => ({
      ...prev,
      completedLessons: prev.completedLessons.includes(id)
        ? prev.completedLessons.filter((l) => l !== id)
        : [...prev.completedLessons, id],
    }));
  };

  const markHeatCaseSolved = (cid: HeatCaseId) => {
    setHeatProgress((prev) =>
      prev.solvedCases.includes(cid) ? prev : { ...prev, solvedCases: [...prev.solvedCases, cid] }
    );
  };

  const toggleCatalogItemComplete = (item: CatalogItem) => {
    if (item.courseId === 'mec110' && item.category === 'lessons' && item.entityId) {
      toggleMec110LessonComplete(item.entityId);
      return;
    }
    if (item.courseId === 'heat' && item.category === 'lessons' && item.entityId) {
      toggleHeatLessonComplete(item.entityId);
      return;
    }
    if (item.courseId === 'heat' && item.category === 'exams' && item.entityId) {
      const cid = item.entityId;
      setHeatProgress((prev) => ({
        ...prev,
        solvedCases: prev.solvedCases.includes(cid)
          ? prev.solvedCases.filter((c) => c !== cid)
          : [...prev.solvedCases, cid],
      }));
      return;
    }
    if (item.courseId === 'mec110' && item.category === 'exams' && item.entityId) {
      const ex = EXERCISE_BANK.find((e) => e.id === item.entityId);
      if (ex) {
        setProgress((prev) => {
          const alreadyCorrect = Boolean(prev.solvedExercises[ex.id]?.correct);
          return {
            ...prev,
            solvedExercises: {
              ...prev.solvedExercises,
              [ex.id]: {
                attempts: prev.solvedExercises[ex.id]?.attempts ?? 1,
                correct: !alreadyCorrect,
                competencies: ex.competencies,
                lastUpdatedIso: new Date().toISOString(),
              },
            },
          };
        });
        return;
      }
    }
    setExtraCompletedUids((prev) =>
      prev.includes(item.uid) ? prev.filter((u) => u !== item.uid) : [...prev, item.uid]
    );
  };

  const recordExerciseAttempt = (
    ex: ExerciseItem,
    correct: boolean,
    mistakeDetail?: { type: string; detail: string }
  ) => {
    setProgress((prev) => {
      const prevEntry = prev.solvedExercises[ex.id];
      const nextNotebook =
        !correct && mistakeDetail
          ? [
              {
                id: `${ex.id}-${Date.now()}`,
                exerciseId: ex.id,
                mistakeType: mistakeDetail.type,
                detail: mistakeDetail.detail,
                timestampIso: new Date().toISOString(),
              },
              ...prev.errorNotebook,
            ].slice(0, 30)
          : prev.errorNotebook;

      return {
        ...prev,
        solvedExercises: {
          ...prev.solvedExercises,
          [ex.id]: {
            attempts: (prevEntry?.attempts ?? 0) + 1,
            correct: Boolean(prevEntry?.correct || correct),
            competencies: ex.competencies,
            lastUpdatedIso: new Date().toISOString(),
          },
        },
        errorNotebook: nextNotebook,
      };
    });
  };

  const openMec110Tab = (
    tab: 'sim-boltzmann' | 'sim-carnot' | 'sim-brayton' | 'sim-rankine' | 'tools'
  ) => {
    const match = ALL_CATALOG_ITEMS.find((i) => i.tab === tab);
    if (match) navigateToItem(match);
    else setActiveTab(tab);
  };

  const handleHeatSubTabChange = (nextSubTab: HeatSubTab) => {
    const tabMap: Record<HeatSubTab, ActiveTab> = {
      course: 'heat-course',
      workshop: 'heat-workshop',
      labs: 'heat-labs',
      reference: 'heat-reference',
    };
    const nextTab = tabMap[nextSubTab];
    setActiveTab(nextTab);
    const resolved = resolveActiveCatalogItem({
      activeTab: nextTab,
      mec110LessonId: progress.lastLessonId || LESSONS[0].id,
      mec110ExerciseId,
      heatLessonId: heatProgress.lastLessonId || 'HT-00',
      heatCaseId,
    });
    if (resolved) setLastVisitedUid(resolved.uid);
  };

  const currentHeatSubTab: HeatSubTab | null =
    activeTab === 'heat-course'
      ? 'course'
      : activeTab === 'heat-workshop'
        ? 'workshop'
        : activeTab === 'heat-labs'
          ? 'labs'
          : activeTab === 'heat-reference'
            ? 'reference'
            : null;

  return (
    <div className="min-h-screen bg-[#070A10] text-[#F5F7FB] flex flex-col">
      {/* 1. Navbar superior sticky con glassmorphism (100 % ancho web, sin sidebar fijo) */}
      <TopBar
        activeNav={activeNavSection}
        completedCount={completedUids.size}
        onGoHome={goHome}
        onOpenCourse={(cid) => openCourseLanding(cid)}
        onOpenGallerySection={openHomeGallerySection}
        onOpenSearch={() => setSearchModalOpen(true)}
      />

      {/* Buscador rápido Spotlight modal (Ctrl+K / Cmd+K) */}
      <SearchModal
        open={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        completedUids={completedUids}
        onSelectItem={navigateToItem}
      />

      {/* Panel deslizable opcional «Temario» solo dentro de vistas internas */}
      {activeItem && (
        <SyllabusDrawer
          open={syllabusDrawerOpen}
          onClose={() => setSyllabusDrawerOpen(false)}
          activeItem={activeItem}
          completedUids={completedUids}
          onSelectItem={navigateToItem}
          onOpenCourseLanding={(cid) => openCourseLanding(cid)}
        />
      )}

      {/* Contenido principal al 100 % del ancho */}
      <main className="flex-1 w-full">
        {activeTab === 'home' && (
          <HomeDashboard
            completedUids={completedUids}
            lastVisitedItem={lastVisitedItem}
            galleryTab={galleryTab}
            onChangeGalleryTab={setGalleryTab}
            onSelectItem={navigateToItem}
            onOpenCourse={(cid) => openCourseLanding(cid)}
            onOpenCourseCategory={(cid, cat) => openCourseLanding(cid, cat)}
            onStartThermo={() => openCourseLanding('mec110', 'lessons')}
            onJumpToSimulators={() => openHomeGallerySection('simulators')}
          />
        )}

        {activeCourseLanding && (
          <CourseLandingPage
            courseId={activeCourseLanding}
            initialCategory={courseLandingCategory}
            completedUids={completedUids}
            onGoHome={goHome}
            onSelectItem={navigateToItem}
          />
        )}

        {activeItem && (
          <InternalViewShell
            item={activeItem}
            isCompleted={completedUids.has(activeItem.uid)}
            onToggleComplete={() => toggleCatalogItemComplete(activeItem)}
            prevItem={adjacent.prev}
            nextItem={adjacent.next}
            onNavigateItem={navigateToItem}
            onGoHome={goHome}
            onOpenCourseLanding={(cid) => openCourseLanding(cid)}
            onOpenSyllabusDrawer={() => setSyllabusDrawerOpen(true)}
          >
            {activeTab === 'mec120' && <Mec120View />}

            {activeTab === 'catedra' && (
              <CatedraView
                selectedLessonId={progress.lastLessonId}
                onSelectLesson={(id) => {
                  setProgress((prev) => ({ ...prev, lastLessonId: id }));
                  setLastVisitedUid(`mec110:lesson:${id}`);
                }}
                depthLevel={progress.preferredDepth}
                onChangeDepthLevel={(lvl: DepthLevel) =>
                  setProgress((prev) => ({ ...prev, preferredDepth: lvl }))
                }
                completedLessons={progress.completedLessons}
                onToggleLessonComplete={toggleMec110LessonComplete}
                onOpenSimulatorTab={openMec110Tab}
              />
            )}

            {activeTab === 'sim-boltzmann' && <MolecularSimulator />}
            {activeTab === 'sim-carnot' && <CarnotRefrigSimulator />}
            {activeTab === 'sim-brayton' && <BraytonSimulator />}
            {activeTab === 'sim-rankine' && <RankineSimulator />}
            {activeTab === 'tools' && <SteamTablesAndTools />}

            {activeTab === 'certamen' && (
              <CertamenView
                progress={progress}
                selectedExerciseId={mec110ExerciseId}
                onSelectExercise={(id) => {
                  setMec110ExerciseId(id);
                  setLastVisitedUid(`mec110:exam:${id}`);
                }}
                onRecordAttempt={recordExerciseAttempt}
                onClearNotebook={() =>
                  setProgress((prev) => ({ ...prev, errorNotebook: [] }))
                }
                onOpenSimulatorTab={openMec110Tab}
              />
            )}

            {currentHeatSubTab && (
              <HeatTransferModule
                initialSubTab={currentHeatSubTab}
                onChangeSubTab={handleHeatSubTabChange}
                controlledCaseId={heatCaseId}
                onChangeCaseId={(cid) => {
                  setHeatCaseId(cid);
                  if (currentHeatSubTab === 'labs') setLastVisitedUid(`heat:sim:${cid}`);
                  else if (currentHeatSubTab === 'workshop') setLastVisitedUid(`heat:exam:${cid}`);
                }}
                controlledProgress={heatProgress}
                onSelectLesson={(id) => {
                  setHeatProgress((prev) => ({ ...prev, lastLessonId: id }));
                  setLastVisitedUid(`heat:lesson:${id}`);
                }}
                onToggleLessonComplete={toggleHeatLessonComplete}
                onMarkCaseSolved={markHeatCaseSolved}
              />
            )}
          </InternalViewShell>
        )}
      </main>

      {/* Pie sobrio de página web */}
      <footer className="border-t border-white/[0.08] bg-[#06090F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[#9BA8BC]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display font-bold text-[#F5F7FB]">FluidoTermo Lab</span>
            <span aria-hidden="true">·</span>
            <span>
              {INVENTORY_TOTALS.total} recursos verificados en SI / IAPWS-IF97
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={goHome}
              className="hover:text-[#F5F7FB] transition-colors cursor-pointer"
            >
              Inicio
            </button>
            <button
              type="button"
              onClick={() => openCourseLanding('mec110')}
              className="hover:text-[#F5F7FB] transition-colors cursor-pointer"
            >
              Termodinámica
            </button>
            <button
              type="button"
              onClick={() => openCourseLanding('mec120')}
              className="hover:text-[#F5F7FB] transition-colors cursor-pointer"
            >
              Fluidos
            </button>
            <button
              type="button"
              onClick={() => openCourseLanding('heat')}
              className="hover:text-[#F5F7FB] transition-colors cursor-pointer"
            >
              Calor
            </button>
            <button
              type="button"
              onClick={() => setSearchModalOpen(true)}
              className="hover:text-[#38BDF8] transition-colors cursor-pointer"
            >
              Buscar (⌘K)
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

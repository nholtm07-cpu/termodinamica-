import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Circle,
  List,
} from 'lucide-react';
import { COURSE_ACCENT, type CatalogItem, type CourseId } from '../data/site-content';

interface InternalViewShellProps {
  item: CatalogItem;
  isCompleted: boolean;
  onToggleComplete: () => void;
  prevItem: CatalogItem | null;
  nextItem: CatalogItem | null;
  onNavigateItem: (item: CatalogItem) => void;
  onGoHome: () => void;
  onOpenCourseLanding: (courseId: CourseId) => void;
  onOpenSyllabusDrawer: () => void;
  children: React.ReactNode;
}

export const InternalViewShell: React.FC<InternalViewShellProps> = ({
  item,
  isCompleted,
  onToggleComplete,
  prevItem,
  nextItem,
  onNavigateItem,
  onGoHome,
  onOpenCourseLanding,
  onOpenSyllabusDrawer,
  children,
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const accent = COURSE_ACCENT[item.courseId];
  const isEditorialLesson = item.category === 'lessons';

  useEffect(() => {
    const updateProgress = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
      setScrollProgress(ratio);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [item.uid]);

  return (
    <div className="relative">
      {/* Barra fina de progreso de lectura fija bajo la navbar */}
      <div
        aria-hidden="true"
        className="fixed top-16 left-0 right-0 z-30 h-[2px] bg-white/[0.04] pointer-events-none"
      >
        <div
          className={`h-full ${accent.bar} transition-[width] duration-100 ease-out`}
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Barra contextual superior limpia (← Volver al ramo + migas de pan + ☰ Ver temario) */}
      <div className="border-b border-white/[0.08] bg-[#0B1018]/70">
        <div
          className={`${
            isEditorialLesson ? 'max-w-4xl' : 'max-w-7xl'
          } mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3`}
        >
          <div className="flex flex-wrap items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => onOpenCourseLanding(item.courseId)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/[0.12] bg-[#101622] hover:border-[#38BDF8]/60 text-xs sm:text-sm font-semibold text-[#F5F7FB] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
              <span>Volver al ramo</span>
            </button>

            <nav aria-label="Migas de pan" className="hidden md:flex items-center gap-1.5 text-xs text-[#9BA8BC] min-w-0">
              <button
                type="button"
                onClick={onGoHome}
                className="hover:text-[#F5F7FB] transition-colors cursor-pointer shrink-0"
              >
                Inicio
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-[#4B5970] shrink-0" aria-hidden="true" />
              <button
                type="button"
                onClick={() => onOpenCourseLanding(item.courseId)}
                className="hover:text-[#F5F7FB] transition-colors cursor-pointer shrink-0"
              >
                {item.courseShortLabel}
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-[#4B5970] shrink-0" aria-hidden="true" />
              <span className="text-[#D4DCE8] font-medium truncate max-w-[260px]">
                {item.shortTitle}
              </span>
            </nav>
          </div>

          <button
            type="button"
            onClick={onOpenSyllabusDrawer}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-white/[0.14] bg-[#101622] hover:border-[#38BDF8]/60 text-xs sm:text-sm font-semibold text-[#F5F7FB] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            <List className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
            <span>Ver temario</span>
          </button>
        </div>
      </div>

      {/* Contenedor principal espacioso (max-w-4xl para lecciones, max-w-7xl para simuladores/tablas/certámenes) */}
      <div
        className={`${
          isEditorialLesson ? 'max-w-4xl' : 'max-w-7xl'
        } mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8`}
      >
        {/* Cabecera editorial limpia */}
        <header className="pb-6 border-b border-white/[0.1] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`font-mono-num font-semibold ${accent.text}`}>
                {item.badgeLabel}
              </span>
              <span className="text-[#4B5970]" aria-hidden="true">·</span>
              <span className="text-[#9BA8BC]">{item.courseLabel}</span>
              <span className="text-[#4B5970]" aria-hidden="true">·</span>
              <span className="text-[#9BA8BC]">{item.categoryLabel}</span>
            </div>

            <span
              className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                isCompleted ? 'text-[#34D399]' : 'text-[#9BA8BC]'
              }`}
            >
              {isCompleted ? (
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Circle className="w-3.5 h-3.5 text-[#4B5970]" aria-hidden="true" />
              )}
              {isCompleted ? 'Completado' : 'Pendiente'}
            </span>
          </div>

          <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F5F7FB] leading-tight">
            {item.title}
          </h1>

          <p className="text-sm sm:text-base text-[#C7D3E3] leading-relaxed max-w-3xl">
            {item.description}
          </p>
        </header>

        {/* Contenido intacto de la lección / simulador / certamen / tabla */}
        <div>{children}</div>

        {/* Cierre interactivo limpio */}
        <footer
          aria-label="Navegación secuencial y progreso"
          className="mt-12 pt-8 border-t border-white/[0.1] grid grid-cols-1 md:grid-cols-3 gap-3.5 items-stretch"
        >
          <div>
            {prevItem ? (
              <button
                type="button"
                onClick={() => onNavigateItem(prevItem)}
                className="group w-full h-full text-left px-4 py-3.5 rounded-xl border border-white/[0.12] bg-[#0F1521] hover:border-[#38BDF8]/60 transition-all duration-150 cursor-pointer flex items-center gap-3"
              >
                <ArrowLeft
                  className="w-4 h-4 text-[#38BDF8] shrink-0 transition-transform duration-150 group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <div className="text-xs text-[#9BA8BC]">Anterior</div>
                  <div className="text-sm font-semibold text-[#F5F7FB] truncate">
                    {prevItem.shortTitle}
                  </div>
                </div>
              </button>
            ) : (
              <div className="w-full h-full px-4 py-3.5 rounded-xl border border-white/[0.06] bg-[#0B1018] text-sm text-[#526075] flex items-center">
                Inicio del recorrido
              </div>
            )}
          </div>

          <div className="flex items-stretch">
            <button
              type="button"
              onClick={onToggleComplete}
              aria-pressed={isCompleted}
              className={`w-full px-4 py-3.5 rounded-xl border text-sm font-bold transition-all duration-150 cursor-pointer inline-flex items-center justify-center gap-2 ${
                isCompleted
                  ? 'bg-[#34D399]/15 border-[#34D399]/55 text-[#34D399] hover:bg-[#34D399]/20'
                  : 'bg-[#101622] border-white/[0.16] text-[#F5F7FB] hover:border-[#34D399]/70 hover:text-[#34D399]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {isCompleted
                  ? 'Completada ✓'
                  : isEditorialLesson
                    ? 'Marcar como completada'
                    : 'Marcar como completado'}
              </span>
            </button>
          </div>

          <div>
            {nextItem ? (
              <button
                type="button"
                onClick={() => onNavigateItem(nextItem)}
                className="group w-full h-full text-right px-4 py-3.5 rounded-xl border border-white/[0.12] bg-[#0F1521] hover:border-[#38BDF8]/60 transition-all duration-150 cursor-pointer flex items-center justify-end gap-3"
              >
                <div className="min-w-0">
                  <div className="text-xs text-[#9BA8BC]">Siguiente</div>
                  <div className="text-sm font-semibold text-[#F5F7FB] truncate">
                    {nextItem.shortTitle}
                  </div>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-[#38BDF8] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            ) : (
              <div className="w-full h-full px-4 py-3.5 rounded-xl border border-white/[0.06] bg-[#0B1018] text-sm text-[#526075] flex items-center justify-end">
                Fin del recorrido
              </div>
            )}
          </div>
        </footer>
      </div>
    </div>
  );
};

import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Droplets,
  Flame,
  Gauge,
  SlidersHorizontal,
  Table2,
} from 'lucide-react';
import {
  CATEGORY_META,
  COURSE_ACCENT,
  COURSE_TREE,
  type CatalogItem,
  type CategoryId,
  type CourseId,
} from '../data/site-content';

interface CourseLandingPageProps {
  courseId: CourseId;
  initialCategory?: CategoryId;
  completedUids: Set<string>;
  onGoHome: () => void;
  onSelectItem: (item: CatalogItem) => void;
}

const COURSE_ICONS: Record<CourseId, React.ComponentType<{ className?: string }>> = {
  mec110: Gauge,
  mec120: Droplets,
  heat: Flame,
};

const CATEGORY_ICONS: Record<CategoryId, React.ComponentType<{ className?: string }>> = {
  lessons: BookOpen,
  simulators: SlidersHorizontal,
  tables: Table2,
  exams: ClipboardCheck,
};

// Orden pedagógico claro para pestañas de portada de ramo
const COURSE_TAB_ORDER: CategoryId[] = ['lessons', 'simulators', 'exams', 'tables'];

export const CourseLandingPage: React.FC<CourseLandingPageProps> = ({
  courseId,
  initialCategory,
  completedUids,
  onGoHome,
  onSelectItem,
}) => {
  const course = useMemo(
    () => COURSE_TREE.find((c) => c.id === courseId) ?? COURSE_TREE[0],
    [courseId]
  );
  const accent = COURSE_ACCENT[course.id];
  const CourseIcon = COURSE_ICONS[course.id];

  const availableTabs = useMemo(
    () =>
      COURSE_TAB_ORDER.map((cat) => course.groups.find((g) => g.category === cat)).filter(
        (g): g is NonNullable<typeof g> => Boolean(g && g.items.length > 0)
      ),
    [course]
  );

  const [activeCategory, setActiveCategory] = useState<CategoryId>(
    initialCategory && availableTabs.some((t) => t.category === initialCategory)
      ? initialCategory
      : availableTabs[0]?.category ?? 'simulators'
  );

  useEffect(() => {
    if (initialCategory && availableTabs.some((t) => t.category === initialCategory)) {
      setActiveCategory(initialCategory);
    } else if (availableTabs[0]) {
      setActiveCategory(availableTabs[0].category);
    }
  }, [courseId, initialCategory, availableTabs]);

  const allItems = useMemo(
    () => availableTabs.flatMap((g) => g.items),
    [availableTabs]
  );
  const completedCount = allItems.filter((i) => completedUids.has(i.uid)).length;
  const pct = allItems.length ? Math.round((completedCount / allItems.length) * 100) : 0;

  const nextUnfinished = allItems.find((i) => !completedUids.has(i.uid)) ?? allItems[0];
  const activeGroup =
    availableTabs.find((g) => g.category === activeCategory) ?? availableTabs[0];

  return (
    <div className="pb-20 space-y-12">
      {/* Cabecera espaciosa del ramo */}
      <section className={`relative overflow-hidden border-b border-white/[0.08] ${accent.ambientClass}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-10 sm:pb-14 space-y-6">
          {/* Migas de pan y volver */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Ruta de ubicación" className="flex items-center gap-2 text-sm text-[#9BA8BC]">
              <button
                type="button"
                onClick={onGoHome}
                className="inline-flex items-center gap-1.5 hover:text-[#F5F7FB] transition-colors duration-150 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Inicio</span>
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-[#526075]" aria-hidden="true" />
              <span className="font-semibold text-[#F5F7FB]">{course.shortTitle}</span>
            </nav>

            <span className="font-mono-num text-xs text-[#9BA8BC]">
              {allItems.length} {allItems.length === 1 ? 'recurso verificado' : 'recursos verificados'}
            </span>
          </div>

          {/* Título + CTA */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-2xl ${accent.softBg} border border-white/[0.1] flex items-center justify-center shrink-0`}
                >
                  <CourseIcon className={`w-6 h-6 ${accent.text}`} aria-hidden="true" />
                </div>
                <span className={`font-mono-num text-sm font-semibold ${accent.text}`}>
                  Ramo {course.order} · Sistema Internacional (SI)
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F7FB] leading-tight">
                {course.title}
              </h1>

              <p className="text-base sm:text-lg text-[#C7D3E3] leading-relaxed max-w-2xl">
                {course.description}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-end gap-4">
              {nextUnfinished && (
                <button
                  type="button"
                  onClick={() => onSelectItem(nextUnfinished)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#05101D] text-sm font-bold transition-colors duration-150 cursor-pointer shadow-lg shadow-[#38BDF8]/15 whitespace-nowrap"
                >
                  <span>
                    {completedCount > 0 ? 'Continuar siguiente recurso' : 'Comenzar este ramo'}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Barra de progreso del ramo */}
          <div className="pt-2 max-w-2xl space-y-2">
            <div className="flex items-center justify-between text-xs text-[#9BA8BC]">
              <span>Tu progreso en {course.shortTitle}</span>
              <span className="font-mono-num font-semibold text-[#F5F7FB]">
                {completedCount} de {allItems.length} completados ({pct} %)
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-white/[0.08] overflow-hidden">
              <div
                className={`h-full rounded-full ${accent.bar} transition-all duration-200`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contenido del ramo con pestañas tipo píldora (solo categorías existentes) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {availableTabs.length > 1 && (
          <div
            role="tablist"
            aria-label={`Categorías de ${course.shortTitle}`}
            className="flex flex-wrap items-center gap-2"
          >
            {availableTabs.map((group) => {
              const Icon = CATEGORY_ICONS[group.category];
              const active = activeCategory === group.category;
              return (
                <button
                  key={group.category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(group.category)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold border transition-all duration-150 cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#38BDF8] text-[#05101D] border-[#38BDF8]'
                      : 'bg-[#0F1521] text-[#D4DCE8] border-white/[0.12] hover:border-white/[0.26] hover:text-[#F5F7FB]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{CATEGORY_META[group.category].label}</span>
                  <span
                    className={`font-mono-num text-xs ${
                      active ? 'text-[#05101D]/75' : 'text-[#9BA8BC]'
                    }`}
                  >
                    {group.items.length}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Tarjetas grandes y claras */}
        {activeGroup && (
          <div
            className={
              activeGroup.items.length === 1
                ? 'grid grid-cols-1 max-w-3xl'
                : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'
            }
          >
            {activeGroup.items.map((item, idx) => {
              const done = completedUids.has(item.uid);
              return (
                <button
                  key={item.uid}
                  type="button"
                  onClick={() => onSelectItem(item)}
                  className={`group text-left rounded-2xl border border-white/[0.11] bg-[#0F1521] ${accent.borderHover} p-6 flex flex-col justify-between gap-6 transition-all duration-150 hover:-translate-y-0.5 cursor-pointer`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className={`font-mono-num font-semibold ${accent.text}`}>
                        {String(idx + 1).padStart(2, '0')} · {item.code}
                      </span>
                      {done ? (
                        <span className="inline-flex items-center gap-1 text-[#34D399] font-semibold">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Completado
                        </span>
                      ) : (
                        <span className="text-[#9BA8BC]">Pendiente</span>
                      )}
                    </div>

                    <h2 className="font-display text-lg font-bold text-[#F5F7FB] leading-snug group-hover:text-[#38BDF8] transition-colors duration-150">
                      {item.title}
                    </h2>

                    <p className="text-sm text-[#9BA8BC] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-sm font-semibold text-[#D4DCE8] group-hover:text-[#F5F7FB]">
                    <span>{item.actionLabel}</span>
                    <ArrowRight
                      className={`w-4 h-4 ${accent.text} transition-transform duration-150 group-hover:translate-x-1`}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

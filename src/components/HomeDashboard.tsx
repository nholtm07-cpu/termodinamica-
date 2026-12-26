import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Droplets,
  Flame,
  Gauge,
  SlidersHorizontal,
  Table2,
} from 'lucide-react';
import {
  CATALOG_BY_CATEGORY,
  CATEGORY_META,
  COURSE_ACCENT,
  COURSE_TREE,
  INVENTORY_TOTALS,
  getFirstItemForCourseCategory,
  type CatalogItem,
  type CategoryId,
  type CourseId,
} from '../data/site-content';
import { HeroInteractivePreview } from './HeroInteractivePreview';

interface HomeDashboardProps {
  completedUids: Set<string>;
  lastVisitedItem: CatalogItem | null;
  galleryTab: CategoryId;
  onChangeGalleryTab: (tab: CategoryId) => void;
  onSelectItem: (item: CatalogItem) => void;
  onOpenCourse: (courseId: CourseId) => void;
  onOpenCourseCategory: (courseId: CourseId, category: CategoryId) => void;
  onStartThermo: () => void;
  onJumpToSimulators: () => void;
}

const COURSE_ICONS: Record<CourseId, React.ComponentType<{ className?: string }>> = {
  mec110: Gauge,
  mec120: Droplets,
  heat: Flame,
};

const GALLERY_TABS: Array<{
  id: CategoryId;
  label: string;
  count: number;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'simulators', label: 'Simuladores', count: INVENTORY_TOTALS.simulators, icon: SlidersHorizontal },
  { id: 'lessons', label: 'Lecciones destacadas', count: INVENTORY_TOTALS.lessons, icon: BookOpen },
  { id: 'exams', label: 'Certámenes', count: INVENTORY_TOTALS.exams, icon: ClipboardCheck },
  { id: 'tables', label: 'Tablas SI', count: INVENTORY_TOTALS.tables, icon: Table2 },
];

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  completedUids,
  lastVisitedItem,
  galleryTab,
  onChangeGalleryTab,
  onSelectItem,
  onOpenCourse,
  onOpenCourseCategory,
  onStartThermo,
  onJumpToSimulators,
}) => {
  const [courseFilter, setCourseFilter] = useState<'all' | CourseId>('all');

  const visibleGalleryItems = useMemo(() => {
    const base = CATALOG_BY_CATEGORY[galleryTab];
    return courseFilter === 'all' ? base : base.filter((i) => i.courseId === courseFilter);
  }, [galleryTab, courseFilter]);

  const handlePreviewOpenSim = (courseId: CourseId) => {
    if (courseId === 'mec110') {
      const rankine = CATALOG_BY_CATEGORY.simulators.find((s) => s.tab === 'sim-rankine');
      if (rankine) {
        onSelectItem(rankine);
        return;
      }
    }
    const firstSim = getFirstItemForCourseCategory(courseId, 'simulators');
    if (firstSim) onSelectItem(firstSim);
  };

  return (
    <div className="space-y-20 sm:space-y-24 pb-20">
      {/* 1. HERO AMPLIO CON RESPLANDOR AMBIENTAL Y TARJETA INTERACTIVA EN VIVO */}
      <section className="relative overflow-hidden ft-hero-ambient border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-20 pb-14 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Izquierda: propuesta de valor + 2 botones claros */}
            <div className="lg:col-span-6 space-y-6">
              <div className="text-sm font-medium text-[#38BDF8]">
                Laboratorio Interactivo de Ingeniería Térmica · SI / IAPWS-IF97
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-[#F5F7FB] leading-[1.08] tracking-[-0.03em]">
                Aprende ingeniería térmica{' '}
                <span className="ft-headline-accent">experimentando en vivo.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#C7D3E3] leading-relaxed max-w-xl">
                Domina Termodinámica, Mecánica de Fluidos y Transferencia de Calor con simuladores rigurosos en SI, clases paso a paso y certámenes verificados.
              </p>

              {/* Dos botones modernos y claros */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                {lastVisitedItem ? (
                  <button
                    type="button"
                    onClick={() => onSelectItem(lastVisitedItem)}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#38BDF8] text-[#05101D] text-sm sm:text-base font-bold hover:bg-[#7DD3FC] transition-all duration-150 cursor-pointer shadow-lg shadow-[#38BDF8]/20 group"
                  >
                    <span className="truncate max-w-[260px] sm:max-w-[320px]">
                      Continuar: {lastVisitedItem.shortTitle}
                    </span>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onStartThermo}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#38BDF8] text-[#05101D] text-sm sm:text-base font-bold hover:bg-[#7DD3FC] transition-all duration-150 cursor-pointer shadow-lg shadow-[#38BDF8]/20 group"
                  >
                    <span>Empezar por Termodinámica</span>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                )}

                <button
                  type="button"
                  onClick={onJumpToSimulators}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-white/[0.16] bg-white/[0.03] hover:bg-white/[0.07] hover:border-white/[0.28] text-sm sm:text-base font-semibold text-[#F5F7FB] transition-colors duration-150 cursor-pointer"
                >
                  <span>Explorar simuladores</span>
                </button>
              </div>
            </div>

            {/* Derecha: Tarjeta interactiva en vivo */}
            <div className="lg:col-span-6">
              <HeroInteractivePreview onOpenSimulator={handlePreviewOpenSim} />
            </div>
          </div>

          {/* 2. FRANJA LIGERA DE MÉTRICAS (integrada, sin cajas pesadas) */}
          <div className="mt-14 pt-8 border-t border-white/[0.09] grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-white/[0.1]">
            <div className="md:pr-8">
              <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[#F5F7FB]">
                {INVENTORY_TOTALS.lessons}
              </div>
              <div className="text-sm text-[#9BA8BC] mt-0.5">Lecciones paso a paso</div>
            </div>
            <div className="md:px-8">
              <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[#F5F7FB]">
                {INVENTORY_TOTALS.simulators}
              </div>
              <div className="text-sm text-[#9BA8BC] mt-0.5">Simuladores interactivos</div>
            </div>
            <div className="md:px-8">
              <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[#F5F7FB]">
                {INVENTORY_TOTALS.exams}
              </div>
              <div className="text-sm text-[#9BA8BC] mt-0.5">Casos tipo certamen</div>
            </div>
            <div className="md:pl-8">
              <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[#F5F7FB]">
                {INVENTORY_TOTALS.tables}
              </div>
              <div className="text-sm text-[#9BA8BC] mt-0.5">Tablas SI / IAPWS-IF97</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXPLORA POR RAMO (3 tarjetas web editoriales de alto nivel) */}
      <section
        aria-labelledby="explora-ramos-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8"
      >
        <div className="max-w-2xl space-y-2">
          <div className="text-xs font-medium text-[#38BDF8]">Tres disciplinas conectadas</div>
          <h2
            id="explora-ramos-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-[#F5F7FB]"
          >
            Explora por ramo
          </h2>
          <p className="text-sm sm:text-base text-[#9BA8BC]">
            Entra a la portada dedicada de cada asignatura o salta directamente a sus lecciones, simuladores y certámenes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {COURSE_TREE.map((course) => {
            const Icon = COURSE_ICONS[course.id];
            const accent = COURSE_ACCENT[course.id];
            const nonEmptyGroups = course.groups.filter((g) => g.items.length > 0);
            const allCourseItems = nonEmptyGroups.flatMap((g) => g.items);
            const doneCount = allCourseItems.filter((i) => completedUids.has(i.uid)).length;
            const pct = allCourseItems.length
              ? Math.round((doneCount / allCourseItems.length) * 100)
              : 0;

            return (
              <article
                key={course.id}
                className={`group relative overflow-hidden rounded-2xl border border-white/[0.11] bg-[#0F1521] ${accent.borderHover} ${accent.ambientClass} p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-200 hover:-translate-y-0.5`}
              >
                <div className="space-y-5">
                  {/* Encabezado disciplina */}
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl ${accent.softBg} border border-white/[0.08] flex items-center justify-center`}
                    >
                      <Icon className={`w-5 h-5 ${accent.text}`} aria-hidden="true" />
                    </div>
                    <span className="font-mono-num text-xs text-[#9BA8BC]">
                      {allCourseItems.length}{' '}
                      {allCourseItems.length === 1 ? 'recurso interactivo' : 'recursos'}
                    </span>
                  </div>

                  {/* Título y descripción */}
                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-bold text-[#F5F7FB]">
                      {course.title}
                    </h3>
                    <p className="text-sm text-[#C7D3E3] leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  {/* Barra de progreso del ramo */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-[#9BA8BC]">
                      <span>Progreso en el ramo</span>
                      <span className="font-mono-num text-[#F5F7FB]">
                        {doneCount}/{allCourseItems.length} ({pct} %)
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${accent.bar} transition-all duration-200`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  {/* Accesos rápidos SOLO para categorías reales (cero "0 lecciones") */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {nonEmptyGroups.map((group) => {
                      const n = group.items.length;
                      let label: string;
                      if (course.id === 'mec120' && group.category === 'simulators') {
                        label = '1 simulador hidráulico interactivo';
                      } else if (group.category === 'tables') {
                        label = n === 1 ? '1 tabla SI / IAPWS-IF97' : `${n} tablas SI / IAPWS-IF97`;
                      } else if (group.category === 'lessons') {
                        label = n === 1 ? '1 lección' : `${n} lecciones`;
                      } else if (group.category === 'simulators') {
                        label = n === 1 ? '1 simulador' : `${n} simuladores`;
                      } else {
                        label = n === 1 ? '1 caso tipo certamen' : `${n} casos tipo certamen`;
                      }
                      return (
                        <button
                          key={group.category}
                          type="button"
                          onClick={() => onOpenCourseCategory(course.id, group.category)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/[0.11] bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/[0.24] text-xs font-medium text-[#D4DCE8] hover:text-[#F5F7FB] transition-colors duration-150 cursor-pointer"
                        >
                          <span>{label}</span>
                          <ArrowRight className={`w-3 h-3 ${accent.text}`} aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Único botón principal grande y claro */}
                <button
                  type="button"
                  onClick={() => onOpenCourse(course.id)}
                  className="w-full py-3 px-4 rounded-xl bg-white/[0.06] hover:bg-[#38BDF8] text-[#F5F7FB] hover:text-[#05101D] border border-white/[0.12] hover:border-[#38BDF8] text-sm font-bold flex items-center justify-center gap-2 transition-all duration-150 cursor-pointer"
                >
                  <span>Entrar al ramo</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. GALERÍA INTERACTIVA: ACCESO DIRECTO A HERRAMIENTAS */}
      <section
        id="herramientas"
        aria-labelledby="herramientas-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs font-medium text-[#38BDF8]">
              Catálogo completo · {INVENTORY_TOTALS.total} recursos verificados
            </div>
            <h2
              id="herramientas-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#F5F7FB]"
            >
              Acceso directo a herramientas
            </h2>
          </div>

          {/* Filtro limpio por ramo */}
          <div
            role="group"
            aria-label="Filtrar herramientas por ramo"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#0D131F] border border-white/[0.09]"
          >
            {(
              [
                { id: 'all', label: 'Todos' },
                { id: 'mec110', label: 'Termodinámica' },
                { id: 'mec120', label: 'Fluidos' },
                { id: 'heat', label: 'Calor' },
              ] as const
            ).map((opt) => {
              const active = courseFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCourseFilter(opt.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#1A2538] text-[#F5F7FB]'
                      : 'text-[#9BA8BC] hover:text-[#F5F7FB]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pestañas interactivas tipo píldora */}
        <div
          role="tablist"
          aria-label="Categorías de herramientas"
          className="flex flex-wrap items-center gap-2"
        >
          {GALLERY_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = galleryTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeGalleryTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold border transition-all duration-150 cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#38BDF8] text-[#05101D] border-[#38BDF8]'
                    : 'bg-[#0F1521] text-[#D4DCE8] border-white/[0.12] hover:border-white/[0.26] hover:text-[#F5F7FB]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
                <span
                  className={`font-mono-num text-xs ${
                    active ? 'text-[#05101D]/75' : 'text-[#9BA8BC]'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Grilla vertical responsiva (1 col móvil, 2-3 escritorio) */}
        {visibleGalleryItems.length === 0 ? (
          <div className="rounded-2xl border border-white/[0.1] bg-[#0F1521] p-8 text-center text-sm text-[#9BA8BC]">
            No hay recursos en esta pestaña para el ramo seleccionado. Prueba cambiando el filtro a «Todos».
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleGalleryItems.map((item) => {
              const done = completedUids.has(item.uid);
              const accent = COURSE_ACCENT[item.courseId];
              return (
                <button
                  key={item.uid}
                  type="button"
                  onClick={() => onSelectItem(item)}
                  className={`group text-left rounded-2xl border border-white/[0.1] bg-[#0F1521] ${accent.borderHover} p-5 sm:p-6 flex flex-col justify-between gap-5 transition-all duration-150 hover:-translate-y-0.5 cursor-pointer`}
                >
                  <div className="space-y-2.5">
                    {/* Metadata limpia sin cápsulas */}
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className={`font-semibold ${accent.text}`}>
                        {item.courseShortLabel}
                      </span>
                      {done && (
                        <span className="inline-flex items-center gap-1 text-[#34D399] font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Completado
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-base sm:text-[17px] font-bold text-[#F5F7FB] leading-snug group-hover:text-[#38BDF8] transition-colors duration-150">
                      {item.title}
                    </h3>

                    <p className="text-sm text-[#9BA8BC] leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-sm font-semibold text-[#D4DCE8] group-hover:text-[#F5F7FB]">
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

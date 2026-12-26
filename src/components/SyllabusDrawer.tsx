import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Search,
  SlidersHorizontal,
  Table2,
  X,
} from 'lucide-react';
import {
  COURSE_ACCENT,
  COURSE_TREE,
  normalizeSearchText,
  type CatalogItem,
  type CategoryId,
  type CourseId,
} from '../data/site-content';

interface SyllabusDrawerProps {
  open: boolean;
  onClose: () => void;
  activeItem: CatalogItem;
  completedUids: Set<string>;
  onSelectItem: (item: CatalogItem) => void;
  onOpenCourseLanding: (courseId: CourseId) => void;
}

const CATEGORY_ICONS: Record<CategoryId, React.ComponentType<{ className?: string }>> = {
  lessons: BookOpen,
  simulators: SlidersHorizontal,
  tables: Table2,
  exams: ClipboardCheck,
};

export const SyllabusDrawer: React.FC<SyllabusDrawerProps> = ({
  open,
  onClose,
  activeItem,
  completedUids,
  onSelectItem,
  onOpenCourseLanding,
}) => {
  const [selectedCourse, setSelectedCourse] = useState<CourseId>(activeItem.courseId);
  const [filterText, setFilterText] = useState('');

  React.useEffect(() => {
    if (open) {
      setSelectedCourse(activeItem.courseId);
      setFilterText('');
    }
  }, [open, activeItem.courseId]);

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const currentCourse = useMemo(
    () => COURSE_TREE.find((c) => c.id === selectedCourse) ?? COURSE_TREE[0],
    [selectedCourse]
  );

  const normalized = normalizeSearchText(filterText.trim());
  const accent = COURSE_ACCENT[currentCourse.id];

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Temario interactivo del ramo"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        className="fixed inset-0 bg-[#04060A]/70 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-[90vw] max-w-md h-full bg-[#0D131E] border-l border-white/[0.12] shadow-2xl flex flex-col">
        {/* Cabecera */}
        <div className="px-5 py-4 border-b border-white/[0.1] flex items-center justify-between gap-3 shrink-0">
          <div>
            <div className="text-xs font-medium text-[#9BA8BC]">Navegación rápida</div>
            <h2 className="font-display text-base font-bold text-[#F5F7FB]">
              Temario del laboratorio
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar temario"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/[0.14] bg-[#141C2B] text-[#F5F7FB] hover:border-[#38BDF8] transition-colors duration-150 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Selector de ramo */}
        <div className="px-5 pt-3.5 pb-3 border-b border-white/[0.08] space-y-3 shrink-0">
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#080C13] border border-white/[0.08]">
            {COURSE_TREE.map((c) => {
              const active = c.id === selectedCourse;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCourse(c.id)}
                  className={`px-2 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-150 cursor-pointer truncate ${
                    active
                      ? 'bg-[#192334] text-[#F5F7FB] shadow-xs'
                      : 'text-[#9BA8BC] hover:text-[#F5F7FB]'
                  }`}
                >
                  {COURSE_ACCENT[c.id].navLabel}
                </button>
              );
            })}
          </div>

          <div className="relative">
            <Search
              className="w-4 h-4 text-[#9BA8BC] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder={`Filtrar en ${currentCourse.shortTitle}...`}
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#080C13] border border-white/[0.12] text-sm text-[#F5F7FB] placeholder:text-[#8494AB] focus:border-[#38BDF8]"
            />
          </div>
        </div>

        {/* Lista de recursos del ramo */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5">
          {currentCourse.groups
            .filter((g) => g.items.length > 0)
            .map((group) => {
              const GroupIcon = CATEGORY_ICONS[group.category];
              const filteredItems = normalized
                ? group.items.filter((i) => i.searchText.includes(normalized))
                : group.items;

              if (filteredItems.length === 0) return null;

              return (
                <div key={group.category} className="space-y-1.5">
                  <div className="px-2 flex items-center gap-2 text-xs font-semibold text-[#9BA8BC]">
                    <GroupIcon className={`w-3.5 h-3.5 ${accent.text}`} aria-hidden="true" />
                    <span>
                      {group.label} ({filteredItems.length})
                    </span>
                  </div>

                  <ul className="space-y-1">
                    {filteredItems.map((item) => {
                      const active = item.uid === activeItem.uid;
                      const done = completedUids.has(item.uid);
                      return (
                        <li key={item.uid}>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectItem(item);
                              onClose();
                            }}
                            aria-current={active ? 'page' : undefined}
                            className={`w-full text-left px-3 py-2.5 rounded-xl text-sm leading-snug transition-colors duration-150 cursor-pointer flex items-start justify-between gap-2.5 ${
                              active
                                ? 'bg-[#17273C] text-[#F5F7FB] font-semibold ring-1 ring-[#38BDF8]/65'
                                : 'text-[#D4DCE8] hover:bg-white/[0.05] hover:text-[#F5F7FB]'
                            }`}
                          >
                            <span className="min-w-0 break-words">{item.shortTitle}</span>
                            {done ? (
                              <CheckCircle2
                                className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5"
                                aria-label="Completado"
                              />
                            ) : (
                              <Circle
                                className="w-3.5 h-3.5 text-[#4B5970] shrink-0 mt-1"
                                aria-label="Pendiente"
                              />
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
        </div>

        {/* Pie del drawer */}
        <div className="px-5 py-3.5 border-t border-white/[0.08] bg-[#090D15] shrink-0">
          <button
            type="button"
            onClick={() => {
              onOpenCourseLanding(currentCourse.id);
              onClose();
            }}
            className="w-full py-2.5 px-4 rounded-xl border border-white/[0.14] bg-[#121927] hover:border-[#38BDF8] text-sm font-semibold text-[#F5F7FB] transition-colors duration-150 cursor-pointer"
          >
            Ver portada de {currentCourse.shortTitle}
          </button>
        </div>
      </aside>
    </div>
  );
};

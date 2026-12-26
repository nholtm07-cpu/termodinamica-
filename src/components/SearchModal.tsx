import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Search, X } from 'lucide-react';
import {
  ALL_CATALOG_ITEMS,
  COURSE_ACCENT,
  INVENTORY_TOTALS,
  normalizeSearchText,
  type CatalogItem,
  type CategoryId,
} from '../data/site-content';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  completedUids: Set<string>;
  onSelectItem: (item: CatalogItem) => void;
}

const FILTER_OPTIONS: Array<{ id: 'all' | CategoryId; label: string }> = [
  { id: 'all', label: `Todos (${INVENTORY_TOTALS.total})` },
  { id: 'simulators', label: `Simuladores (${INVENTORY_TOTALS.simulators})` },
  { id: 'lessons', label: `Lecciones (${INVENTORY_TOTALS.lessons})` },
  { id: 'exams', label: `Certámenes (${INVENTORY_TOTALS.exams})` },
  { id: 'tables', label: `Tablas SI (${INVENTORY_TOTALS.tables})` },
];

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  completedUids,
  onSelectItem,
}) => {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | CategoryId>('all');
  const [highlightIndex, setHighlightIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setCategoryFilter('all');
      setHighlightIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const results = useMemo(() => {
    const base =
      categoryFilter === 'all'
        ? ALL_CATALOG_ITEMS
        : ALL_CATALOG_ITEMS.filter((item) => item.category === categoryFilter);

    const normalized = normalizeSearchText(query.trim());
    if (!normalized) return base;
    const tokens = normalized.split(/\s+/).filter(Boolean);
    return base.filter((item) => tokens.every((t) => item.searchText.includes(t)));
  }, [query, categoryFilter]);

  useEffect(() => {
    setHighlightIndex(0);
  }, [query, categoryFilter]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setHighlightIndex((idx) => (results.length === 0 ? 0 : (idx + 1) % results.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setHighlightIndex((idx) =>
          results.length === 0 ? 0 : (idx - 1 + results.length) % results.length
        );
      } else if (e.key === 'Enter' && results[highlightIndex]) {
        e.preventDefault();
        onSelectItem(results[highlightIndex]);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, results, highlightIndex, onSelectItem, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Buscador rápido del laboratorio"
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4"
    >
      {/* Fondo oscurecido con desenfoque */}
      <div
        className="fixed inset-0 bg-[#04060A]/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Contenedor Spotlight */}
      <div className="relative z-10 w-full max-w-2xl rounded-2xl border border-white/[0.14] bg-[#0F1521] shadow-2xl overflow-hidden flex flex-col max-h-[76vh]">
        {/* Campo de búsqueda */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.1]">
          <Search className="w-5 h-5 text-[#38BDF8] shrink-0" aria-hidden="true" />
          <label htmlFor="spotlight-search-input" className="sr-only">
            Buscar lección, simulador, certamen o tabla SI
          </label>
          <input
            ref={inputRef}
            id="spotlight-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar entre los 49 recursos (ej. Rankine, Darcy, termopar, IF97, Boltzmann)..."
            className="flex-1 bg-transparent text-base text-[#F5F7FB] placeholder:text-[#8494AB] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar buscador"
            className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-white/[0.12] bg-white/[0.04] text-xs font-mono-num text-[#9BA8BC] hover:text-[#F5F7FB] cursor-pointer"
          >
            <span>Esc</span>
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Filtros rápidos interactivos */}
        <div className="px-4 py-2.5 border-b border-white/[0.08] flex flex-wrap items-center gap-1.5 bg-[#0B1018]">
          {FILTER_OPTIONS.map((opt) => {
            const active = categoryFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setCategoryFilter(opt.id)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#38BDF8] text-[#05101D] font-semibold'
                    : 'bg-white/[0.05] text-[#9BA8BC] hover:text-[#F5F7FB] hover:bg-white/[0.1]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Resultados */}
        <div className="flex-1 overflow-y-auto p-2.5 space-y-1">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center space-y-1">
              <div className="text-sm font-semibold text-[#F5F7FB]">
                No encontramos resultados para «{query}»
              </div>
              <p className="text-xs text-[#9BA8BC]">
                Prueba buscando por código (T09.01, TC-C04), equipo (turbina, intercambiador) o método (Darcy, Biot, IF97).
              </p>
            </div>
          ) : (
            results.map((item, idx) => {
              const highlighted = idx === highlightIndex;
              const done = completedUids.has(item.uid);
              const accent = COURSE_ACCENT[item.courseId];
              return (
                <button
                  key={item.uid}
                  type="button"
                  onMouseEnter={() => setHighlightIndex(idx)}
                  onClick={() => {
                    onSelectItem(item);
                    onClose();
                  }}
                  className={`w-full text-left px-3.5 py-3 rounded-xl flex items-center justify-between gap-3 transition-colors duration-150 cursor-pointer ${
                    highlighted
                      ? 'bg-[#182436] text-[#F5F7FB]'
                      : 'text-[#D4DCE8] hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className={`font-semibold ${accent.text}`}>{item.courseShortLabel}</span>
                      <span className="text-[#526075]" aria-hidden="true">·</span>
                      <span className="text-[#9BA8BC]">{item.categoryLabel}</span>
                      {done && (
                        <>
                          <span className="text-[#526075]" aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-[#34D399] font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            Completado
                          </span>
                        </>
                      )}
                    </div>
                    <div className="text-sm font-semibold text-[#F5F7FB] truncate">
                      {item.title}
                    </div>
                    <div className="text-xs text-[#9BA8BC] truncate">{item.description}</div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                      highlighted ? 'text-[#38BDF8] translate-x-0.5' : 'text-[#526075]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })
          )}
        </div>

        {/* Pie de atajos */}
        <div className="px-4 py-2.5 border-t border-white/[0.08] bg-[#0B1018] flex items-center justify-between text-xs text-[#9BA8BC]">
          <span>Mostrando {results.length} de {INVENTORY_TOTALS.total} recursos</span>
          <span className="hidden sm:inline font-mono-num">↑↓ navegar · Enter abrir · Esc cerrar</span>
        </div>
      </div>
    </div>
  );
};

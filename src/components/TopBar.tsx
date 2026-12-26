import React, { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { INVENTORY_TOTALS, type CategoryId, type CourseId } from '../data/site-content';

export type NavSectionId =
  | 'home'
  | 'mec110'
  | 'mec120'
  | 'heat'
  | 'simulators'
  | 'exams';

interface TopBarProps {
  activeNav: NavSectionId;
  completedCount: number;
  onGoHome: () => void;
  onOpenCourse: (courseId: CourseId) => void;
  onOpenGallerySection: (category: CategoryId) => void;
  onOpenSearch: () => void;
}

const NAV_ITEMS: Array<{ id: NavSectionId; label: string }> = [
  { id: 'home', label: 'Inicio' },
  { id: 'mec110', label: 'Termodinámica' },
  { id: 'mec120', label: 'Fluidos' },
  { id: 'heat', label: 'Calor' },
  { id: 'simulators', label: 'Simuladores' },
  { id: 'exams', label: 'Certámenes' },
];

export const TopBar: React.FC<TopBarProps> = ({
  activeNav,
  completedCount,
  onGoHome,
  onOpenCourse,
  onOpenGallerySection,
  onOpenSearch,
}) => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const handleNavClick = (id: NavSectionId) => {
    setMobileNavOpen(false);
    if (id === 'home') onGoHome();
    else if (id === 'mec110' || id === 'mec120' || id === 'heat') onOpenCourse(id);
    else if (id === 'simulators') onOpenGallerySection('simulators');
    else if (id === 'exams') onOpenGallerySection('exams');
  };

  return (
    <header className="sticky top-0 z-40 bg-[#070A10]/80 backdrop-blur-xl border-b border-white/[0.09]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zona 1: Logotipo limpio en una línea */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="inline-flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer group"
        >
          <span className="w-7 h-7 rounded-lg bg-[#38BDF8] text-[#05101D] font-display font-extrabold text-xs flex items-center justify-center shrink-0">
            FT
          </span>
          <span className="font-display text-base font-bold text-[#F5F7FB] tracking-tight group-hover:text-[#38BDF8] transition-colors duration-150">
            FluidoTermo Lab
          </span>
        </button>

        {/* Zona 2: Enlaces web claros con indicador activo elegante */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  active ? 'text-[#F5F7FB]' : 'text-[#9BA8BC] hover:text-[#F5F7FB]'
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-[#38BDF8] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zona 3: Buscador Spotlight + progreso discreto + botón móvil */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Buscar en los 49 recursos (Ctrl+K)"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/[0.12] bg-[#101622]/90 hover:border-[#38BDF8]/60 hover:bg-[#161F30] text-sm text-[#D4DCE8] hover:text-[#F5F7FB] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Search className="w-4 h-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Buscar</span>
            <kbd className="hidden md:inline-block font-mono-num text-[11px] text-[#9BA8BC] px-1.5 py-0.5 rounded bg-white/[0.06] border border-white/[0.08]">
              ⌘K
            </kbd>
          </button>

          <span
            title={`Progreso local guardado: ${completedCount} de ${INVENTORY_TOTALS.total} recursos`}
            className="inline-flex items-center font-mono-num text-xs font-semibold text-[#D4DCE8] px-2.5 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.1] whitespace-nowrap shrink-0"
          >
            {completedCount}/{INVENTORY_TOTALS.total}
          </span>

          <button
            type="button"
            onClick={() => setMobileNavOpen((o) => !o)}
            aria-label={mobileNavOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            aria-expanded={mobileNavOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/[0.14] bg-[#101622] text-[#F5F7FB] hover:border-[#38BDF8]/60 transition-colors duration-150 cursor-pointer shrink-0"
          >
            {mobileNavOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable limpio */}
      {mobileNavOpen && (
        <nav
          aria-label="Navegación móvil"
          className="lg:hidden border-t border-white/[0.09] bg-[#0B1018] px-4 py-3 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 cursor-pointer ${
                  active
                    ? 'bg-[#162436] text-[#38BDF8] font-semibold'
                    : 'text-[#D4DCE8] hover:bg-white/[0.05] hover:text-[#F5F7FB]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
};

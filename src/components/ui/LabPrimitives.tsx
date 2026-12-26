import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Compass,
  Info,
  Lightbulb,
  RotateCcw,
  Ruler,
  SlidersHorizontal,
} from 'lucide-react';

/**
 * Cabecera editorial unificada para cada módulo o laboratorio.
 * Mantiene jerarquía limpia sin sobrecarga visual: contexto discreto, título balanceado y controles.
 */
interface ModuleHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  accent?: 'cyan' | 'teal' | 'amber';
  rightSlot?: React.ReactNode;
  children?: React.ReactNode;
}

export const ModuleHero: React.FC<ModuleHeroProps> = ({
  eyebrow,
  rightSlot,
  children,
}) => {
  if (!rightSlot && !children) return null;
  return (
    <section className="ft-panel p-4 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs font-mono-num font-semibold text-[#38BDF8]">
          {eyebrow}
        </div>
        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </div>
      {children && <div>{children}</div>}
    </section>
  );
};

/**
 * Tarjeta numérica de instrumento científico con cifras tabulares y comparador opcional.
 */
interface MetricTileProps {
  label: string;
  value: string | number;
  unit?: string;
  baseline?: string;
  deltaText?: string;
  tone?: 'neutral' | 'cyan' | 'teal' | 'amber' | 'crimson';
  caption?: string;
}

const VALUE_TONE: Record<NonNullable<MetricTileProps['tone']>, string> = {
  neutral: 'text-[#F4F6FA]',
  cyan: 'text-[#38BDF8]',
  teal: 'text-[#34D399]',
  amber: 'text-[#FBBF24]',
  crimson: 'text-[#F87171]',
};

export const MetricTile: React.FC<MetricTileProps> = ({
  label,
  value,
  unit,
  baseline,
  deltaText,
  tone = 'neutral',
  caption,
}) => {
  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#11161F] px-4 py-3.5 transition-colors hover:border-white/[0.15] min-w-0">
      <div className="flex items-start justify-between gap-2 text-xs text-[#94A3B8] leading-snug">
        <span className="min-w-0">{label}</span>
        {deltaText && (
          <span className="font-mono-num text-[11px] font-semibold text-[#FBBF24] shrink-0">
            {deltaText}
          </span>
        )}
      </div>
      <div className={`font-mono-num text-lg sm:text-xl font-bold mt-1.5 tracking-tight leading-snug break-words ${VALUE_TONE[tone]}`}>
        {value}
        {unit && <span className="text-xs font-medium text-[#94A3B8] ml-1.5 whitespace-nowrap">{unit}</span>}
      </div>
      {(baseline || caption) && (
        <div className="text-[11px] text-[#94A3B8] mt-1 font-mono-num leading-snug">
          {baseline ? `Ref. base: ${baseline}` : caption}
        </div>
      )}
    </div>
  );
};

/**
 * Control de laboratorio con deslizador calibrado, entrada numérica directa y comparación vs. valor nominal.
 */
interface InstrumentSliderProps {
  id: string;
  label: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  step: number;
  onChange: (val: number) => void;
  defaultValue?: number;
  hint?: string;
  modified?: boolean;
  formatRef?: (n: number) => string;
}

export const InstrumentSlider: React.FC<InstrumentSliderProps> = ({
  id,
  label,
  value,
  unit,
  min,
  max,
  step,
  onChange,
  defaultValue,
  hint,
  modified,
  formatRef,
}) => {
  const isModified =
    modified ?? (defaultValue !== undefined && Math.abs(value - defaultValue) > 1e-9);
  const clamped = Math.min(max, Math.max(min, Number.isFinite(value) ? value : min));

  return (
    <div
      className={`rounded-xl border p-3.5 space-y-2.5 transition-colors duration-200 ${
        isModified
          ? 'bg-[#141B27] border-[#38BDF8]/45'
          : 'bg-[#0D1118] border-white/[0.08] hover:border-white/[0.15]'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-xs font-semibold text-[#F4F6FA] leading-snug">
          {label}
        </label>
        <div className="flex items-center gap-1.5 shrink-0">
          <input
            id={id}
            type="number"
            value={Number.isFinite(value) ? value : ''}
            step={step}
            onChange={(e) => {
              const parsed = parseFloat(e.target.value);
              if (Number.isFinite(parsed)) onChange(parsed);
            }}
            className="w-24 px-2.5 py-1.5 text-right font-mono-num text-xs bg-[#11161F] border border-white/[0.1] rounded-lg text-[#F4F6FA] focus:border-[#38BDF8] transition-colors"
          />
          <span className="text-[11px] font-mono-num text-[#94A3B8] min-w-[3rem]">
            {unit}
          </span>
        </div>
      </div>

      <input
        type="range"
        aria-label={`Control deslizante de ${label}`}
        min={min}
        max={max}
        step={step}
        value={clamped}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="ft-slider"
      />

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#94A3B8]">
        <span>{hint}</span>
        {defaultValue !== undefined && (
          <span className={isModified ? 'text-[#38BDF8] font-medium font-mono-num' : 'font-mono-num'}>
            {isModified
              ? `Base: ${formatRef ? formatRef(defaultValue) : defaultValue} ${unit}`
              : 'Valor nominal'}
          </span>
        )}
      </div>
    </div>
  );
};

/**
 * Bloque pedagógico limpio con borde capilar uniforme (sin barras gruesas a la izquierda).
 */
type PedagogicKind = 'concept' | 'mistake' | 'interpretation' | 'dimensional' | 'experiment' | 'formula';

interface PedagogicBlockProps {
  kind: PedagogicKind;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const PEDAGOGIC_META: Record<
  PedagogicKind,
  { defaultTitle: string; icon: React.ComponentType<{ className?: string }>; accent: string; border: string; bg: string }
> = {
  concept: {
    defaultTitle: 'Concepto clave',
    icon: Lightbulb,
    accent: 'text-[#38BDF8]',
    border: 'border-white/[0.09]',
    bg: 'bg-[#11161F]',
  },
  mistake: {
    defaultTitle: 'Error común en certamen',
    icon: AlertTriangle,
    accent: 'text-[#F87171]',
    border: 'border-[#F87171]/25',
    bg: 'bg-[#181216]',
  },
  interpretation: {
    defaultTitle: 'Interpretación física',
    icon: Compass,
    accent: 'text-[#34D399]',
    border: 'border-white/[0.09]',
    bg: 'bg-[#0D1118]',
  },
  dimensional: {
    defaultTitle: 'Chequeo dimensional',
    icon: Ruler,
    accent: 'text-[#FBBF24]',
    border: 'border-[#FBBF24]/25',
    bg: 'bg-[#16140F]',
  },
  experiment: {
    defaultTitle: 'Prueba cambiando parámetros',
    icon: SlidersHorizontal,
    accent: 'text-[#38BDF8]',
    border: 'border-[#38BDF8]/25',
    bg: 'bg-[#0F1622]',
  },
  formula: {
    defaultTitle: 'Modelo matemático',
    icon: BookOpen,
    accent: 'text-[#38BDF8]',
    border: 'border-white/[0.09]',
    bg: 'bg-[#0D1118]',
  },
};

export const PedagogicBlock: React.FC<PedagogicBlockProps> = ({
  kind,
  title,
  children,
  className = '',
}) => {
  const meta = PEDAGOGIC_META[kind];
  const Icon = meta.icon;
  return (
    <div className={`rounded-xl border ${meta.border} ${meta.bg} p-4 sm:p-5 space-y-2 ${className}`}>
      <div className={`inline-flex items-center gap-2 text-xs font-semibold ${meta.accent}`}>
        <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{title ?? meta.defaultTitle}</span>
      </div>
      <div className="text-sm text-[#CBD5E1] leading-relaxed">{children}</div>
    </div>
  );
};

/**
 * Tooltip técnico accesible para definiciones de variables y criterios físicos.
 */
interface InfoTooltipProps {
  label: string;
  content: string;
}

export const InfoTooltip: React.FC<InfoTooltipProps> = ({ label, content }) => {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative inline-flex items-center">
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onBlur={() => setOpen(false)}
        className="inline-flex items-center justify-center w-6 h-6 rounded-full text-[#94A3B8] hover:text-[#38BDF8] hover:bg-white/[0.05] transition-colors cursor-pointer"
      >
        <Info className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
      {open && (
        <span
          role="tooltip"
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-30 w-64 rounded-lg border border-white/[0.14] bg-[#11161F] p-3 text-xs text-[#CBD5E1] leading-relaxed shadow-xl pointer-events-none"
        >
          {content}
        </span>
      )}
    </span>
  );
};

/**
 * Comparador explícito entre valor base de cátedra/libro y estado actual del simulador.
 */
interface BaselineComparatorProps {
  isModified: boolean;
  modifiedCount: number;
  sourceLabel?: string;
  onRestore: () => void;
}

export const BaselineComparator: React.FC<BaselineComparatorProps> = ({
  isModified,
  modifiedCount,
  sourceLabel = 'cátedra',
  onRestore,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#11161F] px-4 py-2.5 text-xs">
      <div className="flex items-center gap-2 text-[#A8B3C5]">
        {isModified ? (
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" aria-hidden="true" />
        ) : (
          <CheckCircle2 className="w-3.5 h-3.5 text-[#34D399] shrink-0" aria-hidden="true" />
        )}
        <span>
          {isModified
            ? `Parámetros modificados: ${modifiedCount} valor${modifiedCount > 1 ? 'es' : ''} distinto${modifiedCount > 1 ? 's' : ''} a ${sourceLabel}`
            : `Estado nominal: coincide con los datos base de ${sourceLabel}`}
        </span>
      </div>
      {isModified && (
        <button
          type="button"
          onClick={onRestore}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:text-[#F4F6FA] transition-colors cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          Restaurar base
        </button>
      )}
    </div>
  );
};

/**
 * Recurso visual arquitectónico de portada (Dark High-Tech):
 * diagrama interactivo monocromo/obsidiana con énfasis cian en procesos acoplados.
 */
interface ThermoHeroVisualProps {
  onSelectArea: (area: 'mec120' | 'sim-rankine' | 'heat-labs') => void;
}

export const ThermoHeroVisual: React.FC<ThermoHeroVisualProps> = ({ onSelectArea }) => {
  const [hoveredZone, setHoveredZone] = useState<'fluid' | 'ts' | 'heat' | null>(null);

  return (
    <div className="rounded-2xl border border-white/[0.09] bg-[#11161F] p-5 space-y-3.5">
      <div className="flex items-center justify-between gap-2 text-xs text-[#94A3B8]">
        <span className="font-medium text-[#F4F6FA]">Arquitectura acoplada del laboratorio</span>
        <span className="font-mono-num">SI · Kelvin · IAPWS-IF97</span>
      </div>

      <svg
        viewBox="0 0 460 232"
        role="img"
        aria-label="Diagrama interactivo de mecánica de fluidos MEC120, campana T-s de vapor MEC110 y gradiente térmico"
        className="w-full h-auto rounded-xl bg-[#0A0D12] border border-white/[0.07]"
      >
        <defs>
          <linearGradient id="heroThermalGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#A5B4FC" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="heroDomeFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.02" />
          </linearGradient>
          <pattern id="heroGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E2E8F0" strokeWidth="0.5" strokeOpacity="0.06" />
          </pattern>
        </defs>

        <rect width="460" height="232" fill="url(#heroGrid)" />

        {/* Zona 1: Flujo en conducto MEC120 */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Abrir laboratorio MEC120 Fluidos"
          className="cursor-pointer focus:outline-none"
          onClick={() => onSelectArea('mec120')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectArea('mec120');
            }
          }}
          onMouseEnter={() => setHoveredZone('fluid')}
          onMouseLeave={() => setHoveredZone(null)}
        >
          <rect
            x="16"
            y="18"
            width="132"
            height="196"
            rx="10"
            fill="#11161F"
            stroke={hoveredZone === 'fluid' ? '#38BDF8' : 'rgba(226,232,240,0.12)'}
            strokeWidth={hoveredZone === 'fluid' ? '1.5' : '1'}
          />
          <text x="28" y="38" fill="#94A3B8" fontSize="9.5" fontWeight="600" className="font-mono-num">
            02 · MEC120
          </text>
          <text x="28" y="54" fill="#F4F6FA" fontSize="11" fontWeight="700">
            Flujo Interno
          </text>
          <rect x="28" y="72" width="108" height="44" rx="6" fill="#0A0D12" stroke="rgba(226,232,240,0.14)" />
          <line x1="36" y1="84" x2="126" y2="84" stroke="#38BDF8" strokeOpacity="0.7" strokeWidth="1.5" className="ft-flow-dash" />
          <line x1="36" y1="94" x2="128" y2="94" stroke="#38BDF8" strokeWidth="2.1" className="ft-flow-dash" />
          <line x1="36" y1="104" x2="126" y2="104" stroke="#38BDF8" strokeOpacity="0.7" strokeWidth="1.5" className="ft-flow-dash" />
          <text x="28" y="138" fill="#CBD5E1" fontSize="10" className="font-mono-num">
            Re · f (Darcy)
          </text>
          <text x="28" y="155" fill="#94A3B8" fontSize="9.5" className="font-mono-num">
            p = p₀ + ρ·g·h
          </text>
          <text x="28" y="196" fill="#38BDF8" fontSize="10" fontWeight="600">
            Abrir hidráulica →
          </text>
        </g>

        {/* Zona 2: Campana T-s y Ciclo Rankine MEC110 */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Abrir simulador Rankine IF97 MEC110"
          className="cursor-pointer focus:outline-none"
          onClick={() => onSelectArea('sim-rankine')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectArea('sim-rankine');
            }
          }}
          onMouseEnter={() => setHoveredZone('ts')}
          onMouseLeave={() => setHoveredZone(null)}
        >
          <rect
            x="162"
            y="18"
            width="140"
            height="196"
            rx="10"
            fill="#141B27"
            stroke={hoveredZone === 'ts' ? '#38BDF8' : 'rgba(56,189,248,0.38)'}
            strokeWidth={hoveredZone === 'ts' ? '1.6' : '1.1'}
          />
          <text x="174" y="38" fill="#38BDF8" fontSize="9.5" fontWeight="600" className="font-mono-num">
            01 · MEC110
          </text>
          <text x="174" y="54" fill="#F4F6FA" fontSize="11" fontWeight="700">
            Ciclo Rankine T–s
          </text>
          <line x1="178" y1="68" x2="178" y2="158" stroke="#475569" strokeWidth="1.1" />
          <line x1="178" y1="158" x2="288" y2="158" stroke="#475569" strokeWidth="1.1" />
          <text x="170" y="74" fill="#94A3B8" fontSize="8.5" className="font-mono-num">T</text>
          <text x="282" y="168" fill="#94A3B8" fontSize="8.5" className="font-mono-num">s</text>
          <path
            d="M 186 154 Q 222 74 246 88 Q 262 100 282 154 Z"
            fill="url(#heroDomeFill)"
            stroke="#38BDF8"
            strokeWidth="1.2"
            strokeOpacity="0.6"
          />
          <polyline
            points="194,146 196,112 228,112 260,78 260,146 194,146"
            fill="none"
            stroke="#F4F6FA"
            strokeWidth="1.8"
          />
          <circle cx="194" cy="146" r="2.8" fill="#38BDF8" />
          <circle cx="196" cy="112" r="2.8" fill="#38BDF8" />
          <circle cx="260" cy="78" r="3" fill="#38BDF8" />
          <circle cx="260" cy="146" r="2.8" fill="#38BDF8" />
          <text x="174" y="196" fill="#38BDF8" fontSize="10" fontWeight="600">
            Abrir planta IF97 →
          </text>
        </g>

        {/* Zona 3: Gradiente térmico de Transferencia de Calor */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Abrir laboratorios de Transferencia de Calor"
          className="cursor-pointer focus:outline-none"
          onClick={() => onSelectArea('heat-labs')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectArea('heat-labs');
            }
          }}
          onMouseEnter={() => setHoveredZone('heat')}
          onMouseLeave={() => setHoveredZone(null)}
        >
          <rect
            x="316"
            y="18"
            width="128"
            height="196"
            rx="10"
            fill="#11161F"
            stroke={hoveredZone === 'heat' ? '#38BDF8' : 'rgba(226,232,240,0.12)'}
            strokeWidth={hoveredZone === 'heat' ? '1.5' : '1'}
          />
          <text x="328" y="38" fill="#94A3B8" fontSize="9.5" fontWeight="600" className="font-mono-num">
            03 · CALOR
          </text>
          <text x="328" y="54" fill="#F4F6FA" fontSize="11" fontWeight="700">
            Flujo Térmico
          </text>
          <rect x="328" y="72" width="104" height="44" rx="6" fill="url(#heroThermalGrad)" stroke="rgba(226,232,240,0.14)" />
          <line x1="336" y1="94" x2="420" y2="94" stroke="#F4F6FA" strokeWidth="1.8" className="ft-flow-dash" />
          <polygon points="425,94 416,89 416,99" fill="#F4F6FA" />
          <text x="328" y="138" fill="#CBD5E1" fontSize="10" className="font-mono-num">
            T₁ → q̇ → T₂
          </text>
          <text x="328" y="155" fill="#94A3B8" fontSize="9.5" className="font-mono-num">
            Bi · LMTD · T⁴(K)
          </text>
          <text x="328" y="196" fill="#38BDF8" fontSize="10" fontWeight="600">
            Abrir 5 labs →
          </text>
        </g>
      </svg>

      <div className="text-xs text-[#94A3B8]">
        Selecciona cualquiera de los tres bloques técnicos para acceder directamente a su simulador.
      </div>
    </div>
  );
};

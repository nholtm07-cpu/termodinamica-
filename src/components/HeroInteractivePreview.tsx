import React, { useMemo, useState } from 'react';
import { ArrowRight, Droplets, Flame, Gauge } from 'lucide-react';
import { formatCL } from '../core/thermo/units';
import type { CourseId } from '../data/site-content';

interface HeroInteractivePreviewProps {
  onOpenSimulator: (courseId: CourseId) => void;
}

const PREVIEW_TABS: Array<{
  id: CourseId;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  accentText: string;
  accentHex: string;
}> = [
  { id: 'mec110', label: 'Termodinámica', shortLabel: 'Termo', icon: Gauge, accentText: 'text-[#38BDF8]', accentHex: '#38BDF8' },
  { id: 'mec120', label: 'Fluidos', shortLabel: 'Fluidos', icon: Droplets, accentText: 'text-[#34D399]', accentHex: '#34D399' },
  { id: 'heat', label: 'Calor', shortLabel: 'Calor', icon: Flame, accentText: 'text-[#FB923C]', accentHex: '#FB923C' },
];

export const HeroInteractivePreview: React.FC<HeroInteractivePreviewProps> = ({
  onOpenSimulator,
}) => {
  const [discipline, setDiscipline] = useState<CourseId>('mec110');
  const [tempHotC, setTempHotC] = useState(500); // °C (Carnot / Rankine reference)
  const [velocityMs, setVelocityMs] = useState(2.0); // m/s (MEC120 pipe flow)
  const [thicknessM, setThicknessM] = useState(0.25); // m (Fourier roof wall)

  // Real SI calculations (no fake numbers)
  const thermoCalc = useMemo(() => {
    const TL = 298.15; // 25 °C en Kelvin
    const TH = tempHotC + 273.15;
    const etaPct = (1 - TL / TH) * 100;
    const points: string[] = [];
    for (let i = 0; i <= 24; i++) {
      const tC = 150 + (i / 24) * 750;
      const eta = (1 - TL / (tC + 273.15)) * 100;
      const x = 36 + (i / 24) * 324;
      const y = 148 - (eta / 85) * 116;
      points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    const activeX = 36 + ((tempHotC - 150) / 750) * 324;
    const activeY = 148 - (etaPct / 85) * 116;
    return { TH, etaPct, polyline: points.join(' '), activeX, activeY };
  }, [tempHotC]);

  const fluidCalc = useMemo(() => {
    const rho = 998.2;
    const mu = 1.002e-3;
    const D = 0.1;
    const re = (rho * velocityMs * D) / mu;
    const regime = re < 2300 ? 'Laminar' : re < 4000 ? 'Transición' : 'Turbulento';
    const isLaminar = re < 2300;
    // Velocity profile curve x-offset
    const peak = 58 + (velocityMs / 6) * 84;
    const profilePath = isLaminar
      ? `M 96 42 Q ${96 + peak} 90 96 138`
      : `M 96 42 C ${96 + peak * 0.92} 48, ${96 + peak} 62, ${96 + peak} 90 C ${96 + peak} 118, ${96 + peak * 0.92} 132, 96 138`;
    return { re, regime, profilePath, peak };
  }, [velocityMs]);

  const heatCalc = useMemo(() => {
    const k = 0.8; // W/(m·K) hormigón
    const T1 = 15;
    const T2 = 4;
    const qFlux = (k * (T1 - T2)) / thicknessM; // W/m²
    const wallWidth = 56 + ((thicknessM - 0.05) / 0.4) * 180;
    const xStart = 76;
    const xEnd = xStart + wallWidth;
    return { qFlux, xStart, xEnd, wallWidth };
  }, [thicknessM]);

  const activeMeta = PREVIEW_TABS.find((t) => t.id === discipline) ?? PREVIEW_TABS[0];

  return (
    <div className="rounded-2xl border border-white/[0.12] bg-[#0D131F]/90 backdrop-blur-md p-5 sm:p-6 shadow-2xl space-y-5">
      {/* Cabecera de la tarjeta interactiva */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-[#9BA8BC]">
          Vista rápida interactiva · Motor SI en vivo
        </span>
        <span className={`font-mono-num text-xs font-semibold ${activeMeta.accentText}`}>
          {discipline === 'mec110'
            ? 'η_Carnot = 1 − T_L / T_H'
            : discipline === 'mec120'
              ? 'Re = ρ·V·D / μ'
              : 'q″ = k·ΔT / L'}
        </span>
      </div>

      {/* Selector limpio de los 3 ramos */}
      <div
        role="tablist"
        aria-label="Seleccionar disciplina en vista rápida"
        className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#070A10] border border-white/[0.08]"
      >
        {PREVIEW_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = discipline === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setDiscipline(tab.id)}
              className={`inline-flex items-center justify-center gap-1.5 px-2 sm:px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-[#172133] text-[#F5F7FB] shadow-xs'
                  : 'text-[#9BA8BC] hover:text-[#F5F7FB]'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 shrink-0 ${active ? tab.accentText : 'text-[#64748B]'}`} aria-hidden="true" />
              <span className="sm:hidden">{tab.shortLabel}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Lienzo SVG reactivo */}
      <div className="rounded-xl bg-[#070A10] border border-white/[0.08] p-3">
        {discipline === 'mec110' && (
          <svg
            viewBox="0 0 380 176"
            role="img"
            aria-label={`Curva de eficiencia límite de Carnot para T_H igual a ${tempHotC} grados Celsius`}
            className="w-full h-auto"
          >
            <defs>
              <linearGradient id="previewCyanArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.01" />
              </linearGradient>
            </defs>
            {/* Ejes */}
            <line x1="36" y1="20" x2="36" y2="148" stroke="#334155" strokeWidth="1" />
            <line x1="36" y1="148" x2="364" y2="148" stroke="#334155" strokeWidth="1" />
            <line x1="36" y1="80" x2="364" y2="80" stroke="#1E293B" strokeDasharray="3 4" strokeWidth="1" />
            <text x="12" y="28" fill="#9BA8BC" fontSize="9.5" className="font-mono-num">η %</text>
            <text x="320" y="166" fill="#9BA8BC" fontSize="9.5" className="font-mono-num">T_H [°C]</text>

            {/* Área y curva */}
            <polygon
              points={`36,148 ${thermoCalc.polyline} 360,148`}
              fill="url(#previewCyanArea)"
            />
            <polyline
              points={thermoCalc.polyline}
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {/* Punto activo */}
            <line
              x1={thermoCalc.activeX}
              y1={thermoCalc.activeY}
              x2={thermoCalc.activeX}
              y2="148"
              stroke="#38BDF8"
              strokeDasharray="3 3"
              strokeOpacity="0.6"
            />
            <circle cx={thermoCalc.activeX} cy={thermoCalc.activeY} r="5.5" fill="#F5F7FB" stroke="#38BDF8" strokeWidth="2.5" />
            <text
              x={Math.min(276, Math.max(46, thermoCalc.activeX - 28))}
              y={Math.max(24, thermoCalc.activeY - 12)}
              fill="#F5F7FB"
              fontSize="10.5"
              fontWeight="700"
              className="font-mono-num"
            >
              η = {formatCL(thermoCalc.etaPct, 1)} %
            </text>
          </svg>
        )}

        {discipline === 'mec120' && (
          <svg
            viewBox="0 0 380 176"
            role="img"
            aria-label={`Perfil de velocidad en tubería para velocidad media ${velocityMs} metros por segundo`}
            className="w-full h-auto"
          >
            {/* Paredes de tubería */}
            <rect x="24" y="34" width="332" height="112" rx="8" fill="#0C131F" stroke="#34D399" strokeOpacity="0.5" strokeWidth="1.5" />
            {/* Líneas de corriente */}
            <line x1="36" y1="62" x2="344" y2="62" stroke="#34D399" strokeOpacity="0.35" strokeWidth="1.5" className="ft-flow-dash" />
            <line x1="36" y1="90" x2="344" y2="90" stroke="#34D399" strokeWidth="2.2" className="ft-flow-dash" />
            <line x1="36" y1="118" x2="344" y2="118" stroke="#34D399" strokeOpacity="0.35" strokeWidth="1.5" className="ft-flow-dash" />
            {/* Perfil de velocidades */}
            <line x1="96" y1="42" x2="96" y2="138" stroke="#64748B" strokeDasharray="3 3" strokeWidth="1" />
            <path d={fluidCalc.profilePath} fill="rgba(52, 211, 153, 0.16)" stroke="#34D399" strokeWidth="2.4" />
            <text x="24" y="22" fill="#9BA8BC" fontSize="10" className="font-mono-num">
              Tubería agua 20 °C (D = 0,10 m) · Perfil {fluidCalc.regime}
            </text>
            <text x="24" y="164" fill="#34D399" fontSize="10.5" fontWeight="600" className="font-mono-num">
              Re = {formatCL(fluidCalc.re, 0)} ({fluidCalc.regime})
            </text>
          </svg>
        )}

        {discipline === 'heat' && (
          <svg
            viewBox="0 0 380 176"
            role="img"
            aria-label={`Gradiente térmico en pared de espesor ${thicknessM} metros`}
            className="w-full h-auto"
          >
            <defs>
              <linearGradient id="previewHeatWall" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#F97316" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.35" />
              </linearGradient>
            </defs>
            {/* Bloque pared */}
            <rect
              x={heatCalc.xStart}
              y="34"
              width={heatCalc.wallWidth}
              height="102"
              rx="6"
              fill="url(#previewHeatWall)"
              stroke="#FB923C"
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
            {/* Línea de temperatura T(x) */}
            <line
              x1={heatCalc.xStart}
              y1="52"
              x2={heatCalc.xEnd}
              y2="118"
              stroke="#F5F7FB"
              strokeWidth="2.4"
            />
            <circle cx={heatCalc.xStart} cy="52" r="4" fill="#FB923C" />
            <circle cx={heatCalc.xEnd} cy="118" r="4" fill="#38BDF8" />
            <text x="18" y="56" fill="#FB923C" fontSize="10" fontWeight="600" className="font-mono-num">
              T₁ 15°C
            </text>
            <text x={Math.min(324, heatCalc.xEnd + 8)} y="122" fill="#38BDF8" fontSize="10" fontWeight="600" className="font-mono-num">
              T₂ 4°C
            </text>
            <text x="18" y="160" fill="#D4DCE8" fontSize="10" className="font-mono-num">
              Espesor L = {formatCL(thicknessM, 2)} m · Flujo q″ = {formatCL(heatCalc.qFlux, 1)} W/m²
            </text>
          </svg>
        )}
      </div>

      {/* Control deslizante en vivo */}
      <div className="space-y-2.5">
        {discipline === 'mec110' && (
          <>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="hero-preview-slider" className="font-medium text-[#D4DCE8]">
                Temperatura foco caliente T_H
              </label>
              <span className="font-mono-num font-bold text-[#38BDF8]">
                {formatCL(tempHotC, 0)} °C ({formatCL(thermoCalc.TH, 1)} K)
              </span>
            </div>
            <input
              id="hero-preview-slider"
              type="range"
              min={150}
              max={900}
              step={10}
              value={tempHotC}
              onChange={(e) => setTempHotC(Number(e.target.value))}
              className="ft-slider"
            />
          </>
        )}

        {discipline === 'mec120' && (
          <>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="hero-preview-slider" className="font-medium text-[#D4DCE8]">
                Velocidad media del agua V
              </label>
              <span className="font-mono-num font-bold text-[#34D399]">
                {formatCL(velocityMs, 2)} m/s · Re {formatCL(fluidCalc.re, 0)}
              </span>
            </div>
            <input
              id="hero-preview-slider"
              type="range"
              min={0.02}
              max={6.0}
              step={0.02}
              value={velocityMs}
              onChange={(e) => setVelocityMs(Number(e.target.value))}
              className="ft-slider"
            />
          </>
        )}

        {discipline === 'heat' && (
          <>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="hero-preview-slider" className="font-medium text-[#D4DCE8]">
                Espesor de pared de hormigón L
              </label>
              <span className="font-mono-num font-bold text-[#FB923C]">
                {formatCL(thicknessM, 2)} m · {formatCL(heatCalc.qFlux, 1)} W/m²
              </span>
            </div>
            <input
              id="hero-preview-slider"
              type="range"
              min={0.05}
              max={0.45}
              step={0.01}
              value={thicknessM}
              onChange={(e) => setThicknessM(Number(e.target.value))}
              className="ft-slider"
            />
          </>
        )}
      </div>

      {/* Único enlace claro hacia el simulador completo */}
      <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between gap-3">
        <span className="text-xs text-[#9BA8BC]">
          {discipline === 'mec110'
            ? 'Motor IAPWS-IF97 y ciclos de potencia'
            : discipline === 'mec120'
              ? 'Darcy–Weisbach, Swamee–Jain e hidrostática'
              : 'Conducción Fourier, Biot y LMTD/NTU'}
        </span>
        <button
          type="button"
          onClick={() => onOpenSimulator(discipline)}
          className={`inline-flex items-center gap-1.5 text-sm font-semibold ${activeMeta.accentText} hover:text-[#F5F7FB] transition-colors duration-150 cursor-pointer whitespace-nowrap group`}
        >
          <span>Abrir simulador completo</span>
          <ArrowRight
            className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
};

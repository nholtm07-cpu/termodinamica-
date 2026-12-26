import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Download, ListOrdered } from 'lucide-react';
import type { SolvedStep } from '../core/contracts';
import { MathBlock } from './MathBlock';

interface PizarraProfesorProps {
  title: string;
  steps: SolvedStep[];
  onExportJson?: () => void;
}

export const PizarraProfesor: React.FC<PizarraProfesorProps> = ({
  title,
  steps,
  onExportJson,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const safeIndex = Math.min(activeIndex, Math.max(0, steps.length - 1));
  const current = steps[safeIndex];

  if (!steps.length) {
    return (
      <section className="rounded-2xl border border-white/[0.08] bg-[#11161F] p-6">
        <h3 className="font-display text-base font-semibold text-[#F4F6FA]">
          Pizarra del Profesor
        </h3>
        <p className="mt-2 text-sm text-[#A8B3C5]">
          Ajusta un parámetro dentro del dominio físico válido para generar la secuencia de cálculo paso a paso.
        </p>
      </section>
    );
  }

  return (
    <section
      aria-label="Pizarra del Profesor"
      className="rounded-2xl border border-white/[0.08] bg-[#11161F] overflow-hidden"
    >
      {/* Encabezado de instrumento docente */}
      <div className="px-6 py-4 border-b border-white/[0.08] bg-[#0D1118] flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-[#38BDF8]">
            Desarrollo matemático guiado · {steps.length} etapas sincronizadas
          </div>
          <h3 className="font-display text-base sm:text-lg font-bold text-[#F4F6FA] mt-0.5">
            Pizarra del Profesor — {title}
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-white/[0.1] bg-[#11161F] text-[#F4F6FA] hover:border-[#38BDF8]/60 transition-colors whitespace-nowrap cursor-pointer"
          >
            <ListOrdered className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
            {showAll ? 'Modo paso a paso' : `Ver todo (${steps.length} pasos)`}
          </button>
          {onExportJson && (
            <button
              type="button"
              onClick={onExportJson}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-white/[0.1] bg-[#11161F] text-[#F4F6FA] hover:border-[#38BDF8]/60 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
              Exportar memoria
            </button>
          )}
        </div>
      </div>

      {/* Selector de etapas + barra de progreso */}
      {!showAll && (
        <div className="px-6 py-3.5 border-b border-white/[0.08] bg-[#0A0D12] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Etapas de cálculo">
              {steps.map((st, idx) => {
                const active = idx === safeIndex;
                return (
                  <button
                    key={st.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveIndex(idx)}
                    className={`min-w-[2.25rem] h-8 px-2.5 text-xs font-mono-num font-semibold rounded-lg border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#38BDF8] text-[#06101C] border-[#38BDF8]'
                        : idx < safeIndex
                          ? 'bg-[#171E2B] text-[#F4F6FA] border-white/[0.12] hover:border-[#38BDF8]/60'
                          : 'bg-[#11161F] text-[#94A3B8] border-white/[0.07] hover:text-[#F4F6FA] hover:border-white/[0.18]'
                    }`}
                  >
                    {st.stepNumber}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-mono-num text-[#94A3B8] mr-1">
                Paso {safeIndex + 1}/{steps.length}
              </span>
              <button
                type="button"
                disabled={safeIndex === 0}
                onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                aria-label="Paso anterior"
                className="p-1.5 rounded-lg border border-white/[0.09] bg-[#11161F] text-[#F4F6FA] disabled:opacity-40 hover:border-[#38BDF8]/60 cursor-pointer disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={safeIndex === steps.length - 1}
                onClick={() => setActiveIndex((i) => Math.min(steps.length - 1, i + 1))}
                aria-label="Paso siguiente"
                className="p-1.5 rounded-lg border border-white/[0.09] bg-[#11161F] text-[#F4F6FA] disabled:opacity-40 hover:border-[#38BDF8]/60 cursor-pointer disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="h-1 w-full rounded-full bg-white/[0.07] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#38BDF8] transition-all duration-200"
              style={{ width: `${((safeIndex + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Desarrollo del paso */}
      <div className="p-6 space-y-6">
        {(showAll ? steps : [current]).map((step) => (
          <article
            key={step.id}
            className="border-b border-white/[0.08] last:border-b-0 pb-6 last:pb-0 space-y-4"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h4 className="font-display text-sm sm:text-base font-bold text-[#F4F6FA]">
                <span className="font-mono-num text-[#38BDF8] mr-2">
                  {String(step.stepNumber).padStart(2, '0')}.
                </span>
                {step.title}
              </h4>
              <span className="font-mono-num text-sm sm:text-base font-bold text-[#38BDF8]">
                {step.resultValue}{' '}
                <span className="text-xs text-[#94A3B8] font-normal">{step.unit}</span>
              </span>
            </div>

            <p className="text-sm text-[#CBD5E1] leading-relaxed max-w-prose">{step.purpose}</p>

            <div className="rounded-xl border border-white/[0.08] bg-[#0A0D12] px-4 py-3 text-[#F4F6FA]">
              <MathBlock latex={step.equationLatex} display />
            </div>

            {step.substitutions.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {step.substitutions.map((sub, idx) => (
                  <div
                    key={`${step.id}-sub-${idx}`}
                    className="rounded-lg border border-white/[0.07] bg-[#0D1118] px-3.5 py-2 flex items-center justify-between gap-2 text-xs"
                  >
                    <span className="text-[#94A3B8]">
                      <MathBlock latex={sub.symbol} />
                    </span>
                    <span className="font-mono-num text-[#F4F6FA] font-semibold">
                      {sub.value}{' '}
                      <span className="text-[#94A3B8] font-normal">{sub.unit}</span>
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1 text-xs sm:text-sm">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-[#34D399]">
                  Interpretación física
                </div>
                <p className="text-[#CBD5E1] leading-relaxed text-xs sm:text-[13px]">
                  {step.interpretation}
                </p>
              </div>

              {step.assumptions.length > 0 && (
                <div className="space-y-1 md:border-l md:border-white/[0.08] md:pl-4">
                  <div className="text-xs font-semibold text-[#94A3B8]">
                    Supuestos aplicados
                  </div>
                  <p className="text-[#A8B3C5] leading-relaxed text-xs sm:text-[13px]">
                    {step.assumptions.join(' · ')}
                  </p>
                </div>
              )}
            </div>

            {step.warning && (
              <div
                role="alert"
                className="rounded-xl border border-[#F87171]/35 bg-[#181216] px-4 py-2.5 text-xs text-[#FCA5A5]"
              >
                ▲ Advertencia física: {step.warning}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};

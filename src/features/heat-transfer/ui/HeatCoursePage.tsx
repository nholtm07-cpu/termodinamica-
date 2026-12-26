import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, HelpCircle } from 'lucide-react';
import { MathBlock } from '../../../components/MathBlock';
import { PedagogicBlock } from '../../../components/ui/LabPrimitives';
import { HEAT_LESSONS, type HeatLesson } from '../content/lessons';
import type { HeatCaseId } from '../domain/models';

interface HeatCoursePageProps {
  selectedLessonId: string;
  onSelectLesson: (id: string) => void;
  completedLessons: string[];
  onToggleComplete: (id: string) => void;
  onOpenCaseInWorkshop: (caseId: HeatCaseId) => void;
  compactDrawer?: boolean;
}

export const HeatCoursePage: React.FC<HeatCoursePageProps> = ({
  selectedLessonId,
  onSelectLesson,
  completedLessons,
  onToggleComplete,
  onOpenCaseInWorkshop,
  compactDrawer = false,
}) => {
  const activeLesson: HeatLesson =
    HEAT_LESSONS.find((l) => l.id === selectedLessonId) ?? HEAT_LESSONS[0];
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showDerivation, setShowDerivation] = useState(true);

  const chosenIdx = selectedAnswers[activeLesson.id];
  const isCompleted = completedLessons.includes(activeLesson.id);

  return (
    <div className="space-y-5">
      {/* Selector compacto de lecciones (sin robar ancho editorial al texto) */}
      <nav aria-label="Temario de Transferencia de Calor" className="flex flex-wrap gap-1.5">
        {HEAT_LESSONS.map((lesson) => {
          const active = lesson.id === activeLesson.id;
          const done = completedLessons.includes(lesson.id);
          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => onSelectLesson(lesson.id)}
              title={lesson.title}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono-num rounded-lg border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-[#17273C] text-[#F5F7FB] border-[#38BDF8] font-semibold'
                  : 'bg-[#0F1521] text-[#9BA8BC] border-white/[0.1] hover:text-[#F5F7FB] hover:border-white/[0.22]'
              }`}
            >
              <span>{lesson.id}</span>
              {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#34D399]" aria-label="Completada" />}
            </button>
          );
        })}
      </nav>

      {/* Contenido de lección a ancho editorial cómodo */}
      <article
        className={
          compactDrawer
            ? 'space-y-4 text-xs'
            : 'ft-panel p-5 sm:p-8 space-y-6'
        }
      >
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/[0.08] pb-4">
          <div className="space-y-1">
            <div className="text-xs text-[#38BDF8] font-mono-num font-medium">
              {activeLesson.id} · {activeLesson.difficulty} · {activeLesson.cengelRef}
            </div>
            <h2 className="font-display text-xl font-bold text-[#F4F6FA] tracking-tight">
              {activeLesson.title}
            </h2>
            <p className="text-xs text-[#94A3B8]">{activeLesson.linkedNote}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!compactDrawer && (
              <button
                type="button"
                onClick={() => onToggleComplete(activeLesson.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                  isCompleted
                    ? 'bg-[#34D399]/15 border-[#34D399]/40 text-[#34D399]'
                    : 'bg-[#0D1118] border-white/[0.1] text-[#F4F6FA] hover:border-[#34D399]/50'
                }`}
              >
                {isCompleted ? 'Lección completada ✓' : 'Marcar como leída'}
              </button>
            )}
            {activeLesson.linkedCase && !compactDrawer && (
              <button
                type="button"
                onClick={() => onOpenCaseInWorkshop(activeLesson.linkedCase!)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-[#38BDF8] text-[#0A0D12] hover:bg-[#7DD3FC] transition-colors cursor-pointer whitespace-nowrap"
              >
                Practicar {activeLesson.linkedCase}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Pregunta física inicial */}
        <div className="ft-well p-4 space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#38BDF8]">
            <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Pregunta física inicial</span>
          </div>
          <p className="text-sm text-[#F4F6FA] leading-relaxed">{activeLesson.physicalQuestion}</p>
        </div>

        {/* Analogía y distinción clave */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <PedagogicBlock kind="concept" title="Explicación intuitiva y analogía">
            {activeLesson.analogy}
          </PedagogicBlock>
          <PedagogicBlock kind="dimensional" title="Distinción clave que evita errores">
            {activeLesson.keyDistinction}
          </PedagogicBlock>
        </div>

        {/* Diccionario de variables de la lección */}
        <div className="space-y-2">
          <h3 className="font-display text-sm font-bold text-[#F4F6FA]">
            Significado de cada símbolo y unidad SI
          </h3>
          <div className="overflow-x-auto border border-white/[0.08] rounded-xl">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-[#11161F] text-[#94A3B8] border-b border-white/[0.08]">
                <tr>
                  <th className="py-2.5 px-3 font-semibold">Símbolo</th>
                  <th className="py-2.5 px-3 font-semibold">Significado</th>
                  <th className="py-2.5 px-3 font-semibold">Unidad SI</th>
                  <th className="py-2.5 px-3 font-semibold">Observación</th>
                </tr>
              </thead>
              <tbody className="bg-[#0D1118] divide-y divide-white/[0.06]">
                {activeLesson.variables.map((v, i) => (
                  <tr key={i} className="hover:bg-white/[0.03]">
                    <td className="py-2 px-3 text-[#38BDF8]">
                      <MathBlock latex={v.symbol} />
                    </td>
                    <td className="py-2 px-3 text-[#F4F6FA] font-medium">{v.name}</td>
                    <td className="py-2 px-3 font-mono-num text-[#FBBF24]">{v.unit}</td>
                    <td className="py-2 px-3 text-[#94A3B8]">{v.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Fórmula simbólica y derivación */}
        <div className="ft-well p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-sm font-bold text-[#F4F6FA]">
              Modelo matemático y condiciones de aplicación
            </h3>
            <button
              type="button"
              onClick={() => setShowDerivation((s) => !s)}
              className="text-xs font-medium text-[#38BDF8] hover:text-[#7DD3FC] cursor-pointer"
            >
              {showDerivation ? 'Ocultar derivación' : 'Ver de dónde sale la fórmula'}
            </button>
          </div>

          <MathBlock latex={activeLesson.formulaLatex} display className="text-sm text-[#38BDF8]" />

          <ul className="list-disc list-inside text-xs text-[#94A3B8] space-y-1">
            {activeLesson.assumptions.map((a, idx) => (
              <li key={idx}>{a}</li>
            ))}
          </ul>

          {showDerivation && (
            <div className="pt-2.5 border-t border-white/[0.08] text-xs text-[#CBD5E1] leading-relaxed">
              <strong className="text-[#38BDF8]">Derivación física:</strong> {activeLesson.derivation}
            </div>
          )}
        </div>

        {/* Ejemplo miniatura y error típico */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <PedagogicBlock kind="formula" title="Ejemplo numérico rápido">
            <div className="space-y-2">
              <p className="text-xs text-[#94A3B8]">{activeLesson.miniExample.statement}</p>
              <MathBlock
                latex={activeLesson.miniExample.calculationLatex}
                display
                className="text-xs text-[#38BDF8]"
              />
              <p className="text-xs text-[#F4F6FA]">{activeLesson.miniExample.interpretation}</p>
            </div>
          </PedagogicBlock>

          <PedagogicBlock kind="mistake" title="Error típico de certamen a evitar">
            {activeLesson.commonMistake}
          </PedagogicBlock>
        </div>

        {/* Comprobación rápida interactiva */}
        <div className="ft-well p-4 space-y-3">
          <h3 className="font-display text-sm font-bold text-[#F4F6FA]">
            Comprobación rápida
          </h3>
          <p className="text-xs text-[#F4F6FA] leading-relaxed">{activeLesson.quickCheck.question}</p>
          <div className="flex flex-wrap gap-2">
            {activeLesson.quickCheck.options.map((opt, idx) => {
              const selected = chosenIdx === idx;
              const isRight = idx === activeLesson.quickCheck.correctIndex;
              let cls = 'bg-[#11161F] border-white/[0.1] text-[#F4F6FA] hover:border-[#38BDF8]/60';
              if (chosenIdx !== undefined) {
                if (isRight) cls = 'bg-[#34D399]/15 border-[#34D399]/60 text-[#34D399]';
                else if (selected) cls = 'bg-[#F87171]/15 border-[#F87171]/60 text-[#F87171]';
              }
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    setSelectedAnswers((prev) => ({ ...prev, [activeLesson.id]: idx }))
                  }
                  className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {chosenIdx !== undefined && (
            <p
              role="status"
              className={`text-xs leading-relaxed ${
                chosenIdx === activeLesson.quickCheck.correctIndex
                  ? 'text-[#34D399]'
                  : 'text-[#FBBF24]'
              }`}
            >
              {activeLesson.quickCheck.feedback}
            </p>
          )}
        </div>
      </article>
    </div>
  );
};

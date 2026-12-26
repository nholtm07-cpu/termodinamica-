import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, HelpCircle, SlidersHorizontal } from 'lucide-react';
import { LESSONS, MEC110_UNITS, type LessonItem } from '../../../content/mec110/lessons';
import type { DepthLevel } from '../../../core/contracts';
import { solveIdealGasClosedProcess, type ClosedProcessType } from '../../../core/thermo/idealGas';
import { formatCL } from '../../../core/thermo/units';
import { MathBlock } from '../../../components/MathBlock';
import {
  ModuleHero,
  PedagogicBlock,
} from '../../../components/ui/LabPrimitives';

interface CatedraViewProps {
  selectedLessonId: string;
  onSelectLesson: (id: string) => void;
  depthLevel: DepthLevel;
  onChangeDepthLevel: (lvl: DepthLevel) => void;
  completedLessons: string[];
  onToggleLessonComplete: (id: string) => void;
  onOpenSimulatorTab: (tab: 'sim-boltzmann' | 'sim-carnot' | 'sim-brayton' | 'sim-rankine' | 'tools') => void;
}

const DEPTH_LABELS: Array<{ id: DepthLevel; label: string; desc: string }> = [
  { id: 'desde-cero', label: 'Desde cero', desc: 'Lenguaje cotidiano y analogías' },
  { id: 'universitario', label: 'Universitario', desc: 'Rigor y derivación formal' },
  { id: 'certamen', label: 'Certamen', desc: 'Atajos, trampas y verificación' },
];

export const CatedraView: React.FC<CatedraViewProps> = ({
  selectedLessonId,
  onSelectLesson,
  depthLevel,
  onChangeDepthLevel,
  completedLessons,
  onToggleLessonComplete,
  onOpenSimulatorTab,
}) => {
  const [unitFilter, setUnitFilter] = useState<'ALL' | LessonItem['unitId']>('ALL');
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);

  // Micro-laboratorio interactivo para Unidad I-II (Gas Ideal Sistema Cerrado MEC110_3-4)
  const [showQuickLab, setShowQuickLab] = useState(false);
  const [procType, setProcType] = useState<ClosedProcessType>('polytropic');
  const [mKg, setMKg] = useState(1.2);
  const [p1KPa, setP1KPa] = useState(200);
  const [V1M3, setV1M3] = useState(0.5);
  const [V2M3, setV2M3] = useState(1.0);
  const [T1C, setT1C] = useState(25);
  const [nPoly, setNPoly] = useState(1.3);

  const filteredLessons = useMemo(
    () => (unitFilter === 'ALL' ? LESSONS : LESSONS.filter((l) => l.unitId === unitFilter)),
    [unitFilter]
  );

  const lesson = useMemo(
    () => LESSONS.find((l) => l.id === selectedLessonId) ?? LESSONS[0],
    [selectedLessonId]
  );

  const isCompleted = completedLessons.includes(lesson.id);
  const levelContent = lesson.levels[depthLevel];

  const handleSelectLesson = (id: string) => {
    onSelectLesson(id);
    setSelectedOption(null);
    setShowHint(false);
  };

  const quickLabResult = useMemo(
    () =>
      solveIdealGasClosedProcess({
        process: procType,
        mKg,
        p1KPa,
        V1M3,
        V2M3,
        T1C,
        nPolytropic: nPoly,
      }),
    [procType, mKg, p1KPa, V1M3, V2M3, T1C, nPoly]
  );

  return (
    <div className="space-y-6">
      <ModuleHero
        eyebrow="MEC110 · Fase 01 · Teoría y Cátedra Interactiva"
        title="El Profesor al Lado: De los fundamentos al ciclo de vapor"
        subtitle="Los tres niveles comparten exactamente el mismo motor de cálculo físico; solo varía el grado de formalidad matemática y la estrategia de examen."
        accent="cyan"
        rightSlot={
          <div
            role="group"
            aria-label="Nivel de profundidad pedagógica"
            className="inline-flex flex-wrap items-center gap-1 bg-[#0D1118] p-1 rounded-xl border border-white/[0.08]"
          >
            {DEPTH_LABELS.map((d) => {
              const active = depthLevel === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChangeDepthLevel(d.id)}
                  title={d.desc}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#38BDF8] text-[#0A0D12]'
                      : 'text-[#94A3B8] hover:text-[#F4F6FA]'
                  }`}
                >
                  {d.label}
                </button>
              );
            })}
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => setUnitFilter('ALL')}
            className={`px-3 py-1.5 rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
              unitFilter === 'ALL'
                ? 'bg-[#171E2B] border-[#38BDF8]/60 text-[#F4F6FA] font-semibold'
                : 'bg-[#0D1118] border-white/[0.08] text-[#94A3B8] hover:text-[#F4F6FA] hover:border-white/[0.16]'
            }`}
          >
            Todas las unidades ({LESSONS.length})
          </button>
          {MEC110_UNITS.map((u) => (
            <button
              key={u.id}
              type="button"
              onClick={() => setUnitFilter(u.id)}
              className={`px-3 py-1.5 rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                unitFilter === u.id
                  ? 'bg-[#171E2B] border-[#38BDF8]/60 text-[#F4F6FA] font-semibold'
                  : 'bg-[#0D1118] border-white/[0.08] text-[#94A3B8] hover:text-[#F4F6FA] hover:border-white/[0.16]'
              }`}
            >
              {u.code}
            </button>
          ))}
        </div>
      </ModuleHero>

      {/* Selector rápido horizontal de lecciones filtradas (compacto, sin robar columnas al texto) */}
      {filteredLessons.length > 1 && (
        <div className="flex flex-wrap items-center gap-1.5">
          {filteredLessons.map((item) => {
            const active = item.id === lesson.id;
            const done = completedLessons.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectLesson(item.id)}
                aria-current={active ? 'step' : undefined}
                title={item.title}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono-num transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#17273C] border-[#38BDF8] text-[#F5F7FB] font-semibold'
                    : 'bg-[#0F1521] border-white/[0.1] text-[#9BA8BC] hover:text-[#F5F7FB] hover:border-white/[0.22]'
                }`}
              >
                <span>{item.id}</span>
                {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#34D399]" aria-label="Completada" />}
              </button>
            );
          })}
        </div>
      )}

      {/* Lector estructurado en 3 fases pedagógicas a ancho editorial completo */}
      <article className="space-y-6">
        <div className="ft-panel p-5 sm:p-8 space-y-8">
            {/* Cabecera de lección */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <div className="text-xs text-[#94A3B8] font-mono-num">
                  {lesson.id} · {lesson.unitTitle} · {lesson.cengelRef}
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F4F6FA] mt-1 tracking-tight">
                  {lesson.title}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleLessonComplete(lesson.id)}
                  aria-pressed={isCompleted}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                    isCompleted
                      ? 'bg-[#34D399]/15 text-[#34D399] border-[#34D399]/40'
                      : 'bg-[#0D1118] text-[#F4F6FA] border-white/[0.1] hover:border-[#34D399]/50'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  {isCompleted ? 'Lección completada' : 'Marcar completada'}
                </button>

                {lesson.simulatorLink && (
                  <button
                    type="button"
                    onClick={() => onOpenSimulatorTab(lesson.simulatorLink!.tab)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#38BDF8] text-[#0A0D12] hover:bg-[#7DD3FC] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {lesson.simulatorLink.label}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* FASE A: Comprensión Física (Bloques 1-4) */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-[11px] font-mono-num uppercase tracking-[0.14em] text-[#38BDF8]">
                <span>Fase A</span>
                <span className="h-px flex-1 bg-white/[0.08]" aria-hidden="true" />
                <span className="text-[#94A3B8]">Comprensión física y variables</span>
              </div>

              <PedagogicBlock kind="concept" title="1. Pregunta física inicial">
                <p className="text-sm sm:text-base text-[#F4F6FA] font-medium leading-relaxed">
                  {lesson.initialQuestion}
                </p>
              </PedagogicBlock>

              <section className="space-y-3">
                <h3 className="text-xs font-semibold text-[#F4F6FA]">
                  2. Desarrollo conceptual · Enfoque {DEPTH_LABELS.find((d) => d.id === depthLevel)?.label}
                </h3>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">{levelContent.explanation}</p>
                <PedagogicBlock kind="interpretation" title="Idea física clave">
                  {levelContent.analogyOrInsight}
                </PedagogicBlock>
                {levelContent.extraMathNote && (
                  <p className="text-xs font-mono-num text-[#38BDF8] bg-[#0D1118] border border-white/[0.08] rounded-lg px-3.5 py-2.5">
                    {levelContent.extraMathNote}
                  </p>
                )}
              </section>

              <section className="space-y-2">
                <h3 className="text-xs font-semibold text-[#94A3B8]">
                  3. Esquema del sistema físico
                </h3>
                <LessonDiagramSVG kind={lesson.diagramKind} />
                <p className="text-xs text-[#94A3B8]">{lesson.diagramCaption}</p>
              </section>

              <section className="space-y-2.5">
                <h3 className="text-xs font-semibold text-[#94A3B8]">
                  4. Significado de variables y unidades SI
                </h3>
                <div className="ft-well divide-y divide-white/[0.06]">
                  {lesson.variables.map((v, i) => (
                    <div
                      key={i}
                      className="px-4 py-3 grid grid-cols-1 sm:grid-cols-12 gap-2 items-baseline text-xs"
                    >
                      <div className="sm:col-span-3 flex items-center gap-2">
                        <span className="text-[#38BDF8] font-semibold">
                          <MathBlock latex={v.symbol} />
                        </span>
                        <span className="font-mono-num text-[11px] text-[#94A3B8]">[{v.unit}]</span>
                      </div>
                      <div className="sm:col-span-4 font-semibold text-[#F4F6FA]">{v.name}</div>
                      <div className="sm:col-span-5 text-[#94A3B8] leading-relaxed">{v.meaning}</div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* FASE B: Modelo Matemático y Ejemplo (Bloques 5-8) */}
            <div className="space-y-6 pt-6 border-t border-white/[0.08]">
              <div className="flex items-center gap-2 text-[11px] font-mono-num uppercase tracking-[0.14em] text-[#38BDF8]">
                <span>Fase B</span>
                <span className="h-px flex-1 bg-white/[0.08]" aria-hidden="true" />
                <span className="text-[#94A3B8]">Modelo matemático y sustitución</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <section className="ft-well p-4 space-y-2">
                  <h3 className="text-xs font-semibold text-[#94A3B8]">
                    5. Hipótesis de validez
                  </h3>
                  <ul className="text-xs text-[#CBD5E1] space-y-1.5 list-disc list-inside leading-relaxed">
                    {lesson.hypotheses.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </section>

                <PedagogicBlock kind="formula" title="6. Expresión matemática">
                  <div className="text-[#F4F6FA] py-1">
                    <MathBlock latex={lesson.formulaLatex} display />
                  </div>
                </PedagogicBlock>
              </div>

              <section className="ft-well p-5 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xs font-semibold text-[#38BDF8]">
                    7. Sustitución paso a paso: {lesson.workedExample.title}
                  </h3>
                  <span className="font-mono-num text-xs font-bold text-[#FBBF24]">
                    Resultado esperado: {lesson.workedExample.result}
                  </span>
                </div>
                <p className="text-xs text-[#94A3B8]">Datos: {lesson.workedExample.givens}</p>
                <ol className="text-xs text-[#F4F6FA] font-mono-num space-y-1.5 list-decimal list-inside">
                  {lesson.workedExample.steps.map((st, idx) => (
                    <li key={idx}>{st}</li>
                  ))}
                </ol>
                <div className="pt-3 border-t border-white/[0.08] text-xs text-[#CBD5E1] leading-relaxed">
                  <strong className="text-[#34D399]">8. Interpretación física: </strong>
                  {lesson.workedExample.interpretation}
                </div>
              </section>
            </div>

            {/* FASE C: Verificación y Práctica (Bloques 9-10) */}
            <div className="space-y-5 pt-6 border-t border-white/[0.08]">
              <div className="flex items-center gap-2 text-[11px] font-mono-num uppercase tracking-[0.14em] text-[#38BDF8]">
                <span>Fase C</span>
                <span className="h-px flex-1 bg-white/[0.08]" aria-hidden="true" />
                <span className="text-[#94A3B8]">Diagnóstico de error y autoevaluación</span>
              </div>

              <PedagogicBlock kind="mistake" title={`9. Error común: ${lesson.typicalError.mistake}`}>
                <p className="text-xs text-[#CBD5E1]">Por qué falla: {lesson.typicalError.whyWrong}</p>
                <p className="text-xs text-[#34D399] mt-1 font-medium">
                  Cómo evitarlo: {lesson.typicalError.correction}
                </p>
              </PedagogicBlock>

              <section className="ft-well p-5 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xs font-semibold text-[#38BDF8] flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    10. Comprueba lo aprendido
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowHint((h) => !h)}
                    className="inline-flex items-center gap-1 text-xs text-[#FBBF24] hover:underline cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    {showHint ? 'Ocultar pista' : 'Ver pista'}
                  </button>
                </div>

                <p className="text-sm text-[#F4F6FA] font-medium">{lesson.practiceCheck.prompt}</p>

                {showHint && (
                  <p className="text-xs text-[#FDE68A] bg-[#FBBF24]/[0.08] border border-[#FBBF24]/30 rounded-lg px-3 py-2">
                    Pista: {lesson.practiceCheck.hint}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {lesson.practiceCheck.options.map((opt, idx) => {
                    const picked = selectedOption === idx;
                    const isCorrect = idx === lesson.practiceCheck.correctIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedOption(idx)}
                        className={`text-left px-3.5 py-2.5 rounded-lg border text-xs transition-colors cursor-pointer ${
                          picked
                            ? isCorrect
                              ? 'bg-[#34D399]/15 border-[#34D399]/60 text-[#F4F6FA]'
                              : 'bg-[#F87171]/15 border-[#F87171]/60 text-[#F4F6FA]'
                            : 'bg-[#11161F] border-white/[0.08] text-[#CBD5E1] hover:border-[#38BDF8]/50 hover:text-[#F4F6FA]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div
                    role="status"
                    className={`text-xs rounded-lg px-3.5 py-2.5 border ${
                      selectedOption === lesson.practiceCheck.correctIndex
                        ? 'bg-[#34D399]/10 border-[#34D399]/35 text-[#34D399]'
                        : 'bg-[#F87171]/10 border-[#F87171]/35 text-[#FCA5A5]'
                    }`}
                  >
                    {selectedOption === lesson.practiceCheck.correctIndex
                      ? `Correcto: ${lesson.practiceCheck.feedbackCorrect}`
                      : `Revisa tu análisis: ${lesson.practiceCheck.feedbackIncorrect}`}
                  </div>
                )}
              </section>
            </div>
          </div>

          {/* Laboratorio rápido de Primera Ley en Sistema Cerrado (MEC110_3-4) */}
          <div className="ft-panel p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F4F6FA]">
                <SlidersHorizontal className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                Calculadora interactiva MEC110_3–4 · Gas ideal en cilindro-pistón
              </div>
              <button
                type="button"
                onClick={() => setShowQuickLab((s) => !s)}
                className="text-xs font-semibold text-[#38BDF8] hover:text-[#F4F6FA] cursor-pointer transition-colors"
              >
                {showQuickLab ? 'Ocultar calculadora' : 'Prueba cambiando parámetros'}
              </button>
            </div>

            {showQuickLab && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-white/[0.08] text-xs">
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {(['isobaric', 'isochoric', 'isothermal', 'polytropic'] as const).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setProcType(p)}
                        className={`px-3 py-1.5 rounded-lg border cursor-pointer transition-colors ${
                          procType === p
                            ? 'bg-[#38BDF8] text-[#0A0D12] border-[#38BDF8] font-semibold'
                            : 'bg-[#0D1118] text-[#94A3B8] border-white/[0.08] hover:text-[#F4F6FA]'
                        }`}
                      >
                        {p === 'isobaric'
                          ? 'Isobárico'
                          : p === 'isochoric'
                            ? 'Isocórico'
                            : p === 'isothermal'
                              ? 'Isotérmico'
                              : 'Politrópico'}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <NumField label="Masa m [kg]" val={mKg} onChange={setMKg} step={0.1} />
                    <NumField label="p1 [kPa]" val={p1KPa} onChange={setP1KPa} step={10} />
                    <NumField label="V1 [m³]" val={V1M3} onChange={setV1M3} step={0.05} />
                    <NumField label="V2 [m³]" val={V2M3} onChange={setV2M3} step={0.05} />
                    <NumField label="T1 [°C]" val={T1C} onChange={setT1C} step={5} />
                    {procType === 'polytropic' && (
                      <NumField label="Exponente n" val={nPoly} onChange={setNPoly} step={0.05} />
                    )}
                  </div>
                </div>

                <div className="ft-well p-4 space-y-2.5">
                  {quickLabResult.ok ? (
                    <>
                      <div className="font-semibold text-[#38BDF8]">Balance en vivo (Aire estándar)</div>
                      <div className="font-mono-num text-[#F4F6FA] grid grid-cols-2 gap-2">
                        <span>T₂ = {formatCL(quickLabResult.value.T2K, 2)} K</span>
                        <span>p₂ = {formatCL(quickLabResult.value.p2KPa, 1)} kPa</span>
                        <span>W_b = {formatCL(quickLabResult.value.WbKJ, 2)} kJ</span>
                        <span>ΔU = {formatCL(quickLabResult.value.deltaUKJ, 2)} kJ</span>
                        <span className="text-[#FBBF24] font-semibold">
                          Q = {formatCL(quickLabResult.value.QKJ, 2)} kJ
                        </span>
                        <span>ΔS = {formatCL(quickLabResult.value.deltaSKJK, 4)} kJ/K</span>
                      </div>
                      {quickLabResult.value.audit.warnings[0] && (
                        <p className="text-[#FBBF24] pt-1">{quickLabResult.value.audit.warnings[0]}</p>
                      )}
                    </>
                  ) : (
                    <p className="text-[#F87171]">{quickLabResult.error.message}</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </article>
    </div>
  );
};

const NumField: React.FC<{
  label: string;
  val: number;
  step: number;
  onChange: (n: number) => void;
}> = ({ label, val, step, onChange }) => (
  <label className="block space-y-1">
    <span className="text-[#94A3B8]">{label}</span>
    <input
      type="number"
      step={step}
      value={val}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full bg-[#0D1118] border border-white/[0.1] rounded-lg px-2.5 py-1.5 font-mono-num text-[#F4F6FA] focus:border-[#38BDF8]"
    />
  </label>
);

const LessonDiagramSVG: React.FC<{ kind: LessonItem['diagramKind'] }> = ({ kind }) => (
  <svg
    viewBox="0 0 560 120"
    role="img"
    aria-label={`Esquema conceptual ${kind}`}
    className="w-full h-28 bg-[#0A0D12] rounded-xl border border-white/[0.08]"
  >
    {kind === 'system-boundary' && (
      <>
        <rect x="170" y="20" width="220" height="80" rx="8" fill="#171E2B" stroke="#38BDF8" strokeDasharray="5 3" strokeWidth="1.8" />
        <text x="280" y="55" textAnchor="middle" fill="#F4F6FA" fontSize="11" fontWeight="600">Frontera del Volumen de Control</text>
        <text x="280" y="73" textAnchor="middle" fill="#94A3B8" fontSize="10">Masa entra/sale · Q y W cruzan</text>
        <line x1="70" y1="60" x2="170" y2="60" stroke="#38BDF8" strokeWidth="2.2" className="ft-flow-dash" />
        <line x1="390" y1="60" x2="490" y2="60" stroke="#38BDF8" strokeWidth="2.2" className="ft-flow-dash" />
      </>
    )}
    {kind === 'phase-dome' && (
      <>
        <path d="M 130 98 Q 280 8 430 98" fill="none" stroke="#38BDF8" strokeWidth="2.2" />
        <circle cx="280" cy="30" r="4" fill="#FBBF24" />
        <text x="280" y="20" textAnchor="middle" fill="#FBBF24" fontSize="10">Punto crítico</text>
        <line x1="110" y1="75" x2="460" y2="75" stroke="#94A3B8" strokeDasharray="3 3" strokeWidth="1.5" />
        <text x="280" y="90" textAnchor="middle" fill="#94A3B8" fontSize="10">Zona bifásica (0 ≤ x ≤ 1)</text>
      </>
    )}
    {kind === 'flow-device' && (
      <>
        <polygon points="180,25 380,42 380,78 180,95" fill="#171E2B" stroke="#38BDF8" strokeWidth="1.8" />
        <text x="280" y="64" textAnchor="middle" fill="#F4F6FA" fontSize="11" fontWeight="600">Equipo estacionario (Tobera / Turbina)</text>
        <line x1="90" y1="60" x2="180" y2="60" stroke="#38BDF8" strokeWidth="2.2" className="ft-flow-dash" />
        <line x1="380" y1="60" x2="470" y2="60" stroke="#FBBF24" strokeWidth="2.2" className="ft-flow-dash" />
      </>
    )}
    {kind !== 'system-boundary' && kind !== 'phase-dome' && kind !== 'flow-device' && (
      <>
        <rect x="90" y="24" width="140" height="72" rx="6" fill="#171E2B" stroke="#FBBF24" strokeWidth="1.8" />
        <text x="160" y="64" textAnchor="middle" fill="#F4F6FA" fontSize="11">Estado 1 / Fuente</text>
        <line x1="230" y1="60" x2="330" y2="60" stroke="#38BDF8" strokeWidth="2.2" className="ft-flow-dash" />
        <rect x="330" y="24" width="140" height="72" rx="6" fill="#171E2B" stroke="#38BDF8" strokeWidth="1.8" />
        <text x="400" y="64" textAnchor="middle" fill="#F4F6FA" fontSize="11">Estado 2 / Proceso</text>
      </>
    )}
  </svg>
);

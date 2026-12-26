import { EXERCISE_BANK } from '../content/mec110/exercises';
import { LESSONS } from '../content/mec110/lessons';
import { HEAT_LESSONS } from '../features/heat-transfer/content/lessons';
import { BOOK_CASE_DEFINITIONS } from '../features/heat-transfer/data/book-presets';
import type { HeatCaseId } from '../features/heat-transfer/domain/models';

export type ActiveTab =
  | 'home'
  | 'course-mec110'
  | 'course-mec120'
  | 'course-heat'
  | 'mec120'
  | 'catedra'
  | 'sim-boltzmann'
  | 'sim-carnot'
  | 'sim-brayton'
  | 'sim-rankine'
  | 'tools'
  | 'certamen'
  | 'heat-course'
  | 'heat-workshop'
  | 'heat-labs'
  | 'heat-reference';

export type CourseId = 'mec110' | 'mec120' | 'heat';
export type CategoryId = 'lessons' | 'simulators' | 'tables' | 'exams';
export type ItemBadgeLabel = 'LECCIÓN' | 'SIMULADOR' | 'TABLA' | 'CERTAMEN';

export const COURSE_ROUTE_MAP: Record<CourseId, 'course-mec110' | 'course-mec120' | 'course-heat'> = {
  mec110: 'course-mec110',
  mec120: 'course-mec120',
  heat: 'course-heat',
};

export function getCourseIdFromRoute(tab: ActiveTab): CourseId | null {
  if (tab === 'course-mec110') return 'mec110';
  if (tab === 'course-mec120') return 'mec120';
  if (tab === 'course-heat') return 'heat';
  return null;
}

export const COURSE_ACCENT: Record<
  CourseId,
  {
    text: string;
    softBg: string;
    borderHover: string;
    bar: string;
    ambientClass: string;
    navLabel: string;
  }
> = {
  mec110: {
    text: 'text-[#38BDF8]',
    softBg: 'bg-[#38BDF8]/10',
    borderHover: 'hover:border-[#38BDF8]/55',
    bar: 'bg-[#38BDF8]',
    ambientClass: 'ft-ambient-cyan',
    navLabel: 'Termodinámica',
  },
  mec120: {
    text: 'text-[#34D399]',
    softBg: 'bg-[#34D399]/10',
    borderHover: 'hover:border-[#34D399]/55',
    bar: 'bg-[#34D399]',
    ambientClass: 'ft-ambient-emerald',
    navLabel: 'Fluidos',
  },
  heat: {
    text: 'text-[#FB923C]',
    softBg: 'bg-[#F97316]/10',
    borderHover: 'hover:border-[#FB923C]/55',
    bar: 'bg-[#FB923C]',
    ambientClass: 'ft-ambient-amber',
    navLabel: 'Calor',
  },
};

export interface CatalogItem {
  uid: string;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
  courseId: CourseId;
  courseLabel: string;
  courseShortLabel: string;
  category: CategoryId;
  categoryLabel: string;
  badgeLabel: ItemBadgeLabel;
  actionLabel: string;
  tab: ActiveTab;
  entityId?: string;
  searchText: string;
}

export interface CourseGroup {
  category: CategoryId;
  label: string;
  items: CatalogItem[];
}

export interface CourseDefinition {
  id: CourseId;
  order: string;
  title: string;
  shortTitle: string;
  description: string;
  groups: CourseGroup[];
  counts: Record<CategoryId, number>;
}

export const CATEGORY_META: Record<
  CategoryId,
  {
    label: string;
    sidebarLabel: string;
    badgeLabel: ItemBadgeLabel;
    actionLabel: string;
    cardButtonLabel: string;
  }
> = {
  lessons: {
    label: 'Lecciones',
    sidebarLabel: 'Lecciones',
    badgeLabel: 'LECCIÓN',
    actionLabel: 'Abrir lección',
    cardButtonLabel: 'Ver lecciones',
  },
  simulators: {
    label: 'Simuladores',
    sidebarLabel: 'Simuladores',
    badgeLabel: 'SIMULADOR',
    actionLabel: 'Abrir simulador',
    cardButtonLabel: 'Abrir simuladores',
  },
  tables: {
    label: 'Tablas SI / IAPWS-IF97',
    sidebarLabel: 'Tablas SI / IAPWS-IF97',
    badgeLabel: 'TABLA',
    actionLabel: 'Ver tabla',
    cardButtonLabel: 'Consultar tablas',
  },
  exams: {
    label: 'Casos tipo certamen',
    sidebarLabel: 'Casos tipo certamen',
    badgeLabel: 'CERTAMEN',
    actionLabel: 'Abrir caso',
    cardButtonLabel: 'Practicar certámenes',
  },
};

export const CATEGORY_ORDER: CategoryId[] = ['lessons', 'simulators', 'tables', 'exams'];

export function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function makeItem(
  params: Omit<CatalogItem, 'courseLabel' | 'courseShortLabel' | 'categoryLabel' | 'badgeLabel' | 'actionLabel' | 'searchText'>
): CatalogItem {
  const courseNames: Record<CourseId, { full: string; short: string }> = {
    mec110: { full: '01 · MEC110 Termodinámica', short: 'MEC110 Termodinámica' },
    mec120: { full: '02 · MEC120 Fluidos', short: 'MEC120 Fluidos' },
    heat: { full: '03 · Transferencia de Calor', short: 'Transferencia de Calor' },
  };
  const cat = CATEGORY_META[params.category];
  const course = courseNames[params.courseId];
  return {
    ...params,
    courseLabel: course.full,
    courseShortLabel: course.short,
    categoryLabel: cat.label,
    badgeLabel: cat.badgeLabel,
    actionLabel: cat.actionLabel,
    searchText: normalizeSearchText(
      `${params.code} ${params.title} ${params.shortTitle} ${params.description} ${course.full} ${cat.label} ${cat.badgeLabel}`
    ),
  };
}

// ---------------------------------------------------------------------------
// 01 · MEC110 Termodinámica (13 lecciones, 4 simuladores, 1 tabla, 10 casos)
// ---------------------------------------------------------------------------
const MEC110_LESSON_ITEMS: CatalogItem[] = LESSONS.map((lesson) =>
  makeItem({
    uid: `mec110:lesson:${lesson.id}`,
    code: lesson.id,
    title: `${lesson.id} · ${lesson.title}`,
    shortTitle: `${lesson.id} ${lesson.title}`,
    description: `${lesson.unitTitle} (${lesson.sourceModule}). ${lesson.initialQuestion}`,
    courseId: 'mec110',
    category: 'lessons',
    tab: 'catedra',
    entityId: lesson.id,
  })
);

const MEC110_SIMULATOR_ITEMS: CatalogItem[] = [
  makeItem({
    uid: 'mec110:sim:sim-boltzmann',
    code: 'SIM-01',
    title: 'Caja Molecular y Estadística de Boltzmann',
    shortTitle: 'Caja Molecular (Boltzmann)',
    description: 'Simulación de microestados, multiplicidad Ω, entropía estadística S = k_B ln Ω y equilibrio térmico.',
    courseId: 'mec110',
    category: 'simulators',
    tab: 'sim-boltzmann',
  }),
  makeItem({
    uid: 'mec110:sim:sim-carnot',
    code: 'SIM-02',
    title: 'Máquina de Carnot, Refrigeración y Cambio de Fase',
    shortTitle: 'Carnot, Refrigeración y Hielo',
    description: 'Rendimiento límite de Carnot, COP de refrigeradores, enfriamiento sensible y producción de hielo.',
    courseId: 'mec110',
    category: 'simulators',
    tab: 'sim-carnot',
  }),
  makeItem({
    uid: 'mec110:sim:sim-brayton',
    code: 'SIM-03',
    title: 'Turbina de Gas Brayton y Compresión Multietapa',
    shortTitle: 'Ciclo Brayton (Gas)',
    description: 'Ciclo Brayton simple, regenerativo, 10 estados con interenfriamiento/recalentamiento y presión intermedia óptima.',
    courseId: 'mec110',
    category: 'simulators',
    tab: 'sim-brayton',
  }),
  makeItem({
    uid: 'mec110:sim:sim-rankine',
    code: 'SIM-04',
    title: 'Planta de Vapor Rankine con Agua Real IAPWS-IF97',
    shortTitle: 'Ciclo Rankine (IAPWS-IF97)',
    description: 'Ciclo Rankine simple, con recalentamiento, regenerativo de 11 estados (CAA+CAC) y cogeneración.',
    courseId: 'mec110',
    category: 'simulators',
    tab: 'sim-rankine',
  }),
];

const MEC110_TABLE_ITEMS: CatalogItem[] = [
  makeItem({
    uid: 'mec110:table:tools',
    code: 'IF97',
    title: 'Tablas de Vapor IAPWS-IF97, Unidades SI y Glosario MEC110',
    shortTitle: 'Tablas IF97 y Glosario SI',
    description: 'Consulta de propiedades del agua (P-T, P-x, P-s, P-h), interpolación lineal, conversor dimensional y método de 7 pasos.',
    courseId: 'mec110',
    category: 'tables',
    tab: 'tools',
  }),
];

const MEC110_EXAM_ITEMS: CatalogItem[] = EXERCISE_BANK.map((ex) =>
  makeItem({
    uid: `mec110:exam:${ex.id}`,
    code: ex.id,
    title: `${ex.id} · ${ex.title}`,
    shortTitle: `${ex.id} ${ex.title}`,
    description: `${ex.unit} (${ex.originLabel}) · Objetivo: calcular ${ex.targetVariable} [${ex.targetUnit}].`,
    courseId: 'mec110',
    category: 'exams',
    tab: 'certamen',
    entityId: ex.id,
  })
);

// ---------------------------------------------------------------------------
// 02 · MEC120 Fluidos (1 simulador hidráulico integral)
// ---------------------------------------------------------------------------
const MEC120_SIMULATOR_ITEMS: CatalogItem[] = [
  makeItem({
    uid: 'mec120:sim:mec120',
    code: 'HID-01',
    title: 'Laboratorio Hidráulico MEC120 (Darcy–Weisbach e Hidrostática)',
    shortTitle: 'Hidráulica MEC120 (Darcy–Weisbach)',
    description: 'Pérdidas primarias en tuberías circulares (Swamee–Jain y Reynolds) y presión hidrostática en SI.',
    courseId: 'mec120',
    category: 'simulators',
    tab: 'mec120',
  }),
];

// ---------------------------------------------------------------------------
// 03 · Transferencia de Calor (9 lecciones, 5 simuladores, 1 tabla, 5 casos)
// ---------------------------------------------------------------------------
const HEAT_LESSON_ITEMS: CatalogItem[] = HEAT_LESSONS.map((lesson) =>
  makeItem({
    uid: `heat:lesson:${lesson.id}`,
    code: lesson.id,
    title: `${lesson.id} · ${lesson.title}`,
    shortTitle: `${lesson.id} ${lesson.title}`,
    description: `${lesson.difficulty} (${lesson.cengelRef}) · ${lesson.linkedNote}`,
    courseId: 'heat',
    category: 'lessons',
    tab: 'heat-course',
    entityId: lesson.id,
  })
);

const HEAT_LAB_LABELS: Record<HeatCaseId, { labCode: string; short: string; desc: string }> = {
  'TC-C01': {
    labCode: 'Lab A',
    short: 'Lab A · Techo térmico (Fourier)',
    desc: 'Conducción estacionaria unidimensional en pared plana de hormigón, flujo de calor y costo energético.',
  },
  'TC-C02': {
    labCode: 'Lab B',
    short: 'Lab B · Convección + Radiación',
    desc: 'Pérdida combinada por convección natural y radiación Stefan–Boltzmann en superficie cilíndrica.',
  },
  'TC-C03': {
    labCode: 'Lab C',
    short: 'Lab C · Ventana multicapa (5R)',
    desc: 'Red de cinco resistencias térmicas en serie para ventana de doble vidrio con cámara de aire.',
  },
  'TC-C04': {
    labCode: 'Lab D',
    short: 'Lab D · Termopar transitorio (Biot)',
    desc: 'Respuesta temporal de capacitancia concentrada, verificación de número de Biot y tiempo al 99 %.',
  },
  'TC-C05': {
    labCode: 'Lab E',
    short: 'Lab E · Intercambiador LMTD / NTU',
    desc: 'Diseño térmico de intercambiador de tubo doble en contraflujo o paralelo con verificación ε-NTU.',
  },
};

const HEAT_CASE_IDS: HeatCaseId[] = ['TC-C01', 'TC-C02', 'TC-C03', 'TC-C04', 'TC-C05'];

const HEAT_SIMULATOR_ITEMS: CatalogItem[] = HEAT_CASE_IDS.map((cid) => {
  const def = BOOK_CASE_DEFINITIONS[cid];
  const meta = HEAT_LAB_LABELS[cid];
  return makeItem({
    uid: `heat:sim:${cid}`,
    code: meta.labCode,
    title: `${meta.labCode} · ${def.title}`,
    shortTitle: meta.short,
    description: meta.desc,
    courseId: 'heat',
    category: 'simulators',
    tab: 'heat-labs',
    entityId: cid,
  });
});

const HEAT_TABLE_ITEMS: CatalogItem[] = [
  makeItem({
    uid: 'heat:table:heat-reference',
    code: 'REF-SI',
    title: 'Formulario SI, Conversor Dimensional y Bibliografía de Calor',
    shortTitle: 'Formulario SI y Bibliografía',
    description: 'Ecuaciones fundamentales, diccionario de símbolos en SI, conversor de unidades y referencias Çengel Cap. 1–14.',
    courseId: 'heat',
    category: 'tables',
    tab: 'heat-reference',
  }),
];

const HEAT_EXAM_ITEMS: CatalogItem[] = HEAT_CASE_IDS.map((cid) => {
  const def = BOOK_CASE_DEFINITIONS[cid];
  const meta = HEAT_LAB_LABELS[cid];
  return makeItem({
    uid: `heat:exam:${cid}`,
    code: cid,
    title: `${cid} · ${def.title}`,
    shortTitle: `${cid} · ${meta.short.replace(/^Lab [A-E] · /, '')}`,
    description: `${def.source.exampleId} (${def.source.printedPages}) · Taller paso a paso con verificación numérica.`,
    courseId: 'heat',
    category: 'exams',
    tab: 'heat-workshop',
    entityId: cid,
  });
});

// ---------------------------------------------------------------------------
// Árbol de cursos en orden numérico estricto (01, 02, 03)
// ---------------------------------------------------------------------------
function buildCourseDefinition(
  id: CourseId,
  order: string,
  title: string,
  shortTitle: string,
  description: string,
  byCategory: Record<CategoryId, CatalogItem[]>
): CourseDefinition {
  const groups: CourseGroup[] = CATEGORY_ORDER.map((cat) => ({
    category: cat,
    label: CATEGORY_META[cat].sidebarLabel,
    items: byCategory[cat],
  }));

  return {
    id,
    order,
    title,
    shortTitle,
    description,
    groups,
    counts: {
      lessons: byCategory.lessons.length,
      simulators: byCategory.simulators.length,
      tables: byCategory.tables.length,
      exams: byCategory.exams.length,
    },
  };
}

export const COURSE_TREE: CourseDefinition[] = [
  buildCourseDefinition(
    'mec110',
    '01',
    '01 · MEC110 Termodinámica',
    'MEC110 Termodinámica',
    'Fundamentos, sustancias puras IAPWS-IF97, ciclos de potencia y refrigeración.',
    {
      lessons: MEC110_LESSON_ITEMS,
      simulators: MEC110_SIMULATOR_ITEMS,
      tables: MEC110_TABLE_ITEMS,
      exams: MEC110_EXAM_ITEMS,
    }
  ),
  buildCourseDefinition(
    'mec120',
    '02',
    '02 · MEC120 Fluidos',
    'MEC120 Fluidos',
    'Hidráulica de tuberías Darcy–Weisbach, correlación Swamee–Jain e hidrostática SI.',
    {
      lessons: [],
      simulators: MEC120_SIMULATOR_ITEMS,
      tables: [],
      exams: [],
    }
  ),
  buildCourseDefinition(
    'heat',
    '03',
    '03 · Transferencia de Calor',
    'Transferencia de Calor',
    'Conducción, convección–radiación, redes térmicas, transitorios Biot e intercambiadores.',
    {
      lessons: HEAT_LESSON_ITEMS,
      simulators: HEAT_SIMULATOR_ITEMS,
      tables: HEAT_TABLE_ITEMS,
      exams: HEAT_EXAM_ITEMS,
    }
  ),
];

export const ALL_CATALOG_ITEMS: CatalogItem[] = COURSE_TREE.flatMap((course) =>
  course.groups.flatMap((group) => group.items)
);

export const CATALOG_BY_CATEGORY: Record<CategoryId, CatalogItem[]> = {
  lessons: ALL_CATALOG_ITEMS.filter((i) => i.category === 'lessons'),
  simulators: ALL_CATALOG_ITEMS.filter((i) => i.category === 'simulators'),
  tables: ALL_CATALOG_ITEMS.filter((i) => i.category === 'tables'),
  exams: ALL_CATALOG_ITEMS.filter((i) => i.category === 'exams'),
};

export const INVENTORY_TOTALS = {
  lessons: CATALOG_BY_CATEGORY.lessons.length,
  simulators: CATALOG_BY_CATEGORY.simulators.length,
  tables: CATALOG_BY_CATEGORY.tables.length,
  exams: CATALOG_BY_CATEGORY.exams.length,
  total: ALL_CATALOG_ITEMS.length,
  unitTests: 19,
};

export interface ActiveSelectionState {
  activeTab: ActiveTab;
  mec110LessonId: string;
  mec110ExerciseId: string;
  heatLessonId: string;
  heatCaseId: HeatCaseId;
}

export function resolveActiveCatalogItem(state: ActiveSelectionState): CatalogItem | null {
  if (
    state.activeTab === 'home' ||
    state.activeTab === 'course-mec110' ||
    state.activeTab === 'course-mec120' ||
    state.activeTab === 'course-heat'
  ) {
    return null;
  }
  if (state.activeTab === 'catedra') {
    return (
      MEC110_LESSON_ITEMS.find((i) => i.entityId === state.mec110LessonId) ??
      MEC110_LESSON_ITEMS[0]
    );
  }
  if (state.activeTab === 'certamen') {
    return (
      MEC110_EXAM_ITEMS.find((i) => i.entityId === state.mec110ExerciseId) ??
      MEC110_EXAM_ITEMS[0]
    );
  }
  if (state.activeTab === 'heat-course') {
    return (
      HEAT_LESSON_ITEMS.find((i) => i.entityId === state.heatLessonId) ??
      HEAT_LESSON_ITEMS[0]
    );
  }
  if (state.activeTab === 'heat-labs') {
    return (
      HEAT_SIMULATOR_ITEMS.find((i) => i.entityId === state.heatCaseId) ??
      HEAT_SIMULATOR_ITEMS[0]
    );
  }
  if (state.activeTab === 'heat-workshop') {
    return (
      HEAT_EXAM_ITEMS.find((i) => i.entityId === state.heatCaseId) ??
      HEAT_EXAM_ITEMS[0]
    );
  }
  return ALL_CATALOG_ITEMS.find((i) => i.tab === state.activeTab) ?? null;
}

export function getAdjacentCatalogItems(uid: string): {
  prev: CatalogItem | null;
  next: CatalogItem | null;
} {
  const index = ALL_CATALOG_ITEMS.findIndex((item) => item.uid === uid);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? ALL_CATALOG_ITEMS[index - 1] : null,
    next: index < ALL_CATALOG_ITEMS.length - 1 ? ALL_CATALOG_ITEMS[index + 1] : null,
  };
}

export function getFirstItemForCourseCategory(
  courseId: CourseId,
  category: CategoryId
): CatalogItem | null {
  const course = COURSE_TREE.find((c) => c.id === courseId);
  const group = course?.groups.find((g) => g.category === category);
  return group?.items[0] ?? null;
}

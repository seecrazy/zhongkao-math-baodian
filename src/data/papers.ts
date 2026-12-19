import { MODULES } from './modules';
import type { ModuleId } from './modules';
import { QUESTIONS } from './questions';
import type { Paper, Question, QuestionTier, QuestionType } from './types';

export const PAPER_COUNT = 200;

const MODULE_IDS: ModuleId[] = MODULES.map((module) => module.id);

type Slot = {
  moduleId: ModuleId;
  tier: QuestionTier;
  type: QuestionType;
  question: Question;
};

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(items: readonly T[], random: () => number): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1));
    [copy[index], copy[target]] = [copy[target], copy[index]];
  }
  return copy;
}

const POOL = new Map<string, Question[]>();
for (const question of QUESTIONS) {
  const key = `${question.moduleId}|${question.tier}|${question.type}`;
  const list = POOL.get(key) ?? [];
  list.push(question);
  POOL.set(key, list);
}

/** 整套试卷库共用一份使用次数，组卷时优先选择被使用最少的同桶题目。 */
const USAGE = new Map<string, number>();

function takeLeastUsed(candidates: Question[], random: () => number): Question {
  const minimum = Math.min(...candidates.map((question) => USAGE.get(question.id) ?? 0));
  const pool = candidates.filter((question) => (USAGE.get(question.id) ?? 0) === minimum);
  const picked = pool[Math.floor(random() * pool.length)];
  USAGE.set(picked.id, (USAGE.get(picked.id) ?? 0) + 1);
  return picked;
}

const SOLVE_POINT_PLANS: number[][] = [
  [8, 8, 8, 10, 10, 10, 12],
  [8, 8, 10, 10, 10, 10, 10],
  [6, 8, 8, 10, 10, 12, 12],
  [8, 9, 9, 10, 10, 10, 10],
];

function tierPatternFor(moduleId: ModuleId, roles: {
  extra: ModuleId;
  basicToMedium: ModuleId;
  hardToMedium: ModuleId;
}): QuestionTier[] {
  if (moduleId === roles.extra) return ['basic', 'medium', 'medium', 'hard'];
  if (moduleId === roles.basicToMedium) return ['medium', 'medium', 'hard'];
  if (moduleId === roles.hardToMedium) return ['basic', 'medium', 'medium'];
  return ['basic', 'medium', 'hard'];
}

function typePatternFor(
  moduleId: ModuleId,
  length: number,
  excluded: { solve: ModuleId; fill1: ModuleId; fill2: ModuleId },
): QuestionType[] {
  const types: QuestionType[] = [];
  if (moduleId !== excluded.solve) types.push('solve');
  if (moduleId !== excluded.fill1 && moduleId !== excluded.fill2) types.push('fill');
  while (types.length < length) types.push('choice');
  return types;
}

function pickQuestion(
  moduleId: ModuleId,
  tier: QuestionTier,
  type: QuestionType,
  used: Set<string>,
  random: () => number,
): Question {
  const exact = (POOL.get(`${moduleId}|${tier}|${type}`) ?? []).filter(
    (question) => !used.has(question.id),
  );
  if (exact.length > 0) {
    return takeLeastUsed(exact, random);
  }

  const sameType = QUESTIONS.filter(
    (question) => question.moduleId === moduleId && question.type === type && !used.has(question.id),
  );
  if (sameType.length > 0) {
    return takeLeastUsed(sameType, random);
  }

  const sameModule = QUESTIONS.filter(
    (question) => question.moduleId === moduleId && !used.has(question.id),
  );
  if (sameModule.length > 0) {
    return takeLeastUsed(sameModule, random);
  }

  throw new Error(`题库不足以组卷：${moduleId} / ${tier} / ${type}`);
}

function buildPaper(index: number): Paper {
  const random = mulberry32(20260101 + index * 7919);
  const moduleOrder = shuffle(MODULE_IDS, random);
  const roles = {
    extra: moduleOrder[0],
    basicToMedium: moduleOrder[1],
    hardToMedium: moduleOrder[2],
  };
  const excluded = {
    solve: moduleOrder[3],
    fill1: moduleOrder[4],
    fill2: moduleOrder[5],
  };

  const used = new Set<string>();
  const slots: Slot[] = [];

  for (const moduleId of MODULE_IDS) {
    const tiers = shuffle(tierPatternFor(moduleId, roles), random);
    const types = typePatternFor(moduleId, tiers.length, excluded);
    for (let position = 0; position < tiers.length; position += 1) {
      const tier = tiers[position];
      const type = types[position];
      const question = pickQuestion(moduleId, tier, type, used, random);
      used.add(question.id);
      slots.push({ moduleId, tier, type, question });
    }
  }

  const choiceQuestions = shuffle(
    slots.filter((slot) => slot.type === 'choice').map((slot) => slot.question),
    random,
  );
  const fillQuestions = shuffle(
    slots.filter((slot) => slot.type === 'fill').map((slot) => slot.question),
    random,
  );
  const solveQuestions = shuffle(
    slots.filter((slot) => slot.type === 'solve').map((slot) => slot.question),
    random,
  );

  if (choiceQuestions.length !== 12 || fillQuestions.length !== 6 || solveQuestions.length !== 7) {
    throw new Error(
      `组卷题型数量异常：选择 ${choiceQuestions.length}，填空 ${fillQuestions.length}，解答 ${solveQuestions.length}`,
    );
  }

  const solvePoints = SOLVE_POINT_PLANS[index % SOLVE_POINT_PLANS.length];
  const solvePointsById = Object.fromEntries(
    solveQuestions.map((question, position) => [question.id, solvePoints[position]]),
  );

  return {
    id: `mock-${String(index + 1).padStart(3, '0')}`,
    title: `中考数学仿真卷（第 ${index + 1} 套）`,
    subtitle: '原创精编 · 120 分制 · 模拟考场',
    durationMinutes: 120,
    scoreSystem: 120,
    totalScore: 120,
    intro: `这是第 ${index + 1} 套原创仿真卷，覆盖八大模块与基础、中档、压轴三档难度。请按真实考试节奏作答：先易后难，单题卡住超过 3 分钟先跳过；交卷后客观题自动判分，解答题按评分点自评。`,
    sections: [
      {
        id: 'choice',
        title: '一、选择题',
        instruction: '本大题共 12 小题，每小题 3 分，共 36 分。请选出唯一正确答案。',
        questionIds: choiceQuestions.map((question) => question.id),
        pointsByQuestion: Object.fromEntries(choiceQuestions.map((question) => [question.id, 3])),
      },
      {
        id: 'fill',
        title: '二、填空题',
        instruction: '本大题共 6 小题，每小题 3 分，共 18 分。请把答案直接填写在横线上。',
        questionIds: fillQuestions.map((question) => question.id),
        pointsByQuestion: Object.fromEntries(fillQuestions.map((question) => [question.id, 3])),
      },
      {
        id: 'solve',
        title: '三、解答题',
        instruction:
          '本大题共 7 小题，共 66 分。请写出必要的文字说明、证明过程或演算步骤；交卷后按评分点自评。',
        questionIds: solveQuestions.map((question) => question.id),
        pointsByQuestion: solvePointsById,
      },
    ],
  };
}

export const PAPERS: Paper[] = Array.from({ length: PAPER_COUNT }, (_, index) => buildPaper(index));

export const PAPER_MAP = new Map(PAPERS.map((paper) => [paper.id, paper]));

export const MOCK_PAPER: Paper = PAPERS[0];

export function paperQuestionIds(paper: Paper): string[] {
  return paper.sections.flatMap((section) => section.questionIds);
}

export function paperPoints(paper: Paper, questionId: string): number {
  for (const section of paper.sections) {
    if (section.questionIds.includes(questionId)) {
      return section.pointsByQuestion[questionId] ?? 0;
    }
  }
  return 0;
}

export function computedPaperTotal(paper: Paper): number {
  return paper.sections.reduce(
    (total, section) =>
      total +
      section.questionIds.reduce(
        (sectionTotal, questionId) => sectionTotal + (section.pointsByQuestion[questionId] ?? 0),
        0,
      ),
    0,
  );
}

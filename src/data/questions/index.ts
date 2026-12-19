import type { Question } from '../types';
import type { ModuleId } from '../modules';
import { numberQuestions } from './number';
import { equationQuestions } from './equation';
import { functionQuestions } from './function';
import { triangleQuestions } from './triangle';
import { quadrilateralQuestions } from './quadrilateral';
import { circleQuestions } from './circle';
import { transformQuestions } from './transform';
import { comprehensiveQuestions } from './comprehensive';
import { bankQuestions } from './bank';
import { generatedQuestions } from './generated';

export const QUESTIONS: Question[] = [
  ...numberQuestions,
  ...equationQuestions,
  ...functionQuestions,
  ...triangleQuestions,
  ...quadrilateralQuestions,
  ...circleQuestions,
  ...transformQuestions,
  ...comprehensiveQuestions,
  ...generatedQuestions,
  ...bankQuestions,
];

export const QUESTION_MAP = new Map(QUESTIONS.map((question) => [question.id, question]));

export function getQuestion(id: string): Question {
  const question = QUESTION_MAP.get(id);
  if (!question) throw new Error(`Unknown question: ${id}`);
  return question;
}

export function getQuestions(ids: string[]): Question[] {
  return ids.map(getQuestion);
}

export function questionsByModule(moduleId: ModuleId): Question[] {
  return QUESTIONS.filter((question) => question.moduleId === moduleId);
}

export function questionsByLesson(lessonId: string): Question[] {
  return QUESTIONS.filter((question) => question.lessonId === lessonId);
}

export function questionCountByTier(): Record<string, number> {
  return QUESTIONS.reduce<Record<string, number>>((counts, question) => {
    counts[question.tier] = (counts[question.tier] ?? 0) + 1;
    return counts;
  }, {});
}

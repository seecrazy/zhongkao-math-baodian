import type { GradableQuestion } from '../data/types';
import type { QuestionResponse } from './types';

export function normalizeAnswer(value: string): string {
  return value
    .replace(/[º˚]/g, '°')
    .normalize('NFKC')
    .trim()
    .toLowerCase()
    .replace(/\\leq?(?![a-z])/g, '≤')
    .replace(/\\geq?(?![a-z])/g, '≥')
    .replace(/\\times(?![a-z])/g, '*')
    .replace(/\\div(?![a-z])/g, '/')
    .replace(/\\cdot(?![a-z])/g, '*')
    .replace(/\\neq?(?![a-z])/g, '≠')
    .replace(/\\approx(?![a-z])/g, '≈')
    .replace(/\\pm(?![a-z])/g, '±')
    .replace(/\\perp(?![a-z])/g, '⊥')
    .replace(/\\parallel(?![a-z])/g, '∥')
    .replace(/\\triangle(?![a-z])/g, '△')
    .replace(/\\angle(?![a-z])/g, '∠')
    .replace(/\\odot(?![a-z])/g, '⊙')
    .replace(/\\cong(?![a-z])/g, '≌')
    .replace(/\\sim(?![a-z])/g, '∽')
    .replace(/\\because(?![a-z])/g, '∵')
    .replace(/\\therefore(?![a-z])/g, '∴')
    .replace(/\\rightarrow(?![a-z])/g, '⇒')
    .replace(/\\leftrightarrow(?![a-z])/g, '⇔')
    .replace(/\\alpha(?![a-z])/g, 'α')
    .replace(/\\beta(?![a-z])/g, 'β')
    .replace(/\\theta(?![a-z])/g, 'θ')
    .replace(/\^?\\circ(?![a-z])/g, '°')
    .replace(/\\%/g, '%')
    .replace(/\s+/g, '')
    .replace(/\$/g, '')
    .replace(/[−–—]/g, '-')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/\\?sqrt\{([^{}]+)\}/g, '√($1)')
    .replace(/\\?sqrt/g, '√')
    .replace(/根号/g, '√')
    .replace(/√\((\d+(?:\.\d+)?)\)/g, '√$1')
    .replace(/\\[dt]?frac\{([^{}]+)\}\{([^{}]+)\}/g, '$1/$2')
    .replace(/\\?pi/g, 'π')
    .replace(/<=>/g, '⇔')
    .replace(/=>/g, '⇒')
    .replace(/!=/g, '≠')
    .replace(/~=/g, '≈')
    .replace(/\+\/-/g, '±')
    .replace(/\+-/g, '±')
    .replace(/<=/g, '≤')
    .replace(/>=/g, '≥')
    .replace(/≦/g, '≤')
    .replace(/≧/g, '≥')
    .replace(/≅/g, '≌')
    .replace(/∼/g, '∽')
    .replace(/∆/g, '△')
    .replace(/[。；;]$/g, '')
    .replace(/[，]/g, ',')
    .replace(/[（]/g, '(')
    .replace(/[）]/g, ')')
    .replace(/厘米$/g, '')
    .replace(/cm$/g, '')
    .replace(/度$/g, '')
    .replace(/°/g, '');
}

export function isFillCorrect(question: GradableQuestion, value: string): boolean {
  if (question.type !== 'fill') return false;
  const normalized = normalizeAnswer(value);
  if (!normalized) return false;
  const accepted = new Set(
    [question.answer, ...(question.acceptableAnswers ?? [])].map((item) => normalizeAnswer(item)),
  );
  return accepted.has(normalized);
}

export function isChoiceCorrect(question: GradableQuestion, choiceIndex: number | undefined): boolean {
  if (question.type !== 'choice') return false;
  return typeof choiceIndex === 'number' && choiceIndex === question.correctIndex;
}

export type AutoGrade = boolean | null;

export function autoGrade(question: GradableQuestion, response: QuestionResponse | undefined): AutoGrade {
  if (!response) {
    if (question.type === 'choice' || question.type === 'fill') return false;
    return null;
  }
  if (question.type === 'choice') return isChoiceCorrect(question, response.choiceIndex);
  if (question.type === 'fill') return isFillCorrect(question, response.text ?? '');
  return null;
}

export function formatChoiceLetter(index: number): string {
  return String.fromCharCode(65 + index);
}

export function responseText(question: GradableQuestion & { options?: string[]; }, response: QuestionResponse | undefined): string {
  if (!response) return '未作答';
  if (question.type === 'choice') {
    if (typeof response.choiceIndex !== 'number') return '未作答';
    const option = question.options?.[response.choiceIndex] ?? '';
    return `${formatChoiceLetter(response.choiceIndex)}. ${option}`;
  }
  if (question.type === 'fill') return response.text?.trim() || '未作答';
  return response.text?.trim() || '未作答';
}

import type { Question, QuestionTier, QuestionType } from '../../types';

export type Draft = Omit<Question, 'id' | 'moduleId'>;

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    [x, y] = [y, x % y];
  }
  return x === 0 ? 1 : x;
}

export function frac(numerator: number, denominator: number): string {
  if (denominator === 0) throw new Error('分母不能为 0');
  let n = numerator;
  let d = denominator;
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcd(n, d);
  n /= g;
  d /= g;
  if (d === 1) return `${n}`;
  return `\\frac{${n}}{${d}}`;
}

/** 把坐标或点写成 $(x,y)$，负数自动加括号。 */
export function point(x: number, y: number): string {
  return `$(${x},${y})$`;
}

export function signed(value: number): string {
  return value >= 0 ? `+${value}` : `${value}`;
}

/** 带符号的单项式，例如 signedTerm(-2, 'b') -> '-2b'，系数为 0 时返回空串。 */
export function signedTerm(coefficient: number, variable: string): string {
  if (coefficient === 0) return '';
  const abs = Math.abs(coefficient);
  const body = abs === 1 ? variable : `${abs}${variable}`;
  return coefficient > 0 ? `+${body}` : `-${body}`;
}

export function polyLinear(k: number, b: number, variable = 'x'): string {
  const slope = k === 1 ? variable : k === -1 ? `-${variable}` : `${k}${variable}`;
  if (b === 0) return slope;
  return `${slope}${signed(b)}`;
}

export function polyQuadratic(a: number, b: number, c: number, variable = 'x'): string {
  const parts: string[] = [];
  if (a !== 0) {
    const coefficient = a === 1 ? '' : a === -1 ? '-' : `${a}`;
    parts.push(`${coefficient}${variable}^2`);
  }
  if (b !== 0) {
    const coefficient = Math.abs(b) === 1 ? '' : `${Math.abs(b)}`;
    parts.push(`${parts.length === 0 && b > 0 ? '' : b > 0 ? '+' : '-'}${coefficient}${variable}`);
  }
  if (c !== 0) {
    parts.push(`${parts.length === 0 ? '' : c > 0 ? '+' : '-'}${Math.abs(c)}`);
  }
  return parts.length > 0 ? parts.join('') : '0';
}

export function rotatedChoiceOptions(
  correct: string,
  wrongs: string[],
  slot: number,
): { options: string[]; correctIndex: number } {
  const options = [correct, ...wrongs];
  if (wrongs.length !== 3) throw new Error(`选择题需要 3 个干扰项，实际 ${wrongs.length}`);
  if (new Set(options).size !== options.length) {
    throw new Error(`选择题选项重复：${options.join(' / ')}`);
  }
  const shift = ((slot % options.length) + options.length) % options.length;
  const rotated = shift === 0 ? options : [...options.slice(-shift), ...options.slice(0, -shift)];
  const correctIndex = shift;
  return { options: rotated, correctIndex };
}

export function choiceDraft(
  lessonId: string,
  tier: QuestionTier,
  stem: string,
  correct: string,
  wrongs: string[],
  solution: string,
  hint: string,
  commonMistake: string,
  slot = 0,
  extra: Partial<Question> = {},
): Draft {
  const { options, correctIndex } = rotatedChoiceOptions(correct, wrongs, slot);
  return {
    lessonId,
    difficulty: tier === 'basic' ? 1 : tier === 'medium' ? 3 : 5,
    tier,
    type: 'choice',
    stem,
    options,
    correctIndex,
    answer: correct,
    solution,
    hint,
    commonMistake,
    source: '原创精编 · 变式题库',
    estimatedSeconds: 45,
    ...extra,
  };
}

export function fillDraft(
  lessonId: string,
  tier: QuestionTier,
  stem: string,
  answer: string,
  acceptableAnswers: string[],
  solution: string,
  hint: string,
  commonMistake: string,
  extra: Partial<Question> = {},
): Draft {
  return {
    lessonId,
    difficulty: tier === 'basic' ? 1 : tier === 'medium' ? 3 : 5,
    tier,
    type: 'fill',
    stem,
    answer,
    acceptableAnswers: [answer, ...acceptableAnswers].filter(
      (item, index, list) => item.length > 0 && list.indexOf(item) === index,
    ),
    solution,
    hint,
    commonMistake,
    source: '原创精编 · 变式题库',
    estimatedSeconds: 45,
    ...extra,
  };
}

export function solveDraft(
  lessonId: string,
  tier: QuestionTier,
  stem: string,
  answer: string,
  solution: string,
  hint: string,
  scoringPoints: string[],
  commonMistake: string,
  extra: Partial<Question> = {},
): Draft {
  return {
    lessonId,
    difficulty: tier === 'basic' ? 1 : tier === 'medium' ? 3 : 5,
    tier,
    type: 'solve',
    stem,
    answer,
    solution,
    hint,
    scoringPoints,
    commonMistake,
    source: '原创精编 · 变式题库',
    estimatedSeconds: 180,
    ...extra,
  };
}

/**
 * 按目标数量截取某个题桶，并检查数量充足、题干互不重复。
 * 这样既避免手写重复题，也能在题库被误删时尽早报错。
 */
export function pack(label: string, drafts: Draft[], count: number): Draft[] {
  if (drafts.length < count) {
    throw new Error(`题库生成不足：${label} 需要 ${count}，实际 ${drafts.length}`);
  }
  const picked = drafts.slice(0, count);
  const stems = new Set<string>();
  for (const draft of picked) {
    if (stems.has(draft.stem)) {
      throw new Error(`题库生成题干重复：${label} -> ${draft.stem}`);
    }
    stems.add(draft.stem);
  }
  return picked;
}

export const TIER_DIFFICULTY: Record<QuestionTier, 1 | 3 | 5> = {
  basic: 1,
  medium: 3,
  hard: 5,
};

/** 生成 3 个与正确答案不同的数值干扰项，优先使用传入的常见错误数值。 */
export function numericWrongs(correct: number, candidates: number[]): string[] {
  const seen = new Set<number>([correct]);
  const values: number[] = [];
  for (const candidate of candidates) {
    if (!seen.has(candidate)) {
      seen.add(candidate);
      values.push(candidate);
    }
    if (values.length === 3) break;
  }
  let delta = 1;
  while (values.length < 3) {
    if (!seen.has(correct + delta)) {
      seen.add(correct + delta);
      values.push(correct + delta);
    }
    delta += 1;
  }
  return values.map((value) => `$${value}$`);
}

export function describeType(type: QuestionType): string {
  return type === 'choice' ? '选择题' : type === 'fill' ? '填空题' : '解答题';
}

import { describe, expect, it } from 'vitest';
import { MOCK_PAPER, paperPoints, paperQuestionIds } from '../../data/papers';
import { QUESTIONS } from '../../data/questions';
import type { MockResponses, SelfScores } from '../types';
import {
  convertScore,
  maxPaperScore,
  paperEntries,
  scoreMock,
  validatePaper,
} from '../mock';

describe('paper structure', () => {
  it('仿真卷为 25 题、120 分、120 分钟', () => {
    expect(paperQuestionIds(MOCK_PAPER)).toHaveLength(25);
    expect(maxPaperScore(MOCK_PAPER)).toBe(120);
    expect(MOCK_PAPER.durationMinutes).toBe(120);
    expect(MOCK_PAPER.totalScore).toBe(120);
    expect(validatePaper(MOCK_PAPER, QUESTIONS)).toEqual([]);
  });

  it('题号连续，选择题、填空题、解答题分值正确', () => {
    const entries = paperEntries(MOCK_PAPER);
    expect(entries.map((entry) => entry.number)).toEqual(
      Array.from({ length: 25 }, (_, index) => index + 1),
    );
    const bySection = new Map<string, number>();
    for (const entry of entries) {
      bySection.set(entry.sectionId, (bySection.get(entry.sectionId) ?? 0) + entry.points);
    }
    expect(bySection.get('choice')).toBe(36);
    expect(bySection.get('fill')).toBe(18);
    expect(bySection.get('solve')).toBe(66);
  });

  it('校验能发现重复、缺题与总分错误', () => {
    const broken = {
      ...MOCK_PAPER,
      totalScore: 999,
      sections: [
        {
          ...MOCK_PAPER.sections[0],
          questionIds: ['m1-01', 'm1-01', 'missing-question'],
          pointsByQuestion: { 'm1-01': 3, 'missing-question': 0 },
        },
      ],
    };
    const errors = validatePaper(broken, QUESTIONS);
    expect(errors.some((error) => error.includes('重复题目'))).toBe(true);
    expect(errors.some((error) => error.includes('缺少题目 missing-question'))).toBe(true);
    expect(errors.some((error) => error.includes('分值无效'))).toBe(true);
    expect(errors.some((error) => error.includes('试卷标注 999 分'))).toBe(true);
  });
});

describe('scoreMock', () => {
  const questionMap = new Map(QUESTIONS.map((question) => [question.id, question]));
  const ids = paperQuestionIds(MOCK_PAPER);

  it('未作答时客观题判零，解答题等待自评', () => {
    const result = scoreMock(MOCK_PAPER, QUESTIONS, {}, {});
    expect(result.maxScore).toBe(120);
    expect(result.total).toBe(0);
    expect(result.percent).toBe(0);
    expect(result.pendingSolveIds).toHaveLength(7);
    expect(result.wrongIds).toHaveLength(18);
    expect(result.questionScores).toHaveLength(25);
    expect(result.byModule.length).toBeGreaterThan(0);
  });

  it('客观题全对且解答题满分自评得到 120 分', () => {
    const responses: MockResponses = {};
    const selfScores: SelfScores = {};
    for (const id of ids) {
      const question = questionMap.get(id)!;
      if (question.type === 'choice') {
        responses[id] = { choiceIndex: question.correctIndex };
      } else if (question.type === 'fill') {
        responses[id] = { text: question.answer };
      } else {
        const points = paperEntries(MOCK_PAPER).find((entry) => entry.questionId === id)!.points;
        selfScores[id] = points;
      }
    }
    const result = scoreMock(MOCK_PAPER, QUESTIONS, responses, selfScores);
    expect(result.total).toBe(120);
    expect(result.autoScore).toBe(54);
    expect(result.selfScore).toBe(66);
    expect(result.percent).toBe(100);
    expect(result.pendingSolveIds).toEqual([]);
    expect(result.wrongIds).toEqual([]);
  });

  it('自评分数会被限制在 0 到该题满分之间', () => {
    const solveId = paperQuestionIds(MOCK_PAPER).find(
      (id) => questionMap.get(id)?.type === 'solve',
    )!;
    const maxPoints = paperPoints(MOCK_PAPER, solveId);
    const result = scoreMock(MOCK_PAPER, QUESTIONS, {}, { [solveId]: 999 });
    const solveScore = result.questionScores.find((item) => item.questionId === solveId);
    expect(solveScore?.awarded).toBe(maxPoints);
    expect(result.selfScore).toBe(maxPoints);

    const negative = scoreMock(MOCK_PAPER, QUESTIONS, {}, { [solveId]: -10 });
    expect(negative.questionScores.find((item) => item.questionId === solveId)?.awarded).toBe(0);
  });

  it('试卷引用不存在的题目会直接报错', () => {
    const broken = {
      ...MOCK_PAPER,
      sections: [
        {
          id: 'bad',
          title: 'bad',
          instruction: '',
          questionIds: ['does-not-exist'],
          pointsByQuestion: { 'does-not-exist': 3 },
        },
      ],
    };
    expect(() => scoreMock(broken, QUESTIONS, {}, {})).toThrow('Paper references missing question');
  });
});

describe('convertScore', () => {
  it('120 分制折算到 150 分制并保留一位小数', () => {
    expect(convertScore(60, 120, 150)).toBe(75);
    expect(convertScore(115, 120, 150)).toBe(143.8);
    expect(convertScore(120, 120, 150)).toBe(150);
  });

  it('异常满分不会产生除零结果', () => {
    expect(convertScore(50, 0, 150)).toBe(0);
  });
});

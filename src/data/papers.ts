import type { Paper } from './types';

export const MOCK_PAPER: Paper = {
  id: 'universal-120-01',
  title: '满分冲刺通用仿真卷（一）',
  subtitle: '120 分制 · 模拟考场',
  durationMinutes: 120,
  scoreSystem: 120,
  totalScore: 120,
  intro:
    '这份精编卷覆盖八大模块和三类难度，每个模块至少 3 题；填空题含 1 道压轴，解答题含图形变换与综合压轴。请按真实考试节奏作答：先易后难，遇到卡题超过 3 分钟就先跳过。交卷后，客观题自动判分，解答题请按评分标准自评。',
  sections: [
    {
      id: 'choice',
      title: '一、选择题',
      instruction: '本大题共 12 小题，每小题 3 分，共 36 分。请选出唯一正确答案。',
      questionIds: [
        'm1-03',
        'm1-05',
        'm2-03',
        'm2-05',
        'm3-01',
        'm3-06',
        'm4-01',
        'm4-03',
        'm5-03',
        'm6-07',
        'm7-05',
        'm8-07',
      ],
      pointsByQuestion: {
        'm1-03': 3,
        'm1-05': 3,
        'm2-03': 3,
        'm2-05': 3,
        'm3-01': 3,
        'm3-06': 3,
        'm4-01': 3,
        'm4-03': 3,
        'm5-03': 3,
        'm6-07': 3,
        'm7-05': 3,
        'm8-07': 3,
      },
    },
    {
      id: 'fill',
      title: '二、填空题',
      instruction: '本大题共 6 小题，每小题 3 分，共 18 分。请把答案直接填写在横线上。',
      questionIds: ['m1-02', 'm1-09', 'm5-04', 'm6-06', 'm7-04', 'm8-02'],
      pointsByQuestion: {
        'm1-02': 3,
        'm1-09': 3,
        'm5-04': 3,
        'm6-06': 3,
        'm7-04': 3,
        'm8-02': 3,
      },
    },
    {
      id: 'solve',
      title: '三、解答题',
      instruction:
        '本大题共 7 小题，共 66 分。请写出必要的文字说明、证明过程或演算步骤；交卷后按评分点自评。',
      questionIds: ['m2-08', 'm3-09', 'm4-10', 'm5-09', 'm6-05', 'm7-09', 'm8-08'],
      pointsByQuestion: {
        'm2-08': 8,
        'm3-09': 8,
        'm4-10': 10,
        'm5-09': 10,
        'm6-05': 10,
        'm7-09': 8,
        'm8-08': 12,
      },
    },
  ],
};

export const PAPERS = [MOCK_PAPER];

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

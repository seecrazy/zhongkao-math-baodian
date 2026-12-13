export const DIAGNOSTIC_QUESTION_IDS = [
  'm1-01',
  'm1-05',
  'm2-03',
  'm2-02',
  'm3-01',
  'm3-04',
  'm3-06',
  'm4-01',
  'm4-08',
  'm5-03',
  'm5-05',
  'm6-02',
  'm6-08',
  'm7-05',
  'm8-01',
] as const;

export const DIAGNOSTIC_META = {
  title: '15 分钟满分诊断',
  shortTitle: '满分诊断',
  description: '覆盖八大模块与三个难度层级，用 15 道题找出最该先补的三个漏洞。',
  durationMinutes: 15,
  questionCount: DIAGNOSTIC_QUESTION_IDS.length,
};

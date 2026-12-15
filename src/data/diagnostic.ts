export const DIAGNOSTIC_QUESTION_IDS = [
  'm1-01',
  'm1-09',
  'm2-03',
  'm2-09',
  'm3-01',
  'm3-06',
  'm4-01',
  'm4-09',
  'm5-05',
  'm5-08',
  'm6-02',
  'm6-08',
  'm7-05',
  'm7-08',
  'm8-01',
  'm8-07',
] as const;

export const DIAGNOSTIC_META = {
  title: '15 分钟满分诊断',
  shortTitle: '满分诊断',
  description: '覆盖八大模块与三个难度层级，每个模块 2 道题，用 16 道题找出最该先补的三个漏洞。',
  durationMinutes: 15,
  questionCount: DIAGNOSTIC_QUESTION_IDS.length,
};

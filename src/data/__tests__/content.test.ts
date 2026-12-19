import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { DIAGNOSTIC_META, DIAGNOSTIC_QUESTION_IDS } from '../diagnostic';
import { FORMULAS, FORMULA_CATEGORIES } from '../formulas';
import { MODULES } from '../modules';
import { PAPERS, PAPER_MAP, MOCK_PAPER, paperPoints, paperQuestionIds } from '../papers';
import { KNOWLEDGE_POINTS, knowledgePointsFor } from '../knowledge';
import { QUESTIONS, QUESTION_MAP, questionCountByTier, questionsByModule } from '../questions';
import { maxPaperScore, validatePaper } from '../../lib/mock';

const lessonDir = path.resolve('src/content/lessons');
const lessonFiles = fs
  .readdirSync(lessonDir)
  .filter((file) => file.endsWith('.mdx'))
  .map((file) => file.replace(/\.mdx$/, ''));

describe('学习模块与微课', () => {
  it('八个模块与十六节微课一一对应', () => {
    expect(MODULES).toHaveLength(8);
    expect(lessonFiles).toHaveLength(16);
    const moduleLessonSlugs = MODULES.flatMap((module) => module.lessonSlugs);
    expect(new Set(moduleLessonSlugs).size).toBe(16);
    expect([...moduleLessonSlugs].sort()).toEqual([...lessonFiles].sort());
  });

  it('每个模块至少有 5 道题，且模块 ID 唯一', () => {
    expect(new Set(MODULES.map((module) => module.id)).size).toBe(8);
    for (const module of MODULES) {
      expect(questionsByModule(module.id).length).toBeGreaterThanOrEqual(5);
    }
  });
});

describe('题库完整性', () => {
  it('共 1744 道原创题（73 道精编 + 144 道手工变式 + 1527 道参数化变式），ID 唯一', () => {
    expect(QUESTIONS).toHaveLength(1744);
    expect(new Set(QUESTIONS.map((question) => question.id)).size).toBe(1744);
    expect(QUESTION_MAP.size).toBe(1744);
  });

  it('每道题都有题干、答案、解析与提示', () => {
    for (const question of QUESTIONS) {
      expect(question.id).toMatch(/^m[1-8]-\d{2,3}$/);
      expect(question.stem.trim().length).toBeGreaterThan(0);
      expect(question.answer.trim().length).toBeGreaterThan(0);
      expect(question.solution.trim().length).toBeGreaterThan(0);
      expect(question.hint.trim().length).toBeGreaterThan(0);
      expect(question.lessonId.length).toBeGreaterThan(0);
      expect(question.difficulty).toBeGreaterThanOrEqual(1);
      expect(question.difficulty).toBeLessThanOrEqual(5);
      expect(['basic', 'medium', 'hard']).toContain(question.tier);
      expect(lessonFiles).toContain(question.lessonId);
    }
  });

  it('选择题选项互不重复，正确索引与答案一致；填空题答案非空', () => {
    for (const question of QUESTIONS) {
      if (question.type === 'choice') {
        expect(question.options?.length).toBe(4);
        expect(new Set(question.options).size).toBe(question.options?.length);
        expect(question.correctIndex).toBeTypeOf('number');
        expect(question.correctIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctIndex).toBeLessThan(question.options!.length);
        expect(question.options![question.correctIndex!]).toBe(question.answer);
        expect(question.scoringPoints).toBeUndefined();
      }
      if (question.type === 'fill') {
        expect(question.answer.length).toBeGreaterThan(0);
        expect(question.acceptableAnswers?.length).toBeGreaterThan(0);
        expect(question.options).toBeUndefined();
      }
      if (question.type === 'solve') {
        expect(question.correctIndex).toBeUndefined();
        expect(question.options).toBeUndefined();
      }
    }
  });

  it('全部题干全局唯一', () => {
    expect(new Set(QUESTIONS.map((question) => question.stem)).size).toBe(QUESTIONS.length);
  });

  it('三个难度层级都有足够题目', () => {
    const counts = questionCountByTier();
    expect(counts.basic).toBeGreaterThan(0);
    expect(counts.medium).toBeGreaterThan(0);
    expect(counts.hard).toBeGreaterThan(0);
    expect(counts).toEqual({ basic: 491, medium: 761, hard: 492 });
    expect(counts.basic + counts.medium + counts.hard).toBe(1744);
  });

  it('每道题的 moduleId 与 lessonId 属于同一模块', () => {
    for (const module of MODULES) {
      const slugs = new Set(module.lessonSlugs);
      for (const question of questionsByModule(module.id)) {
        expect(slugs.has(question.lessonId)).toBe(true);
      }
    }
  });
});

describe('微课练习覆盖', () => {
  const lessonExerciseIds = new Map<string, string[]>();
  for (const file of lessonFiles) {
    const source = fs.readFileSync(path.join(lessonDir, `${file}.mdx`), 'utf8');
    const match = source.match(/^exerciseIds:\s*\[(.*?)\]/m);
    expect(match, `${file} 缺少 exerciseIds`).not.toBeNull();
    lessonExerciseIds.set(
      file,
      [...match![1].matchAll(/"([^"]+)"/g)].map((item) => item[1]),
    );
  }

  it('每节微课至少 3 道练习，且引用不重复', () => {
    for (const [slug, ids] of lessonExerciseIds) {
      expect(ids.length, `${slug} 练习不足`).toBeGreaterThanOrEqual(3);
      expect(new Set(ids).size, `${slug} 存在重复练习`).toBe(ids.length);
    }
  });

  it('微课引用不重复，且每个引用题目真实存在', () => {
    const referenced = new Set([...lessonExerciseIds.values()].flat());
    expect(referenced.size).toBeGreaterThanOrEqual(48);
    for (const id of referenced) {
      expect(QUESTION_MAP.has(id), `${id} 不存在`).toBe(true);
    }
  });

  it('微课练习与题目属于同一模块', () => {
    const lessonModule = new Map(
      MODULES.flatMap((module) => module.lessonSlugs.map((slug) => [slug, module.id] as const)),
    );
    for (const [slug, ids] of lessonExerciseIds) {
      for (const id of ids) {
        const question = QUESTION_MAP.get(id);
        expect(question, `${slug} 引用了不存在的题目 ${id}`).toBeDefined();
        expect(question!.moduleId, `${slug} 引用了其他模块的题目 ${id}`).toBe(
          lessonModule.get(slug),
        );
      }
    }
  });
});

describe('诊断配置', () => {
  it('16 道诊断题全部存在且不重复', () => {
    expect(DIAGNOSTIC_QUESTION_IDS).toHaveLength(16);
    expect(new Set(DIAGNOSTIC_QUESTION_IDS).size).toBe(16);
    expect(DIAGNOSTIC_META.questionCount).toBe(16);
    for (const id of DIAGNOSTIC_QUESTION_IDS) {
      expect(QUESTION_MAP.has(id)).toBe(true);
    }
  });

  it('诊断覆盖八大模块与三个难度', () => {
    const questions = DIAGNOSTIC_QUESTION_IDS.map((id) => QUESTION_MAP.get(id)!);
    expect(new Set(questions.map((question) => question.moduleId)).size).toBe(8);
    expect(new Set(questions.map((question) => question.tier))).toEqual(
      new Set(['basic', 'medium', 'hard']),
    );
  });

  it('诊断题都能自动判分，适合限时自测', () => {
    const questions = DIAGNOSTIC_QUESTION_IDS.map((id) => QUESTION_MAP.get(id)!);
    for (const question of questions) {
      expect(['choice', 'fill']).toContain(question.type);
    }
  });
});

describe('仿真卷', () => {
  it('共 200 套，ID 唯一，均可由题库完整校验', () => {
    expect(PAPERS).toHaveLength(200);
    expect(new Set(PAPERS.map((paper) => paper.id)).size).toBe(200);
    expect(PAPER_MAP.size).toBe(200);
    for (const paper of PAPERS) {
      expect(validatePaper(paper, QUESTIONS), paper.id).toEqual([]);
    }
  });

  it('每套 25 道题、120 分、120 分钟，题目不重复且来自题库', () => {
    for (const paper of PAPERS) {
      const ids = paperQuestionIds(paper);
      expect(ids, paper.id).toHaveLength(25);
      expect(new Set(ids).size, paper.id).toBe(25);
      expect(ids.every((id) => QUESTION_MAP.has(id)), paper.id).toBe(true);
      expect(maxPaperScore(paper), paper.id).toBe(120);
      expect(paper.durationMinutes, paper.id).toBe(120);
      expect(paper.totalScore, paper.id).toBe(120);
    }
  });

  it('三大题型结构与说明完整，分值分别为 36 / 18 / 66', () => {
    for (const paper of PAPERS) {
      expect(paper.sections, paper.id).toHaveLength(3);
      expect(paper.sections.map((section) => section.id), paper.id).toEqual([
        'choice',
        'fill',
        'solve',
      ]);
      expect(paper.sections[0].questionIds, paper.id).toHaveLength(12);
      expect(paper.sections[1].questionIds, paper.id).toHaveLength(6);
      expect(paper.sections[2].questionIds, paper.id).toHaveLength(7);
      for (const section of paper.sections) {
        expect(section.title.length).toBeGreaterThan(0);
        expect(section.instruction.length).toBeGreaterThan(0);
        const total = section.questionIds.reduce(
          (sum, id) => sum + paperPoints(paper, id),
          0,
        );
        expect(total, `${paper.id}/${section.id}`).toBe(
          section.id === 'choice' ? 36 : section.id === 'fill' ? 18 : 66,
        );
        for (const id of section.questionIds) {
          expect(section.pointsByQuestion[id], `${paper.id}/${id}`).toBeGreaterThan(0);
          expect(QUESTION_MAP.get(id)?.type, `${paper.id}/${id}`).toBe(
            section.id === 'choice' ? 'choice' : section.id === 'fill' ? 'fill' : 'solve',
          );
        }
      }
    }
  });

  it('每套覆盖八大模块与三档难度（基础 7 / 中档 11 / 压轴 7）', () => {
    for (const paper of PAPERS) {
      const questions = paperQuestionIds(paper).map((id) => QUESTION_MAP.get(id)!);
      expect(new Set(questions.map((question) => question.moduleId)).size, paper.id).toBe(8);
      const byTier = { basic: 0, medium: 0, hard: 0 };
      for (const question of questions) byTier[question.tier] += 1;
      expect(byTier, paper.id).toEqual({ basic: 7, medium: 11, hard: 7 });
      for (const module of MODULES) {
        expect(
          questions.filter((question) => question.moduleId === module.id).length,
          `${paper.id}/${module.id}`,
        ).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it('MOCK_PAPER 保持为第一套试卷', () => {
    expect(MOCK_PAPER).toBe(PAPERS[0]);
  });

  it('每道题在 200 套试卷中最多使用 3 次，且全部题目都被使用', () => {
    const usage = new Map<string, number>();
    for (const paper of PAPERS) {
      for (const id of paperQuestionIds(paper)) {
        usage.set(id, (usage.get(id) ?? 0) + 1);
      }
    }
    expect(usage.size).toBe(QUESTIONS.length);
    expect(Math.min(...usage.values())).toBeGreaterThanOrEqual(2);
    expect(Math.max(...usage.values())).toBeLessThanOrEqual(3);
    expect(
      QUESTIONS.filter((question) => (usage.get(question.id) ?? 0) > 3),
    ).toEqual([]);
  });

  it('任意两套试卷平均重合约 0.24 题，最多重合 4 题', () => {
    const paperSets = PAPERS.map((paper) => new Set(paperQuestionIds(paper)));
    const overlaps: number[] = [];
    let maximum = 0;
    for (let i = 0; i < paperSets.length; i += 1) {
      for (let j = i + 1; j < paperSets.length; j += 1) {
        let shared = 0;
        for (const id of paperSets[i]) {
          if (paperSets[j].has(id)) shared += 1;
        }
        overlaps.push(shared);
        maximum = Math.max(maximum, shared);
      }
    }
    const average = overlaps.reduce((sum, value) => sum + value, 0) / overlaps.length;
    expect(average).toBeLessThan(0.25);
    expect(average).toBeCloseTo(0.2396, 3);
    expect(maximum).toBeLessThanOrEqual(4);
  });
});

describe('知识点讲解', () => {
  it('48 个知识点，ID 唯一，每个模块 6 个', () => {
    expect(KNOWLEDGE_POINTS).toHaveLength(48);
    expect(new Set(KNOWLEDGE_POINTS.map((point) => point.id)).size).toBe(48);
    for (const module of MODULES) {
      expect(knowledgePointsFor(module.id), module.id).toHaveLength(6);
    }
  });

  it('每个知识点都有定义、公式、例题、易错点与合法微课关联', () => {
    const lessonModule = new Map(
      MODULES.flatMap((module) => module.lessonSlugs.map((slug) => [slug, module.id] as const)),
    );
    for (const point of KNOWLEDGE_POINTS) {
      expect(point.title.trim().length, point.id).toBeGreaterThan(0);
      expect(point.summary.trim().length, point.id).toBeGreaterThan(0);
      expect(point.definition.trim().length, point.id).toBeGreaterThan(0);
      expect(point.formulas.length, point.id).toBeGreaterThan(0);
      expect(point.example.stem.trim().length, point.id).toBeGreaterThan(0);
      expect(point.example.solution.trim().length, point.id).toBeGreaterThan(0);
      expect(point.example.answer.trim().length, point.id).toBeGreaterThan(0);
      expect(point.pitfalls.length, point.id).toBeGreaterThan(0);
      expect(point.lessonSlugs.length, point.id).toBeGreaterThan(0);
      for (const slug of point.lessonSlugs) {
        expect(lessonFiles, `${point.id}/${slug}`).toContain(slug);
        expect(lessonModule.get(slug), `${point.id}/${slug}`).toBe(point.moduleId);
      }
    }
  });
});

describe('公式速查', () => {
  it('26 条公式，ID 唯一，分类合法', () => {
    expect(FORMULAS).toHaveLength(26);
    expect(new Set(FORMULAS.map((formula) => formula.id)).size).toBe(26);
    const categoryIds = new Set<string>(FORMULA_CATEGORIES.map((category) => category.id));
    expect(categoryIds.size).toBe(6);
    for (const formula of FORMULAS) {
      expect(categoryIds.has(formula.category)).toBe(true);
    }
  });

  it('每条公式都有标题、表达式、文字说明与适用条件', () => {
    for (const formula of FORMULAS) {
      expect(formula.title.trim().length).toBeGreaterThan(0);
      expect(formula.formula.trim().length).toBeGreaterThan(0);
      expect(formula.plain.trim().length).toBeGreaterThan(0);
      expect(formula.condition.trim().length).toBeGreaterThan(0);
    }
  });
});

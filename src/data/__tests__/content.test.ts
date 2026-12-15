import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { DIAGNOSTIC_META, DIAGNOSTIC_QUESTION_IDS } from '../diagnostic';
import { FORMULAS, FORMULA_CATEGORIES } from '../formulas';
import { MODULES } from '../modules';
import { MOCK_PAPER, paperQuestionIds } from '../papers';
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
  it('共 73 道原创题，ID 唯一', () => {
    expect(QUESTIONS).toHaveLength(73);
    expect(new Set(QUESTIONS.map((question) => question.id)).size).toBe(73);
    expect(QUESTION_MAP.size).toBe(73);
  });

  it('每道题都有题干、答案、解析与提示', () => {
    for (const question of QUESTIONS) {
      expect(question.id).toMatch(/^m[1-8]-\d{2}$/);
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

  it('选择题选项与正确索引合法，填空题答案非空', () => {
    for (const question of QUESTIONS) {
      if (question.type === 'choice') {
        expect(question.options?.length).toBeGreaterThanOrEqual(2);
        expect(question.correctIndex).toBeTypeOf('number');
        expect(question.correctIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctIndex).toBeLessThan(question.options!.length);
        expect(question.scoringPoints).toBeUndefined();
      }
      if (question.type === 'fill') {
        expect(question.answer.length).toBeGreaterThan(0);
        expect(question.options).toBeUndefined();
      }
      if (question.type === 'solve') {
        expect(question.correctIndex).toBeUndefined();
        expect(question.options).toBeUndefined();
      }
    }
  });

  it('三个难度层级都有足够题目', () => {
    const counts = questionCountByTier();
    expect(counts.basic).toBeGreaterThan(0);
    expect(counts.medium).toBeGreaterThan(0);
    expect(counts.hard).toBeGreaterThan(0);
    expect(counts.basic + counts.medium + counts.hard).toBe(73);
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

  it('每道题至少被一节微课引用', () => {
    const referenced = new Set([...lessonExerciseIds.values()].flat());
    expect(referenced.size).toBe(QUESTIONS.length);
    for (const question of QUESTIONS) {
      expect(referenced.has(question.id), `${question.id} 未被微课引用`).toBe(true);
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
  it('25 道题、120 分，题目全部来自题库', () => {
    const ids = paperQuestionIds(MOCK_PAPER);
    expect(ids).toHaveLength(25);
    expect(new Set(ids).size).toBe(25);
    expect(ids.every((id) => QUESTION_MAP.has(id))).toBe(true);
    expect(maxPaperScore(MOCK_PAPER)).toBe(120);
    expect(validatePaper(MOCK_PAPER, QUESTIONS)).toEqual([]);
  });

  it('三大题型结构与说明完整', () => {
    expect(MOCK_PAPER.sections).toHaveLength(3);
    expect(MOCK_PAPER.sections.map((section) => section.id)).toEqual(['choice', 'fill', 'solve']);
    for (const section of MOCK_PAPER.sections) {
      expect(section.title.length).toBeGreaterThan(0);
      expect(section.instruction.length).toBeGreaterThan(0);
      for (const id of section.questionIds) {
        expect(section.pointsByQuestion[id]).toBeGreaterThan(0);
        expect(QUESTION_MAP.get(id)?.type).toBe(
          section.id === 'choice' ? 'choice' : section.id === 'fill' ? 'fill' : 'solve',
        );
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

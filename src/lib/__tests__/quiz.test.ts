import { describe, expect, it } from 'vitest';
import { QUESTION_MAP } from '../../data/questions';
import type { GradableQuestion } from '../../data/types';
import {
  autoGrade,
  formatChoiceLetter,
  isChoiceCorrect,
  isFillCorrect,
  normalizeAnswer,
  responseText,
} from '../quiz';

const fillQuestion: GradableQuestion = {
  id: 'fill-1',
  type: 'fill',
  answer: '$\\frac{1}{2}$',
  acceptableAnswers: ['0.5', '二分之一'],
};

const choiceQuestion: GradableQuestion = {
  id: 'choice-1',
  type: 'choice',
  correctIndex: 2,
  answer: '$C$',
};

const advancedFillQuestion: GradableQuestion = {
  id: 'fill-advanced',
  type: 'fill',
  answer: '$AB\\perp CD$',
  acceptableAnswers: ['AB⊥CD', 'AB\\perp CD'],
};

describe('normalizeAnswer', () => {
  it('统一全角字符、空格、单位与符号', () => {
    expect(normalizeAnswer(' ３ √ ２ CM ')).toBe('3√2');
    expect(normalizeAnswer('45°')).toBe('45');
    expect(normalizeAnswer('（x+1）²')).toBe('(x+1)2');
    expect(normalizeAnswer('$\\frac{1}{2}$')).toBe('1/2');
  });

  it('把常见 LaTeX 与中文写法转换为可比较形式', () => {
    expect(normalizeAnswer('\\frac{3}{4}')).toBe('3/4');
    expect(normalizeAnswer('\\dfrac{3}{4}')).toBe('3/4');
    expect(normalizeAnswer('根号2')).toBe('√2');
    expect(normalizeAnswer('2pi')).toBe('2π');
    expect(normalizeAnswer('−3')).toBe('-3');
  });

  it('统一根号、π、不等号、角度与上标的键盘替代写法', () => {
    expect(normalizeAnswer('6sqrt3')).toBe('6√3');
    expect(normalizeAnswer('6sqrt(3)')).toBe('6√3');
    expect(normalizeAnswer('6√(3)')).toBe('6√3');
    expect(normalizeAnswer('6\\sqrt{3}')).toBe('6√3');
    expect(normalizeAnswer('6根号3')).toBe('6√3');
    expect(normalizeAnswer('3\\pi')).toBe('3π');
    expect(normalizeAnswer('2<x<=3')).toBe('2<x≤3');
    expect(normalizeAnswer('2<x\\le3')).toBe('2<x≤3');
    expect(normalizeAnswer('-1\\le a<0')).toBe('-1≤a<0');
    expect(normalizeAnswer('x>=1')).toBe('x≥1');
    expect(normalizeAnswer('120度')).toBe('120');
    expect(normalizeAnswer('120º')).toBe('120');
    expect(normalizeAnswer('120^\\circ')).toBe('120');
    expect(normalizeAnswer('x²y')).toBe('x2y');
  });

  it('统一高级符号的 Unicode、ASCII 与 LaTeX 写法', () => {
    expect(normalizeAnswer('a!=b')).toBe('a≠b');
    expect(normalizeAnswer('a\\neq b')).toBe('a≠b');
    expect(normalizeAnswer('a~=b')).toBe('a≈b');
    expect(normalizeAnswer('a\\approx b')).toBe('a≈b');
    expect(normalizeAnswer('a+-b')).toBe('a±b');
    expect(normalizeAnswer('a\\pm b')).toBe('a±b');
    expect(normalizeAnswer('AB\\perp CD')).toBe('ab⊥cd');
    expect(normalizeAnswer('AB\\parallel CD')).toBe('ab∥cd');
    expect(normalizeAnswer('\\triangle ABC')).toBe('△abc');
    expect(normalizeAnswer('\\angle A')).toBe('∠a');
    expect(normalizeAnswer('\\odot O')).toBe('⊙o');
    expect(normalizeAnswer('\\cong')).toBe('≌');
    expect(normalizeAnswer('\\sim')).toBe('∽');
    expect(normalizeAnswer('\\because')).toBe('∵');
    expect(normalizeAnswer('\\therefore')).toBe('∴');
    expect(normalizeAnswer('a=>b')).toBe('a⇒b');
    expect(normalizeAnswer('a<=>b')).toBe('a⇔b');
    expect(normalizeAnswer('A\\Rightarrow B')).toBe('a⇒b');
    expect(normalizeAnswer('A\\Leftrightarrow B')).toBe('a⇔b');
    expect(normalizeAnswer('A\\ne B')).toBe('a≠b');
    expect(normalizeAnswer('\\alpha+\\beta=\\theta')).toBe('α+β=θ');
    expect(normalizeAnswer('AB∥CD')).toBe('ab∥cd');
    expect(normalizeAnswer('∆ABC')).toBe('△abc');
    expect(normalizeAnswer('≅')).toBe('≌');
    expect(normalizeAnswer('∼')).toBe('∽');
  });
});

describe('isFillCorrect', () => {
  it('接受标准答案与可接受答案', () => {
    expect(isFillCorrect(fillQuestion, '1/2')).toBe(true);
    expect(isFillCorrect(fillQuestion, ' 0.5 ')).toBe(true);
    expect(isFillCorrect(fillQuestion, '二分之一')).toBe(true);
  });

  it('拒绝空答案和错误答案', () => {
    expect(isFillCorrect(fillQuestion, '')).toBe(false);
    expect(isFillCorrect(fillQuestion, '2/3')).toBe(false);
  });

  it('非填空题永远不返回正确', () => {
    expect(isFillCorrect(choiceQuestion, '2')).toBe(false);
  });

  it('高级符号的按钮写法、ASCII 与 LaTeX 写法都能判对', () => {
    for (const value of ['AB⊥CD', 'ab⊥cd', 'AB\\perp CD']) {
      expect(isFillCorrect(advancedFillQuestion, value), value).toBe(true);
    }
    expect(isFillCorrect(advancedFillQuestion, 'AB∥CD')).toBe(false);
  });

  it('真实填空题支持符号栏与 ASCII 替代输入', () => {
    const sqrtQuestion = QUESTION_MAP.get('m6-06')!;
    for (const value of ['6√3', '6√(3)', '6sqrt3', '6sqrt(3)', '6\\sqrt{3}', '6根号3']) {
      expect(isFillCorrect(sqrtQuestion, value), value).toBe(true);
    }

    const piQuestion = QUESTION_MAP.get('m6-02')!;
    for (const value of ['3π', '3pi', '3*π', '3\\pi']) {
      expect(isFillCorrect(piQuestion, value), value).toBe(true);
    }

    const inequalityQuestion = QUESTION_MAP.get('m2-04')!;
    for (const value of ['2<x≤3', '2<x<=3', '2<x\\le3']) {
      expect(isFillCorrect(inequalityQuestion, value), value).toBe(true);
    }

    const degreeQuestion = QUESTION_MAP.get('m7-06')!;
    for (const value of ['120', '120°', '120度', '120º', '120^\\circ']) {
      expect(isFillCorrect(degreeQuestion, value), value).toBe(true);
    }

    const powerQuestion = QUESTION_MAP.get('m1-04')!;
    for (const value of ['x^2y', 'x²y', 'x2y']) {
      expect(isFillCorrect(powerQuestion, value), value).toBe(true);
    }
  });
});

describe('choice grading', () => {
  it('按选项索引判定，而不是按选项文本', () => {
    expect(isChoiceCorrect(choiceQuestion, 2)).toBe(true);
    expect(isChoiceCorrect(choiceQuestion, 0)).toBe(false);
    expect(isChoiceCorrect(choiceQuestion, undefined)).toBe(false);
  });

  it('把索引格式化为选项字母', () => {
    expect(formatChoiceLetter(0)).toBe('A');
    expect(formatChoiceLetter(25)).toBe('Z');
  });
});

describe('autoGrade', () => {
  it('未作答的选择填空判错，解答题保持待自评', () => {
    expect(autoGrade(choiceQuestion, undefined)).toBe(false);
    expect(autoGrade(fillQuestion, {})).toBe(false);
    expect(autoGrade({ id: 'solve-1', type: 'solve', answer: '见解析' }, undefined)).toBeNull();
  });

  it('正常选择题返回布尔结果', () => {
    expect(autoGrade(choiceQuestion, { choiceIndex: 2 })).toBe(true);
    expect(autoGrade(choiceQuestion, { choiceIndex: 1 })).toBe(false);
  });
});

describe('responseText', () => {
  it('描述未作答与不同题型答案', () => {
    expect(responseText(choiceQuestion, undefined)).toBe('未作答');
    expect(responseText({ ...choiceQuestion, options: ['甲', '乙', '丙'] }, { choiceIndex: 2 })).toBe(
      'C. 丙',
    );
    expect(responseText(fillQuestion, { text: ' 0.5 ' })).toBe('0.5');
  });
});

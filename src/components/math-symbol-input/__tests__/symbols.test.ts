import { describe, expect, it } from 'vitest';
import { insertMathSymbol } from '../insert';
import { getMathSymbolGroup, MATH_SYMBOL_GROUPS, MATH_SYMBOLS } from '../symbols';

describe('数学符号分组', () => {
  it('分为基础与高级两组，并保留原有基础符号', () => {
    expect(MATH_SYMBOL_GROUPS.map((group) => group.id)).toEqual(['basic', 'advanced']);

    const basic = getMathSymbolGroup('basic').symbols.map((item) => item.symbol);
    for (const symbol of ['√', 'π', '°', '²', '/', '≤', '≥', '(', ')', ',', '[', ']']) {
      expect(basic, symbol).toContain(symbol);
    }
    expect(basic).toHaveLength(15);

    const advanced = getMathSymbolGroup('advanced').symbols.map((item) => item.symbol);
    for (const symbol of ['³', '±', '≠', '≈', '⊥', '∥', '△', '∠', '⊙', '≌', '∽', '∵', '∴', '⇒', '⇔', 'α', 'β', 'θ']) {
      expect(advanced, symbol).toContain(symbol);
    }
    expect(advanced).toHaveLength(18);
  });

  it('符号全局不重复，标签完整', () => {
    const symbols = MATH_SYMBOLS.map((item) => item.symbol);
    expect(symbols).toHaveLength(33);
    expect(new Set(symbols).size).toBe(symbols.length);
    for (const item of MATH_SYMBOLS) {
      expect(item.label.trim().length).toBeGreaterThan(0);
    }
  });

  it('未知分组回退到基础组', () => {
    expect(getMathSymbolGroup('unknown' as never).id).toBe('basic');
  });
});

describe('数学符号插入', () => {
  it('在光标处插入符号并返回新光标位置', () => {
    expect(insertMathSymbol('2', 1, 1, '√')).toEqual({ value: '2√', cursor: 2 });
    expect(insertMathSymbol('1x2', 1, 2, '≤')).toEqual({ value: '1≤2', cursor: 2 });
    expect(insertMathSymbol('', 0, 0, 'π')).toEqual({ value: 'π', cursor: 1 });
    expect(insertMathSymbol('AB', 2, 2, '⊥')).toEqual({ value: 'AB⊥', cursor: 3 });
  });

  it('替换选区，并把越界选区钳制在答案长度内', () => {
    expect(insertMathSymbol('ab', -5, 99, '°')).toEqual({ value: '°', cursor: 1 });
    expect(insertMathSymbol('ab', 5, 2, '²')).toEqual({ value: 'ab²', cursor: 3 });
    expect(insertMathSymbol('a≠b', 1, 2, '≈')).toEqual({ value: 'a≈b', cursor: 2 });
  });
});

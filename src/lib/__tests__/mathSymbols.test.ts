import { describe, expect, it } from 'vitest';
import { MATH_SYMBOLS, insertMathSymbol } from '../mathSymbols';

describe('数学符号工具栏', () => {
  it('包含填空常用符号，且标签完整不重复', () => {
    const symbols = MATH_SYMBOLS.map((item) => item.symbol);
    for (const symbol of ['√', 'π', '°', '²', '/', '≤', '≥', '(', ')', ',', '[', ']']) {
      expect(symbols).toContain(symbol);
    }
    expect(new Set(symbols).size).toBe(symbols.length);
    for (const item of MATH_SYMBOLS) {
      expect(item.label.trim().length).toBeGreaterThan(0);
    }
  });

  it('在光标处插入符号并返回新光标位置', () => {
    expect(insertMathSymbol('2', 1, 1, '√')).toEqual({ value: '2√', cursor: 2 });
    expect(insertMathSymbol('1x2', 1, 2, '≤')).toEqual({ value: '1≤2', cursor: 2 });
    expect(insertMathSymbol('', 0, 0, 'π')).toEqual({ value: 'π', cursor: 1 });
  });

  it('替换选区，并把越界选区钳制在答案长度内', () => {
    expect(insertMathSymbol('ab', -5, 99, '°')).toEqual({ value: '°', cursor: 1 });
    expect(insertMathSymbol('ab', 5, 2, '²')).toEqual({ value: 'ab²', cursor: 3 });
  });
});

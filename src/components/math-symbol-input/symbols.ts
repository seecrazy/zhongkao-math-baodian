export type MathSymbolCategory = 'basic' | 'advanced';

export interface MathSymbol {
  symbol: string;
  label: string;
}

export interface MathSymbolGroup {
  id: MathSymbolCategory;
  label: string;
  symbols: readonly MathSymbol[];
}

/**
 * 数学符号分组。基础组放常用运算、根号、角度和括号；
 * 高级组放幂、几何、逻辑与希腊字母。
 */
export const MATH_SYMBOL_GROUPS: readonly MathSymbolGroup[] = [
  {
    id: 'basic',
    label: '基础',
    symbols: [
      { symbol: '√', label: '根号' },
      { symbol: 'π', label: '圆周率' },
      { symbol: '°', label: '度' },
      { symbol: '²', label: '平方' },
      { symbol: '/', label: '分数线和除号' },
      { symbol: '≤', label: '小于等于' },
      { symbol: '≥', label: '大于等于' },
      { symbol: '×', label: '乘号' },
      { symbol: '÷', label: '除号' },
      { symbol: '%', label: '百分号' },
      { symbol: '(', label: '左括号' },
      { symbol: ')', label: '右括号' },
      { symbol: ',', label: '逗号' },
      { symbol: '[', label: '左中括号' },
      { symbol: ']', label: '右中括号' },
    ],
  },
  {
    id: 'advanced',
    label: '高级',
    symbols: [
      { symbol: '³', label: '立方' },
      { symbol: '±', label: '正负号' },
      { symbol: '≠', label: '不等于' },
      { symbol: '≈', label: '约等于' },
      { symbol: '⊥', label: '垂直' },
      { symbol: '∥', label: '平行' },
      { symbol: '△', label: '三角形' },
      { symbol: '∠', label: '角' },
      { symbol: '⊙', label: '圆' },
      { symbol: '≌', label: '全等' },
      { symbol: '∽', label: '相似' },
      { symbol: '∵', label: '因为' },
      { symbol: '∴', label: '所以' },
      { symbol: '⇒', label: '推出' },
      { symbol: '⇔', label: '等价' },
      { symbol: 'α', label: '阿尔法' },
      { symbol: 'β', label: '贝塔' },
      { symbol: 'θ', label: '西塔' },
    ],
  },
];

export const MATH_SYMBOLS: readonly MathSymbol[] = MATH_SYMBOL_GROUPS.flatMap(
  (group) => group.symbols,
);

export function getMathSymbolGroup(id: MathSymbolCategory): MathSymbolGroup {
  return MATH_SYMBOL_GROUPS.find((group) => group.id === id) ?? MATH_SYMBOL_GROUPS[0]!;
}

export interface MathSymbol {
  symbol: string;
  label: string;
}

export const MATH_SYMBOLS: MathSymbol[] = [
  { symbol: '√', label: '根号' },
  { symbol: 'π', label: '圆周率' },
  { symbol: '°', label: '度' },
  { symbol: '²', label: '平方' },
  { symbol: '/', label: '分数线和除号' },
  { symbol: '≤', label: '小于等于' },
  { symbol: '≥', label: '大于等于' },
  { symbol: '(', label: '左括号' },
  { symbol: ')', label: '右括号' },
  { symbol: ',', label: '逗号' },
  { symbol: '[', label: '左中括号' },
  { symbol: ']', label: '右中括号' },
];

export interface SymbolInsertion {
  value: string;
  cursor: number;
}

export function insertMathSymbol(
  value: string,
  selectionStart: number,
  selectionEnd: number,
  symbol: string,
): SymbolInsertion {
  const start = Math.max(0, Math.min(selectionStart, value.length));
  const end = Math.max(start, Math.min(selectionEnd, value.length));
  return {
    value: `${value.slice(0, start)}${symbol}${value.slice(end)}`,
    cursor: start + symbol.length,
  };
}

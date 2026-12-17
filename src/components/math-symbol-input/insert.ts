export interface SymbolInsertion {
  value: string;
  cursor: number;
}

/**
 * 在指定选区插入符号，并返回插入后的光标位置。
 * 纯函数，不依赖 DOM，便于复用与单元测试。
 */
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

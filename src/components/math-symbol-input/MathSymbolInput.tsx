import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { insertMathSymbol } from './insert';
import {
  getMathSymbolGroup,
  MATH_SYMBOL_GROUPS,
  type MathSymbolCategory,
} from './symbols';
import './math-symbol-input.css';

const DEFAULT_HELP = '点按符号插入光标处；也可以先选中文字再点按替换。';

export interface MathSymbolInputProps {
  value: string;
  onChange: (value: string) => void;
  /** 输入框的可访问名称；默认只给屏幕阅读器。 */
  label: string;
  placeholder?: string;
  disabled?: boolean;
  /** 外层类名，可用于控制宽度、间距等布局。 */
  className?: string;
  /** 输入框类名，用于接入宿主项目的表单样式。 */
  inputClassName?: string;
  /** 可选的输入框 id；不传则自动生成。 */
  inputId?: string;
  /** 帮助文案；不传时使用模块内置说明。 */
  helpText?: ReactNode;
  /** 是否显示帮助文案，默认 true。 */
  showHelp?: boolean;
  /** 是否显示可见标签，默认 false（仅屏幕阅读器可见）。 */
  labelVisible?: boolean;
  /** 默认展开的符号分组，默认基础。 */
  defaultCategory?: MathSymbolCategory;
}

function joinClassNames(...values: Array<string | undefined>): string {
  return values.filter(Boolean).join(' ');
}

export function MathSymbolInput({
  value,
  onChange,
  label,
  placeholder = '输入答案',
  disabled = false,
  className,
  inputClassName,
  inputId,
  helpText,
  showHelp = true,
  labelVisible = false,
  defaultCategory = 'basic',
}: MathSymbolInputProps) {
  const generatedId = useId();
  const id = inputId ?? generatedId;
  const helpId = `${id}-help`;
  const titleId = `${id}-title`;
  const keysId = `${id}-symbols`;
  const inputRef = useRef<HTMLInputElement>(null);
  const pendingCaret = useRef<number | null>(null);
  const selectionRef = useRef<{ start: number; end: number } | null>(null);
  const [category, setCategory] = useState<MathSymbolCategory>(defaultCategory);
  const activeGroup = getMathSymbolGroup(category);

  useEffect(() => {
    const input = inputRef.current;
    if (pendingCaret.current !== null) {
      const caret = Math.min(pendingCaret.current, input?.value.length ?? value.length);
      pendingCaret.current = null;
      selectionRef.current = { start: caret, end: caret };
      if (input) {
        input.focus({ preventScroll: true });
        input.setSelectionRange(caret, caret);
      }
      return;
    }
    if (input && document.activeElement !== input) {
      const end = input.value.length;
      selectionRef.current = { start: end, end };
    }
  }, [value]);

  const rememberSelection = () => {
    const input = inputRef.current;
    if (!input) return;
    selectionRef.current = {
      start: input.selectionStart ?? input.value.length,
      end: input.selectionEnd ?? input.value.length,
    };
  };

  const insertSymbol = (symbol: string) => {
    if (disabled) return;
    const input = inputRef.current;
    const focused = Boolean(input && document.activeElement === input);
    const start = focused && input
      ? (input.selectionStart ?? value.length)
      : (selectionRef.current?.start ?? value.length);
    const end = focused && input
      ? (input.selectionEnd ?? start)
      : (selectionRef.current?.end ?? start);
    const inserted = insertMathSymbol(value, start, end, symbol);
    pendingCaret.current = inserted.cursor;
    onChange(inserted.value);
  };

  return (
    <div className={joinClassNames('msi', className)}>
      <label className="msi__field" htmlFor={id}>
        <span className={labelVisible ? 'msi__label' : 'msi__sr-only'}>{label}</span>
        <input
          id={id}
          ref={inputRef}
          className={joinClassNames('msi__input', inputClassName)}
          type="text"
          value={value}
          onChange={(event) => {
            rememberSelection();
            onChange(event.target.value);
          }}
          onSelect={rememberSelection}
          onClick={rememberSelection}
          onKeyUp={rememberSelection}
          onBlur={rememberSelection}
          disabled={disabled}
          placeholder={placeholder}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          aria-describedby={showHelp ? helpId : undefined}
        />
      </label>

      <div className="msi__bar">
        <div className="msi__head">
          <span className="msi__title" id={titleId}>
            数学符号
          </span>
          <div className="msi__categories" role="group" aria-label="符号分类">
            {MATH_SYMBOL_GROUPS.map((group) => (
              <button
                key={group.id}
                id={`${id}-category-${group.id}`}
                type="button"
                className="msi__category"
                aria-pressed={category === group.id}
                aria-controls={keysId}
                onClick={() => setCategory(group.id)}
                disabled={disabled}
              >
                {group.label}
              </button>
            ))}
          </div>
        </div>

        <div
          id={keysId}
          className="msi__keys"
          role="group"
          aria-labelledby={`${titleId} ${id}-category-${category}`}
          aria-controls={id}
        >
          {activeGroup.symbols.map((item) => (
            <button
              key={item.symbol}
              type="button"
              className="msi__key"
              onClick={() => insertSymbol(item.symbol)}
              onMouseDown={(event) => event.preventDefault()}
              disabled={disabled}
              aria-label={`插入${item.label} ${item.symbol}`}
              title={`插入${item.label} ${item.symbol}`}
            >
              {item.symbol}
            </button>
          ))}
        </div>
      </div>

      {showHelp && (
        <p className="msi__help" id={helpId}>
          {helpText ?? DEFAULT_HELP}
        </p>
      )}
    </div>
  );
}

import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';
import type { QuestionView } from '../../data/types';
import { MATH_SYMBOLS, insertMathSymbol } from '../../lib/mathSymbols';
import { formatChoiceLetter } from '../../lib/quiz';
import { ERROR_TYPES } from '../../lib/review';

export function MathHtml({ html, className = '' }: { html: string; className?: string }) {
  return <div className={`math-rich ${className}`.trim()} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function ChoiceOptions({
  view,
  selectedIndex,
  onSelect,
  disabled = false,
  reveal = false,
}: {
  view: QuestionView;
  selectedIndex?: number;
  onSelect?: (index: number) => void;
  disabled?: boolean;
  reveal?: boolean;
}) {
  if (!view.optionsHtml) return null;
  return (
    <div className="choice-options" role="group" aria-label="选项">
      {view.optionsHtml.map((option, index) => {
        const selected = selectedIndex === index;
        const correct = reveal && view.correctIndex === index;
        const wrong = reveal && selected && view.correctIndex !== index;
        return (
          <button
            key={`${view.id}-option-${index}`}
            type="button"
            className={`choice-option${selected ? ' is-selected' : ''}${correct ? ' is-correct' : ''}${wrong ? ' is-wrong' : ''}`}
            onClick={() => onSelect?.(index)}
            disabled={disabled}
            aria-pressed={selected}
          >
            <span className="choice-letter">{formatChoiceLetter(index)}</span>
            <span className="choice-text">
              <MathHtml html={option} />
            </span>
            {correct && <span className="choice-mark">✓</span>}
            {wrong && <span className="choice-mark">×</span>}
          </button>
        );
      })}
    </div>
  );
}

export function FillAnswer({
  value,
  onChange,
  disabled = false,
  label = '填写答案',
  placeholder = '输入你的答案',
}: {
  value: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  label?: string;
  placeholder?: string;
}) {
  const inputId = useId();
  const helpId = `${inputId}-math-help`;
  const inputRef = useRef<HTMLInputElement>(null);
  const pendingCaret = useRef<number | null>(null);
  const selectionRef = useRef<{ start: number; end: number } | null>(null);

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
    if (disabled || !onChange) return;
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

  const symbolToolbarDisabled = disabled || !onChange;

  return (
    <div className="fill-answer">
      <label className="fill-answer__field" htmlFor={inputId}>
        <span className="sr-only">{label}</span>
        <input
          id={inputId}
          ref={inputRef}
          className="field-input"
          type="text"
          value={value}
          onChange={(event) => {
            rememberSelection();
            onChange?.(event.target.value);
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
          aria-describedby={helpId}
        />
      </label>

      <div className="math-symbol-bar">
        <div className="math-symbol-bar__head">
          <span className="math-symbol-bar__label" id={`${inputId}-symbols-label`}>
            数学符号
          </span>
          <span className="math-symbol-bar__tip">点按插入光标处</span>
        </div>
        <div
          className="math-symbol-bar__keys"
          role="group"
          aria-labelledby={`${inputId}-symbols-label`}
          aria-controls={inputId}
        >
          {MATH_SYMBOLS.map((item) => (
            <button
              key={item.symbol}
              type="button"
              className="math-symbol-key"
              onClick={() => insertSymbol(item.symbol)}
              onMouseDown={(event) => event.preventDefault()}
              disabled={symbolToolbarDisabled}
              aria-label={`插入${item.label} ${item.symbol}`}
              title={`插入${item.label} ${item.symbol}`}
            >
              {item.symbol}
            </button>
          ))}
        </div>
      </div>

      <p className="math-symbol-help" id={helpId}>
        点按符号插入光标处；也可直接输入 sqrt3、3pi、&lt;=、25/4 等写法，系统会自动识别。
      </p>
    </div>
  );
}

export function SolutionBlock({
  view,
  showHint = false,
  result,
  children,
}: {
  view: QuestionView;
  showHint?: boolean;
  result?: 'correct' | 'incorrect' | 'review';
  children?: ReactNode;
}) {
  return (
    <section className="solution-block" aria-live="polite">
      {result && (
        <div className={`solution-result solution-result--${result}`}>
          <span className="solution-result__label">
            {result === 'correct' ? '答对了' : result === 'incorrect' ? '这次没做对' : '参考答案'}
          </span>
          <span className="solution-result__note">
            {result === 'correct'
              ? '把方法保留下来，再试一道变式。'
              : result === 'incorrect'
                ? '看解析时先找“卡住的那一步”，不要只抄答案。'
                : '先独立想一遍，再看下面的解析。'}
          </span>
        </div>
      )}

      {showHint && view.hintHtml && (
        <div className="hint-block">
          <span className="hint-block__label">提示</span>
          <MathHtml html={view.hintHtml} />
        </div>
      )}

      <div className="solution-answer">
        <span className="solution-label">答案</span>
        <MathHtml html={view.answerHtml} />
      </div>

      <div className="solution-body">
        <span className="solution-label">解析</span>
        <MathHtml html={view.solutionHtml} />
      </div>

      {view.commonMistakeHtml && (
        <div className="solution-warning">
          <span className="solution-label">易错点</span>
          <MathHtml html={view.commonMistakeHtml} />
        </div>
      )}

      {view.scoringPointsHtml && view.scoringPointsHtml.length > 0 && (
        <div className="solution-points">
          <span className="solution-label">得分点</span>
          <ol>
            {view.scoringPointsHtml.map((point, index) => (
              <li key={`${view.id}-point-${index}`}>
                <MathHtml html={point} />
              </li>
            ))}
          </ol>
        </div>
      )}

      {children}
    </section>
  );
}

export function ErrorCausePicker({
  value,
  onChange,
  disabled = false,
}: {
  value: string;
  onChange: (errorType: string) => void;
  disabled?: boolean;
}) {
  return (
    <div className="error-picker">
      <p className="error-picker__title">把这次错误归个因</p>
      <div className="error-picker__options">
        {ERROR_TYPES.map((type) => (
          <button
            key={type.id}
            type="button"
            className={`error-chip${value === type.id ? ' is-selected' : ''}`}
            onClick={() => onChange(type.id)}
            disabled={disabled}
            title={type.description}
          >
            {type.label}
          </button>
        ))}
      </div>
    </div>
  );
}

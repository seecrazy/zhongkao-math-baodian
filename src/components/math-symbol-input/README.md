# 数学符号输入模块

一个可独立复用的 React 数学符号输入组件，带基础 / 高级两组符号、光标插入、选区替换、键盘操作与移动端适配。模块不依赖本站的数据、路由、设计令牌或判分逻辑，复制整个目录即可移植到其他 React 项目。

## 目录结构

```text
math-symbol-input/
├─ MathSymbolInput.tsx      # React 组件
├─ symbols.ts               # 基础 / 高级符号清单（纯数据）
├─ insert.ts                # 光标插入纯函数（无 DOM 依赖）
├─ math-symbol-input.css    # 组件样式，命名空间 .msi
├─ index.ts                 # 统一导出
├─ README.md                # 本说明
└─ __tests__/symbols.test.ts # 符号清单与插入逻辑测试
```

## 依赖

- React 19+（组件层）。
- 支持 CSS 导入的打包器（Vite、Astro、Next.js 等）。
- `symbols.ts` 与 `insert.ts` 不依赖 React，可在任意 TypeScript 项目中单独使用。
- 测试使用 Vitest；不使用测试时可删除 `__tests__`。

## 快速开始

```tsx
import { useState } from 'react';
import { MathSymbolInput } from './math-symbol-input';

export function AnswerField() {
  const [value, setValue] = useState('');

  return (
    <MathSymbolInput
      value={value}
      onChange={setValue}
      label="填写答案"
      placeholder="例如：3 或 1≤x≤2"
    />
  );
}
```

组件默认渲染：

- 一个带屏幕阅读器标签的文本输入框；
- 「数学符号」工具条；
- 「基础 / 高级」分组切换；
- 一条可关闭的帮助文案。

## Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `string` | 必填 | 受控输入值。 |
| `onChange` | `(value: string) => void` | 必填 | 输入或插入符号后的回调。 |
| `label` | `string` | 必填 | 输入框的可访问名称；默认仅屏幕阅读器可见。 |
| `placeholder` | `string` | `'输入答案'` | 输入框占位文案。 |
| `disabled` | `boolean` | `false` | 同时禁用输入框、分组按钮和符号键。 |
| `className` | `string` | — | 外层类名，用于控制宽度、间距等布局。 |
| `inputClassName` | `string` | — | 输入框类名，用于接入宿主项目的表单样式。 |
| `inputId` | `string` | 自动生成 | 指定输入框 `id`；不传时使用 `useId()`。 |
| `helpText` | `ReactNode` | 内置文案 | 帮助区域内容。 |
| `showHelp` | `boolean` | `true` | 是否显示帮助区域；关闭后同步移除 `aria-describedby`。 |
| `labelVisible` | `boolean` | `false` | 是否显示可见标签。 |
| `defaultCategory` | `'basic' \| 'advanced'` | `'basic'` | 默认展开的符号分组。 |

## 符号分组

### 基础（15 个）

`√` `π` `°` `²` `/` `≤` `≥` `×` `÷` `%` `(` `)` `,` `[` `]`

### 高级（18 个）

`³` `±` `≠` `≈` `⊥` `∥` `△` `∠` `⊙` `≌` `∽` `∵` `∴` `⇒` `⇔` `α` `β` `θ`

每个符号都带中文 `label`，用于按钮的 `aria-label` 与 `title`。符号清单在 `symbols.ts`，可直接增删；分组顺序也会影响界面顺序。

## 纯函数 API

```ts
import {
  insertMathSymbol,
  getMathSymbolGroup,
  MATH_SYMBOL_GROUPS,
  MATH_SYMBOLS,
} from './math-symbol-input';

const result = insertMathSymbol('1x2', 1, 2, '≤');
// { value: '1≤2', cursor: 2 }

const basic = getMathSymbolGroup('basic');
// { id: 'basic', label: '基础', symbols: [...] }
```

| 导出 | 说明 |
| --- | --- |
| `insertMathSymbol(value, start, end, symbol)` | 在选区插入符号并返回新值与光标位置；越界选区会被钳制。 |
| `MATH_SYMBOL_GROUPS` | 基础 / 高级分组数组。 |
| `MATH_SYMBOLS` | 全部符号的扁平数组。 |
| `getMathSymbolGroup(id)` | 按分组 id 取分组；未知 id 回退到基础组。 |
| `MathSymbol` / `MathSymbolGroup` / `MathSymbolCategory` | 数据类型。 |
| `SymbolInsertion` | `insertMathSymbol` 的返回值类型。 |

## 交互行为

- 点按符号：在输入框当前光标处插入；若先选中文字，则替换选区。
- 插入后：焦点回到输入框，光标停在插入内容之后。
- 输入框失焦后：缓存最后一次选区；再点按符号仍能插到正确位置。
- 键盘：`Tab` 到分组按钮或符号键，按 `Enter` / `Space` 激活；插入后焦点回到输入框。
- 分组切换：使用带 `aria-pressed` 的切换按钮，不改变已输入内容。
- 禁用：`disabled` 会同时禁用输入、分组和符号键。

## 样式与可移植性

组件样式全部在 `math-symbol-input.css`，使用 `.msi` 命名空间，不引用本站的页面类名。颜色、字体等通过 CSS 变量提供站点令牌回退：

```css
.msi {
  --msi-line: var(--line, #d9d1c1);
  --msi-paper-soft: var(--paper-soft, #fbf8f1);
  --msi-ink: var(--ink, #102a43);
  --msi-gold: var(--gold, #c6a15b);
  /* ... */
}
```

宿主项目可以：

1. 直接使用内置视觉；
2. 通过 `className` 控制外层宽度和间距；
3. 覆盖 `.msi` 上的 `--msi-*` 变量适配主题；
4. 通过 `inputClassName` 接管输入框样式。

符号键最小 44×44px，带 `:focus-visible` 轮廓；在 `prefers-reduced-motion: reduce` 下关闭过渡和位移。

### 移动端布局

- 390px 宽：基础组 6+6+3，三行；无页面级横向滚动。
- 320px 宽：基础组 5+5+5，三行；高级组 5+5+5+3，四行；无页面级横向滚动。
- 320px 以下通过减小工具条内边距和键间距保持 5 列，不缩小 44px 触控目标。

## 可访问性

- 输入框有真实 `<label>`；`labelVisible=false` 时使用视觉隐藏样式。
- 帮助文案通过 `aria-describedby` 关联。
- 分组按钮使用 `role="group"` + `aria-pressed`，并通过 `aria-controls` 指向符号面板。
- 符号面板使用 `role="group"`，由标题和当前分组按钮共同标注。
- 每个符号键有中文 `aria-label`（例如「插入根号 √」）和可见焦点。
- 插入后恢复输入框焦点，键盘用户不会丢失位置。

## 与判分归一化的关系

本模块只负责“输入符号”，不负责判断答案对错。宿主项目若需要兼容 `sqrt3`、`3pi`、`<=`、`\perp` 等键盘写法，应在自己的答案归一化函数中处理，并保持既有可接受答案不变。

本站的归一化逻辑在 `src/lib/quiz.ts`，可作为参考；它不是本模块的依赖。

## 移植步骤

1. 复制整个 `math-symbol-input/` 目录到目标项目的组件目录。
2. 确保项目支持 React 与 CSS 导入。
3. 从 `math-symbol-input/index.ts` 导入 `MathSymbolInput`。
4. 按需覆盖 `--msi-*` 变量或传入 `className` / `inputClassName`。
5. 如果目标项目没有 Vitest，可删除 `__tests__`；否则运行 `npx vitest run` 验证符号清单与插入逻辑。

## 测试

```bash
npx vitest run src/components/math-symbol-input/__tests__
```

覆盖内容：

- 基础 / 高级分组与符号数量；
- 符号全局唯一、标签非空；
- 未知分组回退；
- 光标处插入、选区替换、越界钳制。

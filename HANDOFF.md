# 维护与交接手册 · 中考数学满分宝典

> 面向下一位维护者。先读本文，再读 `README.md` / `DESIGN.md` / `PROGRESS.md`。  
> 最后更新：2026-12-19

## 1. 一分钟了解

- **项目**：中考数学满分宝典，纯静态 Astro 网站，无后端。
- **入口**：`src/pages/index.astro`。
- **交互核心**：`src/components/*.tsx`（React 岛）。
- **数据**：`src/data/*` + `src/content/lessons/*.mdx`。
- **逻辑**：`src/lib/*`（判分、诊断、复习、模考、进度、存储）。
- **草稿纸**：`src/components/ScratchPad.tsx`（全局悬浮入口与 Canvas 画布）+ `src/lib/scratchpad.ts`（状态清洗、上限与序列化）+ `src/lib/storage.ts` 的 `loadScratchpad()` / `saveScratchpad()`（键 `zkbaodian:scratchpad:v1`）；在 `src/layouts/BaseLayout.astro` 通过 `<ScratchPad client:load />` 挂载，样式位于 `src/styles/global.css` 的 `Scratchpad` 区块。
- **填空输入**：`src/components/question/QuestionParts.tsx` 的 `FillAnswer` 统一接入可移植模块 `src/components/math-symbol-input/`（基础 15 / 高级 18 符号、组件、插入纯函数、独立样式与 README）；判分归一化在 `src/lib/quiz.ts`。
- **样式**：`src/styles/global.css`（原生 CSS，全站设计系统）。
- **搜索**：Pagefind，构建后生成在 `dist/pagefind`。
- **部署**：GitHub Pages，`.github/workflows/deploy.yml`。
- **数据存储**：浏览器 `localStorage`，键名前缀 `zkbaodian:`。

## 2. 本地启动

要求 Node.js ≥ 22.23.4（CI 使用 Node 24）。

```bash
npm install
npm run dev
```

打开 `http://localhost:4321/`。

如果 Windows 环境里 `npm` 不在 PATH：

```powershell
$env:Path = "C:\path\to\node;" + $env:Path
npm install
npm run dev
```

### 验证命令

```bash
npm run check     # Astro + TypeScript
npm test          # Vitest
npm run build     # 生产构建 + Pagefind
npm run preview   # 预览 dist
npm run validate  # check + test + build
```

提交前建议至少跑：

```bash
npm run validate
```

## 3. 部署

### 3.1 GitHub Pages

1. 推送到 GitHub 的 `main` 分支。
2. 仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
3. Actions 会自动运行 `.github/workflows/deploy.yml`。
4. 工作流通过 `actions/configure-pages` 获取 `origin` / `base_path`，传入：
   - `SITE_URL`
   - `BASE_PATH`

### 3.2 本地模拟子路径构建

```powershell
$env:SITE_URL='https://username.github.io'
$env:BASE_PATH='/zhongkao-math-baodian/'
npm run build
npm run preview
```

访问 `http://127.0.0.1:4321/zhongkao-math-baodian/`。

> `astro preview` 会读取磁盘上的 `dist`；重新构建后无需重启预览服务，但浏览器可能缓存旧 CSS/JS，必要时强制刷新。

### 3.3 基路径规则

- 所有站内链接必须用 `withBase('/xxx')`，不要写死 `/xxx`。
- 静态资源引用同理，使用 `withBase('/favicon.svg')` 等。
- `BASE_PATH` 会被规范化为前后都带 `/` 的形式。
- Pagefind 的 `--site dist` 不额外设置 base；搜索索引里的 URL 来自构建后的 HTML，Astro 已经写入基路径。
- 修改 `astro.config.mjs` 的 `base` 后，务必重新构建并全局搜索 `href="/` / `src="/` 检查是否遗漏。

## 4. 内容维护

### 4.1 新增一道题

1. 在对应模块文件（如 `src/data/questions/equation.ts`）追加对象。
2. 必填字段：
   ```ts
   {
     id: 'm2-16',              // 唯一，格式 m<模块号>-<2–3 位序号>
     moduleId: 'equation',
     lessonId: 'quadratic-equations',
     difficulty: 1,             // 1–5
     tier: 'basic',             // basic | medium | hard
     type: 'choice',            // choice | fill | solve
     stem: '题干，公式用 $...$',
     options: ['A', 'B', 'C', 'D'], // choice 必填
     correctIndex: 0,               // choice 必填，0 起
     answer: '$答案$',
     acceptableAnswers: ['答案'],    // fill 可选，归一化后匹配
     solution: '解析',
     hint: '提示',
     commonMistake: '易错点',
     scoringPoints: ['评分点 1'],    // solve 建议必填
     source: '原创精编',
     estimatedSeconds: 45,
   }
   ```
3. 如果新增了模块文件，需要同步 `src/data/questions/index.ts` 的聚合。现有题号分段：精编题库占 `m<模块号>-01` 起；`src/data/questions/generated.ts` 维护 8 模块 × 18 道手工变式题（ID `m<模块号>-20` 至 `-37`）；`src/data/questions/bank/index.ts` 将八个模块生成器的输出按顺序自动分配 `m<模块号>-101` 起的 ID。新增原题时避免占用既有号段。
4. 如需批量补参数化变式题，修改对应 `src/data/questions/bank/<module>.ts` 生成器，并确保同桶题干不与其他题重复；ID 由 `bank/index.ts` 按输出顺序生成，新增项建议追加在桶末尾，避免中间插入导致后续 ID 整体位移。改完同步 `content.test.ts` 的总数与分层数量断言。
5. 运行 `npm test`；`content.test.ts` 会检查 ID 唯一、模块/微课引用、题型字段、答案/解析完整性、难度覆盖、题干全局唯一、选项唯一、1744 题总数以及 200 套卷的低重复指标等。
6. 如果题目要进入诊断或仿真卷，分别修改：
   - `src/data/diagnostic.ts`
   - `src/data/papers.ts`（200 套试卷由组卷算法自动生成，一般无需手改；若改蓝图需同步测试与页面文案）
7. 运行 `npm run build`，在浏览器检查公式与移动端布局。

> 题号/模块号约定：`m1` 数与式、`m2` 方程与不等式、`m3` 函数、`m4` 三角形、`m5` 四边形、`m6` 圆、`m7` 图形变换、`m8` 综合/统计概率。新增时保持可读即可，测试会校验格式。

> 填空题特殊符号：先在 `src/components/math-symbol-input/symbols.ts` 的基础 / 高级分组中增删符号，再确认 `normalizeAnswer()` 有对应 ASCII / LaTeX 归一化；`acceptableAnswers` 保持原有写法兼容。新增符号或归一化规则时补 `math-symbol-input/__tests__/symbols.test.ts` / `quiz.test.ts` 用例，并检查 390px / 320px 下符号栏布局。

### 4.2 新增/修改微课

1. 在 `src/content/lessons/` 新增 `.mdx` 文件（slug 即文件名）。
2. frontmatter 必须包含：
   ```yaml
   ---
   title: 课程标题
   moduleId: equation
   order: 3
   summary: 一句话摘要
   goal: 学完能做到什么
   time: 12
   difficulty: 基础
   tags: [一元二次方程]
   prerequisites: [因式分解]
   exerciseIds: [m2-05]
   keyPoints: [要点]
   pitfalls: [易错点]
   checks: [检查动作]
   ---
   ```
3. 正文建议结构：先判断 → 核心方法 → 例题 → 易错点 → 当堂练习 → 30 秒检查。
4. `exerciseIds` 必须指向真实题目；当前约定每节课至少 3 题、不重复、与题目同模块。v1.4 扩题库后不再要求全部题目都被微课引用（当前 1744 题），但每节微课引用的题目必须存在且不跨模块；`npm test` 会校验数量、重复、跨模块引用和有效性。
5. 公式使用 `$...$` / `$$...$$`，构建时由 KaTeX 静态渲染。
6. 把 slug 加入对应模块的 `lessonSlugs`（`src/data/modules.ts`），并保证总数仍为 16（或同步更新测试与页面文案）。
7. `npm test` 会校验模块与微课一一对应、题目引用的 lessonId 合法。

### 4.3 新增公式

编辑 `src/data/formulas.ts`：

```ts
{
  id: 'f-27',
  category: 'function',       // 必须是 FORMULA_CATEGORIES 中的 id
  title: '公式名称',
  formula: '$$...$$',         // KaTeX
  plain: '文字表达',
  condition: '适用条件（必填）',
  caution: '常见陷阱（可选）',
}
```

测试会检查数量、ID 唯一、分类合法、条件与说明完整。若数量变化，需要同步 `content.test.ts` 与首页/关于页文案中的“26 条公式”。

### 4.4 修改仿真卷与试卷库

- 结构在 `src/data/papers.ts`：`PAPER_COUNT = 200`，每套 25 题、总分 120、120 分钟，3 个 section（choice / fill / solve）。
- 每套蓝图：12 选择 × 3 分 = 36；6 填空 × 3 分 = 18；7 解答共 66 分；难度基础 7 / 中档 11 / 压轴 7；八个模块每个至少 3 题。
- 组卷算法用固定种子（`mulberry32(20260101 + index * 7919)`）保证每次构建结果一致；先按蓝图分配“模块 × 难度 × 题型”槽位并洗牌，再从题库池抽题。
- 选题逻辑：`POOL` 按 `moduleId|tier|type` 分桶；整套试卷库共用全局 `USAGE` Map。`takeLeastUsed()` 在候选中取全局使用次数最少的题目，并只用确定性随机数在并列者中挑选；选中后立即累加使用次数。若精确桶全部被本套用过，则依次降级到同模块同题型、同模块任意题，同样走 `takeLeastUsed()` 并计数。
- 当前 1744 题题库保证每个桶的题量不少于 `ceil(200 套内该桶需求 / 3)`，组卷结果：1744 题全部被使用、单题最多 3 次（232 题 2 次、1512 题 3 次），任意两套平均重合 0.2396 题、最多 4 题。
- 试卷页：
  - `src/pages/papers.astro`：200 套试卷库，按 20 套分批展示；
  - `src/pages/mock/[paper].astro`：每套试卷独立模考页（`/mock/mock-001/` 至 `/mock/mock-200/`）；
  - `src/pages/mock.astro`：保留旧入口，固定使用 `MOCK_PAPER = PAPERS[0]`（第一套）。
- 测试会逐套运行 `validatePaper()`，并校验题量、分值、模块覆盖、难度配额、套内无重复题。
- 修改蓝图或题库分布后，若出现组卷异常或测试失败，优先检查每个“模块 × 难度 × 题型”桶是否有足够题目（每模块 9 个桶；当前要求桶题量 ≥ `ceil(200 套需求 / 3)`，且组卷测试强制单题最多使用 3 次、全部题目至少被使用、套内无重题、任意两套最多重合 4 题、平均重合约 0.24 题）。
- 150 分制只在报告里折算，不改变卷面结构；如需真正的 150 分制卷，需要新增算法分支与测试。

### 4.5 新增/修改知识点

- 知识点数据在 `src/data/knowledge.ts`（`KNOWLEDGE_POINTS`），类型 `KnowledgePoint`：`id`、`moduleId`、`order`、`title`、`summary`、`definition`、`formulas`、`example`（`stem` / `solution` / `answer`）、`pitfalls`、`lessonSlugs`、`tags`。
- 当前为 8 模块 × 6 个 = 48 个知识点；页面：
  - `src/pages/knowledge/index.astro`：知识点总览；
  - `src/pages/knowledge/[module].astro`：按模块渲染全部知识点，`lessonSlugs` 用于关联同模块微课。
- 新增/修改时：保持 `id` 唯一（`kp-<module>-NN`）、`lessonSlugs` 必须属于同一模块且真实存在、每个知识点至少有 1 条公式与 1 条易错点、`definition` 与公式用 `$...$` / `$$...$$`。
- 同步更新 `knowledge/index.astro` 统计与测试期望（48 个知识点、每模块 6 个）。

### 4.6 修改站点文案/导航

- 站点名、描述、导航、五关、路线、FAQ：`src/data/site.ts`。
- 页脚文案：`src/components/Footer.astro`。
- 首页：`src/pages/index.astro`。
- 关于页边界说明：`src/pages/about.astro`。
- 修改后注意同步 `README.md` / `PROGRESS.md` 中的数量与描述。

## 5. 数据与状态

### 5.1 localStorage 键

| 键 | 内容 |
| --- | --- |
| `zkbaodian:settings:v1` | 分制、目标、地区、更新时间 |
| `zkbaodian:progress:v1` | 答题记录、微课完成、诊断、模考摘要、学习天数 |
| `zkbaodian:mistakes:v1` | 错题记录、复习阶段、下次复习时间、错因、掌握度 |
| `zkbaodian:mock-session:v1` | 进行中的模考会话（刷新可恢复） |

统一入口：`src/lib/storage.ts` 的 `STORAGE_KEYS`。不要在组件里直接拼字符串键名。

### 5.2 数据变更通知

写入 localStorage 后会触发：

```ts
window.dispatchEvent(new CustomEvent('zkbaodian:data-changed', { detail: { key } }))
```

React 组件通过 `useProgress()` / `useSettings()`（`src/components/hooks.ts`）订阅并刷新。新增写入逻辑时优先复用 storage 层，避免状态不同步。

### 5.3 备份/恢复

- 学习报告页提供 JSON 导出/导入。
- 备份数据结构见 `src/lib/types.ts` 的 `BackupData`。
- 修改存储 schema 时必须提升 `version` 并考虑旧数据迁移；当前版本为 `1`。

## 6. 搜索

- 构建命令：`astro build && pagefind --site dist`。
- 搜索页面：`src/pages/search.astro`。
- Pagefind UI 翻译占位符必须使用：
  - `[COUNT]`
  - `[SEARCH_TERM]`
  - `[DIFFERENT_TERM]`
  - 不是 `{count}` 之类的花括号占位符。
- 开发服务器中搜索不可用，必须 `npm run build && npm run preview` 验证。
- 只索引带 `data-pagefind-body` 的页面主体；新增页面时确认该属性来自 `BaseLayout` 或手动加上。
- 如果搜索结果为 0，先检查：
  1. 是否在生产构建后访问；
  2. 页面是否被 `data-pagefind-ignore` 排除；
  3. 关键词是否被分词/停用词处理；
  4. 构建日志是否显示索引页面数。

## 7. 样式维护

- 所有全局样式在 `src/styles/global.css`。
- 文件按「基础 → 组件 → 页面 → 响应式 → 可访问性补丁」分块，使用 `/* ...-end */` 标记辅助定位。
- 新增样式建议追加到文件末尾（在最后的可访问性补丁之后），不要随意打乱现有分块。
- 数学符号输入模块样式在 `src/components/math-symbol-input/math-symbol-input.css`，使用 `.msi` 命名空间与 `--msi-*` 变量（回退到站点令牌）；符号键 44px，390px 基础 6 列 / 320px 5 列。`global.css` 只保留 `.fill-answer` 的宽度与间距。
- 设计令牌在文件顶部 `:root`，颜色/字体/圆角优先用令牌，不写魔法值。
- 断点顺序：1120 → 980 → 760 → 640。移动端样式写在对应 `@media (max-width: ...)` 内。
- 新增页面后至少检查 390px / 768px / 1280px。
- 注意选择器作用对象：`class="btn-row home-hero__actions"` 时，规则应写 `.home-hero__actions`，不要写 `.home-hero__actions .btn-row`。
- 不要用 `opacity: 0` 做首屏 reveal；当前只做位移，避免内容不可见和自动化对比度误报。

## 8. 测试

### 8.1 现有测试

```bash
npm test
```

- `quiz.test.ts`：填空归一化（含根号、π、不等号、度数、上标、高级符号的 Unicode / ASCII / LaTeX 写法）、客观题判定、真实与合成填空题的符号输入。
- `math-symbol-input/__tests__/symbols.test.ts`：基础/高级分组与数量、符号唯一性与标签、未知分组回退、光标处插入、选区替换、越界钳制。
- `review.test.ts`：间隔复习、错因、掌握度。
- `diagnostic.test.ts`：诊断评分/等级/计划。
- `date.test.ts`：本地日期键。
- `mock.test.ts`：仿真卷结构/计分/折算。
- `progress.test.ts`：进度统计。
- `content.test.ts`：数量（1744 题 / 200 套卷 / 48 个知识点）、ID、引用、字段完整性；题干全局唯一、选择题选项唯一且正确索引与答案一致；微课每节至少 3 题、引用不重复且与题目同模块；逐套校验仿真卷；每道题在 200 套中最多使用 3 次且全部被使用，任意两套平均重合约 0.24 题、最多 4 题。

### 8.2 修改后的最低验证

- 改判分/归一化：跑 `npm test`，补边界用例。
- 改填空输入/符号模块：跑 `npm test`，在 390px / 320px 检查基础/高级切换、44px 触控键、无横向溢出、鼠标/触摸与键盘插入都可用。
- 改诊断/模考：跑测试，再走一遍完整浏览器流程。
- 改题库/微课/公式：跑 `npm test` 和 `npm run build`。
- 改样式：跑 Lighthouse（可访问性）或至少检查对比度/标题层级。
- 改路径/部署：用 `BASE_PATH` 构建，检查资源、导航、搜索链接。

## 9. 常见问题

### Q1：开发环境搜索没结果？

Pagefind 只在生产构建后生成。执行：

```bash
npm run build
npm run preview
```

### Q2：GitHub Pages 样式/脚本 404？

检查：

- `BASE_PATH` 是否与仓库名一致（前后都有 `/`）；
- 页面是否使用 `withBase()`；
- `astro.config.mjs` 的 `base` 是否生效；
- 是否部署了 `dist` 而不是源码。

### Q3：刷新模考页面，计时/答案还在吗？

进行中的模考保存在 `zkbaodian:mock-session:v1`，刷新可恢复。交卷后会话清除，报告写入进度。

### Q4：学习数据会丢吗？

会。localStorage 是浏览器本地数据，清理浏览器、换设备、隐私模式都会丢失。学习报告页提供 JSON 备份。

### Q5：150 分制为什么模考还是 120 分？

仿真卷按 120 分制命题，150 分制只做折算展示。若要真正的 150 分制卷，需要新增试卷数据与选择逻辑。

### Q6：构建出现 Astro `z` 弃用提示？

来自 `src/content.config.ts` 的旧 schema API，当前只是 hint，不影响构建。升级 Astro 时迁移到新版 `z` 导入或 schema 写法。

### Q7：微课练习点了没反应？

练习区使用 `client:visible`，需要滚动到 `#practice` 附近触发水合。自动化测试时先滚动到练习区再点击。

### Q8：页面出现横向滚动？

优先检查：

- 固定宽度/最小宽度元素；
- 按钮组在 390px 下是否换行；
- 数学公式是否放在可横向滚动的容器内；
- 自定义 `100vw` 是否包含滚动条；
- 绝对定位装饰是否超出但未设置 `overflow: hidden`。

### Q9：`astro preview` 下带基路径的页面 404？

`astro preview` 默认把 `dist` 挂在根路径，而带 `BASE_PATH` 构建出的 HTML 使用 `/repo/_astro/...` 绝对资源地址，直接访问根路径会丢 CSS/JS。两种验证方式：

```bash
# 方式 A：本地视觉检查时按根路径构建
npm run build
npm run preview

# 方式 B：验证 GitHub Pages 子路径，把 dist 挂到 /<repo>/ 下
# 可用任意静态服务器，将 dist 映射到 /<repo>/，不要直接访问 preview 根路径
```

GitHub Pages 会把站点部署在仓库子路径下，因此生产环境不受此限制。

### Q10：填空题怎么输入 √、π、≤、°、² 等符号？

任意填空输入框下方都有「数学符号」工具条，分「基础 / 高级」两组。基础组含 `√`、`π`、`°`、`²`、`/`、`≤`、`≥`、`×`、`÷`、`%`、括号、逗号与中括号；高级组含 `³`、`±`、`≠`、`≈`、`⊥`、`∥`、`△`、`∠`、`⊙`、`≌`、`∽`、`∵`、`∴`、`⇒`、`⇔`、`α`、`β`、`θ`。点按即可插入到光标处；如果先选中了文字，会替换选区。键盘用户可 Tab 到分组或符号按钮后按 Enter / Space；插入后焦点和光标回到输入框。也可以直接输入 `sqrt3`、`3pi`、`<=`、`25/4`、`x^2y`、`120度`、`\sqrt{3}`、`\le`、`\perp`、`\neq` 等写法，判分前会自动归一化。

实现位置：

- 可移植模块：`src/components/math-symbol-input/`（符号清单、插入纯函数、React 组件、独立 CSS、README 与测试）。
- 宿主适配：`src/components/question/QuestionParts.tsx` 的 `FillAnswer`（诊断、专项训练、微课练习、模考、错题重做共用）。
- 判分归一化：`src/lib/quiz.ts` 的 `normalizeAnswer()`。

### Q11：草稿纸保存在哪里？支持哪些输入？如何调整？

- 草稿纸默认关闭，所有页面右下角有「草稿纸」悬浮按钮；打开后右下悬浮（手机全屏），`Esc` 关闭并归还焦点。
- 笔画以 0–1 归一化坐标存入 `localStorage` 的 `zkbaodian:scratchpad:v1`，刷新、切页或关闭重开都会恢复；不会进入学习报告的 JSON 备份。
- 输入统一用 Pointer Events：鼠标、触屏、手写笔均可；画布 `touch-action: none`，按 `pointerType` 映射笔迹与橡皮尺寸，按 `pressure` 调整粗细。
- 撤销按钮与 Ctrl/⌘+Z 可回退最后一笔；清空需在 3 秒内连续点击两次确认。
- 状态上限为 3000 笔、单笔 2000 点，超出保留最近笔迹；损坏或越界数据由 `src/lib/scratchpad.ts` 的 `sanitizeScratchState()` 清洗；容量或隐私模式禁用存储时，面板会提示关闭页面后丢失。
- 如需修改笔迹颜色或默认粗细，编辑 `src/lib/scratchpad.ts` 的 `SCRATCH_INK_COLORS` 与 `src/components/ScratchPad.tsx` 的 `PEN_SIZES` / `ERASER_SIZES`；改变布局时同步检查 `global.css` 中 `Scratchpad` 区块与移动端底部标签栏的避让。

## 10. 交接检查清单

- [ ] `npm ci` 可安装。
- [ ] `npm run check` 0 errors。
- [ ] `npm test` 全部通过。
- [ ] `BASE_PATH=/<repo>/ npm run build` 成功。
- [ ] 根路径构建或子路径挂载下，首页、诊断、模考、错题、搜索可用。
- [ ] GitHub Pages 工作流可部署。
- [ ] 文档中的数量、命令、路径与实际一致。
- [ ] 变更已提交到 Git。

## 11. 当前仓库状态

- 版本：v1.6（全站自由书写草稿纸；含 v1.5 的 1744 题与低重复组卷）。
- 内容：1744 题（73 精编 + 144 手工变式 + 1527 参数化变式，基础 491 / 中档 761 / 压轴 492）、48 个知识点、16 题诊断、200 套 25 题仿真卷；每个模块都有基础/中档/压轴题，诊断每模块 2 题，每套模考覆盖八大模块且每模块至少 3 题；200 套中 1744 题全部被使用、单题最多出现 3 次、套间平均重合 0.2396 题且最多 4 题。
- 填空输入：全部填空入口共用可移植 `MathSymbolInput` 模块与归一化逻辑；基础 15 / 高级 18 符号，支持光标插入、选区替换、键盘操作与 `sqrt3` / `3pi` / `<=` / `25/4` 等替代写法。
- 草稿纸：全站右下入口，Canvas 自由书写，兼容鼠标/触屏/手写笔，含压感粗细、橡皮、三色、撤销、清空、放大；笔画自动保存至 `zkbaodian:scratchpad:v1`。
- 生产构建：239 个页面（含 200 套 `/mock/[paper]` 与 9 个知识点页面），Pagefind 索引 236 个页面 / 9564 词（具体词数见构建日志）。
- 测试：9 个文件 / 86 条通过。
- 文档：`README.md`、`DESIGN.md`、`PROGRESS.md`、`HANDOFF.md` 已就位。
- Git：本地仓库已初始化并提交（详见 `git log`）；v1.6 草稿纸变更见工作区状态。
- 已知待办：移动端 Lighthouse 性能评分、真机测试、教师审校、真题扩展；解答题过程记录仍为自由文本，未提供公式编辑器。

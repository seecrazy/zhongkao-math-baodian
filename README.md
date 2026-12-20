# 中考数学满分宝典

> 把会做的，全部做对。

一个面向中考数学满分与高分的静态学习网站。无需登录、无后端，学习进度保存在浏览器本机；构建产物可直接部署到 GitHub Pages。

站点把「诊断 → 路线 → 微课 → 专项训练 → 错题复习 → 限时模考 → 学习报告」串成一条可执行的训练闭环，强调基础无盲区、计算零失误、中档有模板、压轴能拆解、考场稳输出。

## 功能一览

- **满分诊断**：16 道覆盖八大模块的原创诊断题，每个模块 2 道，按正确率生成模块表现、基础/中档/压轴分层反馈与 7 天修复计划。
- **满分路线**：三种起点路线（先止损 / 稳中档 / 冲满分）与五关方法论，可按 120 / 150 分制和地区设置适配。
- **知识地图**：八大模块、16 节微课、48 个知识点、1744 道原创训练题的内容入口；题库/诊断/模考覆盖矩阵与四张训练处方。
- **知识点讲解**：按八大模块组织 48 个知识点（每模块 6 个），每个知识点含定义与结论、核心公式、典型例题和易错点，并关联相关微课与本模块训练。
- **专项训练**：按模块、难度、题型自由组题；支持 `module`、`difficulty`、`type`、`count` URL 参数深链；客观题即时判分，解答题展示评分点并支持自评。
- **数学符号输入**：所有填空作答入口（诊断、专项训练、微课练习、模考、错题重做）内置可移植的数学符号输入模块（`src/components/math-symbol-input/`），基础 15 个、高级 18 个符号，可切换分组、在光标处插入或替换选区；也支持 `sqrt3`、`3pi`、`<=`、`25/4` 等键盘写法并自动归一化。模块可独立复用，见[使用说明](./src/components/math-symbol-input/README.md)。
- **真题与模考**：200 套原创仿真卷，每套 25 题、120 分钟、120 分制（12 选择 + 6 填空 + 7 解答），覆盖八大模块与基础 7 / 中档 11 / 压轴 7；组卷时优先选择全局使用次数最少的同桶题目，单题最多出现 3 次，两套之间平均仅重合 0.24 题；试卷库可逐套进入模考，保留 200 套同蓝图组卷说明。
- **错题本**：答错自动归档，按 1 / 3 / 7 / 21 / 45 天间隔复习；支持重做、错因归类和掌握度分级。
- **公式速查**：26 条核心公式，按模块筛选，标明适用条件与常见陷阱。
- **学习报告**：学习天数、正确率、模块掌握度、微课完成度、诊断与模考记录；支持设置与 JSON 备份/恢复。
- **草稿纸**：全站右下角固定入口，打开后可随时手写演算（模考、诊断、专项训练、微课练习等页面均可使用）；基于 Canvas 与 Pointer Events，支持鼠标、触屏与手写笔、压感粗细、橡皮、墨黑/朱红/蓝墨三色、撤销（Ctrl/⌘+Z）、二次确认清空与放大/还原；笔画自动保存在本机浏览器，刷新或切换页面不丢失，移动端全屏铺开并适配安全区。
- **全站搜索**：构建时由 Pagefind 生成静态索引，支持中文搜索。
- **响应式与可访问性**：移动优先布局，键盘操作、可见焦点、语义化标题层级与颜色对比度检查。

## 技术栈

- [Astro 7](https://astro.build/)：静态站点生成、文件路由、内容集合。
- [React 19](https://react.dev/)：诊断、训练、模考、错题本、学习报告等交互岛。
- MDX + KaTeX：微课内容与数学公式静态渲染。
- [Pagefind 1.6](https://pagefind.app/)：构建后生成静态搜索索引。
- 原生 CSS 设计系统：不使用 Tailwind 或其他 CSS 框架。
- Vitest：核心判分、复习调度、诊断、模考、进度与内容完整性测试。

## 本地运行

要求 Node.js **≥ 22.23.4**（CI 使用 Node 24）。

```bash
npm install
npm run dev
```

默认开发地址为 `http://localhost:4321/`。

### 常用命令

```bash
npm run dev       # 开发服务器
npm run check     # Astro / TypeScript 检查
npm test          # Vitest 单元测试
npm run build     # 生产构建 + Pagefind 索引
npm run preview   # 预览 dist
npm run validate  # check + test + build
```

> 搜索索引只在生产构建后存在。开发服务器中搜索页可能提示索引不可用，这是 Pagefind 的正常行为。

## 构建与部署

### GitHub Pages（推荐）

仓库已包含 `.github/workflows/deploy.yml`。推送到 `main` 后，GitHub Actions 会：

1. `npm ci`
2. 读取 Pages 配置的站点地址与基路径
3. 执行 `npm run build`
4. 上传 `dist` 并部署到 GitHub Pages

首次使用时，在仓库 **Settings → Pages → Build and deployment** 中选择 **GitHub Actions**。

### 手动构建

站点通过环境变量适配 GitHub Pages 的项目子路径：

```bash
# 用户/组织站点，部署在根路径
SITE_URL=https://username.github.io npm run build

# 项目站点，例如 https://username.github.io/zhongkao-math-baodian/
SITE_URL=https://username.github.io BASE_PATH=/zhongkao-math-baodian/ npm run build
```

PowerShell 写法：

```powershell
$env:SITE_URL='https://username.github.io'
$env:BASE_PATH='/zhongkao-math-baodian/'
npm run build
```

- `SITE_URL`：用于 canonical、Open Graph 等绝对地址。
- `BASE_PATH`：站点子路径，必须以 `/` 开头和结尾；根路径可留空或设为 `/`。
- 所有站内链接通过 `src/lib/paths.ts` 的 `withBase()` 生成，新增页面时不要写死 `/xxx`。
- `.nojekyll` 已放入 `public/`，避免 GitHub Pages 的 Jekyll 处理。

## 目录结构

```text
.
├─ .github/workflows/deploy.yml   # GitHub Pages 部署
├─ public/                        # favicon、manifest、robots、.nojekyll
├─ src/
│  ├─ components/                 # React 交互岛与 Astro 通用组件
│  │  └─ math-symbol-input/       # 可移植数学符号输入模块（含独立 README）
│  ├─ content/lessons/            # 16 节 MDX 微课
│  ├─ data/                       # 模块、题库、知识点、诊断、公式、试卷库、站点文案
│  ├─ layouts/                    # BaseLayout
│  ├─ lib/                        # 判分、复习、诊断、模考、进度、存储、路径、草稿纸状态
│  ├─ pages/                      # 全部静态页面（含 /knowledge 与 200 套 /mock/[paper]）
│  └─ styles/global.css           # 全站设计系统与页面样式
├─ astro.config.mjs
├─ DESIGN.md                      # 设计系统与视觉规范
├─ PROGRESS.md                    # 实施进度与验证记录
├─ HANDOFF.md                     # 维护与交接手册
└─ README.md
```

## 数据与隐私

- 不收集账号、手机号或服务端学习数据。
- 学习记录存储在本机 `localStorage`，键名统一以 `zkbaodian:` 开头：
  - `zkbaodian:settings:v1`
  - `zkbaodian:progress:v1`
  - `zkbaodian:mistakes:v1`
  - `zkbaodian:mock-session:v1`
  - `zkbaodian:scratchpad:v1`
- 清理浏览器数据、换设备或使用隐私模式会导致记录丢失。学习报告页提供 JSON 导出/导入备份。
- 存储不可用时，页面会降级为仅当前会话可用的状态，不会阻塞核心练习。

## 内容边界

- 当前 1744 道题（73 道精编 + 144 道手工变式 + 1527 道参数化变式）与 200 套仿真卷均为**原创精编/改编训练题**，不冒充历年真题。
- 知识范围按全国中考数学核心内容设计；不同地区教材、题型与分值存在差异，请以所在地区教材、考试说明和学校要求为准。
- 「满分」是训练目标，不构成考试结果承诺。
- 数学公式使用 KaTeX 静态渲染；新增内容时请在构建后检查公式与移动端横向布局。

## 测试与质量

```bash
npm run check
npm test
npm run build
```

当前基线：Astro 检查 0 errors；Vitest 9 个测试文件、86 条测试通过；生产构建生成 239 个静态页面，Pagefind 索引 236 页、9564 个词。详细记录见 [PROGRESS.md](./PROGRESS.md)。

## 文档

- [DESIGN.md](./DESIGN.md)：视觉概念、设计令牌、页面模式与交互规范。
- [PROGRESS.md](./PROGRESS.md)：已完成范围、验证证据、已知限制与后续计划。
- [HANDOFF.md](./HANDOFF.md)：维护者运行手册、内容扩展方式与常见问题。
- [src/components/math-symbol-input/README.md](./src/components/math-symbol-input/README.md)：数学符号输入模块的独立使用说明、API 与移植步骤。

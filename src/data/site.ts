export const SITE = {
  name: '中考数学满分宝典',
  shortName: '满分宝典',
  tagline: '把会做的，全部做对。',
  description:
    '中考数学满分宝典：通过满分诊断、知识地图、专项训练、错题复习与限时模考，帮助学生把会做的题全部做对，稳步逼近中考数学满分。',
  foundingNote: '无需登录 · 学习数据保存在本机浏览器',
  disclaimer: '满分是训练目标，不构成考试结果承诺。站点内容用于学习训练，请以所在地区教材与考试要求为准。',
};

export const NAV_ITEMS = [
  { href: '/path', label: '满分路线' },
  { href: '/map', label: '知识地图' },
  { href: '/knowledge', label: '知识点' },
  { href: '/practice', label: '专项训练' },
  { href: '/papers', label: '真题模考' },
  { href: '/review', label: '错题本' },
  { href: '/formulas', label: '公式速查' },
] as const;

export const MOBILE_NAV_ITEMS = [
  { href: '/', label: '首页', glyph: '⌂' },
  { href: '/path', label: '路线', glyph: '↗' },
  { href: '/practice', label: '训练', glyph: '✎' },
  { href: '/review', label: '错题', glyph: '↻' },
] as const;

export const FIVE_GATES = [
  {
    number: '01',
    key: 'foundation',
    title: '基础无盲区',
    description: '概念、公式、定理与适用条件，逐条过关。',
    detail: '送分题不丢分，先把 70% 的地基踩实。',
  },
  {
    number: '02',
    key: 'calculation',
    title: '计算零失误',
    description: '符号、去括号、移项、分类讨论，用检查动作兜底。',
    detail: '每一道会做的题，都在最后一步拿稳。',
  },
  {
    number: '03',
    key: 'template',
    title: '中档有模板',
    description: '识别题型，套用标准步骤，写出可被阅卷老师读懂的答案。',
    detail: '不是背套路，而是让思维有稳定的落点。',
  },
  {
    number: '04',
    key: 'finale',
    title: '压轴能拆解',
    description: '从条件出发，先拿前两问，再争夺最后的分数。',
    detail: '压轴题不是全有或全无，而是一段一段拿分。',
  },
  {
    number: '05',
    key: 'exam',
    title: '考场稳输出',
    description: '限时训练、答题顺序与检查清单，让实力在考场上完整发挥。',
    detail: '平时做对，考场上也要做对。',
  },
];

export const START_ROUTES = [
  {
    id: 'foundation',
    eyebrow: '适合 60–90 分',
    title: '先止损',
    description: '基础题和中档题反复丢分，先把能拿的分全部拿回来。',
    focus: ['基础概念清障', '计算稳定性', '错题当日复盘'],
    lesson: '从「基础无盲区」开始',
    goal: 'foundation' as const,
    accent: 'red' as const,
  },
  {
    id: 'steady',
    eyebrow: '适合 90–120 分',
    title: '稳中档',
    description: '会做但容易漏步骤、算错或时间不够，目标是把中档题变成稳定得分区。',
    focus: ['题型识别', '规范表达', '45 分钟小卷'],
    lesson: '从「中档有模板」开始',
    goal: 'steady' as const,
    accent: 'gold' as const,
  },
  {
    id: 'full',
    eyebrow: '适合 120 分以上',
    title: '冲满分',
    description: '基础和计算已经相对稳定，最后一公里在压轴拆解与考场节奏。',
    focus: ['二次函数综合', '几何存在性', '限时全卷'],
    lesson: '从「压轴能拆解」开始',
    goal: 'full' as const,
    accent: 'green' as const,
  },
];

export const ROADMAP_STAGES = [
  {
    id: 'diagnose',
    number: '00',
    title: '诊断定位',
    timeframe: '约 15 分钟',
    description: '先用一套覆盖八大模块的小卷，找到最该先补的三个漏洞。不要凭感觉决定复习顺序。',
    deliverables: ['模块掌握度', '基础 / 中档 / 压轴表现', '7 天修复计划'],
    gate: '完成诊断，知道下一步做什么',
    href: '/diagnose',
    cta: '开始诊断',
  },
  {
    id: 'foundation',
    number: '01',
    title: '基础清障',
    timeframe: '1–2 周',
    description: '回归概念和条件，把公式用对、把计算做稳。每一个知识点都要经历“看懂 → 自己做 → 说清楚”。',
    deliverables: ['16 节核心微课', '公式适用条件', '基础题限时训练'],
    gate: '基础题正确率 ≥ 95%',
    href: '/map',
    cta: '打开知识地图',
  },
  {
    id: 'steady',
    number: '02',
    title: '中档固化',
    timeframe: '2–4 周',
    description: '按题型整理标准解法，训练审题、步骤和结果检查。会做只是起点，做对、写全才算掌握。',
    deliverables: ['题型模板', '得分点标注', '错因统计'],
    gate: '中档题正确率 ≥ 90%',
    href: '/practice',
    cta: '开始专项训练',
  },
  {
    id: 'finale',
    number: '03',
    title: '压轴拆解',
    timeframe: '3–5 周',
    description: '把综合题拆成几个小问题：先拿能拿的、再争有思路的。重点训练存在性、最值、新定义与分类讨论。',
    deliverables: ['压轴专题', '分步得分策略', '一题多解复盘'],
    gate: '能稳定拿下压轴前两问',
    href: '/map#comprehensive',
    cta: '进入综合专题',
  },
  {
    id: 'exam',
    number: '04',
    title: '考场稳定',
    timeframe: '考前 2–3 周',
    description: '用完整限时卷训练时间分配、答题顺序、检查顺序与心态。模考后必须做错因复盘，而不是只看分数。',
    deliverables: ['限时模拟卷', '时间分配报告', '考前检查清单'],
    gate: '连续两次达到目标分数区间',
    href: '/mock',
    cta: '进入考场模式',
  },
];

export const METHOD_STEPS = [
  {
    number: '01',
    title: '先自己想',
    description: '遮住答案，给思路留 30 秒。不会也没关系，先让大脑真正参与。',
  },
  {
    number: '02',
    title: '再看满分解答',
    description: '对照得分点，标出“没想到”与“写不出”的地方。',
  },
  {
    number: '03',
    title: '说出错因',
    description: '从概念、计算、审题、表达、策略五类错因中选一个，别只写“粗心”。',
  },
  {
    number: '04',
    title: '隔天再做变式',
    description: '用 1、3、7、21 天间隔复习，把一次看懂变成长期稳定。',
  },
];

export const FAQS = [
  {
    q: '不注册会不会丢失学习记录？',
    a: '学习记录保存在当前浏览器的 localStorage 中，不需要注册，也不会上传。清理浏览器数据、换浏览器或换设备后不会自动同步，建议在「学习报告」中定期导出备份。',
  },
  {
    q: '120 分制和 150 分制都能用吗？',
    a: '可以。诊断按正确率与模块表现评分，不依赖卷面总分；仿真卷以 120 分制命题，若你的地区使用 150 分制，报告会同时显示折算分，方便定位表现。题目难度和知识范围按全国通用核心内容设计。',
  },
  {
    q: '这些题目是真题吗？',
    a: '首版题目为站点自编与改编训练题，侧重诊断和训练，不冒充历年真题。后续扩展真实试卷时会标注年份、地区和来源，并遵守相应版权要求。',
  },
  {
    q: '满分宝典能保证中考满分吗？',
    a: '不能，也不应该这样承诺。它提供的是可执行的诊断、训练和复盘路径。最终成绩取决于基础、练习质量、考场状态和所在地区试卷难度。',
  },
];

export const FOOTER_LINKS = [
  { href: '/path', label: '满分路线' },
  { href: '/map', label: '知识地图' },
  { href: '/knowledge', label: '知识点讲解' },
  { href: '/diagnose', label: '满分诊断' },
  { href: '/papers', label: '真题与仿真卷' },
  { href: '/formulas', label: '公式速查' },
  { href: '/progress', label: '学习报告' },
  { href: '/about', label: '关于与说明' },
  { href: '/search', label: '全站搜索' },
];

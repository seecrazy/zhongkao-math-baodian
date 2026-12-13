export type ModuleId =
  | 'number'
  | 'equation'
  | 'function'
  | 'triangle'
  | 'quadrilateral'
  | 'circle'
  | 'transform'
  | 'comprehensive';

export interface LearningModule {
  id: ModuleId;
  index: string;
  title: string;
  subtitle: string;
  glyph: string;
  accent: 'gold' | 'red' | 'green' | 'blue' | 'teal' | 'brown' | 'ink' | 'plum';
  description: string;
  topics: string[];
  lessonSlugs: string[];
}

export const MODULES: LearningModule[] = [
  {
    id: 'number',
    index: '01',
    title: '数与式',
    subtitle: 'Numbers & Algebra',
    glyph: '∑',
    accent: 'gold',
    description: '实数、整式、分式与二次根式，是所有计算的起点。',
    topics: ['实数与估算', '整式运算', '分式化简', '二次根式'],
    lessonSlugs: ['real-numbers', 'fractions-radicals'],
  },
  {
    id: 'equation',
    index: '02',
    title: '方程与不等式',
    subtitle: 'Equations & Inequalities',
    glyph: 'x',
    accent: 'red',
    description: '把等量关系写出来，再用检验把最后一步做稳。',
    topics: ['一元二次方程', '分式方程', '不等式组', '增根检验'],
    lessonSlugs: ['quadratic-equations', 'fractional-inequalities'],
  },
  {
    id: 'function',
    index: '03',
    title: '函数',
    subtitle: 'Functions',
    glyph: 'f',
    accent: 'green',
    description: '从图象读到参数，从关系式读出变化趋势。',
    topics: ['一次函数', '反比例函数', '二次函数', '区间最值'],
    lessonSlugs: ['quadratic-functions', 'function-applications'],
  },
  {
    id: 'triangle',
    index: '04',
    title: '三角形',
    subtitle: 'Triangles',
    glyph: '△',
    accent: 'blue',
    description: '全等、相似与三角函数，是几何证明的骨架。',
    topics: ['全等与相似', '勾股定理', '锐角三角函数', '解直角三角形'],
    lessonSlugs: ['congruence-similarity', 'right-triangles'],
  },
  {
    id: 'quadrilateral',
    index: '05',
    title: '四边形',
    subtitle: 'Quadrilaterals',
    glyph: '◇',
    accent: 'teal',
    description: '特殊四边形之间的判定与性质，最容易在步骤上丢分。',
    topics: ['平行四边形', '矩形、菱形、正方形', '中点四边形', '折叠与最值'],
    lessonSlugs: ['parallelograms', 'quadrilateral-folding'],
  },
  {
    id: 'circle',
    index: '06',
    title: '圆',
    subtitle: 'Circles',
    glyph: '○',
    accent: 'brown',
    description: '圆的性质、切线与弧长计算，压轴证明的常客。',
    topics: ['圆的基本性质', '切线证明', '弧长与扇形', '圆锥侧面积'],
    lessonSlugs: ['circle-tangent', 'circle-calculations'],
  },
  {
    id: 'transform',
    index: '07',
    title: '图形变换与统计概率',
    subtitle: 'Transformation & Data',
    glyph: '↻',
    accent: 'ink',
    description: '平移、旋转、对称与数据分析，先把题意翻译成模型。',
    topics: ['平移与旋转', '轴对称', '统计量', '概率计算'],
    lessonSlugs: ['transformations', 'statistics-probability'],
  },
  {
    id: 'comprehensive',
    index: '08',
    title: '综合与实践',
    subtitle: 'Integrated Problems',
    glyph: '∞',
    accent: 'plum',
    description: '二次函数综合、动点存在性与新定义问题，向满分最后一公里冲刺。',
    topics: ['二次函数综合', '几何最值', '存在性', '新定义问题'],
    lessonSlugs: ['quadratic-comprehensive', 'geometry-new-definition'],
  },
];

export const MODULE_MAP = new Map(MODULES.map((module) => [module.id, module]));

export function getModule(moduleId: ModuleId): LearningModule {
  const found = MODULE_MAP.get(moduleId);
  if (!found) {
    throw new Error(`Unknown module: ${moduleId}`);
  }
  return found;
}

export function moduleTitle(moduleId: ModuleId): string {
  return getModule(moduleId).title;
}

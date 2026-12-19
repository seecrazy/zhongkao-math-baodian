import type { ModuleId } from './modules';

export interface KnowledgePoint {
  id: string;
  moduleId: ModuleId;
  order: number;
  title: string;
  summary: string;
  definition: string;
  formulas: string[];
  example: {
    stem: string;
    solution: string;
    answer: string;
  };
  pitfalls: string[];
  lessonSlugs: string[];
  tags: string[];
}

export const KNOWLEDGE_POINTS: KnowledgePoint[] = [
  /* ---------------- 01 数与式 ---------------- */
  {
    id: 'kp-number-01',
    moduleId: 'number',
    order: 1,
    title: '相反数、倒数与绝对值',
    summary: '三个概念只差一个字，考法却完全不同。',
    definition:
      '只有符号不同的两个数互为相反数；乘积为 $1$ 的两个数互为倒数；数轴上表示一个数的点到原点的距离叫绝对值，记作 $|a|$。',
    formulas: ['$a$ 的相反数为 $-a$', '$a$ 的倒数为 $\\frac{1}{a}\\ (a\\ne0)$', '$|a|=\\begin{cases}a,&a\\ge0\\\\-a,&a<0\\end{cases}$'],
    example: {
      stem: '求 $-5$ 的相反数、倒数和绝对值。',
      solution: '相反数只改符号，得 $5$；倒数是 $\\frac{1}{-5}=-\\frac{1}{5}$；绝对值表示到原点的距离，得 $5$。',
      answer: '相反数为 $5$，倒数为 $-\\frac{1}{5}$，绝对值为 $5$。',
    },
    pitfalls: ['把相反数与倒数混淆。', '认为 $|a|$ 一定等于 $a$。', '忘记 $0$ 没有倒数。'],
    lessonSlugs: ['real-numbers'],
    tags: ['实数', '绝对值', '倒数'],
  },
  {
    id: 'kp-number-02',
    moduleId: 'number',
    order: 2,
    title: '科学记数法',
    summary: '先定 $a$ 的范围，再数小数点移动的位数。',
    definition:
      '把一个数写成 $a\\times10^n$ 的形式，其中 $1\\le|a|<10$，$n$ 为整数，这种记数方法叫科学记数法。',
    formulas: ['$a\\times10^n,\\ 1\\le|a|<10$', '原数绝对值大于 $10$ 时 $n>0$', '原数绝对值小于 $1$ 时 $n<0$'],
    example: {
      stem: '把 $0.000\\,003\\,6$ 用科学记数法表示。',
      solution: '小数点向右移动 $6$ 位得到 $3.6$，因为原数小于 $1$，所以指数为 $-6$，结果为 $3.6\\times10^{-6}$。',
      answer: '$3.6\\times10^{-6}$',
    },
    pitfalls: ['把 $a$ 写成 $36$，不满足 $1\\le|a|<10$。', '指数符号与小数点移动方向不一致。'],
    lessonSlugs: ['real-numbers'],
    tags: ['科学记数法', '数位'],
  },
  {
    id: 'kp-number-03',
    moduleId: 'number',
    order: 3,
    title: '幂的运算',
    summary: '同底数幂相乘、相除、乘方，先看底数再看指数。',
    definition:
      '同底数幂的乘法、除法、幂的乘方与积的乘方，是整式运算的基础。运算时要区分底数和指数分别怎么变化。',
    formulas: [
      '$a^m\\cdot a^n=a^{m+n}$',
      '$a^m\\div a^n=a^{m-n}\\ (a\\ne0)$',
      '$(a^m)^n=a^{mn}$',
      '$(ab)^n=a^n b^n$',
    ],
    example: {
      stem: '计算 $(2x^3y)^2\\div(4x^4y)$。',
      solution: '$(2x^3y)^2=4x^6y^2$，所以原式 $=\\frac{4x^6y^2}{4x^4y}=x^2y$。',
      answer: '$x^2y$',
    },
    pitfalls: ['积的乘方时忘记给系数乘方。', '同底数幂相除时把指数相除。', '负指数与零指数条件写错。'],
    lessonSlugs: ['fractions-radicals'],
    tags: ['整式', '幂', '运算'],
  },
  {
    id: 'kp-number-04',
    moduleId: 'number',
    order: 4,
    title: '整式乘法与因式分解',
    summary: '乘法展开与因式分解是互逆动作。',
    definition:
      '整式乘法把乘积展开为和差形式；因式分解把和差形式写成几个整式的乘积。常见方法有提公因式、公式法和十字相乘。',
    formulas: [
      '$(a+b)(a-b)=a^2-b^2$',
      '$(a\\pm b)^2=a^2\\pm2ab+b^2$',
      '$a^3\\pm b^3=(a\\pm b)(a^2\\mp ab+b^2)$',
    ],
    example: {
      stem: '已知 $a+b=5$，$ab=3$，求 $a^2+b^2$。',
      solution: '$a^2+b^2=(a+b)^2-2ab=25-6=19$。',
      answer: '$19$',
    },
    pitfalls: ['完全平方公式漏掉中间项 $2ab$。', '因式分解不彻底。', '符号处理错误。'],
    lessonSlugs: ['fractions-radicals'],
    tags: ['整式', '因式分解', '公式'],
  },
  {
    id: 'kp-number-05',
    moduleId: 'number',
    order: 5,
    title: '分式化简与定义域',
    summary: '先看分母不为零，再约分。',
    definition:
      '分母中含有字母的式子叫分式。分式有意义的条件是分母不为零；化简时先因式分解，再约去公因式。',
    formulas: ['$\\frac{A}{B}$ 有意义 $\\Leftrightarrow B\\ne0$', '$\\frac{A}{B}\\cdot\\frac{C}{D}=\\frac{AC}{BD}$', '$\\frac{A}{B}\\div\\frac{C}{D}=\\frac{A}{B}\\cdot\\frac{D}{C}$'],
    example: {
      stem: '化简 $\\frac{a^2-1}{a^2+2a+1}\\div\\frac{a-1}{a+1}$。',
      solution: '原式 $=\\frac{(a-1)(a+1)}{(a+1)^2}\\cdot\\frac{a+1}{a-1}=1$，其中 $a\\ne\\pm1$。',
      answer: '$1$（$a\\ne\\pm1$）',
    },
    pitfalls: ['约分后忘记写定义域。', '把除法直接约分。', '符号漏写。'],
    lessonSlugs: ['fractions-radicals'],
    tags: ['分式', '定义域', '化简'],
  },
  {
    id: 'kp-number-06',
    moduleId: 'number',
    order: 6,
    title: '二次根式与估算',
    summary: '被开方数非负，估算先找相邻平方数。',
    definition:
      '形如 $\\sqrt{a}\\ (a\\ge0)$ 的式子叫二次根式。估算无理数时，先找与被开方数相邻的两个完全平方数，再确定上下界。',
    formulas: ['$\\sqrt{a}\\ge0\\ (a\\ge0)$', '$(\\sqrt{a})^2=a\\ (a\\ge0)$', '$\\sqrt{a^2}=|a|$'],
    example: {
      stem: '估计 $\\sqrt{20}+1$ 的范围。',
      solution: '因为 $16<20<25$，所以 $4<\\sqrt{20}<5$，从而 $5<\\sqrt{20}+1<6$。',
      answer: '在 $5$ 与 $6$ 之间。',
    },
    pitfalls: ['把 $\\sqrt{16}$ 写成 $\\pm4$。', '忽略被开方数非负。', '估算时只取整数部分。'],
    lessonSlugs: ['real-numbers', 'fractions-radicals'],
    tags: ['二次根式', '估算', '定义域'],
  },

  /* ---------------- 02 方程与不等式 ---------------- */
  {
    id: 'kp-equation-01',
    moduleId: 'equation',
    order: 1,
    title: '一元一次方程',
    summary: '去分母、去括号、移项、合并、系数化一。',
    definition:
      '只含一个未知数，且未知数的次数是 $1$ 的整式方程叫一元一次方程。解方程的本质是用等式性质把未知数逐步隔离出来。',
    formulas: ['$ax+b=0\\ (a\\ne0)\\Rightarrow x=-\\frac{b}{a}$'],
    example: {
      stem: '解方程 $2x-3=7$。',
      solution: '移项得 $2x=10$，系数化一得 $x=5$。',
      answer: '$x=5$',
    },
    pitfalls: ['移项忘记变号。', '去分母时漏乘不含分母的项。', '去括号时符号错误。'],
    lessonSlugs: ['quadratic-equations'],
    tags: ['一元一次方程', '解法'],
  },
  {
    id: 'kp-equation-02',
    moduleId: 'equation',
    order: 2,
    title: '一元二次方程与判别式',
    summary: '先化成一般式，再用判别式判断根的情况。',
    definition:
      '形如 $ax^2+bx+c=0\\ (a\\ne0)$ 的方程叫一元二次方程。判别式 $\\Delta=b^2-4ac$ 决定实数根的个数。',
    formulas: [
      '$\\Delta>0$：两个不相等的实数根',
      '$\\Delta=0$：两个相等的实数根',
      '$\\Delta<0$：没有实数根',
      '$x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$',
    ],
    example: {
      stem: '判断方程 $x^2-4x+4=0$ 的根的情况。',
      solution: '$\\Delta=(-4)^2-4\\times1\\times4=0$，所以方程有两个相等的实数根。',
      answer: '两个相等的实数根。',
    },
    pitfalls: ['忘记先化成一般式。', '把 $\\Delta<0$ 误判为两个相等实根。', '求根公式中 $b$ 的符号写错。'],
    lessonSlugs: ['quadratic-equations'],
    tags: ['一元二次方程', '判别式'],
  },
  {
    id: 'kp-equation-03',
    moduleId: 'equation',
    order: 3,
    title: '韦达定理',
    summary: '不求出根，也能处理两根的和与积。',
    definition:
      '若 $x_1,x_2$ 是方程 $ax^2+bx+c=0\\ (a\\ne0)$ 的两个根，则两根之和与两根之积可以直接由系数表示。',
    formulas: ['$x_1+x_2=-\\frac{b}{a}$', '$x_1x_2=\\frac{c}{a}$', '$x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2$'],
    example: {
      stem: '已知 $x_1,x_2$ 是 $x^2-5x+2=0$ 的两根，求 $x_1^2+x_2^2$。',
      solution: '$x_1+x_2=5$，$x_1x_2=2$，所以 $x_1^2+x_2^2=25-4=21$。',
      answer: '$21$',
    },
    pitfalls: ['忘记负号。', '把 $\\frac{c}{a}$ 写成 $\\frac{a}{c}$。', '使用前不检查 $\\Delta\\ge0$。'],
    lessonSlugs: ['quadratic-equations'],
    tags: ['韦达定理', '两根关系'],
  },
  {
    id: 'kp-equation-04',
    moduleId: 'equation',
    order: 4,
    title: '分式方程与增根',
    summary: '去分母后必须检验。',
    definition:
      '分母中含有未知数的方程叫分式方程。解分式方程的关键是去分母，但去分母可能产生使原分母为零的增根，所以必须检验。',
    formulas: ['最简公分母不为零', '去分母后解整式方程', '检验：代入原方程分母'],
    example: {
      stem: '解方程 $\\frac{2}{x-1}=\\frac{3}{x+1}$。',
      solution: '去分母得 $2(x+1)=3(x-1)$，解得 $x=5$。检验 $x\\ne\\pm1$，所以 $x=5$ 是原方程的解。',
      answer: '$x=5$',
    },
    pitfalls: ['不检验增根。', '去分母时漏乘。', '把检验写成“代入原方程成立”却不看分母。'],
    lessonSlugs: ['fractional-inequalities'],
    tags: ['分式方程', '增根', '检验'],
  },
  {
    id: 'kp-equation-05',
    moduleId: 'equation',
    order: 5,
    title: '不等式与不等式组',
    summary: '两边同乘除负数，不等号要变向。',
    definition:
      '用不等号连接的式子叫不等式。解不等式组时，先分别解每个不等式，再取它们的公共部分。',
    formulas: ['$a>b\\Rightarrow a+c>b+c$', '$a>b,\\ c>0\\Rightarrow ac>bc$', '$a>b,\\ c<0\\Rightarrow ac<bc$'],
    example: {
      stem: '解不等式 $1\\le2x-3<7$。',
      solution: '三部分同时加 $3$，得 $4\\le2x<10$；再同时除以 $2$，得 $2\\le x<5$。',
      answer: '$2\\le x<5$',
    },
    pitfalls: ['乘除负数忘记变号。', '端点开闭写错。', '不等式组取成交集以外的范围。'],
    lessonSlugs: ['fractional-inequalities'],
    tags: ['不等式', '不等式组', '整数解'],
  },
  {
    id: 'kp-equation-06',
    moduleId: 'equation',
    order: 6,
    title: '方程与不等式应用',
    summary: '设未知数、找等量关系、检验实际意义。',
    definition:
      '应用题的关键是把文字条件翻译成方程或不等式。设未知数后，要写清单位，解出结果后还要检验是否符合实际意义。',
    formulas: ['路程 $=$ 速度 $\\times$ 时间', '利润 $=$ 售价 $-$ 进价', '工作量 $=$ 效率 $\\times$ 时间'],
    example: {
      stem: '矩形面积为 $24$，长比宽多 $2$，求长和宽。',
      solution: '设宽为 $x$，则长为 $x+2$。由 $x(x+2)=24$ 得 $x^2+2x-24=0$，解得 $x=4$ 或 $-6$。舍去负值，宽为 $4$，长为 $6$。',
      answer: '长为 $6$，宽为 $4$。',
    },
    pitfalls: ['设元后不写单位。', '解出负值不取舍。', '等量关系找错。'],
    lessonSlugs: ['quadratic-equations', 'fractional-inequalities'],
    tags: ['应用题', '建模'],
  },

  /* ---------------- 03 函数 ---------------- */
  {
    id: 'kp-function-01',
    moduleId: 'function',
    order: 1,
    title: '一次函数',
    summary: '$k$ 管增减，$b$ 管截距。',
    definition:
      '形如 $y=kx+b\\ (k\\ne0)$ 的函数叫一次函数。图象是一条直线，$k$ 决定增减性，$b$ 是直线与 $y$ 轴交点的纵坐标。',
    formulas: ['$y=kx+b\\ (k\\ne0)$', '$k>0$ 时 $y$ 随 $x$ 增大而增大', '$k<0$ 时 $y$ 随 $x$ 增大而减小'],
    example: {
      stem: '一次函数经过 $(1,3)$ 和 $(2,5)$，求解析式。',
      solution: '设 $y=kx+b$，代入得 $k+b=3$，$2k+b=5$，解得 $k=2$，$b=1$，所以 $y=2x+1$。',
      answer: '$y=2x+1$',
    },
    pitfalls: ['把 $k$ 与 $b$ 的作用混淆。', '代入点时坐标顺序写反。', '忽略 $k\\ne0$。'],
    lessonSlugs: ['function-applications'],
    tags: ['一次函数', '待定系数法'],
  },
  {
    id: 'kp-function-02',
    moduleId: 'function',
    order: 2,
    title: '反比例函数',
    summary: '$k=xy$，图象是双曲线。',
    definition:
      '形如 $y=\\frac{k}{x}\\ (k\\ne0)$ 的函数叫反比例函数。$k$ 的符号决定图象所在的象限。',
    formulas: ['$y=\\frac{k}{x}\\ (k\\ne0)$', '$k=xy$', '$k>0$：一、三象限；$k<0$：二、四象限'],
    example: {
      stem: '反比例函数经过 $(2,3)$，求 $k$。',
      solution: '由 $k=xy$ 得 $k=2\\times3=6$。',
      answer: '$k=6$',
    },
    pitfalls: ['把 $k$ 算成 $x+y$。', '忽略 $k\\ne0$。', '把象限与 $k$ 的符号对应错。'],
    lessonSlugs: ['quadratic-functions'],
    tags: ['反比例函数', '双曲线'],
  },
  {
    id: 'kp-function-03',
    moduleId: 'function',
    order: 3,
    title: '二次函数图象与性质',
    summary: '开口看 $a$，对称轴看 $-\\frac{b}{2a}$，顶点看配方。',
    definition:
      '形如 $y=ax^2+bx+c\\ (a\\ne0)$ 的函数叫二次函数。图象是抛物线，$a$ 决定开口方向和开口大小。',
    formulas: [
      '$y=ax^2+bx+c\\ (a\\ne0)$',
      '对称轴 $x=-\\frac{b}{2a}$',
      '顶点纵坐标 $\\frac{4ac-b^2}{4a}$',
      '$a>0$ 开口向上；$a<0$ 开口向下',
    ],
    example: {
      stem: '求 $y=x^2-4x+5$ 的顶点坐标。',
      solution: '配方得 $y=(x-2)^2+1$，所以顶点坐标为 $(2,1)$。',
      answer: '$(2,1)$',
    },
    pitfalls: ['顶点横坐标符号写反。', '把开口方向与 $a$ 的符号对应错。', '忽略对称轴。'],
    lessonSlugs: ['quadratic-functions'],
    tags: ['二次函数', '顶点', '对称轴'],
  },
  {
    id: 'kp-function-04',
    moduleId: 'function',
    order: 4,
    title: '二次函数最值',
    summary: '先看顶点是否在区间内，再比较端点。',
    definition:
      '二次函数在闭区间上的最值，取决于开口方向、对称轴位置和区间端点。不能只代顶点。',
    formulas: ['$a>0$：顶点处取最小值', '$a<0$：顶点处取最大值', '闭区间最值需比较顶点与端点'],
    example: {
      stem: '求 $y=x^2-2x+3$ 在 $0\\le x\\le3$ 上的最大值。',
      solution: '配方得 $y=(x-1)^2+2$，对称轴 $x=1$。端点 $x=0$ 时 $y=3$，$x=3$ 时 $y=6$，所以最大值为 $6$。',
      answer: '$6$',
    },
    pitfalls: ['只取顶点值。', '不判断顶点是否在区间内。', '忽略端点。'],
    lessonSlugs: ['quadratic-functions'],
    tags: ['二次函数', '最值', '闭区间'],
  },
  {
    id: 'kp-function-05',
    moduleId: 'function',
    order: 5,
    title: '函数与方程、不等式',
    summary: '交点坐标就是方程组的解。',
    definition:
      '两个函数图象的交点，坐标同时满足两个解析式；函数值的大小比较，可以转化为图象的高低或不等式。',
    formulas: ['交点 $\\Leftrightarrow$ 解析式联立', '$y_1>y_2\\Leftrightarrow$ 图象上 $y_1$ 在 $y_2$ 上方'],
    example: {
      stem: '求 $y=x+1$ 与 $y=x^2-1$ 的交点。',
      solution: '联立得 $x^2-1=x+1$，即 $x^2-x-2=0$，解得 $x=2$ 或 $-1$，交点为 $(2,3)$ 和 $(-1,0)$。',
      answer: '$(2,3)$ 和 $(-1,0)$',
    },
    pitfalls: ['只解出 $x$ 不写 $y$。', '联立后整理错误。', '忽略交点个数。'],
    lessonSlugs: ['quadratic-functions', 'function-applications'],
    tags: ['函数', '方程', '交点'],
  },
  {
    id: 'kp-function-06',
    moduleId: 'function',
    order: 6,
    title: '函数应用建模',
    summary: '先设变量，再写函数，最后求最值。',
    definition:
      '函数应用题通常先设自变量，建立函数关系，再利用一次函数或二次函数的性质求最值。注意自变量的实际取值范围。',
    formulas: ['利润 $=$（售价 $-$ 进价）$\\times$ 销量', '面积 $=$ 长 $\\times$ 宽'],
    example: {
      stem: '进价 $40$ 元，售价 $60$ 元时每天卖 $100$ 件；每降价 $1$ 元多卖 $10$ 件。求最大利润。',
      solution: '设降价 $x$ 元，利润 $W=(20-x)(100+10x)=-10(x-5)^2+2250$，所以售价 $55$ 元时利润最大，为 $2250$ 元。',
      answer: '售价 $55$ 元，最大利润 $2250$ 元。',
    },
    pitfalls: ['不写自变量取值范围。', '利润表达式漏乘销量。', '配方时符号错误。'],
    lessonSlugs: ['function-applications'],
    tags: ['函数应用', '利润', '最值'],
  },

  /* ---------------- 04 三角形 ---------------- */
  {
    id: 'kp-triangle-01',
    moduleId: 'triangle',
    order: 1,
    title: '三角形内角和与三边关系',
    summary: '内角和 $180^\\circ$，两边之和大于第三边。',
    definition:
      '三角形三个内角的和等于 $180^\\circ$；任意两边之和大于第三边，任意两边之差小于第三边。',
    formulas: ['$\\angle A+\\angle B+\\angle C=180^\\circ$', '$a+b>c$', '$|a-b|<c$'],
    example: {
      stem: '等腰三角形两边长为 $3$ 和 $7$，求周长。',
      solution: '若腰为 $3$，三边 $3,3,7$ 不满足三边关系；若腰为 $7$，三边 $7,7,3$，周长为 $17$。',
      answer: '$17$',
    },
    pitfalls: ['不检验三边关系。', '把内角和记成 $360^\\circ$。', '等腰三角形不分类讨论。'],
    lessonSlugs: ['congruence-similarity', 'right-triangles'],
    tags: ['三角形', '内角和', '三边关系'],
  },
  {
    id: 'kp-triangle-02',
    moduleId: 'triangle',
    order: 2,
    title: '全等三角形',
    summary: 'SSS、SAS、ASA、AAS，SSA 不行。',
    definition:
      '能够完全重合的两个三角形叫全等三角形。判定全等时，要根据已知条件选择合适的方法。',
    formulas: ['SSS', 'SAS', 'ASA', 'AAS', 'HL（直角三角形）'],
    example: {
      stem: '下列条件不能判定两个三角形全等的是（　　）',
      solution: 'SSA 不能保证三角形唯一确定，因此不能判定全等。',
      answer: 'SSA',
    },
    pitfalls: ['把 SSA 当成 SAS。', '把 AAA 当成全等判定。', '对应顶点写错。'],
    lessonSlugs: ['congruence-similarity'],
    tags: ['全等', '判定'],
  },
  {
    id: 'kp-triangle-03',
    moduleId: 'triangle',
    order: 3,
    title: '相似三角形',
    summary: '对应边成比例，对应角相等。',
    definition:
      '对应角相等、对应边成比例的两个三角形叫相似三角形。平行于三角形一边的直线截其他两边，所得三角形与原三角形相似。',
    formulas: ['$\\frac{AB}{DE}=\\frac{BC}{EF}=\\frac{AC}{DF}$', '面积比 $=$ 相似比的平方'],
    example: {
      stem: '$DE\\parallel BC$，$AD:DB=1:2$，求 $DE:BC$。',
      solution: '因为 $DE\\parallel BC$，所以 $\\triangle ADE\\sim\\triangle ABC$。$AD:AB=1:3$，所以 $DE:BC=1:3$。',
      answer: '$1:3$',
    },
    pitfalls: ['把 $AD:DB$ 当成相似比。', '对应边找错。', '面积比忘记平方。'],
    lessonSlugs: ['congruence-similarity'],
    tags: ['相似', '比例', '中位线'],
  },
  {
    id: 'kp-triangle-04',
    moduleId: 'triangle',
    order: 4,
    title: '勾股定理',
    summary: '直角三角形两直角边平方和等于斜边平方。',
    definition:
      '在直角三角形中，两条直角边的平方和等于斜边的平方。反过来，若三边满足该关系，则三角形是直角三角形。',
    formulas: ['$a^2+b^2=c^2$', '$c=\\sqrt{a^2+b^2}$'],
    example: {
      stem: '直角三角形两直角边为 $6$ 和 $8$，求斜边。',
      solution: '$c=\\sqrt{6^2+8^2}=\\sqrt{100}=10$。',
      answer: '$10$',
    },
    pitfalls: ['把斜边当成直角边。', '忘记开平方。', '单位不统一。'],
    lessonSlugs: ['right-triangles'],
    tags: ['勾股定理', '直角三角形'],
  },
  {
    id: 'kp-triangle-05',
    moduleId: 'triangle',
    order: 5,
    title: '锐角三角函数',
    summary: '正弦、余弦、正切都建立在直角三角形中。',
    definition:
      '在直角三角形中，锐角 $A$ 的正弦、余弦、正切分别等于对边比斜边、邻边比斜边、对边比邻边。',
    formulas: ['$\\sin A=\\frac{\\text{对边}}{\\text{斜边}}$', '$\\cos A=\\frac{\\text{邻边}}{\\text{斜边}}$', '$\\tan A=\\frac{\\text{对边}}{\\text{邻边}}$'],
    example: {
      stem: '直角三角形中 $\\angle A=30^\\circ$，斜边为 $10$，求 $\\angle A$ 的对边。',
      solution: '$\\sin30^\\circ=\\frac{1}{2}$，所以对边 $=10\\times\\frac{1}{2}=5$。',
      answer: '$5$',
    },
    pitfalls: ['对边、邻边找错。', '把正弦和余弦公式混淆。', '忘记角度制。'],
    lessonSlugs: ['right-triangles'],
    tags: ['三角函数', '正弦', '余弦', '正切'],
  },
  {
    id: 'kp-triangle-06',
    moduleId: 'triangle',
    order: 6,
    title: '解直角三角形',
    summary: '已知一边一角或两边，求其余元素。',
    definition:
      '在直角三角形中，除直角外，已知两个元素（至少有一个是边），就可以求出其余元素，这个过程叫解直角三角形。',
    formulas: ['$\\angle A+\\angle B=90^\\circ$', '$a^2+b^2=c^2$', '$\\sin A=\\frac{a}{c}$，$\\cos A=\\frac{b}{c}$，$\\tan A=\\frac{a}{b}$'],
    example: {
      stem: '直角三角形中 $\\angle A=30^\\circ$，斜边 $AB=10$，求 $BC$ 和 $AC$。',
      solution: '$BC=\\frac{1}{2}AB=5$，$AC=\\sqrt{100-25}=5\\sqrt{3}$。',
      answer: '$BC=5$，$AC=5\\sqrt{3}$。',
    },
    pitfalls: ['选错三角函数。', '把斜边与直角边混淆。', '结果不化简。'],
    lessonSlugs: ['right-triangles'],
    tags: ['解直角三角形', '应用'],
  },

  /* ---------------- 05 四边形 ---------------- */
  {
    id: 'kp-quadrilateral-01',
    moduleId: 'quadrilateral',
    order: 1,
    title: '平行四边形',
    summary: '对边平行且相等，对角相等，对角线互相平分。',
    definition:
      '两组对边分别平行的四边形叫平行四边形。平行四边形的性质与判定是四边形证明的起点。',
    formulas: ['对边平行且相等', '对角相等', '对角线互相平分', '两组对边分别平行 $\\Rightarrow$ 平行四边形'],
    example: {
      stem: '平行四边形不一定具有的性质是（　　）',
      solution: '对角线相等是矩形的性质，一般平行四边形不一定具有。',
      answer: '对角线相等',
    },
    pitfalls: ['把矩形、菱形的特殊性质套到一般平行四边形。', '判定条件写不全。'],
    lessonSlugs: ['parallelograms'],
    tags: ['平行四边形', '性质', '判定'],
  },
  {
    id: 'kp-quadrilateral-02',
    moduleId: 'quadrilateral',
    order: 2,
    title: '矩形、菱形、正方形',
    summary: '在平行四边形基础上加“角”或“边”的特殊条件。',
    definition:
      '有一个角是直角的平行四边形是矩形；有一组邻边相等的平行四边形是菱形；既是矩形又是菱形的四边形是正方形。',
    formulas: ['矩形：四个角都是直角，对角线相等', '菱形：四条边相等，对角线互相垂直', '正方形：兼具矩形和菱形的性质'],
    example: {
      stem: '正方形具有而菱形不一定具有的性质是（　　）',
      solution: '菱形的四条边相等、对角线互相垂直；正方形额外具有四个角都是直角。',
      answer: '四个角都是直角',
    },
    pitfalls: ['把矩形与菱形的性质混淆。', '判定时漏掉“平行四边形”前提。'],
    lessonSlugs: ['parallelograms'],
    tags: ['矩形', '菱形', '正方形'],
  },
  {
    id: 'kp-quadrilateral-03',
    moduleId: 'quadrilateral',
    order: 3,
    title: '中点四边形',
    summary: '任意四边形的中点四边形都是平行四边形。',
    definition:
      '顺次连接四边形各边中点所得的四边形叫中点四边形。它的边与原四边形的对角线有关。',
    formulas: ['任意四边形 $\\rightarrow$ 平行四边形', '矩形 $\\rightarrow$ 菱形', '菱形 $\\rightarrow$ 矩形', '正方形 $\\rightarrow$ 正方形'],
    example: {
      stem: '矩形的中点四边形是什么图形？',
      solution: '矩形的对角线相等，所以中点四边形的四条边都等于对角线的一半，是菱形。',
      answer: '菱形',
    },
    pitfalls: ['误以为任意四边形的中点四边形是菱形。', '忘记用三角形中位线定理。'],
    lessonSlugs: ['parallelograms'],
    tags: ['中点四边形', '中位线'],
  },
  {
    id: 'kp-quadrilateral-04',
    moduleId: 'quadrilateral',
    order: 4,
    title: '梯形与中位线',
    summary: '梯形中位线等于两底和的一半。',
    definition:
      '一组对边平行、另一组对边不平行的四边形叫梯形。连接梯形两腰中点的线段叫梯形的中位线。',
    formulas: ['中位线 $=\\frac{1}{2}(\\text{上底}+\\text{下底})$', '中位线平行于两底'],
    example: {
      stem: '梯形上底 $6$，下底 $10$，求中位线长。',
      solution: '中位线 $=\\frac{6+10}{2}=8$。',
      answer: '$8$',
    },
    pitfalls: ['把中位线算成两底差的一半。', '与三角形中位线混淆。'],
    lessonSlugs: ['parallelograms'],
    tags: ['梯形', '中位线'],
  },
  {
    id: 'kp-quadrilateral-05',
    moduleId: 'quadrilateral',
    order: 5,
    title: '折叠问题',
    summary: '折叠前后对应边、对应角相等。',
    definition:
      '折叠的本质是轴对称。折叠后重合的线段相等、重合的角相等，折痕是对应点连线的垂直平分线。',
    formulas: ['折叠 $\\Rightarrow$ 对应边相等', '折叠 $\\Rightarrow$ 对应角相等', '折痕垂直平分对应点连线'],
    example: {
      stem: '矩形 $AB=4$，$BC=6$，沿 $EF$ 折叠使 $B$ 与 $D$ 重合，求 $BE$。',
      solution: '设 $BE=x$，则 $DE=x$，$EC=6-x$。在 $\\mathrm{Rt}\\triangle DCE$ 中，$(6-x)^2+4^2=x^2$，解得 $x=\\frac{13}{3}$。',
      answer: '$\\frac{13}{3}$',
    },
    pitfalls: ['找不到折叠后的等量关系。', '勾股定理使用错误。', '忽略折痕性质。'],
    lessonSlugs: ['quadrilateral-folding'],
    tags: ['折叠', '轴对称', '勾股定理'],
  },
  {
    id: 'kp-quadrilateral-06',
    moduleId: 'quadrilateral',
    order: 6,
    title: '四边形最值',
    summary: '把折线转化为直线，再用两点之间线段最短。',
    definition:
      '四边形中的最值问题，常通过轴对称、平移或旋转把折线转化为直线，再利用“两点之间线段最短”或“垂线段最短”求解。',
    formulas: ['两点之间线段最短', '垂线段最短', '将军饮马模型'],
    example: {
      stem: '在直线 $l$ 上找一点 $P$，使 $PA+PB$ 最小。',
      solution: '作 $A$ 关于 $l$ 的对称点 $A\'$，连接 $A\'B$ 交 $l$ 于 $P$，此时 $PA+PB=A\'B$ 最小。',
      answer: '作对称点，连接后与直线的交点即为 $P$。',
    },
    pitfalls: ['不找对称点直接连。', '忽略动点范围。', '把最值点与交点混淆。'],
    lessonSlugs: ['quadrilateral-folding', 'parallelograms'],
    tags: ['最值', '轴对称', '将军饮马'],
  },

  /* ---------------- 06 圆 ---------------- */
  {
    id: 'kp-circle-01',
    moduleId: 'circle',
    order: 1,
    title: '圆的基本性质',
    summary: '同圆或等圆中，半径相等，弦、弧、圆心角可转化。',
    definition:
      '平面上到定点距离等于定长的点的集合叫圆。圆是轴对称图形，也是中心对称图形。',
    formulas: ['$d=r$：点在圆上', '$d<r$：点在圆内', '$d>r$：点在圆外'],
    example: {
      stem: '圆的半径为 $5$，圆心到点 $P$ 的距离为 $3$，判断点 $P$ 与圆的位置关系。',
      solution: '因为 $3<5$，所以点 $P$ 在圆内。',
      answer: '点在圆内。',
    },
    pitfalls: ['把半径与直径混淆。', '忽略“同圆或等圆”前提。'],
    lessonSlugs: ['circle-calculations'],
    tags: ['圆', '点与圆'],
  },
  {
    id: 'kp-circle-02',
    moduleId: 'circle',
    order: 2,
    title: '垂径定理',
    summary: '垂直于弦的直径平分弦，也平分弦所对的弧。',
    definition:
      '垂直于弦的直径平分这条弦，并且平分弦所对的两条弧。计算弦长时，常构造“半径、弦心距、半弦”直角三角形。',
    formulas: ['$r^2=d^2+\\left(\\frac{l}{2}\\right)^2$', '$l=2\\sqrt{r^2-d^2}$'],
    example: {
      stem: '半径 $5$，圆心到弦的距离 $3$，求弦长。',
      solution: '半弦 $=\\sqrt{5^2-3^2}=4$，所以弦长为 $8$。',
      answer: '$8$',
    },
    pitfalls: ['把半弦当成整条弦。', '忘记构造直角三角形。'],
    lessonSlugs: ['circle-calculations'],
    tags: ['垂径定理', '弦长'],
  },
  {
    id: 'kp-circle-03',
    moduleId: 'circle',
    order: 3,
    title: '圆周角定理',
    summary: '同弧所对的圆周角等于圆心角的一半。',
    definition:
      '在同圆或等圆中，同弧或等弧所对的圆周角相等，都等于该弧所对圆心角的一半；直径所对的圆周角是直角。',
    formulas: ['$\\angle ACB=\\frac{1}{2}\\angle AOB$', '直径所对圆周角 $=90^\\circ$'],
    example: {
      stem: '同弧所对圆心角为 $80^\\circ$，求圆周角。',
      solution: '圆周角 $=\\frac{1}{2}\\times80^\\circ=40^\\circ$。',
      answer: '$40^\\circ$',
    },
    pitfalls: ['把圆周角当成圆心角的两倍。', '忽略“同弧”前提。'],
    lessonSlugs: ['circle-calculations'],
    tags: ['圆周角', '圆心角'],
  },
  {
    id: 'kp-circle-04',
    moduleId: 'circle',
    order: 4,
    title: '切线与切线长',
    summary: '切线垂直于过切点的半径。',
    definition:
      '直线与圆只有一个公共点时，这条直线叫圆的切线。切线垂直于经过切点的半径；从圆外一点引圆的两条切线，切线长相等。',
    formulas: ['切线 $\\perp$ 过切点的半径', '切线长定理：$PA=PB$', '$\\angle OAP=\\angle OBP=90^\\circ$'],
    example: {
      stem: '$PA$、$PB$ 切圆于 $A$、$B$，$\\angle APB=60^\\circ$，求 $\\angle AOB$。',
      solution: '四边形 $AOBP$ 中，$\\angle AOB=360^\\circ-90^\\circ-90^\\circ-60^\\circ=120^\\circ$。',
      answer: '$120^\\circ$',
    },
    pitfalls: ['忘记切线垂直于半径。', '把切线长与半径混淆。'],
    lessonSlugs: ['circle-tangent'],
    tags: ['切线', '切线长', '证明'],
  },
  {
    id: 'kp-circle-05',
    moduleId: 'circle',
    order: 5,
    title: '弧长与扇形面积',
    summary: '先看圆心角占整圆的比例。',
    definition:
      '圆心角为 $n^\\circ$ 的弧长和扇形面积，都可以用整圆周长或面积乘以比例 $\\frac{n}{360}$ 得到。',
    formulas: ['$l=\\frac{n\\pi r}{180}$', '$S_{\\text{扇形}}=\\frac{n\\pi r^2}{360}$', '$S_{\\text{扇形}}=\\frac{1}{2}lr$'],
    example: {
      stem: '半径 $6$，圆心角 $60^\\circ$，求弧长。',
      solution: '$l=\\frac{60\\pi\\times6}{180}=2\\pi$。',
      answer: '$2\\pi$',
    },
    pitfalls: ['弧长公式与扇形面积公式混用。', '忘记乘 $\\pi$。', '角度与弧度混用。'],
    lessonSlugs: ['circle-calculations'],
    tags: ['弧长', '扇形面积'],
  },
  {
    id: 'kp-circle-06',
    moduleId: 'circle',
    order: 6,
    title: '圆锥侧面积',
    summary: '侧面展开图是扇形，$S=\\pi rl$。',
    definition:
      '圆锥的侧面展开图是一个扇形，扇形的半径是圆锥的母线长，弧长是底面圆的周长。',
    formulas: ['$S_{\\text{侧}}=\\pi rl$', '$S_{\\text{底}}=\\pi r^2$', '$S_{\\text{全}}=\\pi rl+\\pi r^2$'],
    example: {
      stem: '圆锥底面半径 $3$，母线 $5$，求侧面积。',
      solution: '$S=\\pi\\times3\\times5=15\\pi$。',
      answer: '$15\\pi$',
    },
    pitfalls: ['把母线长当成高。', '把侧面积算成底面积。', '忘记乘 $\\pi$。'],
    lessonSlugs: ['circle-calculations'],
    tags: ['圆锥', '侧面积', '展开图'],
  },

  /* ---------------- 07 图形变换与统计概率 ---------------- */
  {
    id: 'kp-transform-01',
    moduleId: 'transform',
    order: 1,
    title: '平移',
    summary: '左减右加，上加下减。',
    definition:
      '平移是把图形沿某一方向移动一定距离，图形的形状、大小和方向都不改变，对应点的坐标变化相同。',
    formulas: ['向右 $a$：$(x+a,y)$', '向左 $a$：$(x-a,y)$', '向上 $b$：$(x,y+b)$', '向下 $b$：$(x,y-b)$'],
    example: {
      stem: '点 $(2,3)$ 向左平移 $1$，向上平移 $2$，求新坐标。',
      solution: '横坐标减 $1$，纵坐标加 $2$，得 $(1,5)$。',
      answer: '$(1,5)$',
    },
    pitfalls: ['平移方向与坐标变化弄反。', '把平移当成旋转。'],
    lessonSlugs: ['transformations'],
    tags: ['平移', '坐标'],
  },
  {
    id: 'kp-transform-02',
    moduleId: 'transform',
    order: 2,
    title: '轴对称',
    summary: '关于 $x$ 轴对称纵坐标变号，关于 $y$ 轴对称横坐标变号。',
    definition:
      '把一个图形沿某条直线折叠，如果它能与另一个图形重合，就说这两个图形关于这条直线对称，这条直线叫对称轴。',
    formulas: ['关于 $x$ 轴对称：$(x,y)\\to(x,-y)$', '关于 $y$ 轴对称：$(x,y)\\to(-x,y)$', '关于原点对称：$(x,y)\\to(-x,-y)$'],
    example: {
      stem: '点 $(2,-3)$ 关于 $x$ 轴对称的坐标。',
      solution: '横坐标不变，纵坐标变号，得 $(2,3)$。',
      answer: '$(2,3)$',
    },
    pitfalls: ['把 $x$ 轴与 $y$ 轴对称的规律弄反。', '关于原点对称与关于坐标轴对称混淆。'],
    lessonSlugs: ['transformations'],
    tags: ['轴对称', '坐标'],
  },
  {
    id: 'kp-transform-03',
    moduleId: 'transform',
    order: 3,
    title: '旋转',
    summary: '旋转前后对应点到旋转中心距离相等，对应角相等。',
    definition:
      '把一个图形绕某一点按一定方向旋转一定角度，叫旋转。旋转中心、旋转方向和旋转角是旋转的三要素。',
    formulas: ['顺时针 $90^\\circ$：$(x,y)\\to(y,-x)$', '逆时针 $90^\\circ$：$(x,y)\\to(-y,x)$', '旋转 $180^\\circ$：$(x,y)\\to(-x,-y)$'],
    example: {
      stem: '点 $(2,3)$ 绕原点顺时针旋转 $90^\\circ$，求新坐标。',
      solution: '顺时针 $90^\\circ$ 的变换为 $(x,y)\\to(y,-x)$，得 $(3,-2)$。',
      answer: '$(3,-2)$',
    },
    pitfalls: ['顺逆时针公式弄反。', '旋转中心不是原点时直接套公式。', '旋转角与坐标变化不对应。'],
    lessonSlugs: ['transformations'],
    tags: ['旋转', '坐标', '路径'],
  },
  {
    id: 'kp-transform-04',
    moduleId: 'transform',
    order: 4,
    title: '统计量',
    summary: '平均数、中位数、众数从不同角度描述集中趋势。',
    definition:
      '平均数反映整体水平，中位数反映中间位置，众数反映出现次数最多的数据。它们各自适用于不同场景。',
    formulas: ['平均数 $=\\frac{x_1+x_2+\\cdots+x_n}{n}$', '中位数：排序后取中间位置', '众数：出现次数最多的数'],
    example: {
      stem: '数据 $5,7,8,10,10$，求平均数、众数和中位数。',
      solution: '平均数 $=8$，众数为 $10$，中位数为 $8$。',
      answer: '平均数 $8$，众数 $10$，中位数 $8$。',
    },
    pitfalls: ['求中位数前不排序。', '众数不唯一时漏写。', '平均数受极端值影响大。'],
    lessonSlugs: ['statistics-probability'],
    tags: ['统计量', '平均数', '中位数', '众数'],
  },
  {
    id: 'kp-transform-05',
    moduleId: 'transform',
    order: 5,
    title: '概率',
    summary: '概率等于所求情况数除以总情况数。',
    definition:
      '在等可能条件下，事件 $A$ 发生的概率等于 $A$ 包含的情况数除以所有可能情况数。',
    formulas: ['$P(A)=\\frac{m}{n}$', '$0\\le P(A)\\le1$', '$P(\\text{必然事件})=1$', '$P(\\text{不可能事件})=0$'],
    example: {
      stem: '袋中 $3$ 红 $2$ 蓝，随机摸一个，求摸到红球的概率。',
      solution: '总球数 $5$，红球 $3$，所以概率为 $\\frac{3}{5}$。',
      answer: '$\\frac{3}{5}$',
    },
    pitfalls: ['总情况数数错。', '把概率写成百分数后忘记范围。', '不放回与放回混淆。'],
    lessonSlugs: ['statistics-probability'],
    tags: ['概率', '等可能'],
  },
  {
    id: 'kp-transform-06',
    moduleId: 'transform',
    order: 6,
    title: '方差与稳定性',
    summary: '方差越小，数据越稳定。',
    definition:
      '方差是各数据与平均数差的平方的平均数，用来衡量一组数据的波动大小。方差越小，数据越稳定。',
    formulas: ['$s^2=\\frac{(x_1-\\bar{x})^2+\\cdots+(x_n-\\bar{x})^2}{n}$', '方差越小越稳定'],
    example: {
      stem: '数据 $2,4,6,8,10$，求方差。',
      solution: '平均数 $=6$，方差 $=\\frac{16+4+0+4+16}{5}=8$。',
      answer: '$8$',
    },
    pitfalls: ['忘记除以数据个数。', '把方差与标准差混淆。', '先求平均数再算偏差。'],
    lessonSlugs: ['statistics-probability'],
    tags: ['方差', '稳定性'],
  },

  /* ---------------- 08 综合与实践 ---------------- */
  {
    id: 'kp-comprehensive-01',
    moduleId: 'comprehensive',
    order: 1,
    title: '二次函数综合',
    summary: '解析式、顶点、交点、面积，一条线串起来。',
    definition:
      '二次函数综合题常把解析式、顶点、对称轴、交点、面积和最值放在一起考。先求解析式，再按问题逐层推进。',
    formulas: ['一般式 $y=ax^2+bx+c$', '顶点式 $y=a(x-h)^2+k$', '交点式 $y=a(x-x_1)(x-x_2)$'],
    example: {
      stem: '抛物线顶点 $(1,2)$，过 $(0,3)$，求解析式。',
      solution: '设 $y=a(x-1)^2+2$，代入 $(0,3)$ 得 $a=1$，所以 $y=x^2-2x+3$。',
      answer: '$y=x^2-2x+3$',
    },
    pitfalls: ['顶点式符号写错。', '求出解析式后不检验。', '忽略自变量范围。'],
    lessonSlugs: ['quadratic-comprehensive'],
    tags: ['二次函数', '综合题'],
  },
  {
    id: 'kp-comprehensive-02',
    moduleId: 'comprehensive',
    order: 2,
    title: '动点与面积最值',
    summary: '设动点坐标，把面积写成二次函数。',
    definition:
      '动点面积问题通常设动点坐标，用底乘高表示面积，再把面积写成二次函数，通过配方或顶点公式求最值。',
    formulas: ['$S=\\frac{1}{2}\\times\\text{底}\\times\\text{高}$', '二次函数最值：配方或顶点公式'],
    example: {
      stem: '抛物线 $y=-x^2+4x$ 与 $x$ 轴交于 $O(0,0)$、$A(4,0)$，求 $\\triangle OAP$ 面积最大值。',
      solution: '设 $P(x,-x^2+4x)$，$S=2(-x^2+4x)=-2(x-2)^2+8$，最大值为 $8$。',
      answer: '$8$',
    },
    pitfalls: ['高取绝对值后不判断范围。', '底边长度算错。', '忘记配方。'],
    lessonSlugs: ['quadratic-comprehensive'],
    tags: ['动点', '面积', '最值'],
  },
  {
    id: 'kp-comprehensive-03',
    moduleId: 'comprehensive',
    order: 3,
    title: '存在性问题',
    summary: '先假设存在，再列方程，最后检验。',
    definition:
      '存在性问题通常先假设满足条件的点或图形存在，再用坐标、距离、勾股定理或相似关系列方程，解出后检验是否符合题意。',
    formulas: ['两点间距离公式', '勾股定理', '等腰/直角分类讨论'],
    example: {
      stem: '抛物线 $y=x^2-2x-3$ 与 $x$ 轴交于 $A(-1,0)$、$B(3,0)$，对称轴 $x=1$ 上求 $P$ 使 $PA=AB$。',
      solution: '$AB=4$。设 $P(1,t)$，$PA^2=4+t^2=16$，得 $t=\\pm2\\sqrt{3}$，所以 $P(1,\\pm2\\sqrt{3})$。',
      answer: '$P(1,2\\sqrt{3})$ 或 $P(1,-2\\sqrt{3})$。',
    },
    pitfalls: ['只考虑一种情况。', '解出后不检验。', '距离公式符号错误。'],
    lessonSlugs: ['quadratic-comprehensive', 'geometry-new-definition'],
    tags: ['存在性', '分类讨论'],
  },
  {
    id: 'kp-comprehensive-04',
    moduleId: 'comprehensive',
    order: 4,
    title: '新定义问题',
    summary: '先读懂定义，再套用定义。',
    definition:
      '新定义问题会在题干中给出一个陌生的定义或规则，要求按定义判断、计算或证明。关键是逐字读定义，把定义翻译成数学条件。',
    formulas: ['按定义列式', '先判断再计算', '注意定义中的限制条件'],
    example: {
      stem: '定义：两根互为相反数的一元二次方程叫“对称方程”。判断 $x^2-4=0$ 是否为对称方程。',
      solution: '$x^2-4=0$ 的根为 $2$ 和 $-2$，互为相反数，所以是对称方程。',
      answer: '是。',
    },
    pitfalls: ['不读完整定义。', '忽略定义中的限制条件。', '把新定义与旧知识混淆。'],
    lessonSlugs: ['geometry-new-definition'],
    tags: ['新定义', '阅读理解'],
  },
  {
    id: 'kp-comprehensive-05',
    moduleId: 'comprehensive',
    order: 5,
    title: '几何模型',
    summary: '手拉手、半角、一线三等角，先识别再套用。',
    definition:
      '几何综合题常由基本模型组合而成。识别模型（如手拉手、半角、一线三等角、将军饮马）可以快速找到辅助线和证明方向。',
    formulas: ['手拉手模型：旋转全等', '半角模型：旋转构造', '一线三等角：相似'],
    example: {
      stem: '正方形中，$E$、$F$ 分别在边 $BC$、$CD$ 上，$\\angle EAF=45^\\circ$，求证 $EF=BE+DF$。',
      solution: '把 $\\triangle ABE$ 绕 $A$ 旋转 $90^\\circ$，构造全等，再证 $E,F,E\'$ 共线，从而 $EF=BE+DF$。',
      answer: '旋转构造全等，证明 $EF=BE+DF$。',
    },
    pitfalls: ['辅助线无依据。', '模型识别错误。', '旋转后对应点写错。'],
    lessonSlugs: ['geometry-new-definition'],
    tags: ['几何模型', '辅助线', '旋转'],
  },
  {
    id: 'kp-comprehensive-06',
    moduleId: 'comprehensive',
    order: 6,
    title: '分类讨论',
    summary: '不重不漏，先定标准再分类。',
    definition:
      '当题目条件不唯一时，需要按某一标准分类讨论。分类要做到不重不漏，每一类都要给出完整结论。',
    formulas: ['按位置分类', '按符号分类', '按图形形状分类'],
    example: {
      stem: '等腰三角形两边长为 $3$ 和 $7$，求周长。',
      solution: '分腰为 $3$ 和腰为 $7$ 两种情况。腰为 $3$ 时不满足三边关系；腰为 $7$ 时周长为 $17$。',
      answer: '$17$',
    },
    pitfalls: ['分类标准不统一。', '漏掉某一类。', '分类后不检验。'],
    lessonSlugs: ['quadratic-comprehensive', 'geometry-new-definition'],
    tags: ['分类讨论', '存在性', '等腰'],
  },
];

export const KNOWLEDGE_BY_MODULE = new Map<ModuleId, KnowledgePoint[]>();
for (const point of KNOWLEDGE_POINTS) {
  const list = KNOWLEDGE_BY_MODULE.get(point.moduleId) ?? [];
  list.push(point);
  KNOWLEDGE_BY_MODULE.set(point.moduleId, list);
}
for (const list of KNOWLEDGE_BY_MODULE.values()) {
  list.sort((a, b) => a.order - b.order);
}

export function knowledgePointsFor(moduleId: ModuleId): KnowledgePoint[] {
  return KNOWLEDGE_BY_MODULE.get(moduleId) ?? [];
}

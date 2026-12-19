import {
  choiceDraft,
  fillDraft,
  pack,
  polyLinear,
  polyQuadratic,
  signedTerm,
  solveDraft,
  type Draft,
} from './helpers';

function pointLatex(x: number, y: number): string {
  return `$(${x},${y})$`;
}

function kxPlusB(x: number, y: number): string {
  const kTerm = x === 0 ? '' : x === 1 ? 'k' : x === -1 ? '-k' : `${x}k`;
  return `${kTerm === '' ? 'b' : `${kTerm}+b`}=${y}`;
}

function quadPointEquation(x: number, y: number): string {
  return `${x * x}${signedTerm(x, 'b')}+c=${y}`;
}

function quadValue(a: number, h: number, k: number, x: number): number {
  return a * (x - h) ** 2 + k;
}

/* ------------------------------------------------------------------ */
/* 03 函数                                                             */
/* ------------------------------------------------------------------ */

const basicChoice: Draft[] = [];

for (const [k, b, x] of [
  [3, 1, 2],
  [-2, 5, 1],
  [2, -1, 3],
  [-1, 4, 2],
  [3, 2, 4],
  [-3, 1, 2],
  [2, 3, 5],
  [-2, -1, 3],
  [4, -3, 2],
  [3, -2, 3],
]) {
  const y = k * x + b;
  basicChoice.push(
    choiceDraft(
      'function-applications',
      'basic',
      `一次函数 $y=${polyLinear(k, b)}$ 的图象经过点（　　）`,
      pointLatex(x, y),
      [pointLatex(x, -y), pointLatex(x, y + 1), pointLatex(x + 1, y)],
      `把 $x=${x}$ 代入得 $y=${k}\\times${x}${b >= 0 ? '+' : ''}${b}=${y}$，所以图象经过点 $(${x},${y})$。`,
      '把点的横坐标代入解析式，看纵坐标是否相符。',
      '只看横坐标，不代入检验纵坐标。',
      basicChoice.length,
    ),
  );
}

for (const [k, b, x1, x2] of [
  [3, 1, 1, 2],
  [2, 4, -1, 1],
  [-1, 3, 1, 3],
  [4, -2, 1, 2],
  [-2, 1, -1, 2],
  [3, -5, 1, 3],
  [2, -1, -2, 1],
  [-3, 2, 1, 3],
]) {
  const y1 = k * x1 + b;
  const y2 = k * x2 + b;
  basicChoice.push(
    choiceDraft(
      'function-applications',
      'basic',
      `一次函数 $y=kx+b$ 的图象经过点 ${pointLatex(x1, y1)} 和 ${pointLatex(x2, y2)}，则 $k=$（　　）`,
      `$${k}$`,
      [`$${-k}$`, `$${k + 1}$`, `$${k - 1}$`],
      `把两点代入 $y=kx+b$，两式相减得 $(${x2}-${x1})k=${y2 - y1}$，解得 $k=${k}$。`,
      '两点纵坐标之差除以横坐标之差，就是斜率 $k$。',
      '把 $k$ 与 $b$ 混在一起，或相减时顺序弄反。',
      basicChoice.length,
    ),
  );
}

for (const h of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) {
  const b = -2 * h;
  const c = h * h - 1;
  const equation = polyQuadratic(1, b, c);
  basicChoice.push(
    choiceDraft(
      'quadratic-functions',
      'basic',
      `抛物线 $y=${equation}$ 的对称轴是直线（　　）`,
      `$x=${h}$`,
      [`$x=-${h}$`, `$x=${h + 1}$`, `$x=${h + 2}$`],
      `对称轴为直线 $x=-\\frac{b}{2a}=-\\frac{${b}}{2}=${h}$。`,
      '用公式 $x=-\\frac{b}{2a}$ 求对称轴。',
      '把对称轴公式中的负号漏掉。',
      basicChoice.length,
    ),
  );
}

const basicFill: Draft[] = [];

for (const [k, b, x] of [
  [4, 2, 3],
  [3, -5, 4],
  [-2, 7, 5],
  [5, 1, -2],
  [2, -3, 6],
  [-3, 4, 2],
  [4, -1, 5],
  [3, 2, -4],
]) {
  const result = k * x + b;
  basicFill.push(
    fillDraft(
      'function-applications',
      'basic',
      `已知 $f(x)=${polyLinear(k, b)}$，则 $f(${x})=$ ______。`,
      `$${result}$`,
      [String(result)],
      `把 $x=${x}$ 代入，得 $f(${x})=${k}\\times(${x})${b >= 0 ? '+' : ''}${b}=${result}$。`,
      '函数值就是把自变量的值代入解析式。',
      '代入负数时忘记加括号。',
    ),
  );
}

for (const [k, b] of [
  [2, 3],
  [-3, 4],
  [4, -5],
  [-1, 6],
  [5, -2],
  [-2, -3],
  [3, 7],
  [-4, 1],
]) {
  basicFill.push(
    fillDraft(
      'function-applications',
      'basic',
      `一次函数 $y=${polyLinear(k, b)}$ 的图象与 $y$ 轴交点的坐标是 ______。`,
      `$(0,${b})$`,
      [`(0,${b})`, `（0,${b}）`],
      `令 $x=0$，得 $y=${b}$，所以图象与 $y$ 轴的交点坐标为 $(0,${b})$。`,
      '与 $y$ 轴相交时，横坐标为 $0$。',
      '把横、纵坐标的位置写反。',
    ),
  );
}

const basicSolve: Draft[] = [];

for (const [k, b, x1, x2] of [
  [1, 2, 1, 3],
  [2, -1, 1, 3],
  [3, 4, 0, 2],
  [-1, 5, 1, 4],
  [-2, 3, 0, 3],
  [4, -2, 1, 2],
  [-3, 1, 1, 3],
  [2, -3, -1, 2],
  [3, 1, -1, 2],
  [-1, 0, 1, 4],
]) {
  const y1 = k * x1 + b;
  const y2 = k * x2 + b;
  basicSolve.push(
    solveDraft(
      'function-applications',
      'basic',
      `已知一次函数的图象经过点 ${pointLatex(x1, y1)} 和 ${pointLatex(x2, y2)}，求这个一次函数的解析式。`,
      `$y=${polyLinear(k, b)}$`,
      `设 $y=kx+b$。代入两点得 $\\begin{cases}${kxPlusB(x1, y1)}\\\\${kxPlusB(x2, y2)}\\end{cases}$，解得 $k=${k}$，$b=${b}$，所以 $y=${polyLinear(k, b)}$。`,
      '设一般式 $y=kx+b$，代入两点解方程组。',
      [
        '设 $y=kx+b$',
        '代入两点得到关于 $k,b$ 的方程组',
        `解得 $k=${k}$，$b=${b}$`,
        `写出解析式 $y=${polyLinear(k, b)}$`,
      ],
      '代入坐标时把横纵坐标写反，或解方程组时符号出错。',
    ),
  );
}

for (const [k, x] of [
  [3, 2],
  [-2, 4],
  [4, 3],
  [-3, 5],
]) {
  const y = k * x;
  basicSolve.push(
    solveDraft(
      'function-applications',
      'basic',
      `已知 $y$ 与 $x$ 成正比例，且当 $x=${x}$ 时，$y=${y}$，求 $y$ 与 $x$ 的函数解析式。`,
      `$y=${polyLinear(k, 0)}$`,
      `设 $y=kx$。把 $x=${x}$，$y=${y}$ 代入得 $${y}=${x}k$，所以 $k=${k}$，解析式为 $y=${polyLinear(k, 0)}$。`,
      '正比例函数设 $y=kx$，代入一组对应值求 $k$。',
      [
        '设 $y=kx$',
        `代入得 $k=${k}$`,
        `写出解析式 $y=${polyLinear(k, 0)}$`,
      ],
      '把正比例函数设成 $y=kx+b$，多设了常数项。',
    ),
  );
}

const mediumChoice: Draft[] = [];

for (const [x, y] of [
  [2, 5],
  [-3, 4],
  [1, 6],
  [-2, -3],
  [4, 5],
  [-4, 2],
  [3, -5],
  [5, 2],
  [-1, 7],
  [6, -2],
]) {
  const k = x * y;
  mediumChoice.push(
    choiceDraft(
      'quadratic-functions',
      'medium',
      `反比例函数 $y=\\frac{k}{x}$ 的图象经过点 $(${x},${y})$，则 $k=$（　　）`,
      `$${k}$`,
      [`$${k + 1}$`, `$${-k}$`, `$${2 * k}$`],
      `把点 $(${x},${y})$ 代入得 $${y}=\\frac{k}{${x}}$，所以 $k=xy=${x}\\times(${y})=${k}$。`,
      '反比例函数中 $k=xy$。',
      '把 $k$ 算成 $x+y$，或忘记负负得正。',
      mediumChoice.length,
    ),
  );
}

for (const [k, x] of [
  [12, 2],
  [6, 2],
  [-12, 4],
  [-8, 4],
  [10, 2],
  [18, 3],
  [-16, 4],
  [20, 5],
]) {
  const y = k / x;
  const correct = `$(${x},${y})$`;
  const wrongs = [
    `$(${x},${y + 1})$`,
    `$(${x + 1},${y})$`,
    `$(${x},${-y})$`,
  ];
  mediumChoice.push(
    choiceDraft(
      'quadratic-functions',
      'medium',
      `下列各点中，在反比例函数 $y=\\frac{${k}}{x}$ 的图象上的是（　　）`,
      correct,
      wrongs,
      `把各点横、纵坐标相乘，结果等于 $${k}$ 的点在图象上。$(${x},${y})$ 满足 $${x}\\times(${y})=${k}$。`,
      '反比例函数 $y=\\frac{k}{x}$ 上的点满足横纵坐标之积为 $k$。',
      '只看横坐标或纵坐标的符号，没有计算乘积。',
      mediumChoice.length,
    ),
  );
}

for (const [a, h, k] of [
  [1, 1, 1],
  [1, 1, -2],
  [1, -1, 3],
  [1, 2, -2],
  [1, 2, 2],
  [1, -2, -3],
  [1, 3, 1],
  [1, -3, 2],
  [-1, 2, 1],
  [-1, -1, -2],
  [-1, 3, -4],
  [-1, -2, 1],
]) {
  const b = -2 * a * h;
  const c = a * h * h + k;
  const equation = polyQuadratic(a, b, c);
  mediumChoice.push(
    choiceDraft(
      'quadratic-functions',
      'medium',
      `抛物线 $y=${equation}$ 的顶点坐标是（　　）`,
      pointLatex(h, k),
      [pointLatex(-h, k), pointLatex(h, -k), pointLatex(-h, -k)],
      `配方得 $y=${a === 1 ? '' : '-'}(x${h >= 0 ? '-' : '+'}${Math.abs(h)})^2${k >= 0 ? '+' : ''}${k}$，所以顶点坐标为 $(${h},${k})$。`,
      '先配方或直接用顶点公式 $\\left(-\\frac{b}{2a},\\frac{4ac-b^2}{4a}\\right)$。',
      '把顶点横坐标的符号写反。',
      mediumChoice.length,
    ),
  );
}

for (const a of [2, 3, -1, 4, 5, -2, 0, 6, 1, -3]) {
  const expr = a >= 0 ? `m-${a}` : `m+${-a}`;
  mediumChoice.push(
    choiceDraft(
      'function-applications',
      'medium',
      `若一次函数 $y=(${expr})x+3$ 中，$y$ 随 $x$ 的增大而减小，则 $m$ 的取值范围是（　　）`,
      `$m<${a}$`,
      [`$m>${a}$`, `$m\\le${a}$`, `$m\\ge${a}$`],
      `一次函数中 $y$ 随 $x$ 增大而减小，说明一次项系数小于 $0$，即 $${expr}<0$，所以 $m<${a}$。`,
      '$y$ 随 $x$ 增大而减小，等价于一次项系数小于 $0$。',
      '把一次项系数小于 $0$ 写成大于 $0$。',
      mediumChoice.length,
    ),
  );
}

const mediumFill: Draft[] = [];

for (const [h, k] of [
  [1, 2],
  [2, 3],
  [2, -1],
  [-2, 1],
  [3, 1],
  [-3, -2],
  [1, -3],
  [4, 2],
  [-1, -1],
  [3, -2],
]) {
  const b = -2 * h;
  const c = h * h + k;
  const equation = polyQuadratic(1, b, c);
  mediumFill.push(
    fillDraft(
      'quadratic-functions',
      'medium',
      `二次函数 $y=${equation}$ 的顶点坐标是 ______。`,
      pointLatex(h, k),
      [`(${h},${k})`, `（${h},${k}）`],
      `配方得 $y=(x${h >= 0 ? '-' : '+'}${Math.abs(h)})^2${k >= 0 ? '+' : ''}${k}$，所以顶点坐标为 $(${h},${k})$。`,
      '用配方法或顶点公式 $x=-\\frac{b}{2a}$。',
      '把顶点横坐标的符号写反。',
    ),
  );
}

for (const [x, y] of [
  [2, 6],
  [-3, 4],
  [4, 5],
  [-2, -7],
  [5, 3],
  [-4, -2],
]) {
  const k = x * y;
  mediumFill.push(
    fillDraft(
      'quadratic-functions',
      'medium',
      `反比例函数 $y=\\frac{k}{x}$ 的图象经过点 $(${x},${y})$，则 $k=$ ______。`,
      `$${k}$`,
      [String(k)],
      `把点代入得 $k=xy=${x}\\times(${y})=${k}$。`,
      '直接利用 $k=xy$ 计算。',
      '把 $x,y$ 相加或符号算错。',
    ),
  );
}

for (const [k, x1, x2] of [
  [12, 2, 3],
  [12, 3, 4],
  [-12, 2, 6],
  [-18, 3, 6],
  [24, 4, 6],
  [20, 5, 4],
]) {
  const y1 = k / x1;
  const y2 = k / x2;
  mediumFill.push(
    fillDraft(
      'quadratic-functions',
      'medium',
      `已知反比例函数 $y=\\frac{k}{x}$ 的图象经过点 $(${x1},${y1})$，则当 $x=${x2}$ 时，$y=$ ______。`,
      `$${y2}$`,
      [String(y2)],
      `由 $k=x_1y_1=${x1}\\times${y1}=${k}$，得当 $x=${x2}$ 时，$y=\\frac{${k}}{${x2}}=${y2}$。`,
      '先用一个点求出 $k$，再代入另一个横坐标。',
      '把 $k$ 求成 $x_1+y_1$。',
    ),
  );
}

const mediumSolve: Draft[] = [];

for (const [r, s, v] of [
  [1, 2, 1],
  [1, 3, -2],
  [2, 4, 1],
  [-1, 2, 3],
  [1, -2, 2],
  [-1, 3, 1],
  [2, 5, -1],
  [-2, 1, 4],
  [3, 4, 2],
  [-1, 4, -3],
  [2, -3, 1],
  [1, 4, 0],
  [3, -2, 2],
  [-2, 4, 1],
]) {
  const slope = r + s;
  const intercept = v - r * s;
  const parabola = polyQuadratic(1, 0, v);
  const line = polyLinear(slope, intercept);
  const pointOne = pointLatex(r, r * r + v);
  const pointTwo = pointLatex(s, s * s + v);
  mediumSolve.push(
    solveDraft(
      'quadratic-functions',
      'medium',
      `求直线 $y=${line}$ 与抛物线 $y=${parabola}$ 的交点坐标。`,
      `${pointOne} 和 ${pointTwo}`,
      `联立得 $x^2${v >= 0 ? '+' : ''}${v}=${line}$，整理得 $x^2-${slope}x${intercept >= 0 ? '+' : ''}${intercept}=0$，即 $(x-${r})(x-${s})=0$，解得 $x=${r}$ 或 $x=${s}$。分别代入直线方程，得交点 ${pointOne} 和 ${pointTwo}。`,
      '联立后消去 $y$，先解关于 $x$ 的一元二次方程，再求纵坐标。',
      [
        '联立直线与抛物线方程并消去 $y$',
        `整理得 $x^2-${slope}x${intercept >= 0 ? '+' : ''}${intercept}=0$`,
        `解得 $x=${r}$ 或 $x=${s}$`,
        '分别代入求交点坐标',
      ],
      '求出横坐标后忘记代回求纵坐标。',
    ),
  );
}

for (const [h, k, x1, x2] of [
  [1, 2, 0, 2],
  [2, -1, 0, 3],
  [-1, 3, 0, 2],
  [3, 1, 1, 4],
  [2, 2, -1, 1],
  [-2, -1, 0, 1],
  [4, 0, 2, 5],
  [1, -2, -1, 2],
  [-3, 2, 0, 2],
  [2, 3, 1, 3],
  [5, -2, 3, 6],
  [-1, 1, 1, 3],
  [3, -3, 0, 2],
  [4, 2, 1, 5],
]) {
  const b = -2 * h;
  const c = h * h + k;
  const y1 = quadValue(1, h, k, x1);
  const y2 = quadValue(1, h, k, x2);
  mediumSolve.push(
    solveDraft(
      'quadratic-functions',
      'medium',
      `已知二次函数 $y=x^2+bx+c$ 的图象经过点 ${pointLatex(x1, y1)} 和 ${pointLatex(x2, y2)}，求这个二次函数的解析式。`,
      `$y=${polyQuadratic(1, b, c)}$`,
      `把两点代入得 $\\begin{cases}${quadPointEquation(x1, y1)}\\\\${quadPointEquation(x2, y2)}\\end{cases}$，解得 $b=${b}$，$c=${c}$，所以 $y=${polyQuadratic(1, b, c)}$。`,
      '设 $y=x^2+bx+c$，代入两点解关于 $b,c$ 的方程组。',
      [
        '设二次函数为 $y=x^2+bx+c$',
        '代入两点得到关于 $b,c$ 的方程组',
        `解得 $b=${b}$，$c=${c}$`,
        `写出解析式 $y=${polyQuadratic(1, b, c)}$`,
      ],
      '代入点时把 $x^2$ 与 $x$ 的位置弄错。',
    ),
  );
}

const hardChoice: Draft[] = [];

for (const [a, h, k] of [
  [1, 2, 3],
  [1, 1, -1],
  [1, -2, 4],
  [1, 3, -2],
  [1, -1, 2],
  [1, 2, -4],
  [-1, 1, 2],
  [-1, -2, 3],
  [-1, 2, -1],
  [-1, 3, 4],
  [-1, -1, -3],
  [-1, 1, -2],
]) {
  const b = -2 * a * h;
  const c = a * h * h + k;
  const equation = polyQuadratic(a, b, c);
  const openStatement = a === 1 ? '图象开口向下' : '图象开口向上';
  const trendStatement =
    a === 1
      ? `当 $x>${h}$ 时，$y$ 随 $x$ 增大而减小`
      : `当 $x>${h}$ 时，$y$ 随 $x$ 增大而增大`;
  const extremeStatement =
    a === 1 ? `函数的最小值为 $${k + 1}$` : `函数的最大值为 $${k + 1}$`;
  hardChoice.push(
    choiceDraft(
      'quadratic-functions',
      'hard',
      `关于二次函数 $y=${equation}$，下列说法正确的是（　　）`,
      `顶点坐标为 ${pointLatex(h, k)}`,
      [openStatement, trendStatement, extremeStatement],
      `配方得 $y=${a === 1 ? '' : '-'}(x${h >= 0 ? '-' : '+'}${Math.abs(h)})^2${k >= 0 ? '+' : ''}${k}$，所以图象${a === 1 ? '开口向上' : '开口向下'}，顶点坐标为 $(${h},${k})$，${a === 1 ? '最小' : '最大'}值为 $${k}$；当 $x>${h}$ 时，$y$ 随 $x$ 增大而${a === 1 ? '增大' : '减小'}。`,
      '先配方，再判断开口方向、顶点、最值和增减性。',
      '只凭 $x^2$ 项系数的正负判断开口方向，忘记结合顶点式分析单调性。',
      hardChoice.length,
    ),
  );
}

for (const b of [2, 4, 6, 8, -4, -6, -8, 10]) {
  const bound = (b * b) / 4;
  hardChoice.push(
    choiceDraft(
      'quadratic-functions',
      'hard',
      `若二次函数 $y=x^2${b >= 0 ? '+' : ''}${b}x+m$ 的图象与 $x$ 轴有两个交点，则 $m$ 的取值范围是（　　）`,
      `$m<${bound}$`,
      [`$m>${bound}$`, `$m\\le${bound}$`, `$m\\ge${bound}$`],
      `图象与 $x$ 轴有两个交点，说明方程 $x^2${b >= 0 ? '+' : ''}${b}x+m=0$ 的判别式大于 $0$，即 $\\Delta=${b}^2-4m>0$，解得 $m<${bound}$。`,
      '与 $x$ 轴有两个交点，等价于判别式 $\\Delta>0$。',
      '把 $\\Delta>0$ 写成 $\\Delta\\ge0$。',
      hardChoice.length,
    ),
  );
}

for (const a of [2, 3, -1, 4, 5, -2, 0, 6]) {
  const expr = a >= 0 ? `k-${a}` : `k+${-a}`;
  hardChoice.push(
    choiceDraft(
      'quadratic-functions',
      'hard',
      `若反比例函数 $y=\\frac{${expr}}{x}$ 的图象在每个象限内，$y$ 随 $x$ 的增大而减小，则 $k$ 的取值范围是（　　）`,
      `$k>${a}$`,
      [`$k<${a}$`, `$k\\ge${a}$`, `$k\\le${a}$`],
      `反比例函数在每个象限内 $y$ 随 $x$ 增大而减小，说明比例系数大于 $0$，即 $${expr}>0$，所以 $k>${a}$。`,
      '反比例函数 $y=\\frac{k}{x}$：$k>0$ 时在每个象限内 $y$ 随 $x$ 增大而减小。',
      '把比例系数大于 $0$ 写成小于 $0$，或解不等式时方向出错。',
      hardChoice.length,
    ),
  );
}

const hardFill: Draft[] = [];

for (const [a, h, k, left, right] of [
  [-1, 1, 5, 0, 2],
  [-1, 2, 3, 0, 3],
  [1, 1, -2, 0, 3],
  [1, -1, 0, -2, 2],
  [-1, 0, 4, -2, 3],
  [-1, -1, 2, -3, 1],
  [1, 2, 1, 0, 4],
  [-1, 3, -1, 1, 4],
  [1, -2, 2, -1, 3],
  [-1, 2, 0, 3, 5],
  [-1, -2, 1, -4, -1],
  [1, 3, -1, 0, 4],
]) {
  const b = -2 * a * h;
  const c = a * h * h + k;
  const candidates = [quadValue(a, h, k, left), quadValue(a, h, k, right)];
  if (h >= left && h <= right) candidates.push(k);
  const maximum = Math.max(...candidates);
  const equation = polyQuadratic(a, b, c);
  hardFill.push(
    fillDraft(
      'quadratic-functions',
      'hard',
      `当 $${left}\\le x\\le${right}$ 时，二次函数 $y=${equation}$ 的最大值是 ______。`,
      `$${maximum}$`,
      [String(maximum)],
      `配方得 $y=${a === 1 ? '' : '-'}(x${h >= 0 ? '-' : '+'}${Math.abs(h)})^2${k >= 0 ? '+' : ''}${k}$，对称轴为 $x=${h}$。比较端点与区间内顶点：$x=${left}$ 时 $y=${quadValue(a, h, k, left)}$，$x=${right}$ 时 $y=${quadValue(a, h, k, right)}$，所以最大值为 $${maximum}$。`,
      '闭区间上的最值要比较顶点和两个端点，开口方向决定顶点是最大还是最小。',
      '只取顶点值，忽略顶点不在区间内或开口方向不对。',
    ),
  );
}

const hardSolve: Draft[] = [];

for (const [cost, increase, margin, r] of [
  [40, 5, 24, 8],
  [50, 4, 22, 10],
  [36, 6, 18, 6],
  [45, 8, 20, 12],
  [25, 3, 16, 4],
  [60, 10, 30, 20],
  [32, 2, 14, 6],
  [48, 9, 24, 12],
  [20, 7, 15, 7],
  [28, 4, 20, 8],
  [55, 12, 26, 14],
  [38, 5, 18, 8],
  [42, 15, 24, 6],
  [30, 6, 28, 16],
]) {
  const price = cost + margin;
  const sales = increase * r;
  const drop = (margin - r) / 2;
  const bestPrice = price - drop;
  const bestProfit = (increase * (margin + r) * (margin + r)) / 4;
  hardSolve.push(
    solveDraft(
      'function-applications',
      'hard',
      `某商品进价为每件 $${cost}$ 元，售价为每件 $${price}$ 元时，每天可卖出 $${sales}$ 件。市场调查发现，售价每降低 $1$ 元，每天可多卖出 $${increase}$ 件。求售价定为多少元时，每天利润最大，最大利润是多少？`,
      `售价为 $${bestPrice}$ 元时利润最大，最大利润为 $${bestProfit}$ 元`,
      `设售价降低 $x$ 元，则每件利润为 $${margin}-x$ 元，每天卖出 $${sales}+${increase}x$ 件。利润 $W=(${margin}-x)(${sales}+${increase}x)=-${increase}x^2+${increase * margin - sales}x+${margin * sales}=-${increase}(x-${drop})^2+${bestProfit}$。所以 $x=${drop}$ 时利润最大，此时售价为 $${bestPrice}$ 元，最大利润为 $${bestProfit}$ 元。`,
      '设降价 $x$ 元，把每件利润和销量分别表示出来，再列二次函数求顶点。',
      [
        `设售价降低 $x$ 元`,
        `写出每件利润 $${margin}-x$ 与销量 $${sales}+${increase}x$`,
        '列出利润函数并配方',
        `求出 $x=${drop}$，售价 $${bestPrice}$ 元，最大利润 $${bestProfit}$ 元`,
      ],
      '把“每降低 1 元多卖”写成二次项，或顶点对应的售价算错。',
    ),
  );
}

export function buildFunctionBank(): Draft[] {
  return [
    ...pack('function/basic/choice', basicChoice, 28),
    ...pack('function/basic/fill', basicFill, 16),
    ...pack('function/basic/solve', basicSolve, 14),
    ...pack('function/medium/choice', mediumChoice, 40),
    ...pack('function/medium/fill', mediumFill, 22),
    ...pack('function/medium/solve', mediumSolve, 28),
    ...pack('function/hard/choice', hardChoice, 28),
    ...pack('function/hard/fill', hardFill, 12),
    ...pack('function/hard/solve', hardSolve, 14),
  ];
}

import {
  choiceDraft,
  fillDraft,
  frac,
  numericWrongs,
  pack,
  point,
  polyQuadratic,
  solveDraft,
  type Draft,
} from './helpers';

/* ------------------------------------------------------------------ */
/* 08 综合与实践                                                        */
/* ------------------------------------------------------------------ */

function pointOptions(
  x: number,
  y: number,
  candidates: Array<[number, number]>,
): [string, string[]] {
  const seen = new Set<string>([`${x},${y}`]);
  const wrongs: string[] = [];
  const add = (candidate: [number, number]) => {
    const key = `${candidate[0]},${candidate[1]}`;
    if (!seen.has(key)) {
      seen.add(key);
      wrongs.push(point(candidate[0], candidate[1]));
    }
  };
  for (const candidate of candidates) add(candidate);
  let delta = 1;
  while (wrongs.length < 3) {
    add([x + delta, y]);
    delta += 1;
  }
  return [point(x, y), wrongs];
}

function quadraticFromVertex(h: number, k: number, a = 1): string {
  return polyQuadratic(a, -2 * a * h, a * h * h + k);
}

function minQuadraticOnInterval(h: number, a: number, b: number): { value: number; at: number } {
  const candidates = [
    { value: a * a - 2 * h * a, at: a },
    { value: b * b - 2 * h * b, at: b },
  ];
  if (h >= a && h <= b) candidates.push({ value: -h * h, at: h });
  return candidates.reduce((best, item) => (item.value < best.value ? item : best));
}

function maxQuadraticOnInterval(h: number, a: number, b: number): number {
  return Math.max(a * a - 2 * h * a, b * b - 2 * h * b);
}

function quadraticIntervalSummary(h: number, k: number, a: number, b: number): {
  min: number;
  max: number;
  vertexInside: boolean;
} {
  const candidates = [a * a - 2 * h * a + h * h + k, b * b - 2 * h * b + h * h + k];
  if (h >= a && h <= b) candidates.push(k);
  return {
    min: Math.min(...candidates),
    max: Math.max(...candidates),
    vertexInside: h >= a && h <= b,
  };
}

const basicChoice: Draft[] = [];

for (const [h, k] of [
  [-2, 1],
  [-1, -3],
  [0, 4],
  [1, 3],
  [2, -1],
  [3, 5],
  [4, 0],
  [-3, 6],
  [5, -4],
  [-4, -2],
]) {
  const c = h * h + k;
  basicChoice.push(
    choiceDraft(
      'quadratic-comprehensive',
      'basic',
      `二次函数 $y=${quadraticFromVertex(h, k)}$ 的最小值是（　　）`,
      `$${k}$`,
      numericWrongs(k, [c, h, k + 3]),
      `配方得 $y=(x${h === 0 ? '' : h > 0 ? `-${h}` : `+${-h}`})^2${k >= 0 ? `+${k}` : `${k}`}$。因为完全平方式非负，所以当 $x=${h}$ 时，函数取得最小值 $${k}$。`,
      '先把二次函数配方成顶点式，再读取最小值。',
      '把与 $y$ 轴交点的纵坐标当成最小值，或把顶点的横坐标当成最小值。',
      basicChoice.length,
    ),
  );
}

for (const [a, h, k] of [
  [1, -3, 2],
  [1, -2, -1],
  [1, -1, 4],
  [1, 1, 0],
  [1, 2, -3],
  [-1, 3, 5],
  [2, -4, 1],
  [-2, 4, -2],
]) {
  basicChoice.push(
    choiceDraft(
      'quadratic-comprehensive',
      'basic',
      `抛物线 $y=${a === 1 ? '' : a === -1 ? '-' : a}${`(x${h > 0 ? `-${h}` : `+${-h}`})^2`}${k >= 0 ? `+${k}` : `${k}`}$ 的对称轴是（　　）`,
      `$x=${h}$`,
      [`$x=${-h}$`, `$x=${h + 1}$`, `$y=${h}$`],
      `抛物线的顶点式为 $y=a(x-h)^2+k$，其对称轴是直线 $x=h$。本题中 $h=${h}$，所以对称轴是直线 $x=${h}$。`,
      '顶点式中括号内令 $x-h=0$，得到的 $x=h$ 就是对称轴。',
      '把对称轴写成 $x=-h$，或者与直线 $y=h$ 混淆。',
      basicChoice.length,
    ),
  );
}

for (const [a, h, k] of [
  [1, 4, 3],
  [1, -2, 3],
  [-1, 3, -1],
  [1, -1, -4],
  [-1, 2, 5],
]) {
  const [correct, wrongs] = pointOptions(h, k, [
    [-h, k],
    [h, -k],
    [k, h],
  ]);
  basicChoice.push(
    choiceDraft(
      'quadratic-comprehensive',
      'basic',
      `抛物线 $y=${a === 1 ? '' : '-'}(x${h > 0 ? `-${h}` : `+${-h}`})^2${k >= 0 ? `+${k}` : `${k}`}$ 的顶点坐标是（　　）`,
      correct,
      wrongs,
      `顶点式 $y=a(x-h)^2+k$ 的顶点坐标为 $(h,k)$，所以本题顶点为 $(${h},${k})$。`,
      '直接从顶点式 $y=a(x-h)^2+k$ 中读出 $(h,k)$。',
      '把横坐标的符号看反，或把横、纵坐标交换。',
      basicChoice.length,
    ),
  );
}

const basicFill: Draft[] = [];

for (const [h, k] of [
  [1, -2],
  [-1, 3],
  [2, 1],
  [-2, -4],
]) {
  basicFill.push(
    fillDraft(
      'quadratic-comprehensive',
      'basic',
      `二次函数 $y=${quadraticFromVertex(h, k)}$ 的最小值为 ______。`,
      `$${k}$`,
      [String(k)],
      `配方得 $y=(x${h === 0 ? '' : h > 0 ? `-${h}` : `+${-h}`})^2${k >= 0 ? `+${k}` : `${k}`}$，所以最小值为 $${k}$。`,
      '把二次函数配方，完全平方式的最小值为 $0$。',
      '没有配方，直接把常数项当作最小值。',
    ),
  );
}

for (const [h, k] of [
  [2, 1],
  [-3, 2],
  [1, -4],
  [-2, 3],
]) {
  basicFill.push(
    fillDraft(
      'quadratic-comprehensive',
      'basic',
      `抛物线 $y=(x${h > 0 ? `-${h}` : `+${-h}`})^2${k >= 0 ? `+${k}` : `${k}`}$ 的对称轴是直线 ______。`,
      `$x=${h}$`,
      [`x=${h}`, String(h)],
      `顶点式为 $y=(x-h)^2+k$，令 $x-h=0$ 得对称轴为直线 $x=${h}$。`,
      '从顶点式括号内令 $x-h=0$ 求对称轴。',
      '把对称轴写成 $x=-h$。',
    ),
  );
}

for (const [h, k] of [
  [2, -1],
  [-1, 4],
  [3, 2],
]) {
  basicFill.push(
    fillDraft(
      'quadratic-comprehensive',
      'basic',
      `抛物线 $y=(x${h > 0 ? `-${h}` : `+${-h}`})^2${k >= 0 ? `+${k}` : `${k}`}$ 的顶点坐标是 ______。`,
      `${point(h, k)}`,
      [`(${h},${k})`, `${h},${k}`],
      `由顶点式 $y=a(x-h)^2+k$ 可知，顶点坐标为 $(${h},${k})$。`,
      '直接读取顶点式中的 $h$ 与 $k$。',
      '把顶点横坐标的符号写反。',
    ),
  );
}

const basicSolve: Draft[] = [];

for (const [h, k] of [
  [1, 2],
  [-1, -3],
  [2, 0],
  [-2, 4],
  [3, -1],
  [0, 5],
]) {
  basicSolve.push(
    solveDraft(
      'quadratic-comprehensive',
      'basic',
      `用配方法求二次函数 $y=${quadraticFromVertex(h, k)}$ 的图象的顶点坐标及最小值。`,
      `顶点为 $(${h},${k})$，最小值为 $${k}$`,
      `$y=${quadraticFromVertex(h, k)}=${h === 0 ? 'x^2' : `(x${h > 0 ? `-${h}` : `+${-h}`})^2`}${k >= 0 ? `+${k}` : `${k}`}$。所以图象的顶点坐标为 $(${h},${k})$，当 $x=${h}$ 时函数取得最小值 $${k}$。`,
      '配方成 $y=(x-h)^2+k$ 的形式，再读出顶点和最小值。',
      [
        '把二次函数配方成顶点式',
        `得到 $y=${h === 0 ? 'x^2' : `(x${h > 0 ? `-${h}` : `+${-h}`})^2`}${k >= 0 ? `+${k}` : `${k}`}$`,
        `写出顶点坐标 $(${h},${k})$`,
        `指出最小值为 $${k}$`,
      ],
      '配方时常数项计算错误，或者把最小值写成顶点的横坐标。',
    ),
  );
}

for (const [r1, r2] of [
  [-2, 3],
  [1, 4],
  [-3, 1],
  [2, 5],
  [-1, 4],
  [-4, 2],
]) {
  const b = -(r1 + r2);
  const c = r1 * r2;
  const axis = frac(r1 + r2, 2);
  basicSolve.push(
    solveDraft(
      'quadratic-comprehensive',
      'basic',
      `求二次函数 $y=${polyQuadratic(1, b, c)}$ 的图象与 $x$ 轴的交点坐标及对称轴。`,
      `交点坐标为 $(${r1},0)$、$(${r2},0)$，对称轴为直线 $x=${axis}$`,
      `令 $y=0$，得 ${polyQuadratic(1, b, c)}=0$，即 $(x${r1 > 0 ? `-${r1}` : `+${-r1}`})(x${r2 > 0 ? `-${r2}` : `+${-r2}`})=0$，解得 $x=${r1}$ 或 $x=${r2}$。所以与 $x$ 轴交点为 $(${r1},0)$、$(${r2},0)$。对称轴为直线 $x=\\frac{${r1}+${r2}}{2}=${axis}$。`,
      '令 $y=0$ 解一元二次方程，再利用两根之和的一半求对称轴。',
      [
        '令 $y=0$ 并解方程',
        `求出两个交点的横坐标 $${r1}$、$${r2}$`,
        '写出两个交点坐标',
        '由两根平均数求对称轴',
      ],
      '解方程时符号出错，或者交点纵坐标没有写成 $0$。',
    ),
  );
}

for (const [r1, r2, line] of [
  [-1, 3, 2],
  [1, 4, 3],
  [-2, 1, 1],
  [2, 5, 4],
  [-3, 2, 5],
]) {
  const b = -(r1 + r2);
  const c = r1 * r2 + line;
  basicSolve.push(
    solveDraft(
      'quadratic-comprehensive',
      'basic',
      `求二次函数 $y=${polyQuadratic(1, b, c)}$ 的图象与直线 $y=${line}$ 的交点坐标。`,
      `交点为 $(${r1},${line})$、$(${r2},${line})$`,
      `联立 $${polyQuadratic(1, b, c)}=${line}$，整理得 ${polyQuadratic(1, b, r1 * r2)}=0$，即 $(x${r1 > 0 ? `-${r1}` : `+${-r1}`})(x${r2 > 0 ? `-${r2}` : `+${-r2}`})=0$，解得 $x=${r1}$ 或 $x=${r2}$。代入直线方程得对应纵坐标均为 $${line}$，所以交点为 $(${r1},${line})$ 和 $(${r2},${line})$。`,
      '联立两个解析式，消去 $y$ 后解关于 $x$ 的一元二次方程。',
      [
        '联立二次函数与直线方程',
        '整理成一般形式的一元二次方程',
        `解得 $x=${r1}$ 或 $x=${r2}$`,
        `回代求出交点坐标 $(${r1},${line})$、$(${r2},${line})$`,
      ],
      '求出横坐标后忘记代回求纵坐标，或者把常数项移项时符号弄错。',
    ),
  );
}

const mediumChoice: Draft[] = [];

for (const [h, k, a, b] of [
  [-2, 4, -4, 0],
  [-1, 2, 0, 3],
  [1, -3, 2, 4],
  [2, 1, 0, 3],
  [3, 0, 1, 5],
  [0, -2, -3, 2],
  [-3, 1, -1, 2],
  [4, -5, 2, 6],
  [2, 3, 2, 5],
  [-2, 0, -5, -2],
  [1, 4, -2, 0],
  [0, 1, 1, 4],
  [3, 2, 0, 2],
  [-1, -1, -3, 0],
  [2, -4, 2, 6],
]) {
  const summary = quadraticIntervalSummary(h, k, a, b);
  const other = summary.max;
  mediumChoice.push(
    choiceDraft(
      'quadratic-comprehensive',
      'medium',
      `当 $${a}\\\\le x\\\\le${b}$ 时，二次函数 $y=${quadraticFromVertex(h, k)}$ 的最小值是（　　）`,
      `$${summary.min}$`,
      numericWrongs(summary.min, [k, other, summary.min + 2]),
      `$y=${quadraticFromVertex(h, k)}=(x${h === 0 ? '' : h > 0 ? `-${h}` : `+${-h}`})^2${k >= 0 ? `+${k}` : `${k}`}$，对称轴为 $x=${h}$。在区间 $[${a},${b}]$ 上考虑对称轴是否在区间内，比较端点与顶点处的函数值，可得最小值为 $${summary.min}$。`,
      '先看对称轴是否落在给定区间内，再比较顶点与端点函数值。',
      '不判断对称轴位置，直接把顶点纵坐标当作区间最小值。',
      mediumChoice.length,
    ),
  );
}

for (const h of [1, 2, 3, 4]) {
  const h2 = h * h;
  const poly = polyQuadratic(1, -2 * h, 0);
  const types: Array<'two' | 'one' | 'none'> = ['two', 'one', 'none'];
  for (const kind of types) {
    const correct =
      kind === 'two' ? `$m<${h2}$` : kind === 'one' ? `$m=${h2}$` : `$m>${h2}$`;
    const wrongs =
      kind === 'two'
        ? [`$m>${h2}$`, `$m\\\\le${h2}$`, `$m=${h2}$`]
        : kind === 'one'
          ? [`$m<${h2}$`, `$m>${h2}$`, `$m\\\\ge${h2}$`]
          : [`$m<${h2}$`, `$m=${h2}$`, `$m\\\\le${h2}$`];
    const condition =
      kind === 'two' ? '有两个公共点' : kind === 'one' ? '只有一个公共点' : '没有公共点';
    const discriminant =
      kind === 'two'
        ? '判别式大于 $0$'
        : kind === 'one'
          ? '判别式等于 $0$'
          : '判别式小于 $0$';
    mediumChoice.push(
      choiceDraft(
        'quadratic-comprehensive',
        'medium',
        `若二次函数 $y=${poly}+m$ 的图象与 $x$ 轴${condition}，则 $m$ 的取值范围是（　　）`,
        correct,
        wrongs,
        `令 $y=0$，得 ${poly}+m=0$。该方程${condition}等价于${discriminant}：$\\\\Delta=(-${2 * h})^2-4m=4(${h2}-m)$。由此解得 ${
          kind === 'two' ? `m<${h2}$` : kind === 'one' ? `m=${h2}$` : `m>${h2}$`
        }。`,
        '二次函数图象与 $x$ 轴公共点的个数由判别式符号决定。',
        '把判别式大于 $0$、等于 $0$、小于 $0$ 对应的公共点个数记混。',
        mediumChoice.length,
      ),
    );
  }
}

for (const [a, b, distance] of [
  [3, 8, 10],
  [4, 6, 10],
  [5, 24, 26],
  [6, 16, 20],
  [6, 5, 13],
  [8, 12, 20],
  [10, 21, 29],
  [12, 7, 25],
  [12, 10, 26],
  [15, 16, 34],
  [20, 9, 41],
  [7, 48, 50],
]) {
  mediumChoice.push(
    choiceDraft(
      'geometry-new-definition',
      'medium',
      `已知点 $A(0,${a})$，$B(${b},0)$，点 $P$ 是 $x$ 轴上的动点，则 $PA+PB$ 的最小值为（　　）`,
      `$${distance}$`,
      numericWrongs(distance, [a + b, Math.abs(b - a), distance - 2]),
      `作点 $A$ 关于 $x$ 轴的对称点 $A'(0,-${a})$，则 $PA=PA'$，所以 $PA+PB=PA'+PB$。当 $A',P,B$ 三点共线时取得最小值，最小值为 $A'B=\\\\sqrt{${b}^2+(${a}+${a})^2}=\\\\sqrt{${b * b + 4 * a * a}}=${distance}$。`,
      '作 $A$ 关于 $x$ 轴的对称点，把折线转化为两点间的线段。',
      '只把 $A$ 关于 $x$ 轴对称而忘记纵坐标相加，或误以为最小值是 $AB$ 本身。',
      mediumChoice.length,
    ),
  );
}

const mediumFill: Draft[] = [];

for (const [h, k, a, b, askMax] of [
  [1, 2, -2, 3, false],
  [-1, -2, 0, 4, false],
  [2, 1, 1, 5, true],
  [-2, 3, -5, 0, true],
  [0, -1, -3, 2, false],
  [3, -4, 1, 2, true],
  [-3, 0, -1, 4, false],
  [2, 5, 2, 6, true],
] as Array<[number, number, number, number, boolean]>) {
  const summary = quadraticIntervalSummary(h, k, a, b);
  const value = askMax ? summary.max : summary.min;
  mediumFill.push(
    fillDraft(
      'quadratic-comprehensive',
      'medium',
      `当 $${a}\\\\le x\\\\le${b}$ 时，二次函数 $y=${quadraticFromVertex(h, k)}$ 的${askMax ? '最大值' : '最小值'}为 ______。`,
      `$${value}$`,
      [String(value)],
      `二次函数对称轴为 $x=${h}$。结合开口方向和区间 $[${a},${b}]$ 与对称轴的位置关系，比较端点及顶点处的函数值，可得${askMax ? '最大值' : '最小值'}为 $${value}$。`,
      '先找对称轴，再根据区间与对称轴的位置关系比较函数值。',
      '没有判断对称轴是否在区间内，或直接代入了错误的端点。',
    ),
  );
}

for (const [a, yB, b, hypotenuse] of [
  [2, 4, 8, 10],
  [3, 5, 6, 10],
  [4, 6, 24, 26],
  [5, 7, 16, 20],
  [4, 8, 5, 13],
  [7, 9, 12, 20],
  [9, 11, 21, 29],
  [10, 14, 7, 25],
]) {
  mediumFill.push(
    fillDraft(
      'geometry-new-definition',
      'medium',
      `已知点 $A(0,${a})$，$B(${b},${yB})$，点 $P$ 在 $x$ 轴上运动，则 $PA+PB$ 的最小值为 ______。`,
      `$${hypotenuse}$`,
      [String(hypotenuse)],
      `作 $A$ 关于 $x$ 轴的对称点 $A'(0,-${a})$，则 $PA+PB=PA'+PB\\\\ge A'B$。当 $A',P,B$ 三点共线时取等号，最小值为 $\\\\sqrt{${b}^2+(${a}+${yB})^2}=${hypotenuse}$。`,
      `利用轴对称把 $PA$ 转化为 $PA'$，再用两点之间线段最短。`,
      '忘记把 $A$ 的纵坐标变为相反数，或只计算了 $AB$ 的长。',
    ),
  );
}

for (const [h, value] of [
  [2, 0],
  [3, 9],
  [4, 16],
  [5, 25],
]) {
  mediumFill.push(
    fillDraft(
      'quadratic-comprehensive',
      'medium',
      `若抛物线 $y=${polyQuadratic(1, -2 * h, 0)}+m$ 的顶点在 $x$ 轴上，则 $m=$ ______。`,
      `$${value}$`,
      [String(value)],
      `抛物线 $y=(x-${h})^2${value === 0 ? '' : `-${value}`}+m$ 的顶点纵坐标为 $m-${value}$。顶点在 $x$ 轴上，所以 $m-${value}=0$，解得 $m=${value}$。`,
      '顶点在 $x$ 轴上等价于顶点纵坐标为 $0$。',
      '把顶点纵坐标写成 $m+${value}$，导致符号出错。',
    ),
  );
}

for (const [h, minValue] of [
  [1, -2],
  [2, 1],
  [3, -5],
  [4, 3],
]) {
  const value = h * h + minValue;
  mediumFill.push(
    fillDraft(
      'quadratic-comprehensive',
      'medium',
      `若二次函数 $y=${polyQuadratic(1, -2 * h, 0)}+m$ 的最小值为 $${minValue}$，则 $m=$ ______。`,
      `$${value}$`,
      [String(value)],
      `配方得 $y=(x-${h})^2-${h * h}+m$，所以最小值为 $m-${h * h}$。由 $m-${h * h}=${minValue}$，解得 $m=${value}$。`,
      '配方得到顶点纵坐标，再令它等于已知最小值。',
      '把最小值的符号代入错误，得到 $m-${h * h}=-${minValue}$ 以外的错误结果。',
    ),
  );
}

const mediumSolve: Draft[] = [];

for (const [h, k, a, b] of [
  [1, 2, -1, 3],
  [-1, -1, -3, 2],
  [2, 0, 0, 4],
  [-2, 3, -4, 0],
  [0, 1, -2, 2],
  [3, -2, 1, 5],
  [-3, 0, -5, -1],
  [2, 4, -1, 1],
]) {
  const summary = quadraticIntervalSummary(h, k, a, b);
  mediumSolve.push(
    solveDraft(
      'quadratic-comprehensive',
      'medium',
      `求二次函数 $y=${quadraticFromVertex(h, k)}$ 在 $${a}\\\\le x\\\\le${b}$ 上的最大值和最小值。`,
      `最大值为 $${summary.max}$，最小值为 $${summary.min}$`,
      `$y=${quadraticFromVertex(h, k)}=(x${h === 0 ? '' : h > 0 ? `-${h}` : `+${-h}`})^2${k >= 0 ? `+${k}` : `${k}`}$，对称轴为 $x=${h}$，开口向上。${
        summary.vertexInside
          ? `对称轴在区间 $[${a},${b}]$ 内，所以最小值为顶点纵坐标 $${k}$；再比较区间两端点的函数值，最大值为 $${summary.max}$。`
          : `对称轴不在区间 $[${a},${b}]$ 内，函数在该区间上单调，直接比较两个端点的函数值，得最大值 $${summary.max}$、最小值 $${summary.min}$。`
      }`,
      '结合开口方向、对称轴与区间的位置关系求最值。',
      [
        '配方并写出对称轴与开口方向',
        '判断对称轴是否在给定区间内',
        '比较顶点和端点的函数值',
        `写出最大值 $${summary.max}$ 与最小值 $${summary.min}$`,
      ],
      '不判断对称轴位置，直接把顶点纵坐标当作整个区间上的最值。',
    ),
  );
}

for (const [a, yB, b, hypotenuse] of [
  [1, 5, 8, 10],
  [2, 6, 6, 10],
  [3, 7, 24, 26],
  [4, 8, 16, 20],
  [5, 7, 5, 13],
  [6, 10, 12, 20],
  [8, 12, 21, 29],
  [9, 15, 7, 25],
]) {
  mediumSolve.push(
    solveDraft(
      'geometry-new-definition',
      'medium',
      `已知点 $A(0,${a})$，$B(${b},${yB})$，点 $P$ 是 $x$ 轴上的动点，求 $PA+PB$ 的最小值。`,
      `$${hypotenuse}$`,
      `作点 $A$ 关于 $x$ 轴的对称点 $A'(0,-${a})$。因为 $PA=PA'$，所以 $PA+PB=PA'+PB$。当 $A',P,B$ 三点共线时，$PA'+PB$ 取得最小值，最小值为线段 $A'B$ 的长：$\\\\sqrt{${b}^2+(${a}+${yB})^2}=\\\\sqrt{${b * b + (a + yB) * (a + yB)}}=${hypotenuse}$。`,
      '利用关于 $x$ 轴的对称点，把折线路径转化为直线段。',
      [
        "作出 $A$ 关于 $x$ 轴的对称点 $A'$",
        "说明 $PA=PA'$，把 $PA+PB$ 转化为 $PA'+PB$",
        '指出三点共线时取得最小值',
        `计算 $A\\'B=${hypotenuse}$`,
      ],
      '对称点坐标写错，或者认为最小值是 $A$ 与 $B$ 两点间的距离。',
    ),
  );
}

for (const [h, p] of [
  [1, 2],
  [1, 3],
  [-1, 2],
  [2, 1],
  [2, 4],
  [-2, 3],
  [3, 2],
]) {
  const b = -2 * h;
  const c = h * h - p * p;
  mediumSolve.push(
    solveDraft(
      'quadratic-comprehensive',
      'medium',
      `已知抛物线 $y=x^2+bx+c$ 的顶点为 $(${h},${-p * p})$，求 $b,c$ 的值及抛物线与 $x$ 轴的交点坐标。`,
      `$b=${b}$，$c=${c}$；交点坐标为 $(${h - p},0)$、$(${h + p},0)$`,
      `抛物线顶点式为 $y=(x-${h})^2-${p * p}=x^2${b >= 0 ? '+' : ''}${b === 0 ? '' : b}x${c >= 0 ? '+' : ''}${c === 0 ? '' : c}$，所以 $b=${b}$，$c=${c}$。令 $y=0$，得 $(x-${h})^2=${p * p}$，所以 $x=${h - p}$ 或 $x=${h + p}$，交点坐标为 $(${h - p},0)$、$(${h + p},0)$。`,
      '由顶点坐标写出顶点式，展开后比较系数；再令 $y=0$ 求交点。',
      [
        '写出顶点式并展开',
        `求出 $b=${b}$、$c=${c}$`,
        '令 $y=0$ 解方程',
        `写出两个交点坐标 $(${h - p},0)$、$(${h + p},0)$`,
      ],
      '展开顶点式时一次项系数符号出错，或解方程时开平方漏掉负根。',
    ),
  );
}

const hardChoice: Draft[] = [];

for (const [h, p] of [
  [1, 2],
  [-1, 3],
  [2, 1],
  [-2, 4],
  [3, 2],
  [0, 3],
  [4, 1],
  [-3, 2],
  [1, 4],
  [2, 2],
]) {
  const c = h * h - p * p;
  hardChoice.push(
    choiceDraft(
      'quadratic-comprehensive',
      'hard',
      `若抛物线 $y=${polyQuadratic(1, -2 * h, 0)}+c$ 与 $x$ 轴两个交点间的距离为 $${2 * p}$，则 $c=$（　　）`,
      `$${c}$`,
      numericWrongs(c, [h * h + p * p, -2 * h, h * h]),
      `令 $y=0$，得 $(x-${h})^2=${p * p}$，所以两个交点的横坐标分别为 $${h - p}$ 和 $${h + p}$，距离为 $${2 * p}$。此时 $c=${h * h}-${p * p}=${c}$。`,
      '由对称轴和交点间距离确定两根，再写出二次方程并比较常数项。',
      '把交点间距离当成 $p$，或者把 $c$ 与顶点纵坐标 $-p^2$ 混淆。',
      hardChoice.length,
    ),
  );
}

for (const [a, yB, b, distance] of [
  [1, 5, 8, 10],
  [2, 6, 6, 10],
  [3, 7, 24, 26],
  [4, 8, 16, 20],
  [5, 7, 5, 13],
  [6, 10, 12, 20],
  [8, 12, 21, 29],
  [9, 15, 7, 25],
  [10, 11, 20, 29],
]) {
  hardChoice.push(
    choiceDraft(
      'geometry-new-definition',
      'hard',
      `已知点 $A(0,${a})$、$B(${b},${yB})$ 在 $x$ 轴同侧，点 $P$ 在 $x$ 轴上，则 $PA+PB$ 的最小值是（　　）`,
      `$${distance}$`,
      numericWrongs(distance, [a + yB, b, distance - 1]),
      `作 $A$ 关于 $x$ 轴的对称点 $A'(0,-${a})$，则 $PA=PA'$，所以 $PA+PB=PA'+PB$。当 $A',P,B$ 共线时取得最小值 $A'B$。由两点间距离公式，$A'B=\\\\sqrt{${b}^2+(${a}+${yB})^2}=${distance}$。`,
      '利用轴对称将同侧两点转化为异侧两点，再用两点之间线段最短。',
      '没有作对称点，直接把 $PA+PB$ 当成 $AB$ 的长。',
      hardChoice.length,
    ),
  );
}

for (const [h, a, b, target] of [
  [1, 0, 3, 2],
  [2, 0, 3, 1],
  [-1, 0, 2, -3],
  [1, -2, 0, 4],
  [3, 0, 5, 1],
  [-2, -3, 0, 0],
  [0, -1, 2, 3],
  [4, 1, 3, 5],
  [2, -2, 4, -4],
  [-3, -4, -1, 2],
]) {
  const offset = minQuadraticOnInterval(h, a, b).value;
  const m = target - offset;
  hardChoice.push(
    choiceDraft(
      'quadratic-comprehensive',
      'hard',
      `若二次函数 $y=${polyQuadratic(1, -2 * h, 0)}+m$ 在 $${a}\\\\le x\\\\le${b}$ 上的最小值为 $${target}$，则 $m=$（　　）`,
      `$${m}$`,
      numericWrongs(m, [target, m + h * h, target + 2]),
      `函数 $y=x^2-2h x+m$ 的对称轴为 $x=h$。在区间 $[${a},${b}]$ 上求出 $x^2-2h x$ 的最小值为 $${offset}$，所以函数最小值为 $m${offset >= 0 ? '+' : ''}${offset}$。由 $m${offset >= 0 ? '+' : ''}${offset}=${target}$，解得 $m=${m}$。`,
      '先求不含常数项的部分在区间上的最小值，再与 $m$ 相加。',
      '把区间最小值直接当成 $m$，或者忽略对称轴是否落在区间内。',
      hardChoice.length,
    ),
  );
}

const hardFill: Draft[] = [];

for (const [a, yB, b, hypotenuse] of [
  [2, 10, 16, 20],
  [1, 4, 12, 13],
  [2, 5, 24, 25],
]) {
  hardFill.push(
    fillDraft(
      'geometry-new-definition',
      'hard',
      `点 $A(0,${a})$ 和点 $B(${b},${yB})$ 均在 $x$ 轴上方，点 $P$ 在 $x$ 轴上，则 $PA+PB$ 的最小值为 ______。`,
      `$${hypotenuse}$`,
      [String(hypotenuse)],
      `作 $A$ 关于 $x$ 轴的对称点 $A'(0,-${a})$，则 $PA+PB=PA'+PB$。当 $A',P,B$ 三点共线时取最小值，最小值为 $\\\\sqrt{${b}^2+(${a}+${yB})^2}=${hypotenuse}$。`,
      '把同侧两点通过轴对称变成异侧两点，再用两点之间线段最短。',
      '没有作对称点，误把最小值写成 $AB$ 的长。',
    ),
  );
}

for (const [h, value] of [
  [6, 36],
  [-4, 16],
]) {
  hardFill.push(
    fillDraft(
      'quadratic-comprehensive',
      'hard',
      `若抛物线 $y=${polyQuadratic(1, -2 * h, 0)}+m$ 的顶点在 $x$ 轴上，则 $m=$ ______。`,
      `$${value}$`,
      [String(value)],
      `配方得 $y=(x-${h})^2-${h * h}+m$，其顶点纵坐标为 $m-${h * h}$。由顶点在 $x$ 轴上得 $m-${h * h}=0$，所以 $m=${value}$。`,
      '顶点在 $x$ 轴上，顶点纵坐标等于 $0$。',
      '把顶点纵坐标写成 $m+${h * h}$，导致结果符号错误。',
    ),
  );
}

for (const [poly, px, py, substituted, value] of [
  ['x^2-4x', 1, 3, '1-4', 6],
  ['x^2+6x', -2, 5, '4-12', 13],
] as Array<[string, number, number, string, number]>) {
  hardFill.push(
    fillDraft(
      'quadratic-comprehensive',
      'hard',
      `若抛物线 $y=${poly}+m$ 经过点 $(${px},${py})$，则 $m=$ ______。`,
      `$${value}$`,
      [String(value)],
      `把点 $(${px},${py})$ 代入解析式，得 $${py}=${substituted}+m$，解得 $m=${value}$。`,
      '把已知点的坐标代入解析式，解关于 $m$ 的一元一次方程。',
      '代入点时横、纵坐标位置放反，或者符号计算错误。',
    ),
  );
}

const hardSolve: Draft[] = [];

for (const [h, a, b, target] of [
  [1, 0, 2, 3],
  [2, -1, 3, 1],
  [-1, 0, 3, -2],
  [3, 0, 4, 2],
  [0, -2, 1, -1],
]) {
  const offset = minQuadraticOnInterval(h, a, b).value;
  const maxOffset = maxQuadraticOnInterval(h, a, b);
  const m = target - offset;
  hardSolve.push(
    solveDraft(
      'quadratic-comprehensive',
      'hard',
      `已知二次函数 $y=${polyQuadratic(1, -2 * h, 0)}+m$ 在 $${a}\\\\le x\\\\le${b}$ 上的最小值为 $${target}$，求 $m$ 的值及该函数在区间上的最大值。`,
      `$m=${m}$，最大值为 $${m + maxOffset}$`,
      `函数 $y=x^2-2h x+m$ 的对称轴为 $x=h$。当 $${a}\\\\le x\\\\le${b}$ 时，$x^2-2h x$ 的最小值为 $${offset}$，最大值为 $${maxOffset}$。因此 $y$ 的最小值为 $m${offset >= 0 ? '+' : ''}${offset}$，最大值为 $m${maxOffset >= 0 ? '+' : ''}${maxOffset}$。由最小值为 $${target}$ 得 $m=${m}$，所以最大值为 $${m + maxOffset}$。`,
      '先求二次函数在区间上的最值规律，再根据已知最小值反求参数 $m$。',
      [
        '配方并确定对称轴',
        '讨论对称轴与区间 $[a,b]$ 的位置关系',
        '由最小值列方程求 $m$',
        '再求区间上的最大值',
      ],
      '没有判断对称轴是否在区间内，或把最大值、最小值对应的端点弄反。',
    ),
  );
}

for (const [a, yB, b, hypotenuse] of [
  [3, 9, 20, 29],
  [4, 8, 15, 25],
  [5, 11, 24, 34],
  [6, 7, 8, 15],
]) {
  hardSolve.push(
    solveDraft(
      'geometry-new-definition',
      'hard',
      `已知点 $A(0,${a})$、$B(${b},${yB})$ 在 $x$ 轴同侧，点 $P$ 在 $x$ 轴上运动，求 $PA+PB$ 的最小值。`,
      `$${hypotenuse}$`,
      `作点 $A$ 关于 $x$ 轴的对称点 $A'(0,-${a})$，连接 $A'B$ 交 $x$ 轴于点 $P$。因为 $PA=PA'$，所以 $PA+PB=PA'+PB\\\\ge A'B$，当且仅当 $A',P,B$ 三点共线时取等号。由两点间距离公式，$A'B=\\\\sqrt{${b}^2+(${a}+${yB})^2}=${hypotenuse}$。`,
      '找对称点把同侧两点问题转化为异侧两点之间线段最短。',
      [
        "作 $A$ 关于 $x$ 轴的对称点 $A'$",
        "说明 $PA=PA'$，将折线转化到 $x$ 轴同侧",
        "当 $A',P,B$ 共线时取最小值",
        `计算 $A\\'B=${hypotenuse}$`,
      ],
      '把 $A$ 的对称点纵坐标写错，或没有说明三点共线取最值。',
    ),
  );
}

for (const [r1, r2] of [
  [-1, 3],
  [2, 5],
  [-3, 1],
  [-2, 4],
]) {
  const b = -(r1 + r2);
  const c = r1 * r2;
  const area = (Math.abs(r1 - r2) * Math.abs(c)) / 2;
  hardSolve.push(
    solveDraft(
      'quadratic-comprehensive',
      'hard',
      `已知抛物线 $y=${polyQuadratic(1, b, c)}$ 与 $x$ 轴交于 $A,B$ 两点，与 $y$ 轴交于点 $C$，求 $\\\\triangle ABC$ 的面积。`,
      `$${area}$`,
      `令 $y=0$，得 ${polyQuadratic(1, b, c)}=0$，解得 $x=${r1}$ 或 $x=${r2}$，所以 $A,B$ 两点的横坐标分别为 $${r1}$、$${r2}$，$AB=${Math.abs(r1 - r2)}$。令 $x=0$，得 $y=${c}$，所以 $OC=${Math.abs(c)}$。于是 $S_{\\\\triangle ABC}=\\\\frac12\\\\times AB\\\\times OC=\\\\frac12\\\\times${Math.abs(r1 - r2)}\\\\times${Math.abs(c)}=${area}$。`,
      '先求抛物线与两坐标轴的交点，确定三角形的底和高。',
      [
        '令 $y=0$ 求 $A,B$ 的横坐标',
        '令 $x=0$ 求 $C$ 的纵坐标',
        '求出底 $AB$ 与高 $OC$',
        `代入面积公式得 $${area}$`,
      ],
      '把交点坐标的符号直接当成距离，或面积公式忘记除以 $2$。',
    ),
  );
}

export function buildComprehensiveBank(): Draft[] {
  return [
    ...pack('comprehensive/basic/choice', basicChoice, 23),
    ...pack('comprehensive/basic/fill', basicFill, 11),
    ...pack('comprehensive/basic/solve', basicSolve, 17),
    ...pack('comprehensive/medium/choice', mediumChoice, 39),
    ...pack('comprehensive/medium/fill', mediumFill, 24),
    ...pack('comprehensive/medium/solve', mediumSolve, 23),
    ...pack('comprehensive/hard/choice', hardChoice, 29),
    ...pack('comprehensive/hard/fill', hardFill, 7),
    ...pack('comprehensive/hard/solve', hardSolve, 13),
  ];
}

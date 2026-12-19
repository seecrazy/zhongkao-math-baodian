import {
  choiceDraft,
  fillDraft,
  frac,
  gcd,
  pack,
  solveDraft,
  type Draft,
} from './helpers';

function plainFraction(numerator: number, denominator: number): string {
  const g = gcd(numerator, denominator);
  return `${numerator / g}/${denominator / g}`;
}

function linearEquation(a: number, b: number, x: number): string {
  const c = a * x + b;
  return `$${a}x${b >= 0 ? '+' : ''}${b}=${c}$`;
}

/* ------------------------------------------------------------------ */
/* 02 方程与不等式                                                     */
/* ------------------------------------------------------------------ */

const basicChoice: Draft[] = [];

for (const [r1, r2] of [
  [1, 2],
  [1, 4],
  [1, 5],
  [2, 4],
  [2, 5],
  [2, 6],
  [3, 5],
  [3, 6],
  [4, 5],
  [4, 6],
]) {
  const sum = r1 + r2;
  const product = r1 * r2;
  basicChoice.push(
    choiceDraft(
      'quadratic-equations',
      'basic',
      `方程 $x^2-${sum}x+${product}=0$ 的解是（　　）`,
      `$${r1}$ 或 $${r2}$`,
      [`$${-r1}$ 或 $${-r2}$`, `$${r1}$ 或 $${-r2}$`, `$${-r1}$ 或 $${r2}$`],
      `因式分解得 $(x-${r1})(x-${r2})=0$，所以 $x=${r1}$ 或 $x=${r2}$。`,
      `找两个数，积为 $${product}$，和为 $${sum}$。`,
      '把两个根的符号同时写反，或选错因数组合。',
      basicChoice.length,
    ),
  );
}

for (const [a, b, x] of [
  [3, 1, 2],
  [4, -2, 3],
  [2, 5, 4],
  [5, -1, 2],
  [3, 4, 5],
  [4, 1, -2],
  [2, -3, 6],
  [5, 2, 3],
]) {
  basicChoice.push(
    choiceDraft(
      'quadratic-equations',
      'basic',
      `解方程：${linearEquation(a, b, x)}，则 $x=$（　　）`,
      `$${x}$`,
      [`$${-x}$`, `$${x + 1}$`, `$${x - 1}$`],
      `移项得 $${a}x=${a * x}$，两边同时除以 $${a}$，得 $x=${x}$。`,
      '先移项，再把系数化为 $1$。',
      '移项时忘记变号。',
      basicChoice.length,
    ),
  );
}

for (const [x, y] of [
  [4, 1],
  [5, 2],
  [6, 1],
  [4, 2],
  [5, 3],
  [6, 2],
  [7, 1],
]) {
  const sum = x + y;
  const diff = x - y;
  basicChoice.push(
    choiceDraft(
      'quadratic-equations',
      'basic',
      `方程组 $\\begin{cases}x+y=${sum}\\\\x-y=${diff}\\end{cases}$ 的解是（　　）`,
      `$x=${x},\\ y=${y}$`,
      [
        `$x=${y},\\ y=${x}$`,
        `$x=${-x},\\ y=${-y}$`,
        `$x=${x + 1},\\ y=${y - 1}$`,
      ],
      `两式相加得 $2x=${2 * x}$，所以 $x=${x}$；代入 $x+y=${sum}$ 得 $y=${y}$。`,
      '系数相同或相反时，优先考虑加减消元。',
      '把 $x,y$ 的值对调或整体写反。',
      basicChoice.length,
    ),
  );
}

const basicFill: Draft[] = [];

for (const [a, b, x] of [
  [3, 1, 2],
  [4, -1, 3],
  [2, 5, 4],
  [5, 2, -1],
  [3, -4, 5],
  [4, 3, 2],
  [2, -1, 6],
  [5, 1, 3],
]) {
  basicFill.push(
    fillDraft(
      'quadratic-equations',
      'basic',
      `解方程：${linearEquation(a, b, x)}，则 $x=$ ______。`,
      `$${x}$`,
      [String(x), `x=${x}`],
      `移项得 $${a}x=${a * x}$，所以 $x=${x}$。`,
      '先移项，再把系数化为 $1$。',
      '移项时忘记变号。',
    ),
  );
}

for (const r of [1, 2, -2, 3, -3, 6]) {
  const m = (6 - r * r) / r;
  const mText = m === 1 ? '+x' : m === -1 ? '-x' : `${m >= 0 ? '+' : ''}${m}x`;
  basicFill.push(
    fillDraft(
      'quadratic-equations',
      'basic',
      `若 $x=${r}$ 是方程 $x^2${mText}-6=0$ 的一个根，则 $m=$ ______。`,
      `$${m}$`,
      [String(m)],
      `把 $x=${r}$ 代入得 $${r * r}${m >= 0 ? '+' : ''}${m}\\times${r}-6=0$，解得 $m=${m}$。`,
      '把已知根代入方程，再解关于 $m$ 的一元一次方程。',
      '代入负数根时忘记加括号。',
    ),
  );
}

const basicSolve: Draft[] = [];

for (const [x, y] of [
  [1, 2],
  [2, 1],
  [2, 3],
  [3, 1],
  [3, 2],
  [3, 4],
  [4, 1],
  [4, 2],
  [4, 3],
  [5, 1],
  [5, 2],
  [1, 4],
]) {
  basicSolve.push(
    solveDraft(
      'quadratic-equations',
      'basic',
      `解方程组：$\\begin{cases}x+y=${x + y}\\\\2x+y=${2 * x + y}\\end{cases}$`,
      `$x=${x},\\ y=${y}$`,
      `用第二个方程减去第一个方程，得 $x=${x}$。代入 $x+y=${x + y}$，得 $y=${y}$。`,
      '两个方程中 $y$ 的系数相同，直接相减消去 $y$。',
      [
        '两式相减消去 $y$',
        `求得 $x=${x}$`,
        `代回求得 $y=${y}$`,
        '写出方程组的解',
      ],
      '相减时符号出错。',
    ),
  );
}

for (const [r1, r2] of [
  [1, 6],
  [2, 7],
  [3, 7],
  [2, 8],
  [4, 6],
  [5, 6],
]) {
  const sum = r1 + r2;
  const product = r1 * r2;
  basicSolve.push(
    solveDraft(
      'quadratic-equations',
      'basic',
      `解方程：$x^2-${sum}x+${product}=0$。`,
      `$x_1=${r1},\\ x_2=${r2}$`,
      `因式分解得 $(x-${r1})(x-${r2})=0$，所以 $x=${r1}$ 或 $x=${r2}$。`,
      '找两个数，使它们的积为常数项、和为一次项系数的相反数。',
      [
        `因式分解得 $(x-${r1})(x-${r2})=0$`,
        `得到 $x-${r1}=0$ 或 $x-${r2}=0$`,
        `写出 $x_1=${r1}$，$x_2=${r2}$`,
      ],
      '因式分解时符号写反。',
    ),
  );
}

const mediumChoice: Draft[] = [];

for (const [a, b, c] of [
  [1, -3, 2],
  [1, -5, 6],
  [1, -2, -3],
  [1, 3, -10],
  [1, -6, 5],
  [1, 2, -8],
  [1, -6, 9],
  [1, 8, 16],
  [1, -2, 1],
  [1, 10, 25],
  [1, 1, 1],
  [1, -3, 5],
  [1, 2, 5],
  [1, -4, 7],
  [1, 5, 8],
]) {
  const delta = b * b - 4 * a * c;
  const correct =
    delta > 0 ? '两个不相等的实数根' : delta === 0 ? '两个相等的实数根' : '没有实数根';
  const all = ['两个不相等的实数根', '两个相等的实数根', '没有实数根', '无法确定'];
  const wrongs = all.filter((item) => item !== correct);
  const equation = `x^2${b >= 0 ? '+' : ''}${b}x${c >= 0 ? '+' : ''}${c}=0`;
  mediumChoice.push(
    choiceDraft(
      'quadratic-equations',
      'medium',
      `方程 $${equation}$ 的根的情况是（　　）`,
      correct,
      wrongs,
      `判别式 $\\Delta=(${b})^2-4\\times${a}\\times(${c})=${delta}$，所以原方程${correct}。`,
      '先算判别式 $\\Delta=b^2-4ac$，再判断符号。',
      '把 $\\Delta<0$ 误判为两个相等实根。',
      mediumChoice.length,
    ),
  );
}

const vietaChoicePairs: Array<[number, number]> = [
  [1, 2],
  [2, 3],
  [2, 4],
  [3, 4],
  [1, 5],
];

for (const [r1, r2] of vietaChoicePairs) {
  const sum = r1 + r2;
  const product = r1 * r2;
  const equation = `x^2-${sum}x+${product}=0`;
  const baseStem = `已知 $x_1,x_2$ 是方程 $${equation}$ 的两个根，则 `;

  mediumChoice.push(
    choiceDraft(
      'quadratic-equations',
      'medium',
      `${baseStem}$x_1^2+x_2^2$ 的值为（　　）`,
      `$${sum * sum - 2 * product}$`,
      [`$${sum * sum - product}$`, `$${sum * sum + 2 * product}$`, `$${sum * sum - 4 * product}$`],
      `由韦达定理，$x_1+x_2=${sum}$，$x_1x_2=${product}$，所以 $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=${sum * sum - 2 * product}$。`,
      '先用韦达定理写出两根和与积，再整体代入。',
      '忘记减去 $2x_1x_2$。',
      mediumChoice.length,
    ),
  );

  mediumChoice.push(
    choiceDraft(
      'quadratic-equations',
      'medium',
      `${baseStem}$\\frac{1}{x_1}+\\frac{1}{x_2}$ 的值为（　　）`,
      `$${frac(sum, product)}$`,
      [
        `$${frac(sum, product + 1)}$`,
        `$${frac(sum + 1, product)}$`,
        `$${frac(product, sum)}$`,
      ],
      `由韦达定理，$x_1+x_2=${sum}$，$x_1x_2=${product}$，所以 $\\frac{1}{x_1}+\\frac{1}{x_2}=\\frac{x_1+x_2}{x_1x_2}=${frac(sum, product)}$。`,
      '先通分：$\\frac{1}{x_1}+\\frac{1}{x_2}=\\frac{x_1+x_2}{x_1x_2}$。',
      '把两根和与积的位置写反。',
      mediumChoice.length,
    ),
  );

  mediumChoice.push(
    choiceDraft(
      'quadratic-equations',
      'medium',
      `${baseStem}$(x_1-1)(x_2-1)$ 的值为（　　）`,
      `$${product - sum + 1}$`,
      [`$${product - sum - 1}$`, `$${product + sum + 1}$`, `$${product - sum}$`],
      `展开得 $(x_1-1)(x_2-1)=x_1x_2-(x_1+x_2)+1=${product}-${sum}+1=${product - sum + 1}$。`,
      '先展开，再用韦达定理整体代入。',
      '展开时常数项符号出错。',
      mediumChoice.length,
    ),
  );
}

for (const [a, b, k] of [
  [2, 1, 2],
  [3, 2, -1],
  [4, 1, 3],
  [5, 3, 0],
  [2, 5, 4],
  [3, 1, -2],
  [4, 2, 1],
  [5, 1, 5],
  [3, 4, 6],
]) {
  const c = a * k + b;
  mediumChoice.push(
    choiceDraft(
      'fractional-inequalities',
      'medium',
      `解不等式：$${a}x${b >= 0 ? '+' : ''}${b}>${c}$，它的解集是（　　）`,
      `$x>${k}$`,
      [`$x<${k}$`, `$x\\ge${k}$`, `$x\\le${k}$`],
      `移项得 $${a}x>${a * k}$，两边同时除以正数 $${a}$，不等号方向不变，得 $x>${k}$。`,
      '移项后两边同时除以正系数，不等号方向不变。',
      '除以正数时错误改变不等号方向。',
      mediumChoice.length,
    ),
  );
}

for (const [a, b, k] of [
  [2, 1, 2],
  [3, 2, -1],
  [4, 3, 1],
  [2, 5, 3],
]) {
  const c = b - a * k;
  mediumChoice.push(
    choiceDraft(
      'fractional-inequalities',
      'medium',
      `解不等式：$-${a}x${b >= 0 ? '+' : ''}${b}\\le${c}$，它的解集是（　　）`,
      `$x\\ge${k}$`,
      [`$x\\le${k}$`, `$x>${k}$`, `$x<${k}$`],
      `移项得 $-${a}x\\le${c - b}$，即 $-${a}x\\le${-a * k}$；两边同时除以负数 $-${a}$，不等号方向改变，得 $x\\ge${k}$。`,
      '两边同时除以负数时，不等号方向必须改变。',
      '忘记改变不等号方向。',
      mediumChoice.length,
    ),
  );
}

const mediumFill: Draft[] = [];

const vietaFillPairs: Array<[number, number]> = [
  [1, 3],
  [1, 4],
  [2, 3],
  [2, 5],
  [3, 5],
  [1, 6],
  [2, 4],
];

vietaFillPairs.forEach(([r1, r2], index) => {
  const sum = r1 + r2;
  const product = r1 * r2;
  const equation = `x^2-${sum}x+${product}=0`;
  mediumFill.push(
    fillDraft(
      'quadratic-equations',
      'medium',
      `已知 $x_1,x_2$ 是方程 $${equation}$ 的两个根，则 $x_1^2+x_2^2=$ ______。`,
      `$${sum * sum - 2 * product}$`,
      [String(sum * sum - 2 * product)],
      `由韦达定理，$x_1+x_2=${sum}$，$x_1x_2=${product}$，所以 $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=${sum * sum - 2 * product}$。`,
      '两根和与积直接由方程系数读出。',
      '忘记减去 $2x_1x_2$。',
    ),
  );
  if (index % 2 === 0) {
    mediumFill.push(
      fillDraft(
        'quadratic-equations',
        'medium',
        `已知 $x_1,x_2$ 是方程 $${equation}$ 的两个根，则 $\\frac{1}{x_1}+\\frac{1}{x_2}=$ ______。`,
        `$${frac(sum, product)}$`,
        [plainFraction(sum, product), `\\frac{${sum}}{${product}}`],
        `由韦达定理，$x_1+x_2=${sum}$，$x_1x_2=${product}$，所以 $\\frac{1}{x_1}+\\frac{1}{x_2}=\\frac{x_1+x_2}{x_1x_2}=${frac(sum, product)}$。`,
        '先通分，再把两根和与积整体代入。',
        '把分子分母写反。',
      ),
    );
  } else {
    mediumFill.push(
      fillDraft(
        'quadratic-equations',
        'medium',
        `已知 $x_1,x_2$ 是方程 $${equation}$ 的两个根，则 $(x_1-1)(x_2-1)=$ ______。`,
        `$${product - sum + 1}$`,
        [String(product - sum + 1)],
        `展开得 $(x_1-1)(x_2-1)=x_1x_2-(x_1+x_2)+1=${product - sum + 1}$。`,
        '先展开，再用两根和与积代入。',
        '展开时把减号写成加号。',
      ),
    );
  }
});

for (const b of [8, 10, 12, 14, -4, -6, -8, -10]) {
  const bound = (b * b) / 4;
  mediumFill.push(
    fillDraft(
      'quadratic-equations',
      'medium',
      `若关于 $x$ 的方程 $x^2${b >= 0 ? '+' : ''}${b}x+m=0$ 有两个不相等的实数根，则 $m$ 的取值范围是 ______。`,
      `$m<${bound}$`,
      [`m<${bound}`],
      `方程有两个不相等的实数根，所以 $\\Delta=${b}^2-4m>0$，解得 $m<${bound}$。`,
      '两个不相等的实数根对应判别式大于 $0$。',
      '把 $\\Delta>0$ 写成 $\\Delta\\ge0$，或漏掉除以 $4$。',
    ),
  );
}

const mediumSolve: Draft[] = [];

for (const [p, q, x] of [
  [1, 1, 5],
  [1, 2, 5],
  [1, 3, 6],
  [1, 1, 6],
  [1, 2, 7],
  [2, 1, 5],
  [2, 2, 6],
  [2, 3, 7],
  [2, 1, 6],
  [3, 1, 6],
  [3, 2, 7],
  [3, 1, 7],
  [4, 1, 7],
  [4, 2, 6],
  [4, 1, 6],
  [2, 2, 5],
  [3, 2, 5],
]) {
  const a = x - p;
  const b = x + q;
  mediumSolve.push(
    solveDraft(
      'fractional-inequalities',
      'medium',
      `解分式方程：$\\frac{${a}}{x-${p}}=\\frac{${b}}{x+${q}}$。`,
      `$x=${x}$`,
      `去分母得 $${a}(x+${q})=${b}(x-${p})$，展开整理得 $(${b - a})x=${(b - a) * x}$，解得 $x=${x}$。检验：$x-${p}=${x - p}\\ne0$，$x+${q}=${x + q}\\ne0$，所以原方程的解为 $x=${x}$。`,
      '去分母后解整式方程，最后一定要检验最简公分母是否为零。',
      [
        '确定最简公分母 $(x-' + p + ')(x+' + q + ')$',
        '去分母得到整式方程',
        `解得 $x=${x}$`,
        `检验 $x\\ne${p}$ 且 $x\\ne${-q}$，结论成立`,
      ],
      '忘记检验，或去分母时漏乘某一项。',
    ),
  );
}

for (const [lower, upper] of [
  [1, 3],
  [0, 2],
  [-1, 1],
  [-2, 0],
  [2, 4],
  [1, 4],
  [-1, 2],
  [-2, 1],
]) {
  const left = 2 * lower - 1;
  const right = 2 * upper + 1;
  const solutions: number[] = [];
  for (let value = lower; value <= upper; value += 1) solutions.push(value);
  const list = solutions.join(',');
  mediumSolve.push(
    solveDraft(
      'fractional-inequalities',
      'medium',
      `解不等式组：$\\begin{cases}2x-${left}>0\\\\2x-${right}\\le0\\end{cases}$，并写出它的整数解。`,
      `$${frac(left, 2)}<x\\le${frac(right, 2)}$，整数解为 $${list}$`,
      `由第一个不等式得 $x>${frac(left, 2)}$，由第二个不等式得 $x\\le${frac(right, 2)}$，所以解集为 $${frac(left, 2)}<x\\le${frac(right, 2)}$。其中的整数解为 $${list}$。`,
      '分别解两个不等式，再取公共部分，最后在解集内找整数。',
      [
        `解第一个不等式得 $x>${frac(left, 2)}$`,
        `解第二个不等式得 $x\\le${frac(right, 2)}$`,
        '取公共部分得到解集',
        `写出整数解 $${list}$`,
      ],
      '端点是否取到判断错误，或漏掉端点整数。',
    ),
  );
}

const hardChoice: Draft[] = [];

for (const b of [4, 8, 10, 12, -6, -8, -10, 14, -12, 16]) {
  const m = (b * b) / 4;
  hardChoice.push(
    choiceDraft(
      'quadratic-equations',
      'hard',
      `若关于 $x$ 的方程 $x^2${b >= 0 ? '+' : ''}${b}x+m=0$ 有两个相等的实数根，则 $m$ 的值为（　　）`,
      `$${m}$`,
      [`$${2 * m}$`, `$${4 * m}$`, `$${-m}$`],
      `由 $\\Delta=${b}^2-4m=0$，得 $4m=${b * b}$，所以 $m=${m}$。`,
      '两个相等实根对应判别式 $\\Delta=0$。',
      '把判别式写成 $b^2-4m$ 后漏掉 $a=1$ 或算错平方。',
      hardChoice.length,
    ),
  );
}

for (const b of [8, 10, 12, -4, -6, -8, 4, -10]) {
  const bound = (b * b) / 4;
  hardChoice.push(
    choiceDraft(
      'quadratic-equations',
      'hard',
      `若关于 $x$ 的方程 $x^2${b >= 0 ? '+' : ''}${b}x+m=0$ 有两个不相等的实数根，则 $m$ 的取值范围是（　　）`,
      `$m<${bound}$`,
      [`$m>${bound}$`, `$m\\le${bound}$`, `$m\\ge${bound}$`],
      `由 $\\Delta=${b}^2-4m>0$，得 $4m<${b * b}$，所以 $m<${bound}$。`,
      '两个不相等实根对应 $\\Delta>0$。',
      '把大于号与小于号方向弄反。',
      hardChoice.length,
    ),
  );
}

for (const a of [2, 3, -1, 4, 5, -2]) {
  const expr = a >= 0 ? `m-${a}` : `m+${-a}`;
  hardChoice.push(
    choiceDraft(
      'fractional-inequalities',
      'hard',
      `若关于 $x$ 的不等式 $(${expr})x>${expr}$ 的解集是 $x<1$，则 $m$ 的取值范围是（　　）`,
      `$m<${a}$`,
      [`$m>${a}$`, `$m\\le${a}$`, `$m\\ge${a}$`],
      `不等式两边同除以 $${expr}$ 后，解集由 $x>1$ 变为 $x<1$，说明 $${expr}<0$，解得 $m<${a}$。`,
      '除以一个负数时不等号方向改变，所以系数必须小于 $0$。',
      '只比较系数与 $0$，却把不等号方向判断反。',
      hardChoice.length,
    ),
  );
}

for (const b of [4, 6, 8, -4]) {
  const bound = (b * b) / 4;
  hardChoice.push(
    choiceDraft(
      'quadratic-equations',
      'hard',
      `若关于 $x$ 的方程 $x^2${b >= 0 ? '+' : ''}${b}x+m=0$ 没有实数根，则 $m$ 的取值范围是（　　）`,
      `$m>${bound}$`,
      [`$m<${bound}$`, `$m\\ge${bound}$`, `$m\\le${bound}$`],
      `方程没有实数根，所以 $\\Delta=${b}^2-4m<0$，解得 $m>${bound}$。`,
      '没有实数根对应判别式小于 $0$。',
      '把 $\\Delta<0$ 解成 $m<\\frac{b^2}{4}$。',
      hardChoice.length,
    ),
  );
}

const hardFill: Draft[] = [];

for (const [lower, upper] of [
  [0, 2],
  [1, 3],
  [-1, 1],
  [-2, 1],
  [2, 4],
  [-3, -1],
  [1, 4],
  [-1, 2],
]) {
  const left = 2 * lower + 1;
  const right = 2 * upper + 1;
  let sum = 0;
  for (let value = lower; value <= upper; value += 1) sum += value;
  hardFill.push(
    fillDraft(
      'fractional-inequalities',
      'hard',
      `不等式 $${left}\\le 2x+1\\le${right}$ 的整数解之和为 ______。`,
      `$${sum}$`,
      [String(sum)],
      `三部分同时减 $1$，得 $${left - 1}\\le2x\\le${right - 1}$；再同时除以 $2$，得 $${lower}\\le x\\le${upper}$。整数解为 $${Array.from({ length: upper - lower + 1 }, (_, i) => lower + i).join(',')}$，和为 $${sum}$。`,
      '对三部分同时做相同变形，注意端点是否取到。',
      '除以 $2$ 时漏掉某一项的端点判断。',
    ),
  );
}

for (const b of [-2, 2, 14, -14, 16, -16]) {
  const m = (b * b) / 4;
  hardFill.push(
    fillDraft(
      'quadratic-equations',
      'hard',
      `若关于 $x$ 的方程 $x^2${b >= 0 ? '+' : ''}${b}x+m=0$ 有两个相等的实数根，则 $m=$ ______。`,
      `$${m}$`,
      [String(m)],
      `由 $\\Delta=${b}^2-4m=0$，解得 $m=${m}$。`,
      '令判别式等于 $0$，再解关于 $m$ 的方程。',
      '把 $m$ 写成 $b^2$，忘记除以 $4$。',
    ),
  );
}

const hardSolve: Draft[] = [];

for (const [width, difference] of [
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [2, 5],
  [3, 7],
  [4, 9],
]) {
  const length = width + difference;
  const area = width * length;
  hardSolve.push(
    solveDraft(
      'quadratic-equations',
      'hard',
      `一个矩形的面积为 $${area}$，长比宽多 $${difference}$，求它的长和宽。`,
      `长为 $${length}$，宽为 $${width}$`,
      `设宽为 $x$，则长为 $x+${difference}$。由题意 $x(x+${difference})=${area}$，整理得 $x^2+${difference}x-${area}=0$，因式分解得 $(x-${width})(x+${length})=0$，解得 $x=${width}$ 或 $x=${-length}$。长度不能为负，舍去负根，所以宽为 $${width}$，长为 $${length}$。`,
      '设宽为 $x$，用面积关系列一元二次方程，注意舍去负根。',
      [
        `设宽为 $x$，则长为 $x+${difference}$`,
        `列方程 $x(x+${difference})=${area}$`,
        `解得 $x=${width}$ 或 $x=${-length}$`,
        `舍去负值，写出长为 $${length}$、宽为 $${width}$`,
      ],
      '解出负根后忘记根据实际意义舍去。',
    ),
  );
}

for (const n of [2, 3, 4, 5, 6, 7]) {
  const product = n * (n + 1);
  hardSolve.push(
    solveDraft(
      'quadratic-equations',
      'hard',
      `两个连续正整数的积为 $${product}$，求这两个数。`,
      `$${n}$ 和 $${n + 1}$`,
      `设较小的正整数为 $x$，则另一个为 $x+1$。由题意 $x(x+1)=${product}$，整理得 $x^2+x-${product}=0$，因式分解得 $(x-${n})(x+${n + 1})=0$，解得 $x=${n}$ 或 $x=${-(n + 1)}$。因为 $x$ 是正整数，所以这两个数是 $${n}$ 和 $${n + 1}$。`,
      '设较小的数为 $x$，另一个为 $x+1$，列方程后舍去负根。',
      [
        '设较小的正整数为 $x$，另一个为 $x+1$',
        `列方程 $x(x+1)=${product}$`,
        `解得 $x=${n}$ 或 $x=${-(n + 1)}$`,
        `写出这两个数 $${n}$ 和 $${n + 1}$`,
      ],
      '忘记舍去负根，或把连续整数设成 $x$ 与 $x+2$。',
    ),
  );
}

export function buildEquationBank(): Draft[] {
  return [
    ...pack('equation/basic/choice', basicChoice, 25),
    ...pack('equation/basic/fill', basicFill, 14),
    ...pack('equation/basic/solve', basicSolve, 18),
    ...pack('equation/medium/choice', mediumChoice, 43),
    ...pack('equation/medium/fill', mediumFill, 22),
    ...pack('equation/medium/solve', mediumSolve, 25),
    ...pack('equation/hard/choice', hardChoice, 28),
    ...pack('equation/hard/fill', hardFill, 14),
    ...pack('equation/hard/solve', hardSolve, 14),
  ];
}

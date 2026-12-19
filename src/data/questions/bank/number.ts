import {
  choiceDraft,
  fillDraft,
  pack,
  solveDraft,
  type Draft,
} from './helpers';

function monomial(xExp: number, yExp: number, coefficient = 1): string {
  const coefficientText = coefficient === 1 ? '' : coefficient === -1 ? '-' : `${coefficient}`;
  const xText = xExp > 0 ? (xExp === 1 ? 'x' : `x^${xExp}`) : '';
  const yText = yExp > 0 ? (yExp === 1 ? 'y' : `y^${yExp}`) : '';
  const body = `${xText}${yText}`;
  if (body.length === 0) return `${coefficient}`;
  return `${coefficientText}${body}`;
}

/* ------------------------------------------------------------------ */
/* 01 数与式                                                           */
/* ------------------------------------------------------------------ */

const basicChoice: Draft[] = [];

for (const n of [3, 5, 7, 8, 11, 13, 15, 20, 25, 100]) {
  basicChoice.push(
    choiceDraft(
      'real-numbers',
      'basic',
      `$${n}$ 的相反数是（　　）`,
      `$${-n}$`,
      [`$${n}$`, `$\\frac{1}{${n}}$`, `$-\\frac{1}{${n}}$`],
      `只有符号不同的两个数互为相反数，所以 $${n}$ 的相反数是 $${-n}$。`,
      '相反数只改变符号，不改变绝对值。',
      '把相反数与倒数混为一谈。',
      basicChoice.length,
    ),
  );
}

for (const n of [2, 3, 4, 5, 6, 7, 8, 9]) {
  basicChoice.push(
    choiceDraft(
      'real-numbers',
      'basic',
      `$${n}$ 的倒数是（　　）`,
      `$\\frac{1}{${n}}$`,
      [`$${n}$`, `$${-n}$`, `$-\\frac{1}{${n}}$`],
      `乘积为 $1$ 的两个数互为倒数，所以 $${n}$ 的倒数是 $\\frac{1}{${n}}$。`,
      '用 $1$ 除以这个数即可。',
      '把倒数写成相反数。',
      basicChoice.length,
    ),
  );
}

for (const n of [4, 9, 16, 25, 36, 49, 64, 81, 100, 121]) {
  const root = Math.sqrt(n);
  basicChoice.push(
    choiceDraft(
      'real-numbers',
      'basic',
      `$${n}$ 的算术平方根是（　　）`,
      `$${root}$`,
      [`$${n}$`, `$${-root}$`, `$${root + 1}$`],
      `因为 $${root}^2=${n}$，且算术平方根取非负值，所以 $${n}$ 的算术平方根是 $${root}$。`,
      '找一个非负数，使它的平方等于被开方数。',
      '把算术平方根与平方混为一谈，或写成负值。',
      basicChoice.length,
    ),
  );
}

for (const n of [4, 6, 9, 13]) {
  basicChoice.push(
    choiceDraft(
      'real-numbers',
      'basic',
      `计算 $|-${n}|$ 的结果是（　　）`,
      `$${n}$`,
      [`$${-n}$`, '$0$', `$\\frac{1}{${n}}$`],
      `一个负数的绝对值是它的相反数，所以 $|-${n}|=${n}$。`,
      '负数的绝对值是正数。',
      '直接把绝对值符号去掉，写成负数。',
      basicChoice.length,
    ),
  );
}

const basicFill: Draft[] = [];

for (const [a, b] of [
  [4, 3],
  [6, 4],
  [7, 4],
  [8, 6],
  [9, 3],
  [11, 7],
  [13, 10],
  [6, 8],
  [15, 9],
]) {
  const result = a + b;
  basicFill.push(
    fillDraft(
      'real-numbers',
      'basic',
      `计算：$|-${a}|+\\sqrt{${b * b}}=$ ______。`,
      `$${result}$`,
      [String(result)],
      `$|-${a}|=${a}$，$\\sqrt{${b * b}}=${b}$，所以原式 $=${a}+${b}=${result}$。`,
      '先算绝对值与算术平方根，再相加。',
      '把算术平方根写成两个值，或把绝对值算成负数。',
    ),
  );
}

for (const [a, b] of [
  [9, 4],
  [11, 5],
  [13, 6],
  [15, 7],
]) {
  const result = a - b;
  basicFill.push(
    fillDraft(
      'real-numbers',
      'basic',
      `计算：$|-${a}|-\\sqrt{${b * b}}=$ ______。`,
      `$${result}$`,
      [String(result)],
      `$|-${a}|=${a}$，$\\sqrt{${b * b}}=${b}$，所以原式 $=${a}-${b}=${result}$。`,
      '先化简每一项，再做减法。',
      '把两个数相加而不是相减。',
    ),
  );
}

const basicSolve: Draft[] = [];

for (const [a, b, c] of [
  [2, 3, 4],
  [4, 6, 3],
  [2, 6, 4],
  [5, 3, 2],
  [4, 9, 8],
  [6, 2, 5],
  [3, 8, 6],
  [5, 1, 3],
]) {
  const result = a * a + b - c;
  basicSolve.push(
    solveDraft(
      'real-numbers',
      'basic',
      `计算：$(-${a})^2+|-${b}|-\\sqrt{${c * c}}$，写出计算过程。`,
      `$${result}$`,
      `$(-${a})^2=${a * a}$，$|-${b}|=${b}$，$\\sqrt{${c * c}}=${c}$，所以原式 $=${a * a}+${b}-${c}=${result}$。`,
      '先算乘方、绝对值和算术平方根，再按从左到右计算。',
      [
        `乘方：$(-${a})^2=${a * a}$`,
        `绝对值：$|-${b}|=${b}$`,
        `算术平方根：$\\sqrt{${c * c}}=${c}$`,
        `合并得 $${result}$`,
      ],
      '把 $(-a)^2$ 算成负数，或把算术平方根取成两个值。',
    ),
  );
}

for (const [a, b, c] of [
  [2, 9, 5],
  [2, 11, 4],
  [3, 15, 4],
  [3, 17, 5],
  [2, 13, 6],
  [3, 20, 6],
]) {
  const result = -(a ** 3) + b + c;
  basicSolve.push(
    solveDraft(
      'real-numbers',
      'basic',
      `计算：$(-${a})^3+|-${b}|+\\sqrt{${c * c}}$，写出计算过程。`,
      `$${result}$`,
      `$(-${a})^3=-${a ** 3}$，$|-${b}|=${b}$，$\\sqrt{${c * c}}=${c}$，所以原式 $=-${a ** 3}+${b}+${c}=${result}$。`,
      '负数的奇次幂仍是负数，再依次合并。',
      [
        `乘方：$(-${a})^3=-${a ** 3}$`,
        `绝对值：$|-${b}|=${b}$`,
        `算术平方根：$\\sqrt{${c * c}}=${c}$`,
        `合并得 $${result}$`,
      ],
      '把负数的奇次幂算成正数。',
    ),
  );
}

function intervalOptions(lower: number): [string, string[]] {
  const correct = `$${lower}$ 与 $${lower + 1}$ 之间`;
  const wrongs = [
    `$${lower + 1}$ 与 $${lower + 2}$ 之间`,
    `$${lower - 1}$ 与 $${lower}$ 之间`,
    `$${lower + 2}$ 与 $${lower + 3}$ 之间`,
  ];
  return [correct, wrongs];
}

const mediumChoice: Draft[] = [];

for (const [n, k] of [
  [18, 1],
  [21, 1],
  [27, 2],
  [30, 1],
  [40, -1],
  [51, -3],
  [54, 2],
  [68, -2],
  [72, 3],
  [80, -4],
  [90, 2],
  [105, -5],
]) {
  const rootFloor = Math.floor(Math.sqrt(n));
  const lower = rootFloor + k;
  const [correct, wrongs] = intervalOptions(lower);
  mediumChoice.push(
    choiceDraft(
      'real-numbers',
      'medium',
      `估计 $\\sqrt{${n}}${k >= 0 ? '+' : ''}${k}$ 的值在（　　）`,
      correct,
      wrongs,
      `因为 $${rootFloor ** 2}<${n}<${(rootFloor + 1) ** 2}$，所以 $${rootFloor}<\\sqrt{${n}}<${rootFloor + 1}$，从而 $${lower}<\\sqrt{${n}}${k >= 0 ? '+' : ''}${k}<${lower + 1}$。`,
      '先找与被开方数相邻的两个完全平方数，再整体平移。',
      '只估计根号部分，忘记加或减后面的整数。',
      mediumChoice.length,
    ),
  );
}

for (const [n, k] of [
  [22, 1],
  [35, 2],
  [45, 3],
  [52, -1],
  [60, 2],
  [70, -2],
  [75, 3],
  [88, -3],
  [95, 1],
  [110, -1],
]) {
  const rootFloor = Math.floor(Math.sqrt(n));
  const lower = rootFloor - k;
  const [correct, wrongs] = intervalOptions(lower);
  mediumChoice.push(
    choiceDraft(
      'real-numbers',
      'medium',
      `估计 $\\sqrt{${n}}-${k}$ 的值在（　　）`,
      correct,
      wrongs,
      `因为 $${rootFloor ** 2}<${n}<${(rootFloor + 1) ** 2}$，所以 $${rootFloor}<\\sqrt{${n}}<${rootFloor + 1}$，从而 $${lower}<\\sqrt{${n}}-${k}<${lower + 1}$。`,
      '先确定 $\\sqrt{n}$ 的整数范围，再减去 $k$。',
      '只取被开方数的整数部分，忽略它小于下一个完全平方数。',
      mediumChoice.length,
    ),
  );
}

for (const [a, m, n, p, q, r] of [
  [2, 2, 1, 2, 1, 0],
  [3, 1, 2, 2, 1, 1],
  [2, 1, 3, 2, 0, 2],
  [3, 2, 1, 2, 3, 1],
  [2, 2, 2, 3, 4, 4],
  [3, 1, 1, 3, 2, 2],
  [2, 3, 1, 2, 5, 1],
  [4, 2, 1, 2, 3, 0],
  [2, 1, 2, 3, 3, 5],
  [3, 2, 2, 2, 2, 1],
]) {
  const coefficient = a ** p;
  const xExp = m * p - q;
  const yExp = n * p - r;
  const correct = `$${monomial(xExp, yExp)}$`;
  const wrongs = [
    `$${monomial(xExp, yExp, coefficient)}$`,
    `$${monomial(xExp + 1, yExp)}$`,
    `$${monomial(xExp, yExp + 1)}$`,
  ];
  mediumChoice.push(
    choiceDraft(
      'fractions-radicals',
      'medium',
      `计算：$(${a}x^${m}y^${n})^${p}\\div(${coefficient}x^${q}y^${r})=$（　　）`,
      correct,
      wrongs,
      `$(${a}x^${m}y^${n})^${p}=${coefficient}x^${m * p}y^${n * p}$，所以原式 $=${monomial(xExp, yExp)}$。`,
      '先算积的乘方，再按同底数幂的除法：指数相减。',
      '忘记把系数乘方，或把指数相减写成相除。',
      mediumChoice.length,
    ),
  );
}

for (const [k, m] of [
  [2, 2],
  [2, 3],
  [2, 5],
  [3, 2],
  [3, 3],
  [3, 5],
  [4, 2],
  [4, 3],
  [5, 2],
  [2, 6],
  [3, 6],
  [5, 3],
]) {
  const n = k * k * m;
  const correct = `$${k}\\sqrt{${m}}$`;
  const wrongs = [
    `$${2 * k}\\sqrt{${m}}$`,
    `$${k}\\sqrt{${2 * m}}$`,
    `$${k + 1}\\sqrt{${m}}$`,
  ];
  mediumChoice.push(
    choiceDraft(
      'fractions-radicals',
      'medium',
      `化简 $\\sqrt{${n}}$ 的结果是（　　）`,
      correct,
      wrongs,
      `$${n}=${k * k}\\times${m}$，所以 $\\sqrt{${n}}=\\sqrt{${k * k}\\times${m}}=${k}\\sqrt{${m}}$。`,
      '把被开方数分解成一个完全平方数与另一个数的积。',
      '没有把完全平方数开出来，或把系数开错。',
      mediumChoice.length,
    ),
  );
}

const mediumFill: Draft[] = [];

for (const [a, m, n, p, q, r] of [
  [2, 2, 1, 3, 3, 1],
  [3, 2, 2, 2, 2, 3],
  [2, 1, 2, 3, 2, 4],
  [2, 3, 1, 2, 4, 1],
  [3, 1, 2, 3, 1, 4],
  [2, 2, 3, 2, 2, 4],
  [2, 1, 1, 2, 1, 1],
  [3, 1, 3, 2, 1, 4],
  [2, 2, 2, 2, 3, 3],
  [4, 1, 2, 2, 1, 2],
  [2, 3, 2, 3, 6, 4],
  [3, 2, 1, 3, 4, 2],
  [2, 1, 3, 2, 1, 4],
  [3, 1, 1, 2, 0, 1],
]) {
  const coefficient = a ** p;
  const xExp = m * p - q;
  const yExp = n * p - r;
  const result = monomial(xExp, yExp);
  mediumFill.push(
    fillDraft(
      'fractions-radicals',
      'medium',
      `计算：$(${a}x^${m}y^${n})^${p}\\div(${coefficient}x^${q}y^${r})=$ ______（其中 $x,y\\ne0$）。`,
      `$${result}$`,
      [result],
      `$(${a}x^${m}y^${n})^${p}=${coefficient}x^${m * p}y^${n * p}$，所以原式 $=${result}$。`,
      '系数与系数相除，同底数幂的指数分别相减。',
      '忘记给系数乘方，或把指数相除。',
    ),
  );
}

for (const [a, b] of [
  [12, 3],
  [18, 2],
  [8, 2],
  [27, 3],
  [20, 5],
  [24, 6],
  [50, 2],
  [45, 5],
  [32, 2],
]) {
  const result = Math.sqrt(a * b);
  mediumFill.push(
    fillDraft(
      'fractions-radicals',
      'medium',
      `计算：$\\sqrt{${a}}\\times\\sqrt{${b}}=$ ______。`,
      `$${result}$`,
      [String(result)],
      `$\\sqrt{${a}}\\times\\sqrt{${b}}=\\sqrt{${a}\\times${b}}=\\sqrt{${a * b}}=${result}$。`,
      '二次根式相乘，被开方数相乘后再化简。',
      '把被开方数直接相加。',
    ),
  );
}

const mediumSolve: Draft[] = [];

for (const x of [3, 4, 5, 6, 7]) {
  const result = x + 1;
  mediumSolve.push(
    solveDraft(
      'fractions-radicals',
      'medium',
      `先化简，再求值：$\\left(1+\\frac{1}{x-1}\\right)\\div\\frac{x}{x^2-1}$，其中 $x=${x}$。`,
      `$${result}$`,
      `原式 $=\\frac{x}{x-1}\\cdot\\frac{(x-1)(x+1)}{x}=x+1$。当 $x=${x}$ 时，原式 $=${result}$。`,
      '先通分，把除法变成乘法，再约分。',
      [
        '通分：$1+\\frac{1}{x-1}=\\frac{x}{x-1}$',
        '除法转乘法并约分，得到 $x+1$',
        `代入 $x=${x}$，得出结果 $${result}$`,
        '写出分式有意义的条件 $x\\ne\\pm1$',
      ],
      '没有写出分式有意义的条件，或约分时漏掉因式。',
    ),
  );
}

for (const x of [3, 4, 5, 6, 7]) {
  const result = x - 2;
  mediumSolve.push(
    solveDraft(
      'fractions-radicals',
      'medium',
      `先化简，再求值：$\\left(1-\\frac{1}{x+2}\\right)\\div\\frac{x+1}{x^2-4}$，其中 $x=${x}$。`,
      `$${result}$`,
      `原式 $=\\frac{x+1}{x+2}\\cdot\\frac{(x-2)(x+2)}{x+1}=x-2$。当 $x=${x}$ 时，原式 $=${result}$。`,
      '先通分，再约去公因式 $x+1$。',
      [
        '通分：$1-\\frac{1}{x+2}=\\frac{x+1}{x+2}$',
        '除法转乘法并约分，得到 $x-2$',
        `代入 $x=${x}$，得出结果 $${result}$`,
        '写出分式有意义的条件 $x\\ne\\pm2,-1$',
      ],
      '忽略 $x\\ne-1$ 的条件，或约分后符号出错。',
    ),
  );
}

for (const x of [3, 4, 5, 6, 7]) {
  const result = x + 2;
  mediumSolve.push(
    solveDraft(
      'fractions-radicals',
      'medium',
      `先化简，再求值：$\\left(1+\\frac{1}{x-2}\\right)\\div\\frac{x-1}{x^2-4}$，其中 $x=${x}$。`,
      `$${result}$`,
      `原式 $=\\frac{x-1}{x-2}\\cdot\\frac{(x-2)(x+2)}{x-1}=x+2$。当 $x=${x}$ 时，原式 $=${result}$。`,
      '把括号内通分，再把除以一个分式改为乘它的倒数。',
      [
        '通分：$1+\\frac{1}{x-2}=\\frac{x-1}{x-2}$',
        '除法转乘法并约分，得到 $x+2$',
        `代入 $x=${x}$，得出结果 $${result}$`,
        '写出分式有意义的条件 $x\\ne\\pm2,1$',
      ],
      '把 $x^2-4$ 分解错，或忘记检验分式有意义。',
    ),
  );
}

for (const x of [2, 3, 4, 5, 6]) {
  const result = 4 * x + 5;
  mediumSolve.push(
    solveDraft(
      'fractions-radicals',
      'medium',
      `先化简，再求值：$(x+2)^2-(x+1)(x-1)$，其中 $x=${x}$。`,
      `$${result}$`,
      `原式 $=x^2+4x+4-(x^2-1)=4x+5$。当 $x=${x}$ 时，原式 $=4\\times${x}+5=${result}$。`,
      '分别展开后合并同类项，注意减号要分配。',
      [
        '展开 $(x+2)^2=x^2+4x+4$',
        '展开 $(x+1)(x-1)=x^2-1$',
        '合并得 $4x+5$',
        `代入 $x=${x}$，得 $${result}$`,
      ],
      '减去 $(x^2-1)$ 时忘记变号。',
    ),
  );
}

for (const [a, b] of [
  [2, 3],
  [3, 4],
  [2, 5],
  [4, 5],
  [3, 5],
  [5, 6],
]) {
  const result = 4 * a * b;
  mediumSolve.push(
    solveDraft(
      'fractions-radicals',
      'medium',
      `先化简，再求值：$(a+b)^2-(a-b)^2$，其中 $a=${a}$，$b=${b}$。`,
      `$${result}$`,
      `原式 $=(a^2+2ab+b^2)-(a^2-2ab+b^2)=4ab$。当 $a=${a}$，$b=${b}$ 时，原式 $=4\\times${a}\\times${b}=${result}$。`,
      '用完全平方公式展开后相减。',
      [
        '展开 $(a+b)^2$ 与 $(a-b)^2$',
        '合并得 $4ab$',
        `代入 $a=${a}$，$b=${b}$`,
        `计算得 $${result}$`,
      ],
      '符号出错，把 $4ab$ 写成 $2ab$。',
    ),
  );
}

const hardChoice: Draft[] = [];

for (const [sum, product] of [
  [7, 4],
  [6, 5],
  [8, 3],
  [9, 7],
  [10, 6],
  [4, -3],
  [7, -2],
  [8, -5],
  [11, 6],
  [12, 7],
  [9, 2],
  [10, 3],
]) {
  const correctValue = sum * sum - 2 * product;
  hardChoice.push(
    choiceDraft(
      'fractions-radicals',
      'hard',
      `已知 $a+b=${sum}$，$ab=${product}$，则 $a^2+b^2$ 的值为（　　）`,
      `$${correctValue}$`,
      [
        `$${sum * sum - product}$`,
        `$${sum * sum + 2 * product}$`,
        `$${(sum - product) ** 2}$`,
      ],
      `$a^2+b^2=(a+b)^2-2ab=${sum}^2-2\\times${product}=${correctValue}$。`,
      '把 $a^2+b^2$ 用 $(a+b)^2-2ab$ 表示。',
      '忘记减去 $2ab$，或只减去一个 $ab$。',
      hardChoice.length,
    ),
  );
}

for (const [sum, product] of [
  [6, 4],
  [5, 2],
  [7, 3],
  [8, 5],
  [9, 4],
  [10, 7],
  [6, -2],
  [9, -3],
]) {
  const correctValue = sum * sum - 4 * product;
  hardChoice.push(
    choiceDraft(
      'fractions-radicals',
      'hard',
      `已知 $a+b=${sum}$，$ab=${product}$，则 $(a-b)^2$ 的值为（　　）`,
      `$${correctValue}$`,
      [
        `$${sum * sum - 2 * product}$`,
        `$${sum * sum + 4 * product}$`,
        `$${sum * sum - product}$`,
      ],
      `$(a-b)^2=(a+b)^2-4ab=${sum}^2-4\\times${product}=${correctValue}$。`,
      '用完全平方公式把 $(a-b)^2$ 转化为 $(a+b)^2-4ab$。',
      '把 $4ab$ 写成 $2ab$。',
      hardChoice.length,
    ),
  );
}

for (const k of [3, 4, 5, 6, 7, 8, 9, 10]) {
  const correctValue = k * k - 2;
  hardChoice.push(
    choiceDraft(
      'fractions-radicals',
      'hard',
      `已知 $x+\\frac{1}{x}=${k}$，则 $x^2+\\frac{1}{x^2}$ 的值为（　　）`,
      `$${correctValue}$`,
      [`$${k * k}$`, `$${k * k - 1}$`, `$${k * k + 2}$`],
      `$x^2+\\frac{1}{x^2}=\\left(x+\\frac{1}{x}\\right)^2-2=${k}^2-2=${correctValue}$。`,
      '把目标式写成 $(x+\\frac{1}{x})^2-2$。',
      '忘记减去常数 $2$。',
      hardChoice.length,
    ),
  );
}

const hardFill: Draft[] = [];

for (const k of [3, 4, 5, 6, 7, 8]) {
  const result = k * k - 2;
  hardFill.push(
    fillDraft(
      'fractions-radicals',
      'hard',
      `已知 $x+\\frac{1}{x}=${k}$，则 $x^2+\\frac{1}{x^2}=$ ______。`,
      `$${result}$`,
      [String(result)],
      `$x^2+\\frac{1}{x^2}=\\left(x+\\frac{1}{x}\\right)^2-2=${k}^2-2=${result}$。`,
      '用完全平方公式整体代入。',
      '漏掉减 $2$。',
    ),
  );
}

for (const [sum, product] of [
  [7, 2],
  [8, 4],
  [6, 4],
  [7, 5],
  [8, 3],
  [9, 6],
  [5, 2],
  [6, 2],
]) {
  const result = sum ** 3 - 3 * product * sum;
  hardFill.push(
    fillDraft(
      'fractions-radicals',
      'hard',
      `已知 $a+b=${sum}$，$ab=${product}$，则 $a^3+b^3=$ ______。`,
      `$${result}$`,
      [String(result)],
      `$a^3+b^3=(a+b)^3-3ab(a+b)=${sum}^3-3\\times${product}\\times${sum}=${result}$。`,
      '用立方和变形 $a^3+b^3=(a+b)^3-3ab(a+b)$。',
      '把公式记成 $(a+b)^3-3ab$，少乘 $(a+b)$。',
    ),
  );
}

const hardSolve: Draft[] = [];

for (const k of [5, 6, 7, 8, 9, 10, 11, 12]) {
  const first = k * k - 2;
  const second = first * first - 2;
  hardSolve.push(
    solveDraft(
      'fractions-radicals',
      'hard',
      `已知 $x+\\frac{1}{x}=${k}$，求 $x^2+\\frac{1}{x^2}$ 和 $x^4+\\frac{1}{x^4}$ 的值。`,
      `$x^2+\\frac{1}{x^2}=${first}$，$x^4+\\frac{1}{x^4}=${second}$`,
      `$x^2+\\frac{1}{x^2}=\\left(x+\\frac{1}{x}\\right)^2-2=${k}^2-2=${first}$。同理，$x^4+\\frac{1}{x^4}=\\left(x^2+\\frac{1}{x^2}\\right)^2-2=${first}^2-2=${second}$。`,
      '连续两次使用完全平方公式，把已知式整体代入。',
      [
        `写出 $x^2+\\frac{1}{x^2}=\\left(x+\\frac{1}{x}\\right)^2-2$`,
        `求得 $x^2+\\frac{1}{x^2}=${first}$`,
        '写出 $x^4+\\frac{1}{x^4}=\\left(x^2+\\frac{1}{x^2}\\right)^2-2$',
        `求得 $x^4+\\frac{1}{x^4}=${second}$`,
      ],
      '第二次平方时把底数代错，忘记减 $2$。',
    ),
  );
}

for (const [sum, product] of [
  [5, 3],
  [4, 2],
  [7, 4],
  [6, 5],
  [8, 3],
  [9, 6],
  [10, 7],
]) {
  const squareSum = sum * sum - 2 * product;
  const cubeSum = sum ** 3 - 3 * product * sum;
  hardSolve.push(
    solveDraft(
      'fractions-radicals',
      'hard',
      `已知 $a+b=${sum}$，$ab=${product}$，求 $a^2+b^2$ 和 $a^3+b^3$ 的值。`,
      `$a^2+b^2=${squareSum}$，$a^3+b^3=${cubeSum}$`,
      `$a^2+b^2=(a+b)^2-2ab=${sum}^2-2\\times${product}=${squareSum}$。$a^3+b^3=(a+b)^3-3ab(a+b)=${sum}^3-3\\times${product}\\times${sum}=${cubeSum}$。`,
      '先写出用 $a+b$ 与 $ab$ 表示的恒等式，再整体代入。',
      [
        `写出 $a^2+b^2=(a+b)^2-2ab$`,
        `求得 $a^2+b^2=${squareSum}$`,
        `写出 $a^3+b^3=(a+b)^3-3ab(a+b)$`,
        `求得 $a^3+b^3=${cubeSum}$`,
      ],
      '立方和公式漏乘 $(a+b)$，或符号出错。',
    ),
  );
}

export function buildNumberBank(): Draft[] {
  return [
    ...pack('number/basic/choice', basicChoice, 32),
    ...pack('number/basic/fill', basicFill, 12),
    ...pack('number/basic/solve', basicSolve, 14),
    ...pack('number/medium/choice', mediumChoice, 42),
    ...pack('number/medium/fill', mediumFill, 20),
    ...pack('number/medium/solve', mediumSolve, 24),
    ...pack('number/hard/choice', hardChoice, 28),
    ...pack('number/hard/fill', hardFill, 14),
    ...pack('number/hard/solve', hardSolve, 15),
  ];
}

import {
  choiceDraft,
  fillDraft,
  frac,
  gcd,
  numericWrongs,
  pack,
  solveDraft,
  type Draft,
} from './helpers';

/* ------------------------------------------------------------------ */
/* 07 图形变换与统计概率                                               */
/* ------------------------------------------------------------------ */

function pointText(x: number, y: number): string {
  return `$(${x},${y})$`;
}

function coordsOptions(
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
      wrongs.push(pointText(candidate[0], candidate[1]));
    }
  };
  for (const candidate of candidates) add(candidate);
  let delta = 1;
  while (wrongs.length < 3) {
    add([x + delta, y]);
    delta += 1;
  }
  return [pointText(x, y), wrongs];
}

function piFraction(numerator: number, denominator: number): string {
  const g = gcd(numerator, denominator);
  const n = numerator / g;
  const d = denominator / g;
  const body = n === 1 ? '\\pi' : `${n}\\pi`;
  return d === 1 ? body : `\\frac{${body}}{${d}}`;
}

function combinationsOfTwo(n: number): number {
  return (n * (n - 1)) / 2;
}

function probabilityFraction(numerator: number, denominator: number): string {
  const g = gcd(numerator, denominator);
  return frac(numerator / g, denominator / g);
}

const basicChoice: Draft[] = [];

const translationCases: Array<[number, number, number, number, string]> = [
  [5, -1, 2, 1, '向左平移 $3$ 个单位长度，再向上平移 $2$ 个单位长度'],
  [-2, 4, 4, 1, '向右平移 $6$ 个单位长度，再向下平移 $3$ 个单位长度'],
  [3, 5, -1, -2, '向左平移 $4$ 个单位长度，再向下平移 $7$ 个单位长度'],
  [-3, -2, -1, 3, '向右平移 $2$ 个单位长度，再向上平移 $5$ 个单位长度'],
  [1, -4, 6, -2, '向右平移 $5$ 个单位长度，再向上平移 $2$ 个单位长度'],
  [4, 2, -2, -3, '向左平移 $6$ 个单位长度，再向下平移 $5$ 个单位长度'],
  [-5, 3, 2, -1, '向右平移 $7$ 个单位长度，再向下平移 $4$ 个单位长度'],
  [2, 6, -3, -2, '向左平移 $5$ 个单位长度，再向下平移 $8$ 个单位长度'],
  [-2, -5, 2, 2, '向右平移 $4$ 个单位长度，再向上平移 $7$ 个单位长度'],
];

for (const [x, y, newX, newY, movement] of translationCases) {
  const [correct, wrongs] = coordsOptions(newX, newY, [
    [2 * x - newX, 2 * y - newY],
    [newY, newX],
    [x + (newX - x), y - (newY - y)],
  ]);
  basicChoice.push(
    choiceDraft(
      'transformations',
      'basic',
      `在平面直角坐标系中，将点 $(${x},${y})$ ${movement}，所得点的坐标是（　　）`,
      correct,
      wrongs,
      `左右平移改变横坐标，上下平移改变纵坐标。点 $(${x},${y})$ 按题意平移后，横坐标变为 $${newX}$，纵坐标变为 $${newY}$，所以所得点的坐标为 $(${newX},${newY})$。`,
      '点左右平移只改变横坐标，上下平移只改变纵坐标。',
      '把向左平移写成加，或把横、纵坐标的平移方向弄反。',
      basicChoice.length,
    ),
  );
}

const reflectionChoiceCases: Array<[number, number, 'x' | 'y' | 'origin']> = [
  [2, -5, 'x'],
  [-3, 4, 'x'],
  [6, 1, 'x'],
  [-2, -7, 'x'],
  [4, 3, 'y'],
  [-5, 2, 'y'],
  [1, -6, 'y'],
  [3, -4, 'origin'],
];

for (const [x, y, axis] of reflectionChoiceCases) {
  const result: [number, number] =
    axis === 'x' ? [x, -y] : axis === 'y' ? [-x, y] : [-x, -y];
  const label = axis === 'x' ? '$x$ 轴' : axis === 'y' ? '$y$ 轴' : '原点';
  const candidates: Array<[number, number]> =
    axis === 'x'
      ? [[-x, y], [-x, -y], [x, -y + 1]]
      : axis === 'y'
        ? [[x, -y], [-x, -y], [-x + 1, y]]
        : [[x, -y], [-x, y], [-x, -y + 1]];
  const [correct, wrongs] = coordsOptions(result[0], result[1], candidates);
  basicChoice.push(
    choiceDraft(
      'transformations',
      'basic',
      `在平面直角坐标系中，点 $(${x},${y})$ 关于 ${label} 对称的点的坐标是（　　）`,
      correct,
      wrongs,
      axis === 'x'
        ? `关于 $x$ 轴对称，横坐标不变，纵坐标互为相反数，所以对称点为 $(${x},${-y})$。`
        : axis === 'y'
          ? `关于 $y$ 轴对称，纵坐标不变，横坐标互为相反数，所以对称点为 $(${-x},${y})$。`
          : `关于原点对称，横、纵坐标都互为相反数，所以对称点为 $(${-x},${-y})$。`,
      '关于哪个轴对称，哪个坐标不变，另一个坐标变为相反数；关于原点对称两个坐标都变号。',
      '把关于 $x$ 轴对称和关于 $y$ 轴对称混淆，或关于原点对称只变一个坐标。',
      basicChoice.length,
    ),
  );
}

const statChoiceCases: Array<[string, number[], string, number, string]> = [
  ['中位数', [2, 3, 5, 7, 8], 'median', 5, '数据已按从小到大排列，共 $5$ 个数，最中间的数 $5$ 是中位数。'],
  ['中位数', [1, 4, 4, 6, 9, 10], 'median', 5, '共 $6$ 个数，中位数是中间两个数 $4$ 与 $6$ 的平均数，即 $5$。'],
  ['众数', [2, 2, 3, 5, 5, 5, 7], 'mode', 5, '$5$ 出现了 $3$ 次，出现次数最多，所以众数是 $5$。'],
  ['平均数', [3, 4, 5, 6, 7], 'mean', 5, '平均数 $=\\frac{3+4+5+6+7}{5}=\\frac{25}{5}=5$。'],
  ['平均数', [2, 4, 6, 8, 10], 'mean', 6, '平均数 $=\\frac{2+4+6+8+10}{5}=\\frac{30}{5}=6$。'],
  ['中位数', [1, 2, 3, 4, 5, 6], 'median', 3.5, '共 $6$ 个数，中位数是 $\\frac{3+4}{2}=3.5$。'],
  ['众数', [1, 1, 2, 3, 4, 4, 4], 'mode', 4, '$4$ 出现了 $3$ 次，出现次数最多，所以众数是 $4$。'],
  ['中位数', [7, 3, 5, 1, 9], 'median', 5, '先把数据从小到大排列为 $1,3,5,7,9$，最中间的数是 $5$，所以中位数是 $5$。'],
];

for (const [term, data, , value, explanation] of statChoiceCases) {
  const correct = `$${value}$`;
  const wrongs = numericWrongs(value, [
    value + 1,
    Math.max(1, value - 1),
    value === 5 ? 6 : 5,
  ]);
  basicChoice.push(
    choiceDraft(
      'statistics-probability',
      'basic',
      `一组数据为 $${data.join(',')}$，则这组数据的${term}是（　　）`,
      correct,
      wrongs,
      explanation,
      '求中位数先排序，求众数看出现次数，求平均数用总和除以个数。',
      '求中位数忘记先排序，或把众数当成中位数。',
      basicChoice.length,
    ),
  );
}

const basicFill: Draft[] = [];

for (const [x, y, newX, newY, description] of [
  [1, 2, 5, -1, '向右平移 $4$ 个单位长度，再向下平移 $3$ 个单位长度'],
  [-2, 5, -5, 6, '向左平移 $3$ 个单位长度，再向上平移 $1$ 个单位长度'],
  [3, -4, 3, 4, '关于 $x$ 轴对称'],
  [-2, 6, 2, 6, '关于 $y$ 轴对称'],
  [4, -1, -4, 1, '关于原点对称'],
] as Array<[number, number, number, number, string]>) {
  basicFill.push(
    fillDraft(
      'transformations',
      'basic',
      `在平面直角坐标系中，将点 $(${x},${y})$ ${description}，所得点的坐标是 ______。`,
      `$(${newX},${newY})$`,
      [`(${newX},${newY})`, `${newX},${newY}`, `（${newX}，${newY}）`],
      `根据点的平移或对称规律，点 $(${x},${y})$ ${description}后，横坐标变为 $${newX}$，纵坐标变为 $${newY}$，所以所得点为 $(${newX},${newY})$。`,
      '平移看坐标加减，对称看坐标是否变号。',
      '把左右平移作用在纵坐标上，或对称时只改变一个坐标。',
    ),
  );
}

const statFillCases: Array<[string, number[], number, string]> = [
  ['平均数', [1, 3, 5, 7, 9], 5, '平均数 $=\\frac{1+3+5+7+9}{5}=5$。'],
  ['中位数', [2, 5, 8, 10, 12], 8, '数据已从小到大排列，共 $5$ 个数，最中间的数是 $8$。'],
  ['众数', [3, 4, 4, 5, 6, 4], 4, '$4$ 出现了 $3$ 次，出现次数最多。'],
  ['平均数', [2, 6, 10, 14], 8, '平均数 $=\\frac{2+6+10+14}{4}=8$。'],
  ['中位数', [1, 3, 3, 5, 7, 9], 4, '共 $6$ 个数，中位数是 $\\frac{3+5}{2}=4$。'],
];

for (const [term, data, value, explanation] of statFillCases) {
  basicFill.push(
    fillDraft(
      'statistics-probability',
      'basic',
      `一组数据为 $${data.join(',')}$，则这组数据的${term}为 ______。`,
      `$${value}$`,
      [String(value)],
      explanation,
      '根据平均数、中位数、众数的定义计算。',
      '中位数没有先排序，或平均数的总和算错。',
    ),
  );
}

const basicSolve: Draft[] = [];

for (const [x, y, x1, y1] of [
  [2, 3, -3, 2],
  [-1, 4, -4, -1],
  [3, -2, 2, 3],
  [-4, -2, 2, -4],
  [5, 1, -1, 5],
  [-3, -5, 5, -3],
]) {
  basicSolve.push(
    solveDraft(
      'transformations',
      'basic',
      `在平面直角坐标系中，点 $A(${x},${y})$ 绕原点 $O$ 逆时针旋转 $90^\\circ$ 得到点 $A'$。求点 $A'$ 的坐标。`,
      `$A'(${x1},${y1})$`,
      `绕原点逆时针旋转 $90^\\circ$ 时，坐标变化规律为 $(x,y)\\mapsto(-y,x)$。所以 $A(${x},${y})$ 旋转后得到 $A'(${x1},${y1})$。`,
      '记住绕原点逆时针旋转 $90^\\circ$ 的坐标变换：$(x,y)\\mapsto(-y,x)$。',
      [
        '写出旋转坐标规律 $(x,y)\\mapsto(-y,x)$',
        `代入点 $A(${x},${y})$ 的坐标`,
        `得到 $A'(${x1},${y1})$`,
        '写出完整结论',
      ],
      '把逆时针旋转 $90^\\circ$ 的坐标变换记成 $(y,-x)$。',
    ),
  );
}

for (const [data, mean, variance] of [
  [[1, 2, 3, 4, 5], 3, 2],
  [[2, 4, 6, 8, 10], 6, 8],
  [[3, 5, 7, 9, 11], 7, 8],
  [[1, 3, 5, 7, 9], 5, 8],
] as Array<[number[], number, number]>) {
  basicSolve.push(
    solveDraft(
      'statistics-probability',
      'basic',
      `求数据 $${data.join(',')}$ 的平均数和方差。`,
      `平均数为 $${mean}$，方差为 $${variance}$`,
      `平均数 $\\bar x=\\frac{${data.join('+')}}{${data.length}}=${mean}$。方差 $s^2=\\frac1{${data.length}}[${data
        .map((value) => `(${value}-${mean})^2`)
        .join('+')}]=\\frac{${data.reduce((sum, value) => sum + (value - mean) ** 2, 0)}}{${data.length}}=${variance}$。`,
      '先求平均数，再求各数据与平均数之差的平方的平均数。',
      [
        '求出平均数',
        '列出方差计算式',
        '计算偏差平方和',
        `得到方差 $${variance}$`,
      ],
      '方差公式忘记除以数据个数，或平方时符号出错。',
    ),
  );
}

for (const [stem, answer, solution, scoringPoints] of [
  [
    '一个不透明的袋中有 $3$ 个红球和 $2$ 个白球，这些球除颜色外都相同。从袋中随机摸出一个球，求摸到红球的概率。',
    '$\\frac35$',
    '袋中共有 $3+2=5$ 个球，其中红球有 $3$ 个，所以摸到红球的概率为 $\\frac35$。',
    ['求出球的总数', '确定红球的个数', '代入概率公式', '写出化简后的概率'],
  ],
  [
    '一个不透明的袋中有 $2$ 个红球和 $6$ 个白球，这些球除颜色外都相同。从袋中随机摸出一个球，求摸到红球的概率。',
    '$\\frac14$',
    '袋中共有 $2+6=8$ 个球，其中红球有 $2$ 个，所以摸到红球的概率为 $\\frac{2}{8}=\\frac14$。',
    ['求出球的总数', '确定红球的个数', '代入概率公式并约分', '写出结论'],
  ],
  [
    '掷一枚质地均匀的骰子，求向上一面的点数不小于 $5$ 的概率。',
    '$\\frac13$',
    '掷一枚骰子共有 $6$ 种等可能的结果，点数不小于 $5$ 的结果有 $5,6$ 两种，所以概率为 $\\frac{2}{6}=\\frac13$。',
    ['列出总结果数 $6$', '数出符合条件的结果数 $2$', '代入概率公式', '约分得到结果'],
  ],
  [
    '从 $1,2,3,4,5$ 这五个数中任取一个数，求取到的数是偶数的概率。',
    '$\\frac25$',
    '共有 $5$ 个等可能的结果，其中偶数是 $2,4$，共 $2$ 个，所以概率为 $\\frac25$。',
    ['确定总结果数', '找出偶数结果', '代入概率公式', '写出结论'],
  ],
] as Array<[string, string, string, string[]]>) {
  basicSolve.push(
    solveDraft(
      'statistics-probability',
      'basic',
      stem,
      answer,
      solution,
      '先确定所有等可能结果的总数，再数出符合条件的结果数。',
      scoringPoints,
      '把部分结果当成全部结果，或把概率写成百分数时计算错误。',
    ),
  );
}

const mediumChoice: Draft[] = [];

for (const [x, y, x1, y1] of [
  [2, 5, -5, 2],
  [3, -4, 4, 3],
  [-1, 6, -6, -1],
  [4, 1, -1, 4],
] as Array<[number, number, number, number]>) {
  const [correct, wrongs] = coordsOptions(x1, y1, [
    [y, -x],
    [-x, -y],
    [y, x],
  ]);
  mediumChoice.push(
    choiceDraft(
      'transformations',
      'medium',
      `在平面直角坐标系中，将点 $(${x},${y})$ 绕原点 $O$ 逆时针旋转 $90^\\circ$，所得点的坐标是（　　）`,
      correct,
      wrongs,
      `绕原点逆时针旋转 $90^\\circ$ 的坐标变换为 $(x,y)\\mapsto(-y,x)$，所以 $(${x},${y})$ 变为 $(${x1},${y1})$。`,
      '绕原点逆时针旋转 $90^\\circ$：$(x,y)\\mapsto(-y,x)$。',
      '把逆时针旋转与顺时针旋转的坐标变换混淆。',
      mediumChoice.length,
    ),
  );
}

for (const [x, y, x1, y1] of [
  [3, 2, -3, -2],
  [-5, 4, 5, -4],
] as Array<[number, number, number, number]>) {
  const [correct, wrongs] = coordsOptions(x1, y1, [
    [y, -x],
    [-y, x],
    [x, -y],
  ]);
  mediumChoice.push(
    choiceDraft(
      'transformations',
      'medium',
      `在平面直角坐标系中，将点 $(${x},${y})$ 绕原点 $O$ 旋转 $180^\\circ$，所得点的坐标是（　　）`,
      correct,
      wrongs,
      `绕原点旋转 $180^\\circ$ 时，坐标变换为 $(x,y)\\mapsto(-x,-y)$，所以点 $(${x},${y})$ 变为 $(${x1},${y1})$。`,
      '绕原点旋转 $180^\\circ$ 与关于原点对称的坐标变化相同。',
      '把旋转 $180^\\circ$ 当成旋转 $90^\\circ$。',
      mediumChoice.length,
    ),
  );
}

for (const [x, y, x1, y1] of [
  [2, 3, 3, -2],
  [-4, 1, 1, 4],
] as Array<[number, number, number, number]>) {
  const [correct, wrongs] = coordsOptions(x1, y1, [
    [-y, x],
    [y, x],
    [-x, -y],
  ]);
  mediumChoice.push(
    choiceDraft(
      'transformations',
      'medium',
      `在平面直角坐标系中，将点 $(${x},${y})$ 绕原点 $O$ 顺时针旋转 $90^\\circ$，所得点的坐标是（　　）`,
      correct,
      wrongs,
      `绕原点顺时针旋转 $90^\\circ$ 的坐标变换为 $(x,y)\\mapsto(y,-x)$，所以 $(${x},${y})$ 变为 $(${x1},${y1})$。`,
      '顺时针旋转 $90^\\circ$：$(x,y)\\mapsto(y,-x)$。',
      '把顺时针与逆时针的旋转规律弄反。',
      mediumChoice.length,
    ),
  );
}

for (const [x, y, x1, y1, description, solution] of [
  [
    -2,
    3,
    1,
    -3,
    '关于 $x$ 轴对称，再向右平移 $3$ 个单位长度',
    '关于 $x$ 轴对称得 $(-2,-3)$，再向右平移 $3$ 个单位长度得 $(1,-3)$。',
  ],
  [
    4,
    -1,
    -4,
    1,
    '关于 $y$ 轴对称，再向上平移 $2$ 个单位长度',
    '关于 $y$ 轴对称得 $(-4,-1)$，再向上平移 $2$ 个单位长度得 $(-4,1)$。',
  ],
] as Array<[number, number, number, number, string, string]>) {
  const [correct, wrongs] = coordsOptions(x1, y1, [
    [x, -y],
    [-x, -y],
    [x1 + 1, y1],
  ]);
  mediumChoice.push(
    choiceDraft(
      'transformations',
      'medium',
      `在平面直角坐标系中，将点 $(${x},${y})$ ${description}，所得点的坐标是（　　）`,
      correct,
      wrongs,
      solution,
      '按顺序完成每一步变换，注意对称和平移对横、纵坐标的影响。',
      '先平移后对称导致顺序错误，或平移方向弄反。',
      mediumChoice.length,
    ),
  );
}

for (const [red, white] of [
  [2, 3],
  [3, 5],
  [1, 3],
  [4, 6],
  [5, 3],
  [2, 7],
]) {
  const total = red + white;
  const correct = `$${frac(red, total)}$`;
  const wrongs = [
    `$${frac(white, total)}$`,
    `$${frac(red, white)}$`,
    '$\\frac12$',
  ];
  mediumChoice.push(
    choiceDraft(
      'statistics-probability',
      'medium',
      `一个不透明的袋子中装有 $${red}$ 个红球和 $${white}$ 个白球，这些球除颜色外都相同。从袋中随机摸出一个球，摸到红球的概率是（　　）`,
      correct,
      wrongs,
      `袋中共有 $${red}+${white}=${total}$ 个球，其中红球有 $${red}$ 个，所以摸到红球的概率为 $${frac(red, total)}$。`,
      '概率等于所求情况数与总情况数之比。',
      '把红球数与白球数写反，或把概率写成红白球的比值。',
      mediumChoice.length,
    ),
  );
}

for (const [k, correctValue, wrongValues] of [
  [1, '5/6', ['1/6', '1/3', '1/2']],
  [2, '2/3', ['1/3', '1/2', '1/6']],
  [3, '1/2', ['1/3', '2/3', '1/6']],
  [4, '1/3', ['2/3', '1/2', '1/6']],
  [5, '1/6', ['5/6', '1/3', '1/2']],
] as Array<[number, string, string[]]>) {
  const toFrac = (value: string) => {
    const [a, b] = value.split('/');
    return `$${frac(Number(a), Number(b))}$`;
  };
  mediumChoice.push(
    choiceDraft(
      'statistics-probability',
      'medium',
      `掷一枚质地均匀的骰子，向上一面的点数大于 $${k}$ 的概率是（　　）`,
      toFrac(correctValue),
      wrongValues.map(toFrac),
      `掷一枚骰子共有 $6$ 种等可能结果，点数大于 $${k}$ 的有 $${6 - k}$ 种，所以概率为 $\\frac{${6 - k}}{6}=${toFrac(correctValue).slice(1, -1)}$。`,
      '数出大于该点数的结果个数，再除以总结果数 $6$。',
      '把“大于”看成“小于”，或漏掉某种结果。',
      mediumChoice.length,
    ),
  );
}

for (const n of [5, 6, 8, 9, 10, 12]) {
  const angle = 360 / n;
  const seen = new Set([angle]);
  const wrongs: string[] = [];
  const add = (value: number) => {
    if (wrongs.length < 3 && !seen.has(value)) {
      seen.add(value);
      wrongs.push(`$${value}^\\circ$`);
    }
  };
  for (const candidate of [180 - angle, 360 - angle, angle + 15, angle * 2]) add(candidate);
  let delta = 1;
  while (wrongs.length < 3) {
    add(angle + delta);
    delta += 1;
  }
  mediumChoice.push(
    choiceDraft(
      'transformations',
      'medium',
      `正 $${n}$ 边形绕它的中心旋转，至少旋转（　　）后能与自身重合`,
      `$${angle}^\\circ$`,
      wrongs,
      `正 $${n}$ 边形绕中心旋转 $\\frac{360^\\circ}{${n}}=${angle}^\\circ$ 的整数倍都能与自身重合，所以最小正旋转角是 $${angle}^\\circ$。`,
      '正 $n$ 边形的最小旋转对称角是 $\\frac{360^\\circ}{n}$。',
      '把正多边形的内角当成最小旋转角。',
      mediumChoice.length,
    ),
  );
}

for (const [x, y, x1, y1] of [
  [3, 4, -3, -4],
  [-2, 5, 2, -5],
  [6, -1, -6, 1],
  [-4, -7, 4, 7],
  [2, -8, -2, 8],
] as Array<[number, number, number, number]>) {
  const [correct, wrongs] = coordsOptions(x1, y1, [
    [x, -y],
    [-x, y],
    [x1, y1 + 1],
  ]);
  mediumChoice.push(
    choiceDraft(
      'transformations',
      'medium',
      `在平面直角坐标系中，点 $(${x},${y})$ 关于原点对称的点的坐标是（　　）`,
      correct,
      wrongs,
      `关于原点对称的点的横、纵坐标都互为相反数，所以点 $(${x},${y})$ 的对称点为 $(${x1},${y1})$。`,
      '关于原点对称：$(x,y)\\mapsto(-x,-y)$。',
      '只把一个坐标变号，得到关于坐标轴的对称点。',
      mediumChoice.length,
    ),
  );
}

for (const average of [3, 4, 5, 6, 8]) {
  const correct = 2 * average + 1;
  mediumChoice.push(
    choiceDraft(
      'statistics-probability',
      'medium',
      `已知一组数据 $x_1,x_2,\\cdots,x_n$ 的平均数是 $${average}$，则数据 $2x_1+1,2x_2+1,\\cdots,2x_n+1$ 的平均数是（　　）`,
      `$${correct}$`,
      numericWrongs(correct, [2 * average, average + 1, 2 * average + 2]),
      `新数据的平均数 $=2\\bar x+1=2\\times${average}+1=${correct}$。`,
      '每个数据都乘 $k$ 再加 $b$，平均数变为 $k\\bar x+b$。',
      '只给平均数加上 $1$，忘记乘 $2$，或者只乘 $2$ 忘记加 $1$。',
      mediumChoice.length,
    ),
  );
}

for (const [data, mean, variance] of [
  [[3, 4, 5, 6, 7], 5, 2],
  [[1, 3, 5, 7, 9], 5, 8],
  [[2, 4, 6, 8, 10], 6, 8],
] as Array<[number[], number, number]>) {
  const wrongs = numericWrongs(variance, [2, 4, 8, 16]);
  mediumChoice.push(
    choiceDraft(
      'statistics-probability',
      'medium',
      `数据 $${data.join(',')}$ 的方差是（　　）`,
      `$${variance}$`,
      wrongs,
      `平均数 $\\bar x=${mean}$，方差 $s^2=\\frac1{${data.length}}[${data
        .map((value) => `(${value}-${mean})^2`)
        .join('+')}]=${variance}$。`,
      '方差等于各数据与平均数之差的平方的平均数。',
      '忘记除以数据个数，或把方差算成了标准差。',
      mediumChoice.length,
    ),
  );
}

const mediumFill: Draft[] = [];

for (const [x, y, x1, y1, stemSuffix] of [
  [2, -3, 2, 3, '关于 $x$ 轴对称'],
  [-4, 1, 4, 1, '关于 $y$ 轴对称'],
  [3, 5, -3, -5, '关于原点对称'],
  [2, -1, 1, 2, '绕原点逆时针旋转 $90^\\circ$'],
  [-3, 4, 3, -4, '绕原点旋转 $180^\\circ$'],
  [5, 2, 2, -5, '绕原点顺时针旋转 $90^\\circ$'],
  [1, 3, 5, 1, '向右平移 $4$ 个单位长度，再向下平移 $2$ 个单位长度'],
  [-2, -5, -5, 2, '向左平移 $3$ 个单位长度，再向上平移 $7$ 个单位长度'],
  [4, -1, 2, 1, '关于 $x$ 轴对称，再向左平移 $2$ 个单位长度'],
  [-3, 2, 3, -3, '关于 $y$ 轴对称，再向下平移 $5$ 个单位长度'],
] as Array<[number, number, number, number, string]>) {
  mediumFill.push(
    fillDraft(
      'transformations',
      'medium',
      `在平面直角坐标系中，将点 $(${x},${y})$ ${stemSuffix}，所得点的坐标是 ______。`,
      `$(${x1},${y1})$`,
      [`(${x1},${y1})`, `${x1},${y1}`, `（${x1}，${y1}）`],
      `按所给变换逐步处理点 $(${x},${y})$ 的横、纵坐标，最后得到 $(${x1},${y1})$。`,
      '平移只改变一个坐标，旋转或对称时按对应规律变号、交换坐标。',
      '把旋转方向或对称轴弄错，或平移时加减反了。',
    ),
  );
}

for (const [term, data, value] of [
  ['平均数', [4, 6, 8, 10, 12], 8],
  ['中位数', [3, 5, 7, 9, 11, 13], 8],
  ['众数', [2, 3, 3, 5, 7, 3], 3],
  ['中位数', [2, 5, 5, 6, 7], 5],
] as Array<[string, number[], number]>) {
  mediumFill.push(
    fillDraft(
      'statistics-probability',
      'medium',
      `一组数据为 $${data.join(',')}$，则这组数据的${term}为 ______。`,
      `$${value}$`,
      [String(value)],
      `根据${term}的定义，对数据 $${data.join(',')}$ 计算可得结果为 $${value}$。`,
      '中位数先排序；众数看出现次数；平均数用总和除以个数。',
      '求中位数时忘记排序，或平均数求和出错。',
    ),
  );
}

for (const [data, variance] of [
  [[4, 5, 6, 7, 8], 2],
  [[2, 4, 6, 8, 10], 8],
] as Array<[number[], number]>) {
  mediumFill.push(
    fillDraft(
      'statistics-probability',
      'medium',
      `数据 $${data.join(',')}$ 的方差是 ______。`,
      `$${variance}$`,
      [String(variance)],
      `先求平均数 $\\bar x=${data.reduce((sum, value) => sum + value, 0) / data.length}$，再代入方差公式 $s^2=\\frac1n\\sum(x_i-\\bar x)^2=${variance}$。`,
      '先求平均数，再求偏差平方的平均数。',
      '忘记除以数据个数。',
    ),
  );
}

for (const [description, probability] of [
  ['袋中有 $4$ 个红球和 $1$ 个白球，任摸一个球，摸到红球', '4/5'],
  ['掷一枚骰子，向上一面的点数小于 $3$', '1/3'],
  ['同时掷两枚硬币，两枚都正面向上', '1/4'],
  ['从 $1$ 到 $10$ 的整数中任取一个数，取到大于 $7$ 的数', '3/10'],
  ['从 $1$ 到 $6$ 的整数中任取一个数，取到 $3$ 的倍数', '1/3'],
] as Array<[string, string]>) {
  const [a, b] = probability.split('/');
  const latex = frac(Number(a), Number(b));
  mediumFill.push(
    fillDraft(
      'statistics-probability',
      'medium',
      `${description}的概率是 ______。`,
      `$${latex}$`,
      [probability],
      `先确定所有等可能结果的总数，再数出符合条件的结果数，所求概率为 $${latex}$。`,
      '概率等于符合条件的结果数除以所有等可能结果的总数。',
      '没有数清所有等可能结果，或没有约分。',
    ),
  );
}

const mediumSolve: Draft[] = [];

for (const [x, y, x1, y1, length] of [
  [3, 4, -4, 3, 5],
  [4, 3, -3, 4, 5],
  [6, 8, -8, 6, 10],
  [8, 15, -15, 8, 17],
  [5, 12, -12, 5, 13],
  [12, 16, -16, 12, 20],
]) {
  mediumSolve.push(
    solveDraft(
      'transformations',
      'medium',
      `在平面直角坐标系中，已知点 $A(${x},${y})$，将线段 $OA$ 绕原点 $O$ 逆时针旋转 $90^\\circ$ 得到线段 $OA'$。写出点 $A'$ 的坐标及线段 $OA$ 的长。`,
      `$A'(${x1},${y1})$，$OA=${length}$`,
      `绕原点逆时针旋转 $90^\\circ$ 时，$(x,y)\\mapsto(-y,x)$，所以 $A'(${x1},${y1})$。由勾股定理 $OA=\\sqrt{${x}^2+${y}^2}=${length}$。`,
      '先按旋转规律求坐标，再用勾股定理求线段长。',
      [
        '写出旋转坐标变换',
        `得到 $A'(${x1},${y1})$`,
        '用勾股定理求 $OA$',
        `得到 $OA=${length}$`,
      ],
      '旋转后坐标符号出错，或求线段长时忘记开平方。',
    ),
  );
}

for (const [data, mean, variance] of [
  [[2, 3, 4, 5, 6], 4, 2],
  [[3, 4, 5, 6, 7], 5, 2],
  [[4, 5, 6, 7, 8], 6, 2],
  [[2, 4, 6, 8, 10], 6, 8],
  [[1, 3, 5, 7, 9], 5, 8],
  [[5, 6, 7, 8, 9], 7, 2],
] as Array<[number[], number, number]>) {
  mediumSolve.push(
    solveDraft(
      'statistics-probability',
      'medium',
      `求数据 $${data.join(',')}$ 的平均数、中位数和方差。`,
      `平均数为 $${mean}$，中位数为 $${mean}$，方差为 $${variance}$`,
      `平均数 $\\bar x=\\frac{${data.join('+')}}{${data.length}}=${mean}$。数据已按从小到大排列，最中间的数是 $${mean}$，所以中位数为 $${mean}$。方差 $s^2=\\frac1{${data.length}}[${data
        .map((value) => `(${value}-${mean})^2`)
        .join('+')}]=${variance}$。`,
      '分别按平均数、中位数、方差的定义计算。',
      [
        '求出平均数',
        '确定中位数',
        '列出方差计算式',
        `求得方差为 $${variance}$`,
      ],
      '方差忘记除以数据个数，或中位数没有先确认排序。',
    ),
  );
}

for (const sum of [4, 5, 6, 8, 9, 10]) {
  const ways = sum <= 7 ? sum - 1 : 13 - sum;
  mediumSolve.push(
    solveDraft(
      'statistics-probability',
      'medium',
      `同时掷两枚质地均匀的骰子，求两枚骰子点数之和为 $${sum}$ 的概率。`,
      `$${probabilityFraction(ways, 36)}$`,
      `两枚骰子的结果共有 $6\\times6=36$ 种等可能情况。点数之和为 $${sum}$ 的有 $${ways}$ 种，所以概率为 $\\frac{${ways}}{36}=${probabilityFraction(ways, 36)}$。`,
      '用有序数对列出所有等可能结果，再数出符合条件的结果数。',
      [
        '说明总结果数为 $36$',
        `数出和为 $${sum}$ 的结果数为 $${ways}$`,
        '代入概率公式',
        '约分写出结果',
      ],
      '只数无序组合，漏掉交换顺序的情况。',
    ),
  );
}

for (const [red, white] of [
  [3, 2],
  [4, 2],
  [2, 3],
  [4, 3],
  [5, 1],
  [3, 4],
]) {
  const total = red + white;
  const numerator = combinationsOfTwo(red);
  const denominator = combinationsOfTwo(total);
  const result = probabilityFraction(numerator, denominator);
  mediumSolve.push(
    solveDraft(
      'statistics-probability',
      'medium',
      `一个不透明的袋中有 $${red}$ 个红球和 $${white}$ 个白球，这些球除颜色外都相同。从袋中先后摸出两个球，第一次摸出后不放回，求两次都摸到红球的概率。`,
      `$${result}$`,
      `第一次摸到红球的概率为 $\\frac{${red}}{${total}}$，此时袋中剩下 $${total - 1}$ 个球，其中红球剩 $${red - 1}$ 个，第二次摸到红球的概率为 $\\frac{${red - 1}}{${total - 1}}$。所以两次都摸到红球的概率为 $\\frac{${red}}{${total}}\\times\\frac{${red - 1}}{${total - 1}}=\\frac{${numerator}}{${denominator}}=${result}$。`,
      '不放回摸球时，第二次摸球的总数和红球数都要减 $1$。',
      [
        '写出第一次摸到红球的概率',
        '写出第二次摸到红球的概率',
        '利用乘法公式计算两次都红球的概率',
        '约分写出结果',
      ],
      '忘记不放回，第二次仍然使用原来的总数或红球数。',
    ),
  );
}

const hardChoice: Draft[] = [];

for (const [x, y, mx, my] of [
  [3, 1, 1, 2],
  [2, 4, 0, 2],
  [-1, 3, 1, 1],
  [4, 5, 2, 3],
  [5, 2, 3, 4],
  [0, -1, 2, 1],
  [-3, -2, -1, -2],
  [2, -3, 1, -1],
] as Array<[number, number, number, number]>) {
  const dx = x - mx;
  const dy = y - my;
  const x1 = mx - dy;
  const y1 = my + dx;
  const [correct, wrongs] = coordsOptions(x1, y1, [
    [mx + dy, my - dx],
    [mx + dy, my + dx],
    [mx - dx, my - dy],
  ]);
  hardChoice.push(
    choiceDraft(
      'transformations',
      'hard',
      `在平面直角坐标系中，将点 $A(${x},${y})$ 绕点 $M(${mx},${my})$ 逆时针旋转 $90^\\circ$ 得到点 $A'$，则点 $A'$ 的坐标为（　　）`,
      correct,
      wrongs,
      `把旋转中心平移到原点：向量 $\\overrightarrow{MA}=(${x}-${mx},${y}-${my})=(${dx},${dy})$。逆时针旋转 $90^\\circ$ 后变为 $(-${dy},${dx})=(${-dy},${dx})$，再加上点 $M$ 的坐标，得 $A'(${x1},${y1})$。`,
      '绕点 $M$ 旋转时，先求向量 $\\overrightarrow{MA}$，旋转后再加回 $M$ 的坐标。',
      '直接把点 $A$ 绕原点旋转，忘记旋转中心不是原点。',
      hardChoice.length,
    ),
  );
}

const combinedTransformCases: Array<[number, number, number, number, string, string]> = [
  [2, -3, 2, 3, '先关于 $y$ 轴对称，再绕原点旋转 $180^\\circ$', '关于 $y$ 轴对称得 $(-2,-3)$，绕原点旋转 $180^\\circ$ 得 $(2,3)$。'],
  [-4, 1, 1, -4, '先关于 $x$ 轴对称，再绕原点逆时针旋转 $90^\\circ$', '关于 $x$ 轴对称得 $(-4,-1)$，逆时针旋转 $90^\\circ$ 得 $(1,-4)$。'],
  [3, 5, 3, -4, '先绕原点顺时针旋转 $90^\\circ$，再向左平移 $2$ 个单位长度、向下平移 $1$ 个单位长度', '顺时针旋转 $90^\\circ$ 得 $(5,-3)$，再向左平移 $2$、向下平移 $1$ 得 $(3,-4)$。'],
  [-2, 4, 3, -4, '先向右平移 $5$ 个单位长度，再关于 $x$ 轴对称', '向右平移 $5$ 个单位长度得 $(3,4)$，再关于 $x$ 轴对称得 $(3,-4)$。'],
  [1, -2, 1, 2, '先绕原点旋转 $180^\\circ$，再关于 $y$ 轴对称', '旋转 $180^\\circ$ 得 $(-1,2)$，关于 $y$ 轴对称得 $(1,2)$。'],
  [6, 2, -6, 1, '先关于原点对称，再向上平移 $3$ 个单位长度', '关于原点对称得 $(-6,-2)$，向上平移 $3$ 个单位长度得 $(-6,1)$。'],
];

for (const [x, y, x1, y1, description, solution] of combinedTransformCases) {
  const [correct, wrongs] = coordsOptions(x1, y1, [
    [-x, -y],
    [x1 + 1, y1],
    [x1, y1 - 1],
  ]);
  hardChoice.push(
    choiceDraft(
      'transformations',
      'hard',
      `在平面直角坐标系中，将点 $(${x},${y})$ ${description}，所得点的坐标是（　　）`,
      correct,
      wrongs,
      `按顺序逐步变换：${solution}`,
      '把每一步变换都写成一个坐标变化，逐步计算。',
      '跳过中间步骤，或把某一步的坐标变化用错。',
      hardChoice.length,
    ),
  );
}

for (const [variance, factor] of [
  [4, 2],
  [2, 3],
  [3, 2],
  [1, 4],
  [5, 2],
  [2, 5],
]) {
  const correct = variance * factor * factor;
  hardChoice.push(
    choiceDraft(
      'statistics-probability',
      'hard',
      `已知一组数据的方差为 $${variance}$，若将这组数据中的每个数据都乘 $${factor}$，则新数据的方差为（　　）`,
      `$${correct}$`,
      numericWrongs(correct, [variance * factor, variance, correct + 2]),
      `设原数据为 $x_1,x_2,\\cdots,x_n$，平均数为 $\\bar x$，则新数据 $${factor}x_1,${factor}x_2,\\cdots,${factor}x_n$ 的平均数为 $${factor}\\bar x$。新方差 $s'^2=\\frac1n\\sum(${factor}x_i-${factor}\\bar x)^2=${factor * factor}s^2=${factor * factor}\\times${variance}=${correct}$。`,
      '每个数据都乘 $k$ 时，平均数乘 $k$，方差乘 $k^2$。',
      '把方差也乘 $k$，忘记方差要乘 $k^2$。',
      hardChoice.length,
    ),
  );
}

for (const [red, white] of [
  [5, 2],
  [4, 4],
  [3, 5],
  [6, 2],
  [5, 3],
  [4, 1],
]) {
  const total = red + white;
  const numerator = combinationsOfTwo(red);
  const denominator = combinationsOfTwo(total);
  const result = probabilityFraction(numerator, denominator);
  hardChoice.push(
    choiceDraft(
      'statistics-probability',
      'hard',
      `一个不透明的袋中有 $${red}$ 个红球和 $${white}$ 个白球，这些球除颜色外都相同。从袋中先后摸出两个球，第一次摸出后不放回，则两次都摸到红球的概率是（　　）`,
      `$${result}$`,
      [
        `$${probabilityFraction(red, total)}$`,
        `$${probabilityFraction(combinationsOfTwo(red), denominator * 2)}$`,
        `$${probabilityFraction(red - 1, total - 1)}$`,
      ],
      `第一次摸到红球的概率为 $\\frac{${red}}{${total}}$，不放回后再摸到红球的概率为 $\\frac{${red - 1}}{${total - 1}}$，所以两次都摸到红球的概率为 $\\frac{${red}}{${total}}\\times\\frac{${red - 1}}{${total - 1}}=${probabilityFraction(numerator, denominator)}$。`,
      '不放回摸球，第二次的总数少 $1$，红球数也少 $1$。',
      '把不放回误当成放回，两次都用相同的概率相乘。',
      hardChoice.length,
    ),
  );
}

const hardFill: Draft[] = [];

for (const [x, y, mx, my] of [
  [2, 1, 1, 0],
  [4, 2, 2, 1],
  [-1, 4, 1, 2],
  [5, 3, 2, 2],
  [0, -2, 1, 1],
] as Array<[number, number, number, number]>) {
  const dx = x - mx;
  const dy = y - my;
  const x1 = mx - dy;
  const y1 = my + dx;
  hardFill.push(
    fillDraft(
      'transformations',
      'hard',
      `在平面直角坐标系中，将点 $A(${x},${y})$ 绕点 $M(${mx},${my})$ 逆时针旋转 $90^\\circ$ 得到点 $A'$，则 $A'$ 的坐标为 ______。`,
      `$(${x1},${y1})$`,
      [`(${x1},${y1})`, `${x1},${y1}`, `（${x1}，${y1}）`],
      `向量 $\\overrightarrow{MA}=(${dx},${dy})$，逆时针旋转 $90^\\circ$ 后变为 $(${-dy},${dx})$，再加回点 $M$ 的坐标，得 $A'(${x1},${y1})$。`,
      '绕点 $M$ 旋转：先算 $\\overrightarrow{MA}$，旋转后再加回 $M$ 的坐标。',
      '直接把点 $A$ 按绕原点的规律旋转。',
    ),
  );
}

for (const [red, white] of [
  [2, 2],
  [3, 1],
  [2, 4],
]) {
  const total = red + white;
  const probability = probabilityFraction(combinationsOfTwo(red), combinationsOfTwo(total));
  hardFill.push(
    fillDraft(
      'statistics-probability',
      'hard',
      `一个不透明的袋中有 $${red}$ 个红球和 $${white}$ 个白球，这些球除颜色外都相同。从袋中先后摸出两个球，第一次摸出后不放回，则两次都摸到红球的概率为 ______。`,
      `$${probability}$`,
      [probability],
      `第一次摸到红球的概率为 $\\frac{${red}}{${total}}$，不放回后第二次摸到红球的概率为 $\\frac{${red - 1}}{${total - 1}}$，所以所求概率为 $\\frac{${red}}{${total}}\\times\\frac{${red - 1}}{${total - 1}}=${probability}$。`,
      '不放回时第二次的总数和红球数都减 $1$。',
      '忘记不放回，第二次仍按原来的数量计算。',
    ),
  );
}

for (const [data, variance] of [
  [[2, 4, 6, 8], 5],
  [[2, 3, 4, 5, 6], 2],
  [[3, 5, 7, 9, 11], 8],
] as Array<[number[], number]>) {
  hardFill.push(
    fillDraft(
      'statistics-probability',
      'hard',
      `数据 $${data.join(',')}$ 的方差为 ______。`,
      `$${variance}$`,
      [String(variance)],
      `平均数 $\\bar x=${data.reduce((sum, value) => sum + value, 0) / data.length}$，方差 $s^2=\\frac1{${data.length}}\\sum(x_i-\\bar x)^2=${variance}$。`,
      '先求平均数，再求各数据与平均数之差的平方的平均数。',
      '忘记除以数据个数，或平方计算错误。',
    ),
  );
}

const hardSolve: Draft[] = [];

for (const [x, y, x1, y1, radius] of [
  [3, 4, -4, 3, 5],
  [4, 3, -3, 4, 5],
  [6, 8, -8, 6, 10],
  [5, 12, -12, 5, 13],
  [8, 15, -15, 8, 17],
]) {
  const path = piFraction(radius, 2);
  const area = piFraction(radius * radius, 4);
  hardSolve.push(
    solveDraft(
      'transformations',
      'hard',
      `在平面直角坐标系中，点 $B(${x},${y})$ 绕原点 $O$ 逆时针旋转 $90^\\circ$ 得到点 $B'$。求点 $B'$ 的坐标，以及点 $B$ 旋转到点 $B'$ 所经过的路径长和线段 $OB$ 扫过的面积。`,
      `$B'(${x1},${y1})$，路径长为 $${path}$，面积为 $${area}$`,
      `由勾股定理 $OB=\\sqrt{${x}^2+${y}^2}=${radius}$。绕原点逆时针旋转 $90^\\circ$ 时，$(x,y)\\mapsto(-y,x)$，所以 $B'(${x1},${y1})$。点 $B$ 经过的路径是以 $O$ 为圆心、$OB=${radius}$ 为半径的四分之一圆弧，路径长为 $\\frac14\\times2\\pi\\times${radius}=${path}$；线段 $OB$ 扫过的图形是圆心角为 $90^\\circ$ 的扇形，面积为 $\\frac14\\pi\\times${radius}^2=${area}$。`,
      '旋转 $90^\\circ$ 得到四分之一圆弧和四分之一圆扇形。',
      [
        '由勾股定理求出 $OB$',
        '利用旋转坐标规律求 $B\'$ 的坐标',
        '判断路径为四分之一圆弧并求路径长',
        '判断扫过图形为扇形并求面积',
      ],
      '把点 $B$ 的路径当成线段 $BB\'$，或把扫过面积当成三角形面积。',
    ),
  );
}

for (const sum of [2, 3, 11, 12]) {
  const ways = sum <= 7 ? sum - 1 : 13 - sum;
  hardSolve.push(
    solveDraft(
      'statistics-probability',
      'hard',
      `同时掷两枚质地均匀的骰子，求两枚骰子点数之和为 $${sum}$ 的概率。`,
      `$${probabilityFraction(ways, 36)}$`,
      `两枚骰子共有 $6\\times6=36$ 种等可能结果。点数之和为 $${sum}$ 的结果有 $${ways}$ 种，所以概率为 $\\frac{${ways}}{36}=${probabilityFraction(ways, 36)}$。`,
      '列出有序数对，数清和为指定值的所有情况。',
      [
        '确定总结果数为 $36$',
        `数出和为 $${sum}$ 的情况数为 $${ways}$`,
        '代入概率公式',
        '约分写出答案',
      ],
      '把有序数对当成无序组合，或数错情况数。',
    ),
  );
}

hardSolve.push(
  solveDraft(
    'statistics-probability',
    'hard',
    '同时掷两枚质地均匀的骰子，求两枚骰子点数之和大于 $10$ 的概率。',
    `$${probabilityFraction(3, 36)}$`,
    '两枚骰子共有 $6\\times6=36$ 种等可能结果。点数之和大于 $10$ 的情况有 $(5,6),(6,5),(6,6)$，共 $3$ 种，所以概率为 $\\frac{3}{36}=\\frac{1}{12}$。',
    '列出有序数对，找出点数和大于 $10$ 的所有情况。',
    [
      '确定总结果数为 $36$',
      '数出点数和大于 $10$ 的情况数为 $3$',
      '代入概率公式',
      '约分写出答案 $\\frac{1}{12}$',
    ],
    '漏掉 $(5,6)$ 与 $(6,5)$ 中的一种，或把 $36$ 当成无序组合数。',
  ),
);

for (const [average, variance, factor, shift] of [
  [4, 3, 3, 2],
  [5, 2, 2, -1],
  [6, 5, 2, 3],
  [3, 4, 5, -2],
]) {
  const newAverage = factor * average + shift;
  const newVariance = factor * factor * variance;
  hardSolve.push(
    solveDraft(
      'statistics-probability',
      'hard',
      `已知一组数据的平均数为 $${average}$，方差为 $${variance}$。将这组数据中的每个数都乘 $${factor}$，再加 $${shift}$，得到一组新数据。求新数据的平均数和方差。`,
      `新平均数为 $${newAverage}$，新方差为 $${newVariance}$`,
      `设原数据为 $x_1,x_2,\\cdots,x_n$，平均数为 $\\bar x=${average}$，方差为 $s^2=${variance}$。新数据为 $${factor}x_i${shift >= 0 ? '+' : ''}${shift}$，其平均数 $\\bar x'=${factor}\\times${average}${shift >= 0 ? '+' : ''}${shift}=${newAverage}$，方差 $s'^2=${factor}^2\\times${variance}=${newVariance}$。`,
      '每个数据乘 $k$ 再加 $b$，平均数变为 $k\\bar x+b$，方差变为 $k^2s^2$。',
      [
        '写出平均数随线性变换的规律',
        '求出新平均数',
        '写出方差随线性变换的规律',
        '求出新方差',
      ],
      '把方差也加上 $b$，或只乘 $k$ 而忘记平方。',
    ),
  );
}

export function buildTransformBank(): Draft[] {
  return [
    ...pack('transform/basic/choice', basicChoice, 25),
    ...pack('transform/basic/fill', basicFill, 10),
    ...pack('transform/basic/solve', basicSolve, 14),
    ...pack('transform/medium/choice', mediumChoice, 38),
    ...pack('transform/medium/fill', mediumFill, 20),
    ...pack('transform/medium/solve', mediumSolve, 24),
    ...pack('transform/hard/choice', hardChoice, 26),
    ...pack('transform/hard/fill', hardFill, 11),
    ...pack('transform/hard/solve', hardSolve, 14),
  ];
}

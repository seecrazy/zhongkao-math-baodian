import {
  choiceDraft,
  fillDraft,
  frac,
  numericWrongs,
  pack,
  solveDraft,
  type Draft,
} from './helpers';

/* ------------------------------------------------------------------ */
/* 04 三角形                                                           */
/* ------------------------------------------------------------------ */

const basicChoice: Draft[] = [];

const rightTriples: Array<[number, number, number]> = [
  [3, 4, 5],
  [6, 8, 10],
  [9, 12, 15],
  [5, 12, 13],
  [10, 24, 26],
  [8, 15, 17],
  [7, 24, 25],
  [12, 16, 20],
  [12, 35, 37],
  [20, 21, 29],
  [9, 40, 41],
];

for (const [a, b, c] of rightTriples) {
  const common = `在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$AC=${b}$，$BC=${a}$，`;
  basicChoice.push(
    choiceDraft(
      'right-triangles',
      'basic',
      `${common}则 $\\sin A=$（　　）`,
      `$${frac(a, c)}$`,
      [`$${frac(b, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`],
      `由勾股定理得 $AB=\\sqrt{${b}^2+${a}^2}=${c}$。$\\sin A=\\frac{BC}{AB}=${frac(a, c)}$。`,
      '$\\sin A$ 等于 $\\angle A$ 的对边除以斜边。',
      '把对边与邻边混淆，写成 $\\cos A$ 或 $\\tan A$。',
      basicChoice.length,
    ),
  );
  basicChoice.push(
    choiceDraft(
      'right-triangles',
      'basic',
      `${common}则 $\\cos A=$（　　）`,
      `$${frac(b, c)}$`,
      [`$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`],
      `由勾股定理得 $AB=\\sqrt{${b}^2+${a}^2}=${c}$。$\\cos A=\\frac{AC}{AB}=${frac(b, c)}$。`,
      '$\\cos A$ 等于 $\\angle A$ 的邻边除以斜边。',
      '把邻边与对边混淆，写成 $\\sin A$ 或 $\\tan A$。',
      basicChoice.length,
    ),
  );
}

basicChoice.push(
  choiceDraft(
    'congruence-similarity',
    'basic',
    '两个相似三角形的面积比为 $9:25$，则它们的对应边之比为（　　）',
    '$3:5$',
    ['$9:25$', '$5:3$', '$81:625$'],
    '相似三角形的面积比等于对应边比的平方。对应边比为 $\\sqrt{9}:\\sqrt{25}=3:5$。',
    '面积比是边长比的平方，开方即可得到边长比。',
    '直接把面积比当成对应边之比。',
    basicChoice.length,
  ),
);

const basicFill: Draft[] = [];

for (const [small, large] of [
  [4, 9],
  [5, 11],
  [6, 13],
  [7, 15],
]) {
  const perimeter = 2 * large + small;
  basicFill.push(
    fillDraft(
      'congruence-similarity',
      'basic',
      `等腰三角形的两条边长分别为 $${small}$ 和 $${large}$，则它的周长为 ______。`,
      `$${perimeter}$`,
      [String(perimeter)],
      `若腰长为 $${small}$，则三边为 $${small},${small},${large}$，但 $${small}+${small}<${large}$，不能构成三角形。因此腰长为 $${large}$，周长为 $${large}+${large}+${small}=${perimeter}$。`,
      '先用三角形三边关系判断哪一条边可以作为腰。',
      '直接相加得到错误周长，没有检验能否构成三角形。',
    ),
  );
}

for (const [a, b] of [
  [4, 9],
  [6, 10],
  [7, 12],
  [5, 13],
]) {
  const lower = b - a;
  const upper = a + b;
  basicFill.push(
    fillDraft(
      'congruence-similarity',
      'basic',
      `若三角形的两边长分别为 $${a}$ 和 $${b}$，第三边长为 $x$，则 $x$ 的取值范围是 ______。`,
      `$${lower}<x<${upper}$`,
      [`${lower}<x<${upper}`, `x>${lower}且x<${upper}`],
      `由三角形三边关系，第三边大于两边之差且小于两边之和，即 $${b}-${a}<x<${a}+${b}$，所以 $${lower}<x<${upper}$。`,
      '第三边大于两边之差，小于两边之和。',
      '只写出一个边界，漏掉另一个限制。',
    ),
  );
}

for (const [a, b, c] of [
  [6, 8, 10],
  [5, 12, 13],
]) {
  basicFill.push(
    fillDraft(
      'right-triangles',
      'basic',
      `在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$AC=${b}$，$BC=${a}$，则 $AB=$ ______。`,
      `$${c}$`,
      [String(c)],
      `由勾股定理，$AB=\\sqrt{AC^2+BC^2}=\\sqrt{${b}^2+${a}^2}=${c}$。`,
      '直角三角形中，斜边的平方等于两直角边平方和。',
      '把斜边当成直角边，或忘记开平方。',
    ),
  );
}

const basicSolve: Draft[] = [];

for (const [a, b, c] of [
  [6, 8, 10],
  [5, 12, 13],
  [8, 15, 17],
  [9, 12, 15],
]) {
  basicSolve.push(
    solveDraft(
      'right-triangles',
      'basic',
      `在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$AC=${b}$，$BC=${a}$。求斜边 $AB$ 的长及 $\\sin A$ 的值。`,
      `$AB=${c}$，$\\sin A=${frac(a, c)}$`,
      `由勾股定理得 $AB=\\sqrt{AC^2+BC^2}=\\sqrt{${b}^2+${a}^2}=${c}$。又 $\\sin A=\\frac{\\angle A\\text{ 的对边}}{\\text{斜边}}=\\frac{BC}{AB}=${frac(a, c)}$。`,
      '先用勾股定理求斜边，再按“对边比斜边”写正弦。',
      [
        '由勾股定理求 $AB$',
        `得到 $AB=${c}$`,
        '明确 $\\sin A$ 的对边与斜边',
        `写出 $\\sin A=${frac(a, c)}$`,
      ],
      '求斜边时忘记开平方，或把正弦写成邻边比斜边。',
    ),
  );
}

for (const [waist, base, height, area] of [
  [10, 12, 8, 48],
  [13, 10, 12, 60],
  [13, 24, 5, 60],
  [17, 16, 15, 120],
]) {
  basicSolve.push(
    solveDraft(
      'congruence-similarity',
      'basic',
      `等腰三角形的腰长为 $${waist}$，底边长为 $${base}$，求底边上的高和三角形的面积。`,
      `$高为 ${height}$，面积为 ${area}$`,
      `作底边上的高 $AD$。由等腰三角形“三线合一”，$D$ 是 $BC$ 的中点，所以 $BD=\\frac{${base}}{2}=${base / 2}$。在 $\\mathrm{Rt}\\triangle ABD$ 中，$AD=\\sqrt{${waist}^2-${base / 2}^2}=${height}$。所以面积 $S=\\frac12\\times${base}\\times${height}=${area}$。`,
      '作底边上的高，利用等腰三角形三线合一得到直角三角形。',
      [
        '作底边上的高，说明垂足是底边中点',
        `在直角三角形中求出高为 $${height}$`,
        '代入三角形面积公式',
        `求得面积为 $${area}$`,
      ],
      '忘记等腰三角形三线合一，把底边直接当成直角边。',
    ),
  );
}

for (const [ratioA, ratioB, perimeter] of [
  [2, 3, 24],
  [3, 4, 48],
]) {
  const larger = ratioA < ratioB;
  const bigRatio = Math.max(ratioA, ratioB);
  const smallRatio = Math.min(ratioA, ratioB);
  const result = larger ? (perimeter * bigRatio) / smallRatio : (perimeter * smallRatio) / bigRatio;
  const stem = larger
    ? `两个相似三角形的相似比为 $${ratioA}:${ratioB}$，若较小三角形的周长为 $${perimeter}$，求较大三角形的周长。`
    : `两个相似三角形的相似比为 $${ratioA}:${ratioB}$，若较大三角形的周长为 $${perimeter}$，求较小三角形的周长。`;
  basicSolve.push(
    solveDraft(
      'congruence-similarity',
      'basic',
      stem,
      `$${result}$`,
      `相似三角形的周长比等于相似比。设所求周长为 $x$，由题意得比例式，解得 $x=${result}$。`,
      '相似三角形的周长比等于相似比，直接列比例式。',
      [
        '写出“相似三角形的周长比等于相似比”',
        '列出关于所求周长的比例式',
        `解得周长为 $${result}$`,
        '写出结论',
      ],
      '把面积比与周长比混淆，使用平方关系。',
    ),
  );
}

for (const [ratioA, ratioB, area] of [
  [1, 2, 5],
  [2, 5, 50],
]) {
  const result = area === 5 ? area * ratioB * ratioB : (area * ratioA * ratioA) / (ratioB * ratioB);
  const stem =
    area === 5
      ? `两个相似三角形的相似比为 $${ratioA}:${ratioB}$，若较小三角形的面积为 $${area}$，求较大三角形的面积。`
      : `两个相似三角形的相似比为 $${ratioA}:${ratioB}$，若较大三角形的面积为 $${area}$，求较小三角形的面积。`;
  basicSolve.push(
    solveDraft(
      'congruence-similarity',
      'basic',
      stem,
      `$${result}$`,
      `相似三角形的面积比等于相似比的平方。由相似比 $${ratioA}:${ratioB}$ 得面积比 $${ratioA * ratioA}:${ratioB * ratioB}$，列比例式解得面积为 $${result}$。`,
      '面积比等于相似比的平方。',
      [
        '写出面积比等于相似比的平方',
        `得到面积比 $${ratioA * ratioA}:${ratioB * ratioB}$`,
        '列比例式并求解',
        `写出结果 $${result}$`,
      ],
      '直接用相似比乘面积，忘记平方。',
    ),
  );
}

for (const m of [4, 5, 7]) {
  basicSolve.push(
    solveDraft(
      'congruence-similarity',
      'basic',
      `在 $\\triangle ABC$ 中，$D,E$ 分别是 $AB,AC$ 的中点。若 $DE=${m}$，求 $BC$ 的长。`,
      `$${2 * m}$`,
      `因为 $D,E$ 分别是 $AB,AC$ 的中点，所以 $DE$ 是 $\\triangle ABC$ 的中位线，$DE=\\frac12 BC$，所以 $BC=2DE=${2 * m}$。`,
      '找出三角形的中位线，用中位线定理。',
      [
        '指出 $DE$ 是 $\\triangle ABC$ 的中位线',
        '写出中位线定理 $DE=\\frac12 BC$',
        `代入 $DE=${m}$ 求 $BC$`,
        `写出 $BC=${2 * m}$`,
      ],
      '把中位线长度直接当成第三边，忘记乘 $2$。',
    ),
  );
}

const mediumChoice: Draft[] = [];

for (const [num, den, bc] of [
  [3, 4, 6],
  [4, 3, 8],
  [5, 12, 10],
  [12, 5, 12],
  [8, 15, 16],
  [15, 8, 30],
  [7, 24, 14],
  [24, 7, 48],
]) {
  const ac = (bc * den) / num;
  mediumChoice.push(
    choiceDraft(
      'right-triangles',
      'medium',
      `在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$\\tan A=${frac(num, den)}$，$BC=${bc}$，则 $AC=$（　　）`,
      `$${ac}$`,
      numericWrongs(ac, [bc, ac + 2, Math.abs(ac - bc)]),
      `$\\tan A=\\frac{BC}{AC}$，所以 $AC=\\frac{BC}{\\tan A}=${bc}\\div${frac(num, den)}=${ac}$。`,
      '$\\tan A$ 是对边比邻边，已知对边求邻边用除法。',
      '把正切值当成对边比邻边还是邻边比对边弄反。',
      mediumChoice.length,
    ),
  );
}

for (const [m, n, bc] of [
  [2, 3, 8],
  [3, 4, 9],
  [4, 5, 12],
  [3, 5, 6],
  [5, 7, 15],
  [2, 5, 10],
  [5, 8, 15],
  [7, 9, 21],
]) {
  const ef = (bc * n) / m;
  mediumChoice.push(
    choiceDraft(
      'congruence-similarity',
      'medium',
      `已知 $\\triangle ABC\\sim\\triangle DEF$，$AB:DE=${m}:${n}$，$BC=${bc}$，则 $EF=$（　　）`,
      `$${ef}$`,
      numericWrongs(ef, [bc, bc + n, Math.abs(ef - bc)]),
      `相似三角形对应边的比相等，$\\frac{AB}{DE}=\\frac{BC}{EF}=${m}:${n}$，所以 $EF=${bc}\\times\\frac{${n}}{${m}}=${ef}$。`,
      '按对应边顺序列比例式：$AB:DE=BC:EF$。',
      '把对应边的比写反，导致乘除颠倒。',
      mediumChoice.length,
    ),
  );
}

for (const perimeter of [24, 30, 36, 42, 48, 54]) {
  const result = perimeter / 2;
  mediumChoice.push(
    choiceDraft(
      'congruence-similarity',
      'medium',
      `若 $\\triangle ABC$ 的周长为 $${perimeter}$，$D,E,F$ 分别是三边的中点，则 $\\triangle DEF$ 的周长为（　　）`,
      `$${result}$`,
      numericWrongs(result, [perimeter, perimeter / 4, perimeter * 2]),
      `由三角形中位线定理，$\\triangle DEF$ 的三边分别为 $\\triangle ABC$ 三边的一半，所以周长也为一半，即 $${perimeter}\\div2=${result}$。`,
      '三条中位线把原三角形分成四个全等的小三角形。',
      '把中点三角形的周长当成原周长，或错误地除以 $4$。',
      mediumChoice.length,
    ),
  );
}

for (const [m, n, de] of [
  [2, 3, 4],
  [3, 2, 6],
  [1, 2, 5],
  [2, 1, 8],
  [3, 1, 6],
  [1, 3, 4],
  [2, 5, 4],
  [5, 2, 10],
]) {
  const bc = (de * (m + n)) / m;
  mediumChoice.push(
    choiceDraft(
      'congruence-similarity',
      'medium',
      `如图，在 $\\triangle ABC$ 中，$DE\\parallel BC$，$AD:DB=${m}:${n}$，$DE=${de}$，则 $BC=$（　　）`,
      `$${bc}$`,
      numericWrongs(bc, [de + n, de * 2, bc + de]),
      `因为 $DE\\parallel BC$，所以 $\\triangle ADE\\sim\\triangle ABC$，$\\frac{DE}{BC}=\\frac{AD}{AB}=\\frac{${m}}{${m + n}}$，所以 $BC=${de}\\times\\frac{${m + n}}{${m}}=${bc}$。`,
      '由平行线得相似三角形，注意 $AD:AB=DE:BC$。',
      '把 $AD:DB$ 直接当成 $AD:AB$，漏加一份。',
      mediumChoice.length,
    ),
  );
}

for (const hyp of [4, 6, 8, 10, 12]) {
  const result = hyp / 2;
  mediumChoice.push(
    choiceDraft(
      'right-triangles',
      'medium',
      `在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$\\angle A=30^\\circ$，$AB=${hyp}$，则 $BC=$（　　）`,
      `$${result}$`,
      numericWrongs(result, [hyp, hyp / 4, hyp * 0.75]),
      `在直角三角形中，$30^\\circ$ 角所对的直角边等于斜边的一半，所以 $BC=\\frac12 AB=${result}$。`,
      '$30^\\circ$ 角所对的直角边是斜边的一半。',
      '把 $30^\\circ$ 角所对的边与邻边弄反，使用了 $\\sqrt3$ 倍。',
      mediumChoice.length,
    ),
  );
}

const isoscelesTrigItems: Array<[number, number, 'sin' | 'cos' | 'tan', string, string[]]> = [
  [5, 8, 'sin', '$\\frac35$', ['$\\frac45$', '$\\frac34$', '$\\frac43$']],
  [5, 8, 'cos', '$\\frac45$', ['$\\frac35$', '$\\frac34$', '$\\frac43$']],
  [10, 12, 'tan', '$\\frac43$', ['$\\frac35$', '$\\frac45$', '$\\frac34$']],
  [13, 10, 'sin', '$\\frac{12}{13}$', ['$\\frac5{13}$', '$\\frac{12}{5}$', '$\\frac5{12}$']],
];

for (const [waist, base, fn, correct, wrongs] of isoscelesTrigItems) {
  mediumChoice.push(
    choiceDraft(
      'right-triangles',
      'medium',
      `在等腰 $\\triangle ABC$ 中，$AB=AC=${waist}$，$BC=${base}$，则 $\\${fn} B=$（　　）`.replace('\\sin', '\\sin').replace('\\cos', '\\cos').replace('\\tan', '\\tan'),
      correct,
      wrongs,
      `作底边 $BC$ 上的高 $AD$，则 $D$ 是 $BC$ 中点，$BD=${base / 2}$。由勾股定理 $AD=\\sqrt{${waist}^2-${base / 2}^2}=${Math.sqrt(waist * waist - (base / 2) ** 2)}$。再在 $\\mathrm{Rt}\\triangle ABD$ 中按定义求 $\\${fn} B$。`,
      '作底边上的高，把等腰三角形转化为直角三角形。',
      '求三角函数时把对边、邻边、斜边对应错。',
      mediumChoice.length,
    ),
  );
}

const mediumFill: Draft[] = [];

for (const [m, n, area] of [
  [2, 3, 8],
  [2, 3, 12],
  [3, 4, 18],
  [3, 4, 27],
  [1, 2, 6],
  [5, 7, 25],
]) {
  const result = (area * n * n) / (m * m);
  mediumFill.push(
    fillDraft(
      'congruence-similarity',
      'medium',
      `两个相似三角形的相似比为 $${m}:${n}$，较小三角形的面积为 $${area}$，则较大三角形的面积为 ______。`,
      `$${result}$`,
      [String(result)],
      `相似三角形的面积比等于相似比的平方，即 $${m * m}:${n * n}$。设较大三角形面积为 $x$，则 $\\frac{${area}}{x}=\\frac{${m * m}}{${n * n}}$，解得 $x=${result}$。`,
      '面积比等于相似比的平方。',
      '直接用相似比乘面积，或把平方写在错误的位置。',
    ),
  );
}

const specialRightFill: Array<[string, string]> = [
  [
    '在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$\\angle A=30^\\circ$，$AB=8$，则 $BC=$ ______。',
    '4',
  ],
  [
    '在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$\\angle A=30^\\circ$，$AB=12$，则 $BC=$ ______。',
    '6',
  ],
  [
    '在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$\\angle A=45^\\circ$，$AC=5$，则 $BC=$ ______。',
    '5',
  ],
  [
    '在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$\\angle A=45^\\circ$，$AB=6\\sqrt2$，则 $AC=$ ______。',
    '6',
  ],
  [
    '在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$\\angle B=60^\\circ$，$AC=9$，则 $AB=$ ______。',
    '6\\sqrt3',
  ],
  [
    '在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$\\angle B=30^\\circ$，$AC=5$，则 $AB=$ ______。',
    '10',
  ],
];

for (const [stem, value] of specialRightFill) {
  const latex = value.includes('\\sqrt') ? `$${value}$` : `$${value}$`;
  const plain = value.replace('\\sqrt3', '√3');
  mediumFill.push(
    fillDraft(
      'right-triangles',
      'medium',
      stem,
      latex,
      [plain],
      `根据特殊角 $30^\\circ,45^\\circ,60^\\circ$ 的三角函数值，结合直角三角形边角关系，求得答案为 $${value}$。`,
      '画图明确 $30^\\circ,45^\\circ,60^\\circ$ 角所对的边与斜边的比例关系。',
      '把特殊角所对的边与邻边的倍数关系记混。',
    ),
  );
}

for (const [m, n, de] of [
  [1, 4, 3],
  [4, 1, 12],
  [3, 5, 6],
  [5, 3, 10],
]) {
  const bc = (de * (m + n)) / m;
  mediumFill.push(
    fillDraft(
      'congruence-similarity',
      'medium',
      `在 $\\triangle ABC$ 中，$DE\\parallel BC$，$AD:DB=${m}:${n}$，$DE=${de}$，则 $BC=$ ______。`,
      `$${bc}$`,
      [String(bc)],
      `由 $DE\\parallel BC$ 得 $\\triangle ADE\\sim\\triangle ABC$，所以 $\\frac{DE}{BC}=\\frac{AD}{AB}=\\frac{${m}}{${m + n}}$，解得 $BC=${bc}$。`,
      '平行线构造相似三角形，对应边成比例。',
      '把 $AD:DB$ 当成 $AD:AB$。',
    ),
  );
}

for (const [a, c, b] of [
  [9, 41, 40],
  [12, 37, 35],
  [20, 29, 21],
  [7, 25, 24],
  [8, 17, 15],
]) {
  mediumFill.push(
    fillDraft(
      'right-triangles',
      'medium',
      `在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$AC=${a}$，$AB=${c}$，则 $BC=$ ______。`,
      `$${b}$`,
      [String(b)],
      `由勾股定理，$BC=\\sqrt{AB^2-AC^2}=\\sqrt{${c}^2-${a}^2}=${b}$。`,
      '斜边平方减去一条直角边平方，再开方。',
      '把斜边和直角边的位置放错。',
    ),
  );
}

const mediumSolve: Draft[] = [];

for (const [num, den, ac] of [
  [3, 4, 8],
  [5, 12, 24],
]) {
  const bc = (ac * num) / den;
  const ab = Math.round(Math.sqrt(ac * ac + bc * bc));
  mediumSolve.push(
    solveDraft(
      'right-triangles',
      'medium',
      `在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$\\tan A=${frac(num, den)}$，$AC=${ac}$，求 $BC$ 和 $AB$。`,
      `$BC=${bc}$，$AB=${ab}$`,
      `因为 $\\tan A=\\frac{BC}{AC}=${frac(num, den)}$，所以 $BC=${ac}\\times${frac(num, den)}=${bc}$。再由勾股定理 $AB=\\sqrt{${ac}^2+${bc}^2}=${ab}$。`,
      '先用正切定义求另一条直角边，再用勾股定理求斜边。',
      [
        '写出 $\\tan A=\\frac{BC}{AC}$',
        `求得 $BC=${bc}$`,
        '在直角三角形中使用勾股定理',
        `求得 $AB=${ab}$`,
      ],
      '把正切值用反，或者求斜边时出错。',
    ),
  );
}

for (const [num, den, bcValue] of [
  [3, 4, 12],
  [8, 15, 30],
]) {
  const ac = (bcValue * num) / den;
  const ab = Math.round(Math.sqrt(ac * ac + bcValue * bcValue));
  mediumSolve.push(
    solveDraft(
      'right-triangles',
      'medium',
      `在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$\\tan B=${frac(num, den)}$，$BC=${bcValue}$，求 $AC$ 和 $AB$。`,
      `$AC=${ac}$，$AB=${ab}$`,
      `因为 $\\tan B=\\frac{AC}{BC}=${frac(num, den)}$，所以 $AC=${bcValue}\\times${frac(num, den)}=${ac}$。由勾股定理 $AB=\\sqrt{${bcValue}^2+${ac}^2}=${ab}$。`,
      '注意 $\\tan B$ 是 $\\angle B$ 的对边 $AC$ 比邻边 $BC$。',
      [
        '写出 $\\tan B=\\frac{AC}{BC}$',
        `求得 $AC=${ac}$`,
        '使用勾股定理求斜边',
        `求得 $AB=${ab}$`,
      ],
      '把 $\\tan B$ 写成 $BC/AC$，导致求错。',
    ),
  );
}

mediumSolve.push(
  solveDraft(
    'right-triangles',
    'medium',
    '在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$\\tan A=\\frac{7}{24}$，$AC=48$，求 $BC$ 和 $AB$。',
    '$BC=14$，$AB=50$',
    '由 $\\tan A=\\frac{BC}{AC}=\\frac{7}{24}$，得 $BC=48\\times\\frac{7}{24}=14$。再由勾股定理 $AB=\\sqrt{48^2+14^2}=\\sqrt{2500}=50$。',
    '正切值已知时，先求另一条直角边，再求斜边。',
    ['写出 $BC=AC\\tan A$', '求得 $BC=14$', '使用勾股定理求斜边', '求得 $AB=50$'],
    '把 $48$ 和 $14$ 的平方和算错。',
  ),
);

for (const [m, n, pSmall, areaSmall, perimeterLarge, areaLarge] of [
  [3, 4, 24, 18, 32, 32],
  [2, 3, 45, 16, 30, 36],
  [1, 3, 12, 5, 36, 45],
  [4, 5, 32, 32, 40, 50],
  [3, 7, 21, 18, 49, 98],
]) {
  const smallPerim = m < n ? pSmall : perimeterLarge;
  const largePerim = m < n ? perimeterLarge : pSmall;
  const smallArea = m < n ? areaSmall : areaLarge;
  const largeArea = m < n ? areaLarge : areaSmall;
  const stem =
    m < n
      ? `两个相似三角形的相似比为 $${m}:${n}$，较小三角形的周长为 $${smallPerim}$，面积为 $${smallArea}$，求较大三角形的周长和面积。`
      : `两个相似三角形的相似比为 $${m}:${n}$，较大三角形的周长为 $${largePerim}$，面积为 $${largeArea}$，求较小三角形的周长和面积。`;
  mediumSolve.push(
    solveDraft(
      'congruence-similarity',
      'medium',
      stem,
      `较小三角形周长为 $${smallPerim}$，面积为 $${smallArea}$；较大三角形周长为 $${largePerim}$，面积为 $${largeArea}$`,
      `相似三角形的周长比等于相似比 $${m}:${n}$，面积比等于相似比的平方 $${m * m}:${n * n}$。由周长关系求得较小、较大三角形的周长分别为 $${smallPerim}$、$${largePerim}$；由面积比求得面积分别为 $${smallArea}$、$${largeArea}$。`,
      '周长比等于相似比，面积比等于相似比的平方。',
      [
        '写出周长比等于相似比',
        '分别求两个三角形的周长',
        '写出面积比等于相似比的平方',
        '分别求两个三角形的面积',
      ],
      '把面积比当成相似比，或周长比与面积比混用。',
    ),
  );
}

const specialRightSolve: Array<[string, string, string]> = [
  [
    '在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$\\angle A=30^\\circ$，$AB=10$，求 $BC$、$AC$ 及 $\\triangle ABC$ 的面积。',
    '$BC=5$，$AC=5\\sqrt3$，面积为 $\\frac{25\\sqrt3}{2}$',
    '$BC$ 是 $30^\\circ$ 角所对的直角边，所以 $BC=\\frac12 AB=5$。由勾股定理 $AC=\\sqrt{10^2-5^2}=5\\sqrt3$。面积 $S=\\frac12\\times5\\times5\\sqrt3=\\frac{25\\sqrt3}{2}$。',
  ],
  [
    '在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$\\angle A=45^\\circ$，$AB=8$，求 $BC$、$AC$ 及 $\\triangle ABC$ 的面积。',
    '$BC=AC=4\\sqrt2$，面积为 $16$',
    '因为 $\\angle A=45^\\circ$，所以 $\\triangle ABC$ 是等腰直角三角形，$BC=AC$。设 $BC=AC=x$，则 $x^2+x^2=8^2$，解得 $x=4\\sqrt2$。面积 $S=\\frac12\\times(4\\sqrt2)^2=16$。',
  ],
  [
    '在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$\\angle A=60^\\circ$，$BC=6\\sqrt3$，求 $AB$、$AC$ 及 $\\triangle ABC$ 的面积。',
    '$AB=12$，$AC=6$，面积为 $18\\sqrt3$',
    '因为 $\\angle A=60^\\circ$，所以 $\\angle B=30^\\circ$，$AC$ 是 $30^\\circ$ 角所对的直角边。由 $\\sin A=\\frac{BC}{AB}$ 得 $AB=\\frac{6\\sqrt3}{\\sin60^\\circ}=12$，$AC=\\frac12 AB=6$。面积 $S=\\frac12\\times6\\times6\\sqrt3=18\\sqrt3$。',
  ],
  [
    '在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$\\angle B=30^\\circ$，$AC=4$，求 $AB$、$BC$ 及 $\\triangle ABC$ 的面积。',
    '$AB=8$，$BC=4\\sqrt3$，面积为 $8\\sqrt3$',
    '$AC$ 是 $30^\\circ$ 角所对的直角边，所以 $AB=2AC=8$。由勾股定理 $BC=\\sqrt{8^2-4^2}=4\\sqrt3$。面积 $S=\\frac12\\times4\\times4\\sqrt3=8\\sqrt3$。',
  ],
  [
    '在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$\\angle B=45^\\circ$，$AC=6$，求 $BC$、$AB$ 及 $\\triangle ABC$ 的面积。',
    '$BC=6$，$AB=6\\sqrt2$，面积为 $18$',
    '因为 $\\angle B=45^\\circ$，所以 $\\triangle ABC$ 是等腰直角三角形，$BC=AC=6$。由勾股定理 $AB=\\sqrt{6^2+6^2}=6\\sqrt2$。面积 $S=\\frac12\\times6\\times6=18$。',
  ],
];

for (const [stem, answer, solution] of specialRightSolve) {
  mediumSolve.push(
    solveDraft('right-triangles', 'medium', stem, answer, solution, '根据特殊角的三角函数值或等腰直角三角形的性质求解。', [
      '根据特殊角确定边之间的关系',
      '用勾股定理或三角函数求另一条边',
      '正确写出各边长度',
      '代入面积公式求面积',
    ], '把 $30^\\circ$ 角对的边与邻边倍数记反，或面积忘记除以 $2$。'),
  );
}

for (const [a, b, c] of [
  [3, 4, 5],
  [5, 12, 13],
  [6, 8, 10],
  [8, 15, 17],
  [7, 24, 25],
]) {
  const h = frac(a * b, c);
  mediumSolve.push(
    solveDraft(
      'right-triangles',
      'medium',
      `在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle ACB=90^\\circ$，$BC=${a}$，$AC=${b}$，$CD\\perp AB$ 于点 $D$，求斜边上的高 $CD$。`,
      `$CD=${h}$`,
      `由勾股定理 $AB=\\sqrt{${a}^2+${b}^2}=${c}$。又 $S_{\\triangle ABC}=\\frac12 BC\\cdot AC=\\frac12 AB\\cdot CD$，所以 $CD=\\frac{BC\\cdot AC}{AB}=\\frac{${a}\\times${b}}{${c}}=${h}$。`,
      '用等面积法：两条直角边乘积等于斜边乘斜边上的高。',
      [
        '由勾股定理求斜边',
        `得到 $AB=${c}$`,
        '用等面积法列式',
        `求出 $CD=${h}$`,
      ],
      '忘记等面积法，或把斜边和高相乘后没有除以斜边。',
    ),
  );
}

for (const [m, n, bc] of [
  [2, 3, 15],
  [3, 2, 20],
  [1, 2, 18],
  [3, 4, 21],
  [2, 5, 28],
]) {
  const de = (bc * m) / (m + n);
  mediumSolve.push(
    solveDraft(
      'congruence-similarity',
      'medium',
      `在 $\\triangle ABC$ 中，$D,E$ 分别在边 $AB,AC$ 上，$DE\\parallel BC$。若 $AD:DB=${m}:${n}$，$BC=${bc}$，求 $DE$ 的长及 $\\triangle ADE$ 与 $\\triangle ABC$ 的周长比。`,
      `$DE=${de}$，周长比为 $${m}:${m + n}$`,
      `由 $DE\\parallel BC$ 得 $\\triangle ADE\\sim\\triangle ABC$，相似比为 $\\frac{AD}{AB}=\\frac{${m}}{${m + n}}$，即周长比为 $${m}:${m + n}$。于是 $\\frac{DE}{${bc}}=\\frac{${m}}{${m + n}}$，解得 $DE=${de}$。`,
      '平行于三角形一边的直线截得的三角形与原三角形相似。',
      [
        '由平行得到 $\\triangle ADE\\sim\\triangle ABC$',
        '写出相似比 $\\frac{AD}{AB}$ 并化简',
        `由对应边比例求出 $DE=${de}$`,
        '写出周长比',
      ],
      '把 $AD:DB$ 直接当作相似比。',
    ),
  );
}

const hardChoice: Draft[] = [];

for (const [ad, bd] of [
  [4, 9],
  [2, 8],
  [3, 12],
  [5, 20],
  [8, 18],
  [6, 24],
  [9, 16],
  [12, 27],
]) {
  const cd = Math.sqrt(ad * bd);
  hardChoice.push(
    choiceDraft(
      'right-triangles',
      'hard',
      `在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle ACB=90^\\circ$，$CD\\perp AB$ 于点 $D$。若 $AD=${ad}$，$BD=${bd}$，则 $CD=$（　　）`,
      `$${cd}$`,
      numericWrongs(cd, [ad + bd, Math.abs(bd - ad), (ad + bd) / 2]),
      `由射影定理（或相似三角形）得 $CD^2=AD\\cdot BD=${ad}\\times${bd}=${ad * bd}$，所以 $CD=${cd}$。`,
      '直角三角形斜边上的高是两直角边在斜边上射影的比例中项。',
      '把 $CD^2=AD\\cdot BD$ 写成 $CD=AD+BD$ 或 $AD\\cdot BD$。',
      hardChoice.length,
    ),
  );
}

for (const [small, large] of [
  [4, 25],
  [9, 16],
  [16, 49],
  [25, 64],
  [1, 36],
  [9, 49],
  [16, 81],
  [25, 100],
]) {
  const a = Math.sqrt(small);
  const b = Math.sqrt(large);
  hardChoice.push(
    choiceDraft(
      'congruence-similarity',
      'hard',
      `若两个相似三角形的面积比是 $${small}:${large}$，则它们的对应边之比是（　　）`,
      `$${a}:${b}$`,
      [`$${small}:${large}$`, `$${b}:${a}$`, `$${small * small}:${large * large}$`],
      `相似三角形的面积比等于对应边比的平方，所以对应边比为 $\\sqrt{${small}}:\\sqrt{${large}}=${a}:${b}$。`,
      '面积比开平方得到对应边之比。',
      '把面积比直接当作边长比，或把顺序写反。',
      hardChoice.length,
    ),
  );
}

for (const [num, den, bc] of [
  [3, 5, 6],
  [4, 5, 8],
  [5, 13, 10],
  [12, 13, 24],
  [8, 17, 16],
  [15, 17, 30],
  [7, 25, 14],
  [24, 25, 48],
]) {
  const ab = (bc * den) / num;
  hardChoice.push(
    choiceDraft(
      'right-triangles',
      'hard',
      `在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$\\sin A=${frac(num, den)}$，$BC=${bc}$，则 $AB=$（　　）`,
      `$${ab}$`,
      numericWrongs(ab, [bc, ab / 2, bc + num]),
      `$\\sin A=\\frac{BC}{AB}$，所以 $AB=\\frac{BC}{\\sin A}=${bc}\\div${frac(num, den)}=${ab}$。`,
      '已知对边和正弦值，斜边等于对边除以正弦值。',
      '用乘法代替除法，或者把正弦的对边与斜边位置弄反。',
      hardChoice.length,
    ),
  );
}

for (const [ad, ab] of [
  [1, 9],
  [2, 18],
  [4, 9],
  [3, 12],
  [2, 8],
  [4, 25],
  [8, 18],
]) {
  const ac = Math.sqrt(ad * ab);
  hardChoice.push(
    choiceDraft(
      'congruence-similarity',
      'hard',
      `如图，在 $\\triangle ABC$ 中，点 $D$ 在边 $AB$ 上，且 $\\angle ACD=\\angle B$。若 $AD=${ad}$，$AB=${ab}$，则 $AC=$（　　）`,
      `$${ac}$`,
      numericWrongs(ac, [ad + ab, ab - ad, ab / 2]),
      `因为 $\\angle A$ 是公共角，$\\angle ACD=\\angle B$，所以 $\\triangle ACD\\sim\\triangle ABC$。于是 $\\frac{AC}{AB}=\\frac{AD}{AC}$，即 $AC^2=AD\\cdot AB=${ad}\\times${ab}=${ad * ab}$，所以 $AC=${ac}$。`,
      '寻找“母子型”相似三角形，写出 $AC^2=AD\\cdot AB$。',
      '把对应边写错，得到 $AC^2=AD\\cdot DB$。',
      hardChoice.length,
    ),
  );
}

const hardFill: Draft[] = [];

for (const [ad, bd] of [
  [1, 4],
  [1, 9],
  [1, 16],
  [4, 25],
  [9, 25],
  [16, 25],
  [9, 36],
  [16, 49],
  [25, 64],
]) {
  const cd = Math.sqrt(ad * bd);
  hardFill.push(
    fillDraft(
      'right-triangles',
      'hard',
      `在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle ACB=90^\\circ$，$CD\\perp AB$ 于点 $D$。若 $AD=${ad}$，$BD=${bd}$，则 $CD=$ ______。`,
      `$${cd}$`,
      [String(cd)],
      `由射影定理得 $CD^2=AD\\cdot BD=${ad}\\times${bd}=${ad * bd}$，所以 $CD=${cd}$。`,
      '斜边上的高的平方等于它在斜边上分成的两条线段之积。',
      '把 $CD^2=AD\\cdot BD$ 误写成 $CD=AD\\cdot BD$。',
    ),
  );
}

const hardSolve: Draft[] = [];

for (const [a, b, c] of [
  [6, 8, 10],
  [5, 12, 13],
  [8, 15, 17],
  [9, 12, 15],
]) {
  const cd = frac(a * b, c);
  const ad = frac(b * b, c);
  const bd = frac(a * a, c);
  hardSolve.push(
    solveDraft(
      'right-triangles',
      'hard',
      `在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle ACB=90^\\circ$，$CD\\perp AB$ 于点 $D$，$AC=${b}$，$BC=${a}$。求 $AB$、$CD$、$AD$、$BD$ 的长。`,
      `$AB=${c}$，$CD=${cd}$，$AD=${ad}$，$BD=${bd}$`,
      `由勾股定理 $AB=\\sqrt{${b}^2+${a}^2}=${c}$。由面积关系 $\\frac12 AC\\cdot BC=\\frac12 AB\\cdot CD$，得 $CD=\\frac{${b}\\times${a}}{${c}}=${cd}$。又由射影定理 $AC^2=AD\\cdot AB$，得 $AD=\\frac{${b}^2}{${c}}=${ad}$；同理 $BD=\\frac{${a}^2}{${c}}=${bd}$。`,
      '先用勾股定理求斜边，再用等面积法求高，最后用射影定理求两段投影。',
      [
        '由勾股定理求出斜边',
        '用等面积法求斜边上的高',
        '用射影定理求 $AD$',
        '用射影定理或 $BD=AB-AD$ 求 $BD$',
      ],
      '把射影定理中的对应边写反，或者最后没有检验 $AD+BD=AB$。',
    ),
  );
}

for (const [ad, ab] of [
  [1, 16],
  [4, 16],
  [9, 16],
  [16, 25],
]) {
  const ac = Math.sqrt(ad * ab);
  const ratio = `${ac}:${ab}`;
  hardSolve.push(
    solveDraft(
      'congruence-similarity',
      'hard',
      `如图，在 $\\triangle ABC$ 中，点 $D$ 在边 $AB$ 上，且 $\\angle ACD=\\angle B$。若 $AD=${ad}$，$AB=${ab}$，求 $AC$ 的长及 $CD:BC$ 的值。`,
      `$AC=${ac}$，$CD:BC=${ratio}`,
      `因为 $\\angle A$ 是公共角，$\\angle ACD=\\angle B$，所以 $\\triangle ACD\\sim\\triangle ABC$。由对应边成比例 $\\frac{AC}{AB}=\\frac{AD}{AC}$，得 $AC^2=AD\\cdot AB=${ad}\\times${ab}$，所以 $AC=${ac}$。由相似三角形对应边成比例，$\\frac{CD}{BC}=\\frac{AC}{AB}=${ratio}$。`,
      '先证明“母子型”相似，再利用对应边成比例。',
      [
        '证明 $\\triangle ACD\\sim\\triangle ABC$',
        '由 $AC^2=AD\\cdot AB$ 求出 $AC$',
        '写出对应边 $CD$ 与 $BC$ 的比例',
        '化简得到 $CD:BC$',
      ],
      '相似三角形的对应边没有按对应顶点顺序写。',
    ),
  );
}

for (const [m, n, twoSum, areaDiff] of [
  [2, 3, 40, 10],
  [3, 5, 32, 32],
  [2, 5, 42, 21],
  [3, 4, 49, 14],
]) {
  const smallP = (twoSum * m) / (m + n);
  const largeP = (twoSum * n) / (m + n);
  const k = areaDiff / (n * n - m * m);
  const smallS = m * m * k;
  const largeS = n * n * k;
  hardSolve.push(
    solveDraft(
      'congruence-similarity',
      'hard',
      `两个相似三角形的相似比为 $${m}:${n}$，它们的周长和为 $${twoSum}$，面积差为 $${areaDiff}$。求这两个三角形的周长和面积。`,
      `较小三角形：周长 $${smallP}$，面积 $${smallS}$；较大三角形：周长 $${largeP}$，面积 $${largeS}$`,
      `设两个三角形的相似比为 $${m}:${n}$，则周长比为 $${m}:${n}$。周长和为 $${twoSum}$，按比例分配得两个周长分别为 $${smallP}$ 和 $${largeP}$。面积比为 $${m * m}:${n * n}$，设较小面积为 $${m * m}k$，较大面积为 $${n * n}k$，由面积差得 $(${n * n}-${m * m})k=${areaDiff}$，解得 $k=${k}$，所以两个面积分别为 $${smallS}$ 和 $${largeS}$。`,
      '周长按相似比分配，面积按相似比的平方分配。',
      [
        '写出周长比等于相似比并分配周长',
        '写出面积比等于相似比的平方',
        '根据面积差列方程求出每份面积',
        '写出两个三角形的周长和面积',
      ],
      '把面积按相似比分配，或周长差与面积差混用。',
    ),
  );
}

export function buildTriangleBank(): Draft[] {
  return [
    ...pack('triangle/basic/choice', basicChoice, 23),
    ...pack('triangle/basic/fill', basicFill, 10),
    ...pack('triangle/basic/solve', basicSolve, 15),
    ...pack('triangle/medium/choice', mediumChoice, 39),
    ...pack('triangle/medium/fill', mediumFill, 21),
    ...pack('triangle/medium/solve', mediumSolve, 25),
    ...pack('triangle/hard/choice', hardChoice, 31),
    ...pack('triangle/hard/fill', hardFill, 9),
    ...pack('triangle/hard/solve', hardSolve, 12),
  ];
}

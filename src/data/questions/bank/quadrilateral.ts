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
/* 05 四边形                                                           */
/* ------------------------------------------------------------------ */

const basicChoice: Draft[] = [];

for (const angle of [40, 50, 55, 65, 70, 75, 80, 100]) {
  const other = 180 - angle;
  basicChoice.push(
    choiceDraft(
      'parallelograms',
      'basic',
      `在 $\\square ABCD$ 中，$\\angle A=${angle}^\\circ$，则 $\\angle B=$（　　）`,
      `$${other}^\\circ$`,
      [`$${angle}^\\circ$`, '$90^\\circ$', `$${360 - angle}^\\circ$`],
      `平行四边形的邻角互补，所以 $\\angle B=180^\\circ-\\angle A=180^\\circ-${angle}^\\circ=${other}^\\circ$。`,
      '平行四边形的对边平行，同旁内角互补。',
      '把邻角看成相等，或误用对角相等。',
      basicChoice.length,
    ),
  );
}

for (const sides of [5, 6, 7, 8, 9, 10, 11, 12]) {
  const sum = (sides - 2) * 180;
  basicChoice.push(
    choiceDraft(
      'parallelograms',
      'basic',
      `一个多边形的内角和为 $${sum}^\\circ$，则这个多边形的边数是（　　）`,
      `$${sides}$`,
      numericWrongs(sides, [sides + 1, sides - 1, sides + 2]),
      `设这个多边形有 $n$ 条边，由内角和公式 $(n-2)\\times180^\\circ=${sum}^\\circ$，解得 $n=${sides}$。`,
      '多边形内角和公式为 $(n-2)\\times180^\\circ$。',
      '把内角和公式记成 $n\\times180^\\circ$。',
      basicChoice.length,
    ),
  );
}

for (const [a, b] of [
  [6, 8],
  [4, 10],
  [5, 12],
  [8, 12],
  [10, 16],
  [6, 14],
  [9, 12],
  [12, 16],
]) {
  const area = (a * b) / 2;
  basicChoice.push(
    choiceDraft(
      'parallelograms',
      'basic',
      `菱形的两条对角线长分别为 $${a}$ 和 $${b}$，则它的面积是（　　）`,
      `$${area}$`,
      numericWrongs(area, [a * b, a + b, area * 2]),
      `菱形的面积等于两条对角线乘积的一半，所以 $S=\\frac12\\times${a}\\times${b}=${area}$。`,
      '菱形面积公式：两条对角线长的乘积除以 $2$。',
      '把对角线乘积除以 $2$ 漏掉，或当成边长直接相乘。',
      basicChoice.length,
    ),
  );
}

for (const [leg, other, diagonal] of [
  [6, 8, 10],
  [5, 12, 13],
  [9, 12, 15],
  [8, 15, 17],
]) {
  basicChoice.push(
    choiceDraft(
      'parallelograms',
      'basic',
      `矩形 $ABCD$ 的对角线 $AC=${diagonal}$，边 $AB=${leg}$，则 $BC=$（　　）`,
      `$${other}$`,
      numericWrongs(other, [leg, diagonal, diagonal + leg]),
      `因为矩形四个角都是直角，在 $\\mathrm{Rt}\\triangle ABC$ 中由勾股定理 $BC=\\sqrt{AC^2-AB^2}=\\sqrt{${diagonal}^2-${leg}^2}=${other}$。`,
      '矩形的对角线、长、宽构成直角三角形。',
      '把对角线当成另一条直角边。',
      basicChoice.length,
    ),
  );
}

const basicFill: Draft[] = [];

for (const n of [5, 6, 8, 9, 10, 12]) {
  const angle = 360 / n;
  basicFill.push(
    fillDraft(
      'parallelograms',
      'basic',
      `正 $${n}$ 边形的每个外角是 ______。`,
      `$${angle}^\\circ$`,
      [`${angle}`, `${angle}°`],
      `任意多边形的外角和都是 $360^\\circ$，正 $${n}$ 边形的每个外角相等，所以为 $360^\\circ\\div${n}=${angle}^\\circ$。`,
      '多边形的外角和固定为 $360^\\circ$。',
      '把正多边形的外角和当成内角和，或直接用 $180^\\circ$ 减去。',
    ),
  );
}

for (const [sum, angleB] of [
  [200, 80],
  [240, 60],
  [260, 50],
]) {
  basicFill.push(
    fillDraft(
      'parallelograms',
      'basic',
      `在 $\\square ABCD$ 中，若 $\\angle A+\\angle C=${sum}^\\circ$，则 $\\angle B=$ ______。`,
      `$${angleB}^\\circ$`,
      [`${angleB}`, `${angleB}°`],
      `平行四边形的对角相等，所以 $\\angle A=\\angle C=${sum / 2}^\\circ$。又邻角互补，$\\angle B=180^\\circ-${sum / 2}^\\circ=${angleB}^\\circ$。`,
      '先利用对角相等求出 $\\angle A$，再用邻角互补求 $\\angle B$。',
      '把 $\\angle A+\\angle C$ 当成两个邻角之和。',
    ),
  );
}

const basicSolve: Draft[] = [];

for (const [m, n] of [
  [2, 3],
  [1, 2],
  [3, 7],
  [4, 5],
  [2, 7],
]) {
  const a = (180 * m) / (m + n);
  const b = (180 * n) / (m + n);
  basicSolve.push(
    solveDraft(
      'parallelograms',
      'basic',
      `在 $\\square ABCD$ 中，$\\angle A:\\angle B=${m}:${n}$。求 $\\angle A$ 和 $\\angle B$ 的度数。`,
      `$\\angle A=${a}^\\circ$，$\\angle B=${b}^\\circ$`,
      `平行四边形的邻角互补，所以 $\\angle A+\\angle B=180^\\circ$。设 $\\angle A=${m}k$，$\\angle B=${n}k$，则 $${m + n}k=180$，解得 $k=${180 / (m + n)}$。所以 $\\angle A=${a}^\\circ$，$\\angle B=${b}^\\circ$。`,
      '平行四边形的邻角互补，按比例分配 $180^\\circ$。',
      [
        '写出 $\\angle A+\\angle B=180^\\circ$',
        `设 $\\angle A=${m}k$，$\\angle B=${n}k$ 并列方程`,
        `解出 $\\angle A=${a}^\\circ$，$\\angle B=${b}^\\circ$`,
        '写出结论',
      ],
      '把邻角互补记成邻角相等。',
    ),
  );
}

for (const [a, b, side, perimeter, area] of [
  [18, 80, 41, 164, 720],
  [24, 70, 37, 148, 840],
  [20, 48, 26, 104, 480],
  [30, 72, 39, 156, 1080],
]) {
  basicSolve.push(
    solveDraft(
      'parallelograms',
      'basic',
      `菱形的两条对角线长分别为 $${a}$ 和 $${b}$，求它的边长、周长和面积。`,
      `边长为 $${side}$，周长为 $${perimeter}$，面积为 $${area}$`,
      `菱形的对角线互相垂直且平分，设交点为 $O$，则 $AO=${a / 2}$，$BO=${b / 2}$。在 $\\mathrm{Rt}\\triangle AOB$ 中，边长为 $\\sqrt{${a / 2}^2+${b / 2}^2}=${side}$，所以周长为 $4\\times${side}=${perimeter}$，面积为 $\\frac12\\times${a}\\times${b}=${area}$。`,
      '菱形对角线互相垂直平分，把菱形分成四个全等的直角三角形。',
      [
        '指出对角线互相垂直且平分',
        '用勾股定理求出边长',
        '计算周长',
        '用对角线乘积的一半求面积',
      ],
      '把对角线长直接当成边长，或计算面积时漏掉除以 $2$。',
    ),
  );
}

for (const [a, b, area] of [
  [4, 6, 12],
  [6, 8, 24],
  [10, 12, 60],
  [8, 14, 56],
]) {
  basicSolve.push(
    solveDraft(
      'parallelograms',
      'basic',
      `矩形 $ABCD$ 的边长分别为 $AB=${a}$，$BC=${b}$，$E,F,G,H$ 分别是各边的中点，顺次连接得到四边形 $EFGH$。判断四边形 $EFGH$ 的形状，并求它的面积。`,
      `四边形 $EFGH$ 是菱形，面积为 $${area}$`,
      `连接矩形的两条对角线，由三角形中位线定理，$EF=GH=\\frac12 AC$，$FG=HE=\\frac12 BD$。矩形对角线相等，所以 $EF=FG=GH=HE$，四边形 $EFGH$ 是菱形。它的面积等于矩形面积的一半，即 $\\frac12\\times${a}\\times${b}=${area}$。`,
      '中点四边形的边等于原四边形对角线的一半；连接矩形对角线可判断边长关系。',
      [
        '连接 $AC,BD$，利用三角形中位线定理',
        '说明 $EF=FG=GH=HE$，判定为菱形',
        `求出面积为矩形面积的一半，即 $${area}$`,
        '写出结论',
      ],
      '只说明中点四边形是平行四边形，没有利用矩形对角线相等说明四边相等。',
    ),
  );
}

const mediumChoice: Draft[] = [];

for (const side of [2, 3, 4, 5]) {
  mediumChoice.push(
    choiceDraft(
      'parallelograms',
      'medium',
      `在菱形 $ABCD$ 中，$\\angle ABC=60^\\circ$，$AB=${side}$，则对角线 $AC$ 的长为（　　）`,
      `$${side}$`,
      [`$${2 * side}$`, `$${side}\\sqrt3$`, `$${side / 2}$`],
      `因为 $AB=BC=${side}$，且 $\\angle ABC=60^\\circ$，所以 $\\triangle ABC$ 是等边三角形，$AC=${side}$。`,
      '有一个角是 $60^\\circ$ 的菱形，连接该角对应的对角线可得到等边三角形。',
      '把较短对角线与较长对角线记反。',
      mediumChoice.length,
    ),
  );
}

for (const side of [2, 3, 4, 5]) {
  mediumChoice.push(
    choiceDraft(
      'parallelograms',
      'medium',
      `在菱形 $ABCD$ 中，$\\angle ABC=60^\\circ$，$AB=${side}$，则对角线 $BD$ 的长为（　　）`,
      `$${side}\\sqrt3$`,
      [`$${side}$`, `$${2 * side}$`, `$${frac(side, 2)}`],
      `连接 $AC$ 交 $BD$ 于点 $O$。由 $\\angle ABC=60^\\circ$，$AB=BC$，得 $\\triangle ABC$ 是等边三角形，$AC=${side}$，所以 $AO=${side}/2$。菱形对角线互相垂直，在 $\\mathrm{Rt}\\triangle AOB$ 中，$BO=\\sqrt{${side}^2-(${side}/2)^2}=${frac(side, 2)}\\sqrt3$，所以 $BD=2BO=${side}\\sqrt3$。`,
      '先利用等边三角形求出半条对角线，再用勾股定理求另一条。',
      '把菱形的两条对角线长度关系记反。',
      mediumChoice.length,
    ),
  );
}

for (const [perimeter, ab] of [
  [24, 5],
  [30, 7],
  [36, 10],
  [40, 11],
  [46, 13],
  [52, 15],
  [60, 18],
  [64, 20],
]) {
  const bc = (perimeter - 2 * ab) / 2;
  mediumChoice.push(
    choiceDraft(
      'parallelograms',
      'medium',
      `$\\square ABCD$ 的周长为 $${perimeter}$，$AB=${ab}$，则 $BC=$（　　）`,
      `$${bc}$`,
      numericWrongs(bc, [ab, perimeter / 4, perimeter - ab]),
      `平行四边形的对边相等，周长等于相邻两边之和的 $2$ 倍，所以 $2(AB+BC)=${perimeter}$，代入 $AB=${ab}$ 得 $BC=${bc}$。`,
      '平行四边形的对边相等，周长 $=2(AB+BC)$。',
      '把周长当成 $AB+BC$，忘记乘 $2$。',
      mediumChoice.length,
    ),
  );
}

for (const ab of [3, 4, 5, 6, 7, 8]) {
  const diagonal = 2 * ab;
  mediumChoice.push(
    choiceDraft(
      'parallelograms',
      'medium',
      `矩形 $ABCD$ 的对角线 $AC,BD$ 交于点 $O$，若 $\\angle AOB=60^\\circ$，$AB=${ab}$，则 $AC=$（　　）`,
      `$${diagonal}$`,
      numericWrongs(diagonal, [ab, ab * 4, ab * 3]),
      `矩形对角线相等且互相平分，所以 $OA=OB$。又 $\\angle AOB=60^\\circ$，所以 $\\triangle AOB$ 是等边三角形，$OA=AB=${ab}$，从而 $AC=2OA=${diagonal}$。`,
      '矩形的对角线相等且互相平分，找到等边三角形。',
      '把 $AB$ 当成整条对角线，忘记乘 $2$。',
      mediumChoice.length,
    ),
  );
}

for (const [diagonal, area, answer] of [
  ['2\\sqrt2', 4, 4],
  ['4\\sqrt2', 16, 16],
  ['6\\sqrt2', 36, 36],
  ['10', 50, 50],
  ['2\\sqrt5', 10, 10],
  ['4\\sqrt5', 40, 40],
] as Array<[string, number, number]>) {
  mediumChoice.push(
    choiceDraft(
      'parallelograms',
      'medium',
      `正方形的对角线长为 $${diagonal}$，则它的面积为（　　）`,
      `$${area}$`,
      numericWrongs(answer, [answer * 2, answer / 2, answer + 2]),
      `正方形的面积等于对角线平方的一半，所以 $S=\\frac{${diagonal}^2}{2}=${area}$。`,
      '正方形面积也可以用“对角线平方的一半”来求。',
      '把对角线当成边长直接平方，忘记除以 $2$。',
      mediumChoice.length,
    ),
  );
}

for (const n of [6, 7, 8, 9, 10, 12]) {
  const result = n - 3;
  mediumChoice.push(
    choiceDraft(
      'parallelograms',
      'medium',
      `从 $${n}$ 边形的一个顶点出发，可以画出的对角线条数是（　　）`,
      `$${result}$`,
      numericWrongs(result, [n, n - 2, n - 1]),
      `$${n}$ 边形从一个顶点出发，不能连接自身和相邻的两个顶点，所以可以画 $${n}-3=${result}$ 条对角线。`,
      '从一个顶点出发，排除自身及与它相邻的两个顶点。',
      '把对角线总条数公式与“从一个顶点出发”的条数混淆。',
      mediumChoice.length,
    ),
  );
}

const mediumFill: Draft[] = [];

for (const [a, b] of [
  [4, 6],
  [6, 10],
  [8, 10],
  [8, 14],
  [10, 12],
  [12, 16],
]) {
  const area = (a * b) / 2;
  mediumFill.push(
    fillDraft(
      'parallelograms',
      'medium',
      `菱形的两条对角线长分别为 $${a}$ 和 $${b}$，则它的面积为 ______。`,
      `$${area}$`,
      [String(area)],
      `菱形的面积等于两条对角线乘积的一半，所以 $S=\\frac12\\times${a}\\times${b}=${area}$。`,
      '直接使用菱形面积公式。',
      '忘记除以 $2$。',
    ),
  );
}

for (const [base, height] of [
  [6, 4],
  [8, 5],
  [10, 7],
  [12, 9],
  [15, 8],
]) {
  const area = base * height;
  mediumFill.push(
    fillDraft(
      'parallelograms',
      'medium',
      `平行四边形的底边长为 $${base}$，这条底边上的高为 $${height}$，则它的面积为 ______。`,
      `$${area}$`,
      [String(area)],
      `平行四边形的面积等于底乘高，所以 $S=${base}\\times${height}=${area}$。`,
      '平行四边形的面积等于底乘对应的高。',
      '把底和高相加，或误乘 $2$。',
    ),
  );
}

for (const side of [4, 6, 8, 10, 12]) {
  const perimeter = 4 * side;
  const area = (side * side) / 2;
  mediumFill.push(
    fillDraft(
      'parallelograms',
      'medium',
      `菱形的周长为 $${perimeter}$，一个内角为 $30^\\circ$，则它的面积为 ______。`,
      `$${area}$`,
      [String(area)],
      `菱形的四条边相等，所以边长为 $${perimeter}\\div4=${side}$。菱形面积等于边长乘对应的高，高为 $${side}\\sin30^\\circ=${side / 2}$，所以面积 $S=${side}\\times${side / 2}=${area}$。`,
      '先由周长求边长，再利用 $30^\\circ$ 角求高。',
      '把 $30^\\circ$ 角所对的高当成边长乘 $\\sin30^\\circ$ 以外的值。',
    ),
  );
}

for (const side of [2, 3, 4, 5, 6]) {
  mediumFill.push(
    fillDraft(
      'parallelograms',
      'medium',
      `正方形的边长为 $${side}$，则它的对角线长为 ______。`,
      `$${side}\\sqrt2$`,
      [`${side}√2`, `${side}sqrt2`],
      `正方形的对角线把正方形分成两个等腰直角三角形，由勾股定理对角线长为 $\\sqrt{${side}^2+${side}^2}=${side}\\sqrt2$。`,
      '正方形对角线与两条边构成等腰直角三角形。',
      '把对角线写成边长的 $2$ 倍。',
    ),
  );
}

const mediumSolve: Draft[] = [];

for (const [perimeter, m, n] of [
  [40, 2, 3],
  [48, 3, 5],
  [60, 1, 2],
  [56, 3, 4],
  [72, 2, 7],
]) {
  const k = perimeter / (2 * (m + n));
  const ab = m * k;
  const bc = n * k;
  mediumSolve.push(
    solveDraft(
      'parallelograms',
      'medium',
      `$\\square ABCD$ 的周长为 $${perimeter}$，且 $AB:BC=${m}:${n}$。求 $AB$ 和 $BC$ 的长。`,
      `$AB=${ab}$，$BC=${bc}$`,
      `平行四边形的对边相等，周长 $=2(AB+BC)=${perimeter}$，所以 $AB+BC=${perimeter / 2}$。设 $AB=${m}k$，$BC=${n}k$，则 $${m + n}k=${perimeter / 2}$，解得 $k=${k}$。所以 $AB=${ab}$，$BC=${bc}$。`,
      '利用平行四边形周长等于相邻两边之和的 $2$ 倍，再按比例分配。',
      [
        '写出 $AB+BC$ 等于周长的一半',
        '按比例设未知数列方程',
        '解出每份的大小',
        '求出 $AB$ 与 $BC$',
      ],
      '把周长直接当成 $AB+BC$。',
    ),
  );
}

for (const [a, b, side, perimeter, area] of [
  [6, 8, 5, 20, 24],
  [10, 24, 13, 52, 120],
  [12, 16, 10, 40, 96],
  [16, 30, 17, 68, 240],
  [18, 24, 15, 60, 216],
]) {
  mediumSolve.push(
    solveDraft(
      'parallelograms',
      'medium',
      `菱形的两条对角线长分别为 $${a}$ 和 $${b}$，求它的边长、周长和面积。`,
      `边长为 $${side}$，周长为 $${perimeter}$，面积为 $${area}$`,
      `菱形对角线互相垂直平分，半对角线分别为 $${a / 2}$ 和 $${b / 2}$。由勾股定理，边长 $=\\sqrt{${a / 2}^2+${b / 2}^2}=${side}$，所以周长 $=4\\times${side}=${perimeter}$，面积 $=\\frac12\\times${a}\\times${b}=${area}$。`,
      '菱形两条对角线互相垂直平分，用勾股定理求边长。',
      [
        '指出菱形对角线互相垂直平分',
        '用勾股定理求边长',
        '计算周长',
        '用对角线乘积的一半求面积',
      ],
      '把整条对角线当成直角边，忘记折半。',
    ),
  );
}

for (const side of [2, 4, 6, 8, 10]) {
  const diagonal = `${side}\\sqrt2`;
  const area = side * side;
  mediumSolve.push(
    solveDraft(
      'parallelograms',
      'medium',
      `正方形 $ABCD$ 的对角线 $AC=${diagonal}$，求它的边长和面积。`,
      `边长为 $${side}$，面积为 $${area}$`,
      `设正方形边长为 $x$，则 $x^2+x^2=(${diagonal})^2$，即 $2x^2=${2 * side * side}$，解得 $x=${side}$。面积为 $x^2=${area}$。`,
      '正方形对角线等于边长的 $\\sqrt2$ 倍，或直接用 $S=\\frac{d^2}{2}$。',
      [
        '在等腰直角三角形中用勾股定理',
        `求得边长为 $${side}$`,
        `由 $S=a^2$ 求面积`,
        `得出面积 $${area}$`,
      ],
      '把对角线直接当成边长。',
    ),
  );
}

for (const area of [20, 28, 36, 44, 50, 60]) {
  const result = area / 2;
  mediumSolve.push(
    solveDraft(
      'parallelograms',
      'medium',
      `四边形 $ABCD$ 的面积为 $${area}$，$E,F,G,H$ 分别是各边的中点，求四边形 $EFGH$ 的面积。`,
      `$${result}$`,
      '连接 $AC$。由三角形中位线定理，$EF\\parallel AC$，$EF=\\frac12 AC$；$GH\\parallel AC$，$GH=\\frac12 AC$。所以 $EF\\parallel GH$ 且 $EF=GH$，四边形 $EFGH$ 是平行四边形。同理它的面积为原四边形面积的一半，即 $\\frac12\\times${area}=${result}$。',
      '中点四边形的面积等于原四边形面积的一半，可连接对角线分割证明。',
      [
        '连接一条对角线，利用三角形中位线',
        '说明中点四边形是平行四边形',
        '指出其面积为原四边形面积的一半',
        `计算得到 $${result}$`,
      ],
      '误以为中点四边形面积是原四边形面积的 $\\frac14$。',
    ),
  );
}

for (const [ab, bc] of [
  [6, 8],
  [8, 6],
  [12, 16],
  [16, 12],
  [10, 24],
  [24, 10],
]) {
  const af = frac(ab * ab + bc * bc, 2 * ab);
  mediumSolve.push(
    solveDraft(
      'quadrilateral-folding',
      'medium',
      `如图，在矩形 $ABCD$ 中，$AB=${ab}$，$BC=${bc}$，将 $\\triangle ABC$ 沿 $AC$ 折叠，点 $B$ 落在点 $E$ 处，$AE$ 与 $DC$ 交于点 $F$。求 $AF$ 的长。`,
      `$AF=${af}$`,
      `由折叠得 $\\angle EAC=\\angle BAC$。又 $AB\\parallel DC$，所以 $\\angle BAC=\\angle ACD$，从而 $\\angle EAC=\\angle ACD$，所以 $AF=CF$。设 $AF=x$，则 $DF=DC-CF=${ab}-x$，$AD=${bc}$。在 $\\mathrm{Rt}\\triangle ADF$ 中，$AD^2+DF^2=AF^2$，即 $${bc}^2+(${ab}-x)^2=x^2$，解得 $x=${af}$。`,
      '先由折叠和平行线得到 $AF=CF$，再在直角三角形中列方程。',
      [
        '由折叠和平行线说明 $AF=CF$',
        `设 $AF=x$，表示 $DF=${ab}-x$`,
        '在直角三角形中列勾股方程',
        `解出 $AF=${af}$`,
      ],
      '没有说明 $AF=CF$，或者把 $DF$ 写成 $${ab}+x$。',
    ),
  );
}

const hardChoice: Draft[] = [];

for (const [ab, bc] of [
  [4, 8],
  [3, 4],
  [5, 12],
  [8, 6],
  [6, 10],
  [8, 12],
]) {
  const de = frac(ab * ab + bc * bc, 2 * bc);
  const wrong1 = frac(ab * ab + bc * bc, 2 * ab);
  const wrong2 = frac(ab, 1);
  const wrong3 = frac(ab * ab + bc * bc, ab + bc);
  hardChoice.push(
    choiceDraft(
      'quadrilateral-folding',
      'hard',
      `如图，在矩形 $ABCD$ 中，$AB=${ab}$，$BC=${bc}$，将 $\\triangle BCD$ 沿 $BD$ 折叠，点 $C$ 落在点 $C'$ 处，$BC'$ 与 $AD$ 交于点 $E$。则 $DE=$（　　）`,
      `$${de}$`,
      [`$${wrong1}$`, `$${wrong2}$`, `$${wrong3}$`],
      `由折叠得 $\\angle C'BD=\\angle CBD$。又 $AD\\parallel BC$，所以 $\\angle CBD=\\angle ADB$，从而 $\\angle EBD=\\angle EDB$，所以 $EB=ED$。设 $DE=x$，则 $AE=${bc}-x$，$BE=x$。在 $\\mathrm{Rt}\\triangle ABE$ 中，$AB^2+AE^2=BE^2$，即 $${ab}^2+(${bc}-x)^2=x^2$，解得 $x=${de}$。`,
      '折叠得到等角，结合平行线得到等腰三角形，再列勾股方程。',
      '把 $AE$ 写成 $${bc}+x$，或忘记 $EB=ED$。',
      hardChoice.length,
    ),
  );
}

for (const side of [6, 8, 10, 12, 14, 16]) {
  hardChoice.push(
    choiceDraft(
      'parallelograms',
      'hard',
      `在菱形 $ABCD$ 中，$\\angle ABC=60^\\circ$，$AB=${side}$，则对角线 $BD$ 的长为（　　）`,
      `$${side}\\sqrt3$`,
      [`$${side}$`, `$${2 * side}$`, `$${frac(side, 2)}\\sqrt3$`],
      `由 $\\angle ABC=60^\\circ$，$AB=BC$，得 $\\triangle ABC$ 是等边三角形，$AC=${side}$，所以 $AO=${side / 2}$。菱形对角线互相垂直，在 $\\mathrm{Rt}\\triangle AOB$ 中，$BO=${frac(side, 2)}\\sqrt3$，所以 $BD=2BO=${side}\\sqrt3$。`,
      '较短对角线把菱形分成两个等边三角形，再用勾股定理求另一条。',
      '把较短对角线与较长对角线的长度弄反。',
      hardChoice.length,
    ),
  );
}

for (const side of [4, 6, 8, 10]) {
  hardChoice.push(
    choiceDraft(
      'quadrilateral-folding',
      'hard',
      `正方形 $ABCD$ 的边长为 $${side}$，点 $E$ 在边 $BC$ 上，将 $\\triangle ABE$ 沿 $AE$ 折叠，使点 $B$ 落在对角线 $AC$ 上的点 $F$ 处，则 $BE=$（　　）`,
      `$${side}(\\sqrt2-1)$`,
      [`$${side}(\\sqrt2+1)$`, `$${frac(side, 2)}$`, `$${side}(2-\\sqrt2)$`],
      `因为 $AC$ 是正方形的对角线，所以 $\\angle BAC=45^\\circ$。由折叠得 $AE$ 平分 $\\angle BAF$，所以 $\\angle BAE=22.5^\\circ$，$BE=AB\\tan22.5^\\circ=${side}(\\sqrt2-1)$。`,
      '折叠后 $AE$ 平分 $\\angle BAC$，利用 $\\tan22.5^\\circ=\\sqrt2-1$。',
      '把 $BE$ 与 $CE$ 混淆，$CE=${side}(2-\\sqrt2)$。',
      hardChoice.length,
    ),
  );
}

for (const area of [24, 32, 40, 48, 60]) {
  const result = area / 4;
  hardChoice.push(
    choiceDraft(
      'parallelograms',
      'hard',
      `$\\square ABCD$ 的面积为 $${area}$，对角线 $AC,BD$ 交于点 $O$，则 $\\triangle AOB$ 的面积为（　　）`,
      `$${result}$`,
      numericWrongs(result, [area, area / 2, area / 8]),
      '平行四边形的对角线互相平分，把平行四边形分成四个等面积的小三角形，所以 $S_{\\triangle AOB}=\\frac14 S_{\\square ABCD}=${result}$。',
      '平行四边形的两条对角线把它分成四个面积相等的三角形。',
      '把 $\\triangle AOB$ 的面积当成原面积的一半。',
      hardChoice.length,
    ),
  );
}

for (const [side, diagonal, other] of [
  [5, 6, 8],
  [5, 8, 6],
  [13, 10, 24],
  [13, 24, 10],
  [17, 16, 30],
  [17, 30, 16],
  [10, 12, 16],
  [25, 14, 48],
]) {
  hardChoice.push(
    choiceDraft(
      'parallelograms',
      'hard',
      `已知菱形的边长为 $${side}$，一条对角线长为 $${diagonal}$，则另一条对角线长为（　　）`,
      `$${other}$`,
      numericWrongs(other, [diagonal, side * 2, other / 2]),
      `菱形的对角线互相垂直平分。设两条对角线交于点 $O$，则 $AO=\\frac{${diagonal}}{2}=${diagonal / 2}$，边长为 $${side}$。在 $\\mathrm{Rt}\\triangle AOB$ 中，$BO=\\sqrt{${side}^2-${diagonal / 2}^2}=${other / 2}$，所以另一条对角线长为 $2\\times${other / 2}=${other}$。`,
      '菱形对角线互相垂直平分，用勾股定理求半条对角线后乘 $2$。',
      '求出半条对角线后忘记乘 $2$。',
      hardChoice.length,
    ),
  );
}

const hardFill: Draft[] = [];

for (const [ab, bc] of [
  [4, 6],
  [6, 12],
  [9, 12],
  [10, 15],
]) {
  const de = frac(ab * ab + bc * bc, 2 * bc);
  hardFill.push(
    fillDraft(
      'quadrilateral-folding',
      'hard',
      `如图，在矩形 $ABCD$ 中，$AB=${ab}$，$BC=${bc}$，将 $\\triangle BCD$ 沿 $BD$ 折叠，点 $C$ 落在点 $C'$ 处，$BC'$ 与 $AD$ 交于点 $E$。则 $DE=$ ______。`,
      `$${de}$`,
      [`${ab * ab + bc * bc}/${2 * bc}`, de],
      `由折叠和平行线得 $\\angle EBD=\\angle EDB$，所以 $EB=ED$。设 $DE=x$，则 $AE=${bc}-x$，$BE=x$。在 $\\mathrm{Rt}\\triangle ABE$ 中，$AB^2+AE^2=BE^2$，即 $${ab}^2+(${bc}-x)^2=x^2$，解得 $x=${de}$。`,
      '先证 $EB=ED$，再用勾股定理列方程。',
      '把 $AE$ 写成 $BC+x$，或解方程时符号出错。',
    ),
  );
}

for (const side of [4, 6, 8, 10]) {
  const area = side * side * Math.sqrt(3) / 2;
  const answer = `${side * side === 16 ? 8 : side * side === 36 ? 18 : side * side === 64 ? 32 : 50}\\sqrt3`;
  hardFill.push(
    fillDraft(
      'parallelograms',
      'hard',
      `菱形的边长为 $${side}$，一个内角为 $60^\\circ$，则它的面积为 ______。`,
      `$${answer}$`,
      [`${answer.replace('\\sqrt3', '√3')}`, `${side * side * Math.sqrt(3) / 2}`],
      `菱形的面积等于边长乘对应的高。高为 $${side}\\sin60^\\circ=${frac(side, 2).replace('$', '')}\\sqrt3$，所以面积 $S=${side}\\times${frac(side, 2)}\\sqrt3=${answer}$。`,
      '菱形是特殊的平行四边形，面积等于底乘高。',
      '把 $60^\\circ$ 角所对的高写成 $\\sin60^\\circ$ 以外的值。',
      { estimatedSeconds: 60 },
    ),
  );
  void area;
}

for (const area of [24, 40, 60]) {
  const result = area / 2;
  hardFill.push(
    fillDraft(
      'parallelograms',
      'hard',
      `四边形 $ABCD$ 的面积为 $${area}$，$E,F,G,H$ 分别是各边的中点，则四边形 $EFGH$ 的面积为 ______。`,
      `$${result}$`,
      [String(result)],
      '中点四边形的面积等于原四边形面积的一半，所以 $S_{EFGH}=\\frac12\\times${area}=${result}$。',
      '中点四边形与原四边形面积比为 $1:2$。',
      '误以为面积变为原来的四分之一。',
    ),
  );
}

const hardSolve: Draft[] = [];

for (const [ab, bc] of [
  [6, 8],
  [4, 8],
  [8, 6],
  [5, 12],
]) {
  const de = frac(ab * ab + bc * bc, 2 * bc);
  const area = frac(ab * (ab * ab + bc * bc), 4 * bc);
  hardSolve.push(
    solveDraft(
      'quadrilateral-folding',
      'hard',
      `如图，在矩形 $ABCD$ 中，$AB=${ab}$，$BC=${bc}$，将 $\\triangle BCD$ 沿 $BD$ 折叠，点 $C$ 落在点 $C'$ 处，$BC'$ 与 $AD$ 交于点 $E$。求 $DE$ 的长和重叠部分 $\\triangle BDE$ 的面积。`,
      `$DE=${de}$，$S_{\\triangle BDE}=${area}$`,
      `由折叠得 $\\angle C'BD=\\angle CBD$。又 $AD\\parallel BC$，所以 $\\angle CBD=\\angle ADB$，从而 $\\angle EBD=\\angle EDB$，所以 $EB=ED$。设 $DE=x$，则 $AE=${bc}-x$，$BE=x$。在 $\\mathrm{Rt}\\triangle ABE$ 中，$${ab}^2+(${bc}-x)^2=x^2$，解得 $DE=${de}$。$\\triangle BDE$ 以 $DE$ 为底时，高为 $AB=${ab}$，所以面积 $S=\\frac12\\times${de}\\times${ab}=${area}$。`,
      '由折叠和平行线判定等腰三角形，列勾股方程求 $DE$，再用面积公式。',
      [
        '由折叠和平行线证明 $EB=ED$',
        '设 $DE=x$，表示出 $AE$ 与 $BE$',
        '在直角三角形中列勾股方程并求出 $DE$',
        '以 $DE$ 为底、$AB$ 为高求三角形面积',
      ],
      '把重叠三角形的高误当成 $BC$。',
    ),
  );
}

for (const [a, b, side, perimeter, area] of [
  [14, 48, 25, 100, 336],
  [24, 32, 20, 80, 384],
  [30, 40, 25, 100, 600],
  [40, 42, 29, 116, 840],
]) {
  hardSolve.push(
    solveDraft(
      'parallelograms',
      'hard',
      `菱形的两条对角线长分别为 $${a}$ 和 $${b}$，求它的边长、周长和面积。`,
      `边长为 $${side}$，周长为 $${perimeter}$，面积为 $${area}$`,
      `菱形的对角线互相垂直平分，半对角线分别为 $${a / 2}$ 和 $${b / 2}$。由勾股定理边长 $=\\sqrt{${a / 2}^2+${b / 2}^2}=${side}$，周长 $=4\\times${side}=${perimeter}$，面积 $=\\frac12\\times${a}\\times${b}=${area}$。`,
      '利用菱形对角线互相垂直平分的性质，把问题转化为直角三角形。',
      [
        '写出半对角线长',
        '用勾股定理求边长',
        '求周长',
        '用对角线乘积的一半求面积',
      ],
      '用整条对角线当作直角边，或在面积公式中漏掉除以 $2$。',
    ),
  );
}

for (const side of [5, 8]) {
  const be = `${side}(\\sqrt2-1)`;
  const ce = `${side}(2-\\sqrt2)`;
  hardSolve.push(
    solveDraft(
      'quadrilateral-folding',
      'hard',
      `正方形 $ABCD$ 的边长为 $${side}$，点 $E$ 在边 $BC$ 上，将 $\\triangle ABE$ 沿 $AE$ 折叠，使点 $B$ 落在对角线 $AC$ 上的点 $F$ 处。求 $BE$ 和 $CE$ 的长。`,
      `$BE=${be}$，$CE=${ce}$`,
      `因为 $AC$ 是正方形的对角线，所以 $\\angle BAC=45^\\circ$。由折叠得 $AE$ 平分 $\\angle BAF$，所以 $\\angle BAE=22.5^\\circ$。在 $\\mathrm{Rt}\\triangle ABE$ 中，$BE=AB\\tan22.5^\\circ=${side}(\\sqrt2-1)$，所以 $CE=BC-BE=${side}-${side}(\\sqrt2-1)=${side}(2-\\sqrt2)$。`,
      '折叠使 $AE$ 平分 $45^\\circ$ 角，再用 $\\tan22.5^\\circ=\\sqrt2-1$。',
      [
        '说明 $AE$ 平分 $\\angle BAC$',
        '得到 $\\angle BAE=22.5^\\circ$',
        `求得 $BE=${be}$`,
        `求得 $CE=${ce}$`,
      ],
      '把 $CE$ 直接写成 $BE$，或忘记 $CE=BC-BE$。',
    ),
  );
}

for (const [a, b, area] of [
  [4, 6, 12],
  [6, 10, 30],
]) {
  hardSolve.push(
    solveDraft(
      'quadrilateral-folding',
      'hard',
      `矩形 $ABCD$ 中，$AB=${a}$，$BC=${b}$，$E,F,G,H$ 分别是边 $AB,BC,CD,DA$ 的中点。判断四边形 $EFGH$ 的形状，并求它的面积。`,
      `四边形 $EFGH$ 是菱形，面积为 $${area}$`,
      '连接 $AC,BD$。由三角形中位线定理，$EF\\parallel AC$，$EF=\\frac12 AC$；$GH\\parallel AC$，$GH=\\frac12 AC$；同理 $FG=HE=\\frac12 BD$。因为矩形对角线 $AC=BD$，所以 $EF=FG=GH=HE$，四边形 $EFGH$ 是菱形。它的面积等于矩形面积的一半，即 $\\frac12\\times${a}\\times${b}=${area}$。',
      '连接矩形两条对角线，用中位线定理判断中点四边形是菱形；面积是原矩形的一半。',
      [
        '连接对角线并利用三角形中位线',
        '说明四条边分别等于对角线的一半',
        '由矩形对角线相等判定菱形',
        `求面积 $\\frac12\\times${a}\\times${b}=${area}$`,
      ],
      '只说明是平行四边形，忘记矩形对角线相等使四边相等。',
    ),
  );
}

export function buildQuadrilateralBank(): Draft[] {
  return [
    ...pack('quadrilateral/basic/choice', basicChoice, 28),
    ...pack('quadrilateral/basic/fill', basicFill, 9),
    ...pack('quadrilateral/basic/solve', basicSolve, 13),
    ...pack('quadrilateral/medium/choice', mediumChoice, 34),
    ...pack('quadrilateral/medium/fill', mediumFill, 21),
    ...pack('quadrilateral/medium/solve', mediumSolve, 27),
    ...pack('quadrilateral/hard/choice', hardChoice, 29),
    ...pack('quadrilateral/hard/fill', hardFill, 11),
    ...pack('quadrilateral/hard/solve', hardSolve, 12),
  ];
}

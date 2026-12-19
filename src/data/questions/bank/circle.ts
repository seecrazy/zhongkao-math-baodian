import {
  choiceDraft,
  fillDraft,
  numericWrongs,
  pack,
  solveDraft,
  type Draft,
} from './helpers';

/* ------------------------------------------------------------------ */
/* 06 圆                                                               */
/* ------------------------------------------------------------------ */

function degreeOptions(correct: number, candidates: number[]): [string, string[]] {
  const seen = new Set<number>([correct]);
  const wrongs: string[] = [];
  const add = (value: number) => {
    if (value >= 0 && !seen.has(value)) {
      seen.add(value);
      wrongs.push(`$${value}^\\circ$`);
    }
  };
  for (const candidate of candidates) add(candidate);
  let delta = 1;
  while (wrongs.length < 3) {
    add(correct + delta);
    delta += 1;
  }
  return [`$${correct}^\\circ$`, wrongs];
}

function piExpr(coefficient: number): string {
  if (coefficient === 1) return '$\\pi$';
  if (coefficient === -1) return '$-\\pi$';
  return `$${coefficient}\\pi$`;
}

function piOptions(correct: number, candidates: number[]): [string, string[]] {
  const seen = new Set<number>([correct]);
  const wrongs: string[] = [];
  const add = (value: number) => {
    if (value > 0 && !seen.has(value)) {
      seen.add(value);
      wrongs.push(piExpr(value));
    }
  };
  for (const candidate of candidates) add(candidate);
  let delta = 1;
  while (wrongs.length < 3) {
    add(correct + delta);
    delta += 1;
  }
  return [piExpr(correct), wrongs];
}

const basicChoice: Draft[] = [];

const positionCases: Array<[number, number, '在圆内' | '在圆上' | '在圆外']> = [
  [4, 3, '在圆内'],
  [5, 5, '在圆上'],
  [5, 7, '在圆外'],
  [8, 6, '在圆内'],
  [8, 8, '在圆上'],
  [8, 10, '在圆外'],
  [10, 4, '在圆内'],
  [10, 10, '在圆上'],
  [10, 15, '在圆外'],
  [6, 11, '在圆外'],
];

for (const [radius, distance, position] of positionCases) {
  basicChoice.push(
    choiceDraft(
      'circle-calculations',
      'basic',
      `已知 $\\odot O$ 的半径为 $${radius}$，点 $P$ 到圆心 $O$ 的距离为 $${distance}$，则点 $P$（　　）`,
      position,
      ['在圆内', '在圆上', '在圆外', '无法确定'].filter((item) => item !== position),
      `比较 $OP$ 与半径 $r$：$OP=${distance}$，$r=${radius}$。${
        distance < radius
          ? '$OP<r$，所以点在圆内'
          : distance === radius
            ? '$OP=r$，所以点在圆上'
            : '$OP>r$，所以点在圆外'
      }。`,
      '点与圆的位置关系由点到圆心的距离与半径的大小关系决定。',
      '把大于号与小于号对应的位置记反。',
      basicChoice.length,
    ),
  );
}

for (const angle of [40, 60, 80, 100, 120, 140, 160, 180]) {
  const half = angle / 2;
  const [correct, wrongs] = degreeOptions(half, [angle, angle * 2, half + 10]);
  basicChoice.push(
    choiceDraft(
      'circle-tangent',
      'basic',
      `在同圆中，圆心角 $\\angle AOB=${angle}^\\circ$，则它所对的圆周角 $\\angle ACB=$（　　）`,
      correct,
      wrongs,
      `同弧所对的圆周角等于它所对圆心角的一半，所以 $\\angle ACB=\\frac12\\angle AOB=${half}^\\circ$。`,
      '圆周角定理：同弧所对的圆周角等于圆心角的一半。',
      '把圆周角与圆心角的倍数关系记反。',
      basicChoice.length,
    ),
  );
}

for (const [radius, angle] of [
  [2, 90],
  [4, 90],
  [6, 90],
  [2, 180],
  [4, 180],
  [6, 180],
  [6, 120],
  [9, 120],
]) {
  const coefficient = (angle * radius * radius) / 360;
  const [correct, wrongs] = piOptions(coefficient, [coefficient * 2, coefficient + 3, Math.max(1, coefficient - 1)]);
  basicChoice.push(
    choiceDraft(
      'circle-calculations',
      'basic',
      `半径为 $${radius}$，圆心角为 $${angle}^\\circ$ 的扇形面积是（　　）`,
      correct,
      wrongs,
      `扇形面积公式为 $S=\\frac{n}{360}\\pi r^2$。代入 $n=${angle}$，$r=${radius}$，得 $S=\\frac{${angle}}{360}\\pi\\times${radius}^2=${piExpr(coefficient).replace(/\$/g, '')}$。`,
      '扇形面积 $S=\\frac{n}{360}\\pi r^2$。',
      '把扇形面积公式与弧长公式混淆。',
      basicChoice.length,
    ),
  );
}

const basicFill: Draft[] = [];

for (const [radius, angle] of [
  [3, 120],
  [4, 90],
  [6, 60],
  [3, 180],
  [6, 90],
  [9, 60],
  [6, 120],
]) {
  const coefficient = (angle * radius) / 180;
  basicFill.push(
    fillDraft(
      'circle-calculations',
      'basic',
      `半径为 $${radius}$，圆心角为 $${angle}^\\circ$ 的扇形的弧长为 ______。`,
      piExpr(coefficient),
      [`${coefficient}π`, `${coefficient}pi`],
      `弧长公式为 $l=\\frac{n\\pi r}{180}$。代入 $n=${angle}$，$r=${radius}$，得 $l=\\frac{${angle}\\pi\\times${radius}}{180}=${coefficient}\\pi$。`,
      '弧长 $l=\\frac{n\\pi r}{180}$，注意与扇形面积公式区分。',
      '把弧长公式写成面积公式，多乘了半径。',
    ),
  );
}

const basicSolve: Draft[] = [];

for (const [radius, chord] of [
  [5, 8],
  [5, 6],
  [13, 24],
  [17, 16],
  [13, 10],
  [10, 12],
  [20, 24],
  [17, 30],
]) {
  const half = chord / 2;
  const distance = Math.round(Math.sqrt(radius * radius - half * half));
  basicSolve.push(
    solveDraft(
      'circle-calculations',
      'basic',
      `$\\odot O$ 的半径为 $${radius}$，弦 $AB$ 的长为 $${chord}$，求圆心 $O$ 到弦 $AB$ 的距离。`,
      `$${distance}$`,
      `作 $OD\\perp AB$ 于点 $D$，由垂径定理 $AD=DB=\\frac12 AB=${half}$。连接 $OA$，在 $\\mathrm{Rt}\\triangle OAD$ 中，$OD=\\sqrt{OA^2-AD^2}=\\sqrt{${radius}^2-${half}^2}=${distance}$。`,
      '垂径定理：垂直于弦的直径平分弦；作弦心距构造直角三角形。',
      [
        '作弦心距，指出垂足平分弦',
        `得到半弦长为 ${half}`,
        '在直角三角形中应用勾股定理',
        `求得弦心距为 $${distance}$`,
      ],
      '把整条弦长直接当作直角边，忘记先除以 $2$。',
    ),
  );
}

for (const [radius, angle] of [
  [6, 60],
  [6, 90],
  [6, 120],
  [12, 30],
  [12, 45],
  [12, 60],
  [9, 80],
  [9, 120],
]) {
  const arcCoef = (angle * radius) / 180;
  const areaCoef = (angle * radius * radius) / 360;
  basicSolve.push(
    solveDraft(
      'circle-calculations',
      'basic',
      `在半径为 $${radius}$ 的圆中，圆心角为 $${angle}^\\circ$ 的扇形，求它的弧长和面积。`,
      `弧长为 $${arcCoef}\\pi$，面积为 $${areaCoef}\\pi$`,
      `由弧长公式 $l=\\frac{n\\pi r}{180}=${piExpr(arcCoef).replace(/\$/g, '')}$；由扇形面积公式 $S=\\frac{n}{360}\\pi r^2=${piExpr(areaCoef).replace(/\$/g, '')}$。`,
      '分别写出弧长和扇形面积公式，代入 $n$ 与 $r$。',
      [
        '写出弧长公式并代入',
        `得到弧长 $${arcCoef}\\pi$`,
        '写出扇形面积公式并代入',
        `得到面积 $${areaCoef}\\pi$`,
      ],
      '把半径代入了错误的次数。',
    ),
  );
}

const mediumChoice: Draft[] = [];

for (const angle of [20, 25, 30, 35, 40, 45, 50, 55, 60, 65]) {
  const correct = 90 - angle;
  const [correctText, wrongs] = degreeOptions(correct, [angle, 90, 180 - angle]);
  mediumChoice.push(
    choiceDraft(
      'circle-tangent',
      'medium',
      `$AB$ 是 $\\odot O$ 的直径，点 $C$ 在圆上，$\\angle ABC=${angle}^\\circ$，则 $\\angle BAC=$（　　）`,
      correctText,
      wrongs,
      `因为 $AB$ 是直径，所以 $\\angle ACB=90^\\circ$。在 $\\triangle ABC$ 中，$\\angle BAC=180^\\circ-90^\\circ-${angle}^\\circ=${correct}^\\circ$。`,
      '直径所对的圆周角是直角，再用直角三角形两锐角互余。',
      '忘记直径所对的圆周角是直角。',
      mediumChoice.length,
    ),
  );
}

for (const [radius, op, tangent] of [
  [3, 5, 4],
  [6, 10, 8],
  [5, 13, 12],
  [8, 17, 15],
  [7, 25, 24],
  [9, 15, 12],
  [9, 41, 40],
  [12, 20, 16],
  [12, 37, 35],
  [20, 29, 21],
]) {
  mediumChoice.push(
    choiceDraft(
      'circle-tangent',
      'medium',
      `$PA$ 切 $\\odot O$ 于点 $A$，$OP=${op}$，$\\odot O$ 的半径为 $${radius}$，则切线长 $PA=$（　　）`,
      `$${tangent}$`,
      numericWrongs(tangent, [radius, op, tangent / 2]),
      `连接 $OA$，因为 $PA$ 是切线，所以 $OA\\perp PA$，在 $\\mathrm{Rt}\\triangle OAP$ 中，$PA=\\sqrt{OP^2-OA^2}=\\sqrt{${op}^2-${radius}^2}=${tangent}$。`,
      '连接圆心与切点，得到直角，再用勾股定理。',
      '把 $OP$ 当作直角边，或记错切线垂直于半径。',
      mediumChoice.length,
    ),
  );
}

for (const angle of [100, 110, 120, 130, 140, 150, 160, 170]) {
  const correct = angle / 2;
  const [correctText, wrongs] = degreeOptions(correct, [angle, 180 - correct, 90 - correct]);
  mediumChoice.push(
    choiceDraft(
      'circle-tangent',
      'medium',
      `$AB$ 是 $\\odot O$ 的一条弦，$\\angle AOB=${angle}^\\circ$，点 $C$ 在优弧 $AB$ 上，则 $\\angle ACB=$（　　）`,
      correctText,
      wrongs,
      `点 $C$ 在优弧上，所对的弧为劣弧 $AB$，所以 $\\angle ACB=\\frac12\\angle AOB=${correct}^\\circ$。`,
      '同弧所对的圆周角等于圆心角的一半。',
      '把优弧与劣弧对应的圆心角弄混。',
      mediumChoice.length,
    ),
  );
}

for (const [radius, slant] of [
  [2, 5],
  [3, 4],
  [3, 7],
  [4, 5],
  [5, 6],
  [2, 9],
  [6, 10],
  [8, 15],
]) {
  const coefficient = radius * slant;
  const [correct, wrongs] = piOptions(coefficient, [coefficient * 2, radius * radius, coefficient + radius]);
  mediumChoice.push(
    choiceDraft(
      'circle-calculations',
      'medium',
      `圆锥的底面半径为 $${radius}$，母线长为 $${slant}$，则它的侧面积为（　　）`,
      correct,
      wrongs,
      `圆锥的侧面积公式为 $S_{\\text{侧}}=\\pi rl$。代入 $r=${radius}$，$l=${slant}$，得 $S_{\\text{侧}}=${coefficient}\\pi$。`,
      '圆锥侧面积等于 $\\pi$ 乘底面半径再乘母线长。',
      '把母线长当成高，或把公式写成 $\\pi r^2$。',
      mediumChoice.length,
    ),
  );
}

for (const [radius, slant, angle] of [
  [2, 8, 90],
  [3, 9, 120],
  [2, 6, 120],
  [4, 8, 180],
  [3, 12, 90],
  [5, 10, 180],
  [4, 12, 120],
]) {
  const [correct, wrongs] = degreeOptions(angle, [360 - angle, angle / 2, 180 - angle]);
  mediumChoice.push(
    choiceDraft(
      'circle-calculations',
      'medium',
      `一个圆锥的底面半径为 $${radius}$，母线长为 $${slant}$，则它的侧面展开图扇形的圆心角为（　　）`,
      correct,
      wrongs,
      `圆锥侧面展开图的弧长等于底面周长，即 $2\\pi r=2\\pi\\times${radius}$；扇形半径等于母线长 $l=${slant}$。由弧长公式得圆心角 $n=\\frac{360r}{l}=${angle}^\\circ$。`,
      '侧面展开图扇形的弧长等于底面圆的周长，半径为母线长。',
      '把底面半径与母线长的位置代反。',
      mediumChoice.length,
    ),
  );
}

const mediumFill: Draft[] = [];

for (const angle of [60, 80, 100, 120, 140, 160]) {
  const correct = angle / 2;
  mediumFill.push(
    fillDraft(
      'circle-tangent',
      'medium',
      `在同圆中，一条弧所对的圆心角为 $${angle}^\\circ$，则它所对的圆周角为 ______。`,
      `$${correct}^\\circ$`,
      [`${correct}`, `${correct}°`],
      `同弧所对的圆周角等于圆心角的一半，所以为 $${angle}^\\circ\\div2=${correct}^\\circ$。`,
      '在同圆或等圆中，同弧所对的圆周角等于圆心角的一半。',
      '把圆心角与圆周角的关系写反。',
    ),
  );
}

for (const [op, tangent, radius] of [
  [10, 6, 8],
  [13, 5, 12],
  [13, 12, 5],
  [17, 8, 15],
  [25, 7, 24],
  [15, 9, 12],
]) {
  mediumFill.push(
    fillDraft(
      'circle-tangent',
      'medium',
      `$PA$ 切 $\\odot O$ 于点 $A$，$OP=${op}$，$PA=${tangent}$，则 $\\odot O$ 的半径为 ______。`,
      `$${radius}$`,
      [String(radius)],
      `因为 $PA$ 是切线，所以 $OA\\perp PA$。在 $\\mathrm{Rt}\\triangle OAP$ 中，$OA=\\sqrt{OP^2-PA^2}=\\sqrt{${op}^2-${tangent}^2}=${radius}$。`,
      '切线垂直于过切点的半径，构造直角三角形。',
      '把 $OP$ 当成直角边，或把勾股定理中的加号减号写反。',
    ),
  );
}

for (const [radius, slant] of [
  [2, 4],
  [3, 6],
  [4, 7],
  [5, 8],
  [6, 9],
]) {
  const coefficient = radius * slant;
  mediumFill.push(
    fillDraft(
      'circle-calculations',
      'medium',
      `圆锥的底面半径为 $${radius}$，母线长为 $${slant}$，则它的侧面积为 ______。`,
      piExpr(coefficient),
      [`${coefficient}π`, `${coefficient}pi`],
      `圆锥的侧面积 $S_{\\text{侧}}=\\pi rl=\\pi\\times${radius}\\times${slant}=${coefficient}\\pi$。`,
      '圆锥侧面积公式为 $\\pi rl$。',
      '把侧面积写成底面积 $\\pi r^2$。',
    ),
  );
}

const mediumSolve: Draft[] = [];

for (const [radius, distance, chord] of [
  [5, 3, 8],
  [10, 6, 16],
  [13, 5, 24],
  [17, 8, 30],
  [25, 7, 48],
  [15, 9, 24],
]) {
  mediumSolve.push(
    solveDraft(
      'circle-calculations',
      'medium',
      `$\\odot O$ 的半径为 $${radius}$，圆心 $O$ 到弦 $AB$ 的距离为 $${distance}$，求弦 $AB$ 的长。`,
      `$AB=${chord}$`,
      `作 $OD\\perp AB$ 于点 $D$，连接 $OA$。由垂径定理 $AB=2AD$。在 $\\mathrm{Rt}\\triangle OAD$ 中，$AD=\\sqrt{OA^2-OD^2}=\\sqrt{${radius}^2-${distance}^2}=${chord / 2}$，所以 $AB=2AD=${chord}$。`,
      '作出圆心到弦的垂线段，用垂径定理和勾股定理。',
      [
        '作弦心距并说明它平分弦',
        '在直角三角形中求半弦长',
        '由 $AB=2AD$ 求整条弦长',
        `写出 $AB=${chord}$`,
      ],
      '求出半弦长后忘记乘 $2$。',
    ),
  );
}

for (const [radius, slant, areaCoef, angle] of [
  [2, 8, 16, 90],
  [3, 9, 27, 120],
  [4, 8, 32, 180],
  [3, 12, 36, 90],
  [2, 6, 12, 120],
  [5, 10, 50, 180],
]) {
  mediumSolve.push(
    solveDraft(
      'circle-calculations',
      'medium',
      `一个圆锥的底面半径为 $${radius}$，母线长为 $${slant}$，求它的侧面积和侧面展开图扇形的圆心角。`,
      `侧面积为 $${areaCoef}\\pi$，圆心角为 $${angle}^\\circ$`,
      `圆锥侧面积 $S_{\\text{侧}}=\\pi rl=\\pi\\times${radius}\\times${slant}=${areaCoef}\\pi$。侧面展开图扇形的弧长等于底面周长 $2\\pi r$，扇形半径为母线长 $l$，由 $\\frac{n\\pi l}{180}=2\\pi r$ 得 $n=\\frac{360r}{l}=${angle}^\\circ$。`,
      '先写侧面积公式，再利用展开图弧长等于底面周长求圆心角。',
      [
        '用 $S=\\pi rl$ 求侧面积',
        '说明展开图弧长等于底面周长',
        '列出求圆心角的方程',
        `求得圆心角为 $${angle}^\\circ$`,
      ],
      '把展开图弧长当成底面积，或用错半径与母线。',
    ),
  );
}

for (const [angleA, angleB] of [
  [50, 60],
  [70, 80],
  [65, 95],
  [80, 100],
  [55, 75],
]) {
  mediumSolve.push(
    solveDraft(
      'circle-tangent',
      'medium',
      `四边形 $ABCD$ 内接于 $\\odot O$，若 $\\angle A=${angleA}^\\circ$，$\\angle B=${angleB}^\\circ$，求 $\\angle C$ 和 $\\angle D$ 的度数。`,
      `$\\angle C=${180 - angleA}^\\circ$，$\\angle D=${180 - angleB}^\\circ$`,
      `圆内接四边形的对角互补，所以 $\\angle C=180^\\circ-\\angle A=180^\\circ-${angleA}^\\circ=${180 - angleA}^\\circ$，$\\angle D=180^\\circ-\\angle B=180^\\circ-${angleB}^\\circ=${180 - angleB}^\\circ$。`,
      '圆内接四边形对角互补。',
      [
        '写出圆内接四边形对角互补',
        '由 $\\angle A$ 求 $\\angle C$',
        '由 $\\angle B$ 求 $\\angle D$',
        '写出两个角的度数',
      ],
      '把对角互补用成对角相等。',
    ),
  );
}

for (const angleP of [40, 50, 60, 70, 80]) {
  const angleO = 180 - angleP;
  mediumSolve.push(
    solveDraft(
      'circle-tangent',
      'medium',
      `$PA,PB$ 分别切 $\\odot O$ 于 $A,B$ 两点，若 $\\angle APB=${angleP}^\\circ$，求 $\\angle AOB$ 的度数。`,
      `$${angleO}^\\circ$`,
      `连接 $OA,OB$。由切线性质得 $OA\\perp PA$，$OB\\perp PB$，所以 $\\angle OAP=\\angle OBP=90^\\circ$。在四边形 $AOBP$ 中，$\\angle AOB+\\angle APB=180^\\circ$，所以 $\\angle AOB=180^\\circ-${angleP}^\\circ=${angleO}^\\circ$。`,
      '切线垂直于过切点的半径，四边形内角和为 $360^\\circ$。',
      [
        '连接 $OA,OB$，写出两个直角',
        '在四边形中利用内角和',
        '得到 $\\angle AOB+\\angle APB=180^\\circ$',
        `求得 $\\angle AOB=${angleO}^\\circ$`,
      ],
      '忘记减去两个 $90^\\circ$，或把补角关系写错。',
    ),
  );
}

const hardChoice: Draft[] = [];

for (const angleP of [30, 40, 50, 60, 70, 80, 100]) {
  const correct = 90 - angleP / 2;
  const [correctText, wrongs] = degreeOptions(correct, [angleP, 180 - angleP, 90 - angleP]);
  hardChoice.push(
    choiceDraft(
      'circle-tangent',
      'hard',
      `$PA,PB$ 分别切 $\\odot O$ 于 $A,B$，$\\angle APB=${angleP}^\\circ$，点 $C$ 在优弧 $AB$ 上，则 $\\angle ACB=$（　　）`,
      correctText,
      wrongs,
      `连接 $OA,OB$，则 $\\angle OAP=\\angle OBP=90^\\circ$，所以 $\\angle AOB=180^\\circ-\\angle APB=${180 - angleP}^\\circ$。点 $C$ 在优弧 $AB$ 上，$\\angle ACB$ 所对的是劣弧 $AB$，所以 $\\angle ACB=\\frac12\\angle AOB=${correct}^\\circ$。`,
      '先由切线性质求圆心角，再用圆周角定理。',
      '把点 $C$ 所在的弧与圆周角所对的弧弄混。',
      hardChoice.length,
    ),
  );
}

for (const radius of [2, 4, 6, 8]) {
  hardChoice.push(
    choiceDraft(
      'circle-calculations',
      'hard',
      `半径为 $${radius}$ 的圆内接正三角形的边长为（　　）`,
      `$${radius}\\sqrt3$`,
      [`$${radius}$`, `$${radius}\\sqrt2$`, `$${2 * radius}$`],
      `设圆内接正三角形为 $\\triangle ABC$，连接 $OB$，作 $OD\\perp BC$ 于 $D$。则 $\\angle OBD=30^\\circ$，$OB=${radius}$，所以 $BD=OB\\cos30^\\circ=${radius}\\times\\frac{\\sqrt3}{2}$，$BC=2BD=${radius}\\sqrt3$。`,
      '正三角形的中心到顶点的距离等于外接圆半径，作边心距构造 $30^\\circ$ 直角三角形。',
      '把正三角形边长与外接圆半径的关系记成 $r$ 或 $r\\sqrt2$。',
      hardChoice.length,
    ),
  );
}

for (const radius of [2, 4, 6, 8]) {
  hardChoice.push(
    choiceDraft(
      'circle-calculations',
      'hard',
      `半径为 $${radius}$ 的圆内接正方形的边长为（　　）`,
      `$${radius}\\sqrt2$`,
      [`$${radius}$`, `$${radius}\\sqrt3$`, `$${2 * radius}$`],
      `正四边形（正方形）的对角线就是外接圆的直径，长为 $${2 * radius}$，所以边长为 $\\frac{${2 * radius}}{\\sqrt2}=${radius}\\sqrt2$。`,
      '圆内接正方形的对角线等于圆的直径。',
      '把边长与半径的关系记成 $r$ 或 $r\\sqrt3$。',
      hardChoice.length,
    ),
  );
}

for (const [sectorRadius, angle, coneRadius] of [
  [6, 120, 2],
  [8, 90, 2],
  [6, 180, 3],
  [9, 240, 6],
  [12, 60, 2],
  [12, 150, 5],
]) {
  hardChoice.push(
    choiceDraft(
      'circle-calculations',
      'hard',
      `用半径为 $${sectorRadius}$、圆心角为 $${angle}^\\circ$ 的扇形围成一个圆锥（无重叠），则圆锥的底面半径为（　　）`,
      `$${coneRadius}$`,
      numericWrongs(coneRadius, [sectorRadius, coneRadius * 2, angle / 30]),
      `扇形的弧长为圆锥底面圆的周长，即 $\\frac{${angle}\\pi\\times${sectorRadius}}{180}=2\\pi r$，解得圆锥底面半径 $r=${coneRadius}$。`,
      '扇形弧长等于圆锥底面周长，注意先约去 $\\pi$。',
      '把扇形半径直接当作圆锥底面半径。',
      hardChoice.length,
    ),
  );
}

for (const [pa, pb, pc] of [
  [4, 2, 8],
  [6, 4, 9],
  [6, 3, 12],
  [10, 5, 20],
  [8, 4, 16],
  [12, 8, 18],
]) {
  hardChoice.push(
    choiceDraft(
      'circle-tangent',
      'hard',
      `$PA$ 切 $\\odot O$ 于点 $A$，割线 $PBC$ 交 $\\odot O$ 于 $B,C$ 两点。若 $PA=${pa}$，$PB=${pb}$，则 $PC=$（　　）`,
      `$${pc}$`,
      numericWrongs(pc, [pa, pb, pc - pb]),
      `由切割线定理 $PA^2=PB\\cdot PC$，所以 $PC=\\frac{PA^2}{PB}=\\frac{${pa}^2}{${pb}}=${pc}$。`,
      '切割线定理：切线长的平方等于割线两条线段长的乘积。',
      '把 $PA^2=PB\\cdot PC$ 写成 $PA=PB\\cdot PC$。',
      hardChoice.length,
    ),
  );
}

const hardFill: Draft[] = [];

for (const angleP of [30, 40, 50, 60]) {
  const angleO = 180 - angleP;
  hardFill.push(
    fillDraft(
      'circle-tangent',
      'hard',
      `$PA,PB$ 分别切 $\\odot O$ 于 $A,B$ 两点，若 $\\angle APB=${angleP}^\\circ$，则 $\\angle AOB=$ ______。`,
      `$${angleO}^\\circ$`,
      [`${angleO}`, `${angleO}°`],
      `连接 $OA,OB$，则 $\\angle OAP=\\angle OBP=90^\\circ$。在四边形 $AOBP$ 中，$\\angle AOB=180^\\circ-\\angle APB=${angleO}^\\circ$。`,
      '切线垂直于半径，四边形内角和为 $360^\\circ$。',
      '把互余与互补关系弄错。',
    ),
  );
}

for (const [ae, be, chord] of [
  [1, 9, 6],
  [2, 8, 8],
  [3, 12, 12],
  [4, 9, 12],
]) {
  hardFill.push(
    fillDraft(
      'circle-calculations',
      'hard',
      `$AB$ 是 $\\odot O$ 的直径，弦 $CD\\perp AB$ 于点 $E$。若 $AE=${ae}$，$BE=${be}$，则 $CD=$ ______。`,
      `$${chord}$`,
      [String(chord)],
      `由相交弦定理（或射影定理），$CE^2=AE\\cdot BE=${ae}\\times${be}=${ae * be}$，所以 $CE=${Math.sqrt(ae * be)}$。因为 $CD\\perp AB$ 且 $AB$ 是直径，由垂径定理 $CD=2CE=${chord}$。`,
      '先用相交弦定理求半弦长，再由垂径定理乘 $2$。',
      '求出半弦长后忘记乘 $2$。',
    ),
  );
}

for (const [sectorRadius, angle, coneRadius] of [
  [6, 120, 2],
  [9, 120, 3],
  [8, 180, 4],
]) {
  hardFill.push(
    fillDraft(
      'circle-calculations',
      'hard',
      `用半径为 $${sectorRadius}$、圆心角为 $${angle}^\\circ$ 的扇形围成一个圆锥的侧面，则圆锥的底面半径为 ______。`,
      `$${coneRadius}$`,
      [String(coneRadius)],
      `扇形弧长等于圆锥底面周长：$\\frac{${angle}\\pi\\times${sectorRadius}}{180}=2\\pi r$，解得 $r=${coneRadius}$。`,
      '抓住扇形弧长等于底面圆周长列方程。',
      '把扇形半径误当成圆锥底面半径。',
    ),
  );
}

const hardSolve: Draft[] = [];

for (const radius of [1, 3, 4, 5]) {
  hardSolve.push(
    solveDraft(
      'circle-tangent',
      'hard',
      `已知 $AB$ 是 $\\odot O$ 的直径，点 $C$ 在圆上，$\\angle ABC=30^\\circ$。过点 $C$ 的切线交直线 $AB$ 于点 $D$，若 $\\odot O$ 的半径为 $${radius}$，求 $CD$ 的长。`,
      `$${radius}\\sqrt3$`,
      `连接 $OC$。因为 $AB$ 是直径，所以 $\\angle ACB=90^\\circ$。又 $\\angle ABC=30^\\circ$，所以 $\\angle BAC=60^\\circ$，弧 $BC$ 所对的圆心角 $\\angle BOC=2\\angle BAC=120^\\circ$，于是 $\\angle COD=60^\\circ$。因为 $CD$ 是切线，所以 $OC\\perp CD$。在 $\\mathrm{Rt}\\triangle OCD$ 中，$CD=OC\\tan60^\\circ=${radius}\\sqrt3$。`,
      '连接圆心与切点，利用直径所对圆周角为直角求出圆心角。',
      [
        '连接 $OC$，说明 $OC\\perp CD$',
        '由 $\\angle ABC=30^\\circ$ 求出相关圆心角',
        '得到 $\\angle COD=60^\\circ$',
        `求得 $CD=${radius}\\sqrt3$`,
      ],
      '把圆心角误写成 $30^\\circ$，或使用正弦与正切混淆。',
    ),
  );
}

for (const [radius, slant, areaCoef, angle] of [
  [3, 5, 15, 216],
  [4, 5, 20, 288],
  [2, 5, 10, 144],
  [6, 10, 60, 216],
  [4, 10, 40, 144],
  [5, 12, 60, 150],
]) {
  hardSolve.push(
    solveDraft(
      'circle-calculations',
      'hard',
      `一个圆锥的底面半径为 $${radius}$，母线长为 $${slant}$，求它的侧面积和侧面展开图扇形的圆心角。`,
      `侧面积为 $${areaCoef}\\pi$，圆心角为 $${angle}^\\circ$`,
      `侧面积 $S_{\\text{侧}}=\\pi rl=\\pi\\times${radius}\\times${slant}=${areaCoef}\\pi$。侧面展开图的弧长等于底面周长 $2\\pi r$，半径为母线长 $l$，由 $\\frac{n\\pi l}{180}=2\\pi r$ 得 $n=\\frac{360r}{l}=${angle}^\\circ$。`,
      '侧面积公式为 $\\pi rl$，展开图圆心角满足 $n=\\frac{360r}{l}$。',
      [
        '用 $\\pi rl$ 求侧面积',
        '说明展开图弧长等于底面周长',
        '列方程求圆心角',
        `写出侧面积 $${areaCoef}\\pi$ 与圆心角 $${angle}^\\circ$`,
      ],
      '把 $360r/l$ 写成 $360l/r$，或侧面积多乘一个半径。',
    ),
  );
}

for (const [angleA, angleB] of [
  [45, 55],
  [60, 70],
  [75, 85],
  [90, 100],
  [40, 65],
]) {
  hardSolve.push(
    solveDraft(
      'circle-tangent',
      'hard',
      `四边形 $ABCD$ 内接于 $\\odot O$，若 $\\angle A=${angleA}^\\circ$，$\\angle B=${angleB}^\\circ$，求 $\\angle C$ 和 $\\angle D$ 的度数。`,
      `$\\angle C=${180 - angleA}^\\circ$，$\\angle D=${180 - angleB}^\\circ$`,
      `圆内接四边形的对角互补，所以 $\\angle C=180^\\circ-\\angle A=${180 - angleA}^\\circ$，$\\angle D=180^\\circ-\\angle B=${180 - angleB}^\\circ$。`,
      '圆内接四边形对角之和为 $180^\\circ$。',
      [
        '指出圆内接四边形对角互补',
        '计算 $\\angle C$',
        '计算 $\\angle D$',
        '写出完整结论',
      ],
      '把对角互补与邻角互补混淆。',
    ),
  );
}

export function buildCircleBank(): Draft[] {
  return [
    ...pack('circle/basic/choice', basicChoice, 26),
    ...pack('circle/basic/fill', basicFill, 7),
    ...pack('circle/basic/solve', basicSolve, 16),
    ...pack('circle/medium/choice', mediumChoice, 43),
    ...pack('circle/medium/fill', mediumFill, 17),
    ...pack('circle/medium/solve', mediumSolve, 22),
    ...pack('circle/hard/choice', hardChoice, 27),
    ...pack('circle/hard/fill', hardFill, 11),
    ...pack('circle/hard/solve', hardSolve, 15),
  ];
}

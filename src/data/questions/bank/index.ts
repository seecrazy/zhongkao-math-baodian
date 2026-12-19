import type { ModuleId } from '../../modules';
import type { Question } from '../../types';
import { buildNumberBank } from './number';
import { buildEquationBank } from './equation';
import { buildFunctionBank } from './function';
import { buildTriangleBank } from './triangle';
import { buildQuadrilateralBank } from './quadrilateral';
import { buildCircleBank } from './circle';
import { buildTransformBank } from './transform';
import { buildComprehensiveBank } from './comprehensive';
import type { Draft } from './helpers';

const BANK_MODULES: Array<[ModuleId, number, () => Draft[]]> = [
  ['number', 1, buildNumberBank],
  ['equation', 2, buildEquationBank],
  ['function', 3, buildFunctionBank],
  ['triangle', 4, buildTriangleBank],
  ['quadrilateral', 5, buildQuadrilateralBank],
  ['circle', 6, buildCircleBank],
  ['transform', 7, buildTransformBank],
  ['comprehensive', 8, buildComprehensiveBank],
];

export const bankQuestions: Question[] = BANK_MODULES.flatMap(([moduleId, moduleNumber, build]) =>
  build().map((draft, index) => ({
    ...draft,
    id: `m${moduleNumber}-${101 + index}`,
    moduleId,
  })),
);

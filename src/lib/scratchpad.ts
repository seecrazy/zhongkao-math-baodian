export type ScratchTool = 'pen' | 'eraser';

export interface ScratchPoint {
  x: number;
  y: number;
  p: number;
}

export interface ScratchStroke {
  tool: ScratchTool;
  color: string;
  size: number;
  points: ScratchPoint[];
}

export interface ScratchState {
  version: 1;
  strokes: ScratchStroke[];
  updatedAt: string;
}

export const SCRATCH_INK_COLORS = ['#102a43', '#c94b3c', '#1e5a96'] as const;

export const SCRATCH_LIMITS = {
  strokes: 3000,
  pointsPerStroke: 2000,
} as const;

export function createEmptyScratchState(): ScratchState {
  return { version: 1, strokes: [], updatedAt: '' };
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function sanitizePoint(value: unknown): ScratchPoint | null {
  if (!value || typeof value !== 'object') return null;
  const source = value as Record<string, unknown>;
  const x = Number(source.x);
  const y = Number(source.y);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
  const rawPressure = Number(source.p);
  const p = Number.isFinite(rawPressure) ? clamp01(rawPressure) : 0.5;
  return { x: clamp01(x), y: clamp01(y), p };
}

function sanitizeStroke(value: unknown): ScratchStroke | null {
  if (!value || typeof value !== 'object') return null;
  const source = value as Record<string, unknown>;
  if (source.tool !== 'pen' && source.tool !== 'eraser') return null;
  if (!Array.isArray(source.points)) return null;
  const points = source.points
    .slice(0, SCRATCH_LIMITS.pointsPerStroke)
    .map(sanitizePoint)
    .filter((point): point is ScratchPoint => Boolean(point));
  if (points.length === 0) return null;

  const color =
    typeof source.color === 'string' &&
    (SCRATCH_INK_COLORS as readonly string[]).includes(source.color)
      ? source.color
      : SCRATCH_INK_COLORS[0];
  const rawSize = Number(source.size);
  const size = Number.isFinite(rawSize) ? Math.min(64, Math.max(1, rawSize)) : 2.3;

  return { tool: source.tool, color, size, points };
}

/** 把任意来源的数据收敛成可安全绘制的草稿纸状态。 */
export function sanitizeScratchState(value: unknown): ScratchState {
  if (!value || typeof value !== 'object') return createEmptyScratchState();
  const source = value as Record<string, unknown>;
  if (source.version !== 1 || !Array.isArray(source.strokes)) {
    return createEmptyScratchState();
  }
  const strokes = source.strokes
    .map(sanitizeStroke)
    .filter((stroke): stroke is ScratchStroke => Boolean(stroke))
    .slice(-SCRATCH_LIMITS.strokes);
  return {
    version: 1,
    strokes,
    updatedAt: typeof source.updatedAt === 'string' ? source.updatedAt : '',
  };
}

export function parseScratchState(raw: string | null): ScratchState {
  if (!raw) return createEmptyScratchState();
  try {
    return sanitizeScratchState(JSON.parse(raw));
  } catch {
    return createEmptyScratchState();
  }
}

function round(value: number, digits: number): number {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

/** 压缩坐标精度后序列化，减少 localStorage 体积。 */
export function serializeScratchState(state: ScratchState): string {
  return JSON.stringify({
    version: 1,
    updatedAt: state.updatedAt,
    strokes: state.strokes.map((stroke) => ({
      tool: stroke.tool,
      color: stroke.color,
      size: round(stroke.size, 1),
      points: stroke.points.map((point) => ({
        x: round(point.x, 4),
        y: round(point.y, 4),
        p: round(point.p, 2),
      })),
    })),
  });
}

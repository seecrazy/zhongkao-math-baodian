import { describe, expect, it } from 'vitest';
import {
  SCRATCH_INK_COLORS,
  SCRATCH_LIMITS,
  createEmptyScratchState,
  parseScratchState,
  sanitizeScratchState,
  serializeScratchState,
} from '../scratchpad';

describe('scratchpad state', () => {
  it('空值与损坏 JSON 回退为空草稿纸', () => {
    expect(parseScratchState(null)).toEqual(createEmptyScratchState());
    expect(parseScratchState('')).toEqual(createEmptyScratchState());
    expect(parseScratchState('{broken')).toEqual(createEmptyScratchState());
    expect(parseScratchState(JSON.stringify({ version: 2, strokes: [] }))).toEqual(
      createEmptyScratchState(),
    );
  });

  it('丢弃非法笔画并收敛坐标、压力、粗细与颜色', () => {
    const state = sanitizeScratchState({
      version: 1,
      updatedAt: '2026-12-19T10:00:00.000Z',
      strokes: [
        null,
        { tool: 'marker', color: '#000', size: 2, points: [{ x: 0.5, y: 0.5, p: 0.5 }] },
        {
          tool: 'pen',
          color: 'javascript:alert(1)',
          size: 999,
          points: [
            { x: 1.4, y: -0.2, p: 0.8 },
            { x: 'bad', y: 0.4, p: 0.5 },
            { x: 0.2, y: 0.4, p: 9 },
          ],
        },
        {
          tool: 'eraser',
          color: SCRATCH_INK_COLORS[1],
          size: -4,
          points: [{ x: 0.3, y: 0.6, p: -1 }],
        },
        { tool: 'pen', color: SCRATCH_INK_COLORS[0], size: 2, points: [] },
      ],
    });

    expect(state.version).toBe(1);
    expect(state.updatedAt).toBe('2026-12-19T10:00:00.000Z');
    expect(state.strokes).toHaveLength(2);
    expect(state.strokes[0]).toEqual({
      tool: 'pen',
      color: SCRATCH_INK_COLORS[0],
      size: 64,
      points: [
        { x: 1, y: 0, p: 0.8 },
        { x: 0.2, y: 0.4, p: 1 },
      ],
    });
    expect(state.strokes[1]).toEqual({
      tool: 'eraser',
      color: SCRATCH_INK_COLORS[1],
      size: 1,
      points: [{ x: 0.3, y: 0.6, p: 0 }],
    });
  });

  it('限制总笔画数与单笔点数，并保留最近的笔画', () => {
    const manyStrokes = Array.from({ length: SCRATCH_LIMITS.strokes + 5 }, (_, index) => ({
      tool: 'pen',
      color: SCRATCH_INK_COLORS[0],
      size: 2.3,
      points: [{ x: index / (SCRATCH_LIMITS.strokes + 5), y: 0.5, p: 0.5 }],
    }));
    const clipped = sanitizeScratchState({ version: 1, strokes: manyStrokes });
    expect(clipped.strokes).toHaveLength(SCRATCH_LIMITS.strokes);
    expect(clipped.strokes[0].points[0].x).toBeCloseTo(5 / (SCRATCH_LIMITS.strokes + 5), 5);
    expect(clipped.strokes[clipped.strokes.length - 1].points[0].x).toBeCloseTo(
      (SCRATCH_LIMITS.strokes + 4) / (SCRATCH_LIMITS.strokes + 5),
      5,
    );

    const longStroke = {
      tool: 'pen',
      color: SCRATCH_INK_COLORS[0],
      size: 2.3,
      points: Array.from({ length: SCRATCH_LIMITS.pointsPerStroke + 20 }, (_, index) => ({
        x: 0.5,
        y: index / (SCRATCH_LIMITS.pointsPerStroke + 20),
        p: 0.5,
      })),
    };
    const clippedStroke = sanitizeScratchState({ version: 1, strokes: [longStroke] });
    expect(clippedStroke.strokes[0].points).toHaveLength(SCRATCH_LIMITS.pointsPerStroke);
    expect(clippedStroke.strokes[0].points[0].y).toBe(0);
  });

  it('序列化压缩坐标精度并可往返解析', () => {
    const state = {
      version: 1 as const,
      updatedAt: '2026-12-19T10:00:00.000Z',
      strokes: [
        {
          tool: 'pen' as const,
          color: SCRATCH_INK_COLORS[2],
          size: 2.345,
          points: [
            { x: 0.123456, y: 0.987654, p: 0.4567 },
            { x: 0.5, y: 0.25, p: 0.123 },
          ],
        },
      ],
    };
    const serialized = serializeScratchState(state);
    expect(serialized).toContain('"x":0.1235');
    expect(serialized).toContain('"p":0.46');
    expect(serialized).toContain('"size":2.3');
    expect(parseScratchState(serialized)).toEqual({
      version: 1,
      updatedAt: state.updatedAt,
      strokes: [
        {
          tool: 'pen',
          color: SCRATCH_INK_COLORS[2],
          size: 2.3,
          points: [
            { x: 0.1235, y: 0.9877, p: 0.46 },
            { x: 0.5, y: 0.25, p: 0.12 },
          ],
        },
      ],
    });
  });
});

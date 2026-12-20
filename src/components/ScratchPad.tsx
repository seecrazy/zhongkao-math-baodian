import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import {
  SCRATCH_INK_COLORS,
  type ScratchPoint,
  type ScratchState,
  type ScratchStroke,
  type ScratchTool,
} from '../lib/scratchpad';
import {
  DATA_CHANGED_EVENT,
  loadScratchpad,
  saveScratchpad,
} from '../lib/storage';

const INK_OPTIONS = [
  { value: SCRATCH_INK_COLORS[0], label: '墨黑' },
  { value: SCRATCH_INK_COLORS[1], label: '朱红' },
  { value: SCRATCH_INK_COLORS[2], label: '蓝墨' },
];

const PEN_SIZES = {
  mouse: 2.3,
  pen: 2.6,
  touch: 3.2,
} as const;

const ERASER_SIZES = {
  mouse: 18,
  pen: 18,
  touch: 24,
} as const;

type CanvasSize = { width: number; height: number };

function pointDistance(a: ScratchPoint, b: ScratchPoint, width: number, height: number): number {
  return Math.hypot((a.x - b.x) * width, (a.y - b.y) * height);
}

function pressureFrom(value: number): number {
  return Number.isFinite(value) && value > 0 ? Math.min(1, value) : 0.5;
}

function strokeWidth(stroke: ScratchStroke, pressure: number): number {
  if (stroke.tool === 'eraser') return Math.max(6, stroke.size);
  const factor = 0.55 + pressureFrom(pressure) * 0.9;
  return Math.max(0.7, stroke.size * factor);
}

function configureStroke(ctx: CanvasRenderingContext2D, stroke: ScratchStroke): void {
  ctx.globalCompositeOperation = stroke.tool === 'eraser' ? 'destination-out' : 'source-over';
  ctx.strokeStyle = stroke.color;
  ctx.fillStyle = stroke.color;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
}

function drawDot(
  ctx: CanvasRenderingContext2D,
  stroke: ScratchStroke,
  point: ScratchPoint,
  size: CanvasSize,
): void {
  configureStroke(ctx, stroke);
  const radius = Math.max(0.7, strokeWidth(stroke, point.p) / 2);
  ctx.beginPath();
  ctx.arc(point.x * size.width, point.y * size.height, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
}

function drawSegment(
  ctx: CanvasRenderingContext2D,
  stroke: ScratchStroke,
  from: ScratchPoint,
  to: ScratchPoint,
  size: CanvasSize,
): void {
  configureStroke(ctx, stroke);
  ctx.lineWidth = strokeWidth(stroke, (from.p + to.p) / 2);
  ctx.beginPath();
  ctx.moveTo(from.x * size.width, from.y * size.height);
  ctx.lineTo(to.x * size.width, to.y * size.height);
  ctx.stroke();
  ctx.globalCompositeOperation = 'source-over';
}

function drawStroke(
  ctx: CanvasRenderingContext2D,
  stroke: ScratchStroke,
  size: CanvasSize,
): void {
  const [first] = stroke.points;
  if (!first) return;
  if (stroke.points.length === 1) {
    drawDot(ctx, stroke, first, size);
    return;
  }
  for (let index = 1; index < stroke.points.length; index += 1) {
    drawSegment(ctx, stroke, stroke.points[index - 1], stroke.points[index], size);
  }
}

function redrawCanvas(
  canvas: HTMLCanvasElement,
  size: CanvasSize,
  strokes: ScratchStroke[],
): void {
  if (size.width <= 0 || size.height <= 0 || canvas.width <= 0 || canvas.height <= 0) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const scaleX = canvas.width / size.width;
  const scaleY = canvas.height / size.height;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
  for (const stroke of strokes) drawStroke(ctx, stroke, size);
  ctx.globalCompositeOperation = 'source-over';
}

function eventPoint(
  clientX: number,
  clientY: number,
  pressure: number,
  rect: DOMRect,
): ScratchPoint {
  const x = rect.width > 0 ? (clientX - rect.left) / rect.width : 0;
  const y = rect.height > 0 ? (clientY - rect.top) / rect.height : 0;
  return {
    x: Math.min(1, Math.max(0, x)),
    y: Math.min(1, Math.max(0, y)),
    p: pressureFrom(pressure),
  };
}

export default function ScratchPad() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [tool, setTool] = useState<ScratchTool>('pen');
  const [color, setColor] = useState<string>(SCRATCH_INK_COLORS[0]);
  const [strokes, setStrokes] = useState<ScratchStroke[]>([]);
  const [drawing, setDrawing] = useState(false);
  const [clearArmed, setClearArmed] = useState(false);
  const [storageError, setStorageError] = useState(false);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const strokesRef = useRef<ScratchStroke[]>([]);
  const canvasSizeRef = useRef<CanvasSize>({ width: 0, height: 0 });
  const activeStrokeRef = useRef<{ pointerId: number; stroke: ScratchStroke } | null>(null);
  const clearTimerRef = useRef<number | null>(null);
  const undoRef = useRef<() => void>(() => {});
  const wasOpenRef = useRef(false);

  const disarmClear = () => {
    if (clearTimerRef.current !== null) {
      window.clearTimeout(clearTimerRef.current);
      clearTimerRef.current = null;
    }
    setClearArmed(false);
  };

  const commitStrokes = (next: ScratchStroke[]) => {
    strokesRef.current = next;
    setStrokes(next);
    const state: ScratchState = {
      version: 1,
      strokes: next,
      updatedAt: new Date().toISOString(),
    };
    setStorageError(!saveScratchpad(state));
  };

  const undo = () => {
    disarmClear();
    const current = strokesRef.current;
    if (current.length === 0) return;
    commitStrokes(current.slice(0, -1));
  };
  undoRef.current = undo;

  const openPad = () => {
    setExpanded(false);
    setDrawing(false);
    setClearArmed(false);
    setOpen(true);
  };

  const closePad = () => {
    activeStrokeRef.current = null;
    setDrawing(false);
    disarmClear();
    setExpanded(false);
    setOpen(false);
  };

  const handleClear = () => {
    if (strokesRef.current.length === 0) return;
    if (!clearArmed) {
      setClearArmed(true);
      if (clearTimerRef.current !== null) window.clearTimeout(clearTimerRef.current);
      clearTimerRef.current = window.setTimeout(() => {
        clearTimerRef.current = null;
        setClearArmed(false);
      }, 3000);
      return;
    }
    disarmClear();
    commitStrokes([]);
  };

  /* 首次挂载读取草稿，并响应“重置全部数据”等外部清理。 */
  useEffect(() => {
    const loaded = loadScratchpad();
    strokesRef.current = loaded.strokes;
    setStrokes(loaded.strokes);

    const onDataChanged = (event: Event) => {
      const detail = (event as CustomEvent<{ key?: string }>).detail;
      if (detail?.key && !detail.key.includes('scratchpad')) return;
      const next = loadScratchpad();
      strokesRef.current = next.strokes;
      setStrokes(next.strokes);
    };
    window.addEventListener(DATA_CHANGED_EVENT, onDataChanged);
    return () => window.removeEventListener(DATA_CHANGED_EVENT, onDataChanged);
  }, []);

  useEffect(
    () => () => {
      if (clearTimerRef.current !== null) window.clearTimeout(clearTimerRef.current);
      document.body.classList.remove('scratchpad-open');
    },
    [],
  );

  /* 打开时锁定页面滚动、聚焦画布；关闭后把焦点还给入口按钮。 */
  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.body.classList.toggle('scratchpad-open', open);
    if (open) {
      wasOpenRef.current = true;
      const frame = window.requestAnimationFrame(() => {
        panelRef.current?.focus({ preventScroll: true });
      });
      return () => window.cancelAnimationFrame(frame);
    }
    const shouldRestoreFocus = wasOpenRef.current;
    wasOpenRef.current = false;
    if (shouldRestoreFocus) launcherRef.current?.focus({ preventScroll: true });
    return undefined;
  }, [open]);

  /* 打开期间支持 Esc 关闭和 Ctrl/Cmd+Z 撤销。 */
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closePad();
        return;
      }
      const panel = panelRef.current;
      const insidePanel = panel ? panel.contains(event.target as Node) : false;
      if (
        insidePanel &&
        (event.metaKey || event.ctrlKey) &&
        !event.shiftKey &&
        event.key.toLowerCase() === 'z'
      ) {
        event.preventDefault();
        undoRef.current();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // closePad only touches stable setters and refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  /* 画布尺寸跟随容器变化，保持清晰并重绘已有笔迹。 */
  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const width = Math.floor(rect.width);
      const height = Math.floor(rect.height);
      if (width <= 0 || height <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      const pixelWidth = Math.round(width * dpr);
      const pixelHeight = Math.round(height * dpr);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
      canvasSizeRef.current = { width, height };
      redrawCanvas(canvas, canvasSizeRef.current, strokesRef.current);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    window.addEventListener('resize', resize);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    redrawCanvas(canvas, canvasSizeRef.current, strokes);
  }, [open, expanded, strokes]);

  /* 画布按设备像素放大，实时落笔前先同步坐标变换，避免高分屏上笔迹错位。 */
  const prepareLiveContext = (canvas: HTMLCanvasElement, size: CanvasSize) => {
    const ctx = canvas.getContext('2d');
    if (!ctx || size.width <= 0 || size.height <= 0) return null;
    ctx.setTransform(canvas.width / size.width, 0, 0, canvas.height / size.height, 0, 0);
    return ctx;
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!event.isPrimary) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    const canvas = canvasRef.current;
    const size = canvasSizeRef.current;
    if (!canvas || size.width <= 0 || activeStrokeRef.current) return;
    event.preventDefault();
    if (clearArmed) disarmClear();
    try {
      canvas.setPointerCapture(event.pointerId);
    } catch {
      // 某些浏览器在指针已释放时会抛错，不影响后续绘制。
    }

    const rect = canvas.getBoundingClientRect();
    const point = eventPoint(event.clientX, event.clientY, event.pressure, rect);
    const pointerType =
      event.pointerType === 'touch' || event.pointerType === 'pen'
        ? event.pointerType
        : 'mouse';
    const isEraser = tool === 'eraser';
    const stroke: ScratchStroke = {
      tool: isEraser ? 'eraser' : 'pen',
      color,
      size: isEraser ? ERASER_SIZES[pointerType] : PEN_SIZES[pointerType],
      points: [point],
    };
    activeStrokeRef.current = { pointerId: event.pointerId, stroke };
    setDrawing(true);
    const ctx = prepareLiveContext(canvas, size);
    if (ctx) drawDot(ctx, stroke, point, size);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const active = activeStrokeRef.current;
    if (!active || active.pointerId !== event.pointerId) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const size = canvasSizeRef.current;
    if (size.width <= 0 || size.height <= 0) return;
    event.preventDefault();

    const rect = canvas.getBoundingClientRect();
    const native = event.nativeEvent as PointerEvent & {
      getCoalescedEvents?: () => PointerEvent[];
    };
    const coalesced =
      typeof native.getCoalescedEvents === 'function' ? native.getCoalescedEvents() : [];
    const samples = coalesced.length > 0 ? coalesced : [native];
    const ctx = prepareLiveContext(canvas, size);
    const points = active.stroke.points;

    for (const sample of samples) {
      const next = eventPoint(sample.clientX, sample.clientY, sample.pressure, rect);
      const previous = points[points.length - 1];
      if (previous && pointDistance(previous, next, size.width, size.height) < 0.7) continue;
      points.push(next);
      if (previous && ctx) {
        drawSegment(ctx, active.stroke, previous, next, size);
      }
    }
  };

  const finishStroke = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const active = activeStrokeRef.current;
    if (!active || active.pointerId !== event.pointerId) return;
    activeStrokeRef.current = null;
    setDrawing(false);
    const canvas = canvasRef.current;
    if (canvas?.hasPointerCapture(event.pointerId)) {
      try {
        canvas.releasePointerCapture(event.pointerId);
      } catch {
        // 指针捕获已经释放时无需处理。
      }
    }
    commitStrokes([...strokesRef.current, active.stroke]);
  };

  const saveLabel = storageError
    ? '本机存储不可用，关闭页面后草稿会丢失'
    : strokes.length > 0
      ? '已自动保存到本机'
      : '自由演算 · 自动保存到本机';

  return (
    <div className="scratchpad-root" data-pagefind-ignore>
      {!open && (
        <button
          ref={launcherRef}
          type="button"
          className="scratch-launcher"
          onClick={openPad}
          aria-label="打开草稿纸"
          aria-expanded={false}
          aria-controls="scratchpad-panel"
        >
          <span className="scratch-launcher__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 20l4.2-1 10.6-10.6a2 2 0 0 0 0-2.8l-.4-.4a2 2 0 0 0-2.8 0L5 15.8 4 20Z" />
              <path d="m13.5 6.5 4 4" />
            </svg>
          </span>
          <span>草稿纸</span>
        </button>
      )}

      {open && (
        <section
          ref={panelRef}
          id="scratchpad-panel"
          className={`scratchpad${expanded ? ' is-expanded' : ''}`}
          role="dialog"
          aria-label="草稿纸"
          tabIndex={-1}
        >
          <header className="scratchpad__bar">
            <div className="scratchpad__title">
              <span className="scratchpad__seal" aria-hidden="true">草</span>
              <div>
                <strong>草稿纸</strong>
                <small>{saveLabel}</small>
              </div>
            </div>
            <div className="scratchpad__bar-actions">
              <button
                type="button"
                className="scratchpad__icon-button scratchpad__icon-button--expand"
                onClick={() => setExpanded((value) => !value)}
                aria-label={expanded ? '还原草稿纸大小' : '放大草稿纸'}
                aria-pressed={expanded}
                title={expanded ? '还原大小' : '放大'}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {expanded ? (
                    <>
                      <path d="M9 4v5H4" />
                      <path d="M15 20v-5h5" />
                      <path d="m4 9 5-5" />
                      <path d="m20 15-5 5" />
                    </>
                  ) : (
                    <>
                      <path d="M4 9V4h5" />
                      <path d="M20 15v5h-5" />
                      <path d="m9 4-5 5" />
                      <path d="m15 20 5-5" />
                    </>
                  )}
                </svg>
              </button>
              <button
                type="button"
                className="scratchpad__icon-button"
                onClick={closePad}
                aria-label="关闭草稿纸"
                title="关闭"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="m6 6 12 12" />
                  <path d="m18 6-12 12" />
                </svg>
              </button>
            </div>
          </header>

          <div className="scratchpad__tools" role="toolbar" aria-label="草稿纸工具">
            <div className="scratchpad__tool-group" role="group" aria-label="书写工具">
              <button
                type="button"
                className={`scratchpad__tool${tool === 'pen' ? ' is-active' : ''}`}
                onClick={() => setTool('pen')}
                aria-pressed={tool === 'pen'}
                title="画笔"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 20l4.2-1 10.6-10.6a2 2 0 0 0 0-2.8l-.4-.4a2 2 0 0 0-2.8 0L5 15.8 4 20Z" />
                  <path d="m13.5 6.5 4 4" />
                </svg>
                画笔
              </button>
              <button
                type="button"
                className={`scratchpad__tool${tool === 'eraser' ? ' is-active' : ''}`}
                onClick={() => setTool('eraser')}
                aria-pressed={tool === 'eraser'}
                title="橡皮"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m8.5 19-4.2-4.2a1.5 1.5 0 0 1 0-2.1l8-8a1.5 1.5 0 0 1 2.1 0l4.4 4.4a1.5 1.5 0 0 1 0 2.1L12.5 19Z" />
                  <path d="m7 10 7 7" />
                  <path d="M12.5 19H20" />
                </svg>
                橡皮
              </button>
            </div>

            <div className="scratchpad__swatches" role="group" aria-label="笔迹颜色">
              {INK_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className={`scratchpad__swatch${tool === 'pen' && color === option.value ? ' is-active' : ''}`}
                  style={{ '--swatch-color': option.value } as CSSProperties}
                  onClick={() => {
                    setColor(option.value);
                    setTool('pen');
                  }}
                  aria-label={`${option.label}画笔`}
                  aria-pressed={tool === 'pen' && color === option.value}
                  title={option.label}
                />
              ))}
            </div>

            <div className="scratchpad__tool-group scratchpad__tool-group--end" role="group" aria-label="草稿操作">
              <button
                type="button"
                className="scratchpad__tool"
                onClick={undo}
                disabled={strokes.length === 0}
                title="撤销上一笔（Ctrl/⌘ + Z）"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 7 4 12l5 5" />
                  <path d="M4 12h10a5 5 0 0 1 5 5v1" />
                </svg>
                撤销
              </button>
              <button
                type="button"
                className={`scratchpad__tool${clearArmed ? ' is-danger' : ''}`}
                onClick={handleClear}
                disabled={strokes.length === 0}
                title="清空草稿纸"
              >
                {clearArmed ? '再点清空' : '清空'}
              </button>
            </div>
          </div>

          <div className="scratchpad__stage" ref={stageRef}>
            <canvas
              ref={canvasRef}
              className={`scratchpad__canvas${tool === 'eraser' ? ' is-eraser' : ''}`}
              tabIndex={0}
              aria-label="草稿纸画布，可用鼠标、触屏或手写笔自由书写"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishStroke}
              onPointerCancel={finishStroke}
              onLostPointerCapture={finishStroke}
              onContextMenu={(event) => event.preventDefault()}
            />
            {strokes.length === 0 && !drawing && (
              <div className="scratchpad__empty" aria-hidden="true">
                <p>
                  <strong>在这里自由演算</strong>
                  列方程、画辅助线、打草稿都可以。支持鼠标、触屏和手写笔。
                </p>
              </div>
            )}
          </div>

          <footer className="scratchpad__foot">
            <span>支持鼠标 / 触屏 / 手写笔</span>
            <span>草稿只保存在本机浏览器</span>
          </footer>
        </section>
      )}
    </div>
  );
}

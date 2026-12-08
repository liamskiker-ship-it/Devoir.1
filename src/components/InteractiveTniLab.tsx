import React, { useEffect, useRef, useState } from 'react';
import {
  Pen,
  Highlighter,
  Eraser,
  Crosshair,
  Ruler,
  PanelTopClose,
  RotateCcw,
  Monitor,
  Presentation,
  Sparkles,
} from 'lucide-react';

type ToolType = 'pen' | 'highlighter' | 'eraser' | 'laser';
type BoardMode = 'tableau' | 'bureau';
type PaperGrid = 'vierge' | 'quadrille' | 'ligne';
type InkColor = '#1E3A8A' | '#1C1917' | '#9A3412';

export function InteractiveTniLab() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [mode, setMode] = useState<BoardMode>('tableau');
  const [grid, setGrid] = useState<PaperGrid>('quadrille');
  const [tool, setTool] = useState<ToolType>('pen');
  const [inkColor, setInkColor] = useState<InkColor>('#1E3A8A');
  const [showRuler, setShowRuler] = useState(false);
  const [showCurtain, setShowCurtain] = useState(false);
  const [curtainHeightPct, setCurtainHeightPct] = useState(46);
  const [rulerPos, setRulerPos] = useState({ x: 80, y: 150 });
  const [laserPos, setLaserPos] = useState<{ x: number; y: number } | null>(null);
  const [strokeCount, setStrokeCount] = useState(0);

  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const isDraggingCurtainRef = useRef(false);
  const isDraggingRulerRef = useRef(false);
  const rulerDragOffsetRef = useRef({ x: 0, y: 0 });

  // Synchronize canvas resolution cleanly without wiping strokes on simple tool changes
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetWidth = Math.floor(rect.width * dpr);
      const targetHeight = Math.floor(rect.height * dpr);

      if (canvas.width === targetWidth && canvas.height === targetHeight) return;

      // Preserve existing strokes if already drawn
      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = canvas.width;
      tempCanvas.height = canvas.height;
      const tempCtx = tempCanvas.getContext('2d');
      if (tempCtx && canvas.width > 0 && canvas.height > 0) {
        tempCtx.drawImage(canvas, 0, 0);
      }

      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.scale(dpr, dpr);
        if (tempCanvas.width > 0 && tempCanvas.height > 0) {
          ctx.drawImage(tempCanvas, 0, 0, rect.width, rect.height);
        }
      }
    };

    resizeCanvas();
    const observer = new ResizeObserver(resizeCanvas);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const drawDemoLesson = () => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = container.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;

    ctx.save();
    ctx.clearRect(0, 0, w, h);

    // Draw a crisp pedagogical right-triangle & angle proof
    const ax = w * 0.16;
    const ay = h * 0.72;
    const bx = w * 0.56;
    const by = h * 0.72;
    const cx = w * 0.56;
    const cy = h * 0.25;

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#1C1917';
    ctx.lineWidth = 2.5;

    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.lineTo(cx, cy);
    ctx.closePath();
    ctx.stroke();

    // Right-angle square
    ctx.strokeStyle = '#9A3412';
    ctx.lineWidth = 2;
    ctx.strokeRect(bx - 16, by - 16, 16, 16);

    // Compass arc
    ctx.strokeStyle = '#1E3A8A';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(ax, ay, 54, -Math.PI * 0.25, 0);
    ctx.stroke();

    // Hand-style labels
    ctx.fillStyle = '#1C1917';
    ctx.font = '600 15px "Playfair Display", Georgia, serif';
    ctx.fillText('A', ax - 18, ay + 6);
    ctx.fillText('B', bx + 10, by + 6);
    ctx.fillText('C', cx + 10, cy - 4);

    ctx.fillStyle = '#1E3A8A';
    ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('AC² = AB² + BC²', w * 0.64, h * 0.42);
    ctx.fillStyle = '#57534E';
    ctx.font = 'italic 13px "Playfair Display", Georgia, serif';
    ctx.fillText('Tirez le rideau pour révéler la démonstration', w * 0.64, h * 0.54);
    ctx.restore();

    setStrokeCount((c) => c + 1);
  };

  // Pre-seed once on initial mount so the canvas looks alive & immediately demonstrative
  useEffect(() => {
    const timer = window.setTimeout(() => {
      drawDemoLesson();
    }, 120);
    return () => window.clearTimeout(timer);
  }, []);

  const getRelativePoint = (clientX: number, clientY: number) => {
    const container = containerRef.current;
    if (!container) return { x: 0, y: 0 };
    const rect = container.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (tool === 'laser') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const point = getRelativePoint(e.clientX, e.clientY);
    isDrawingRef.current = true;
    lastPointRef.current = point;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const point = getRelativePoint(e.clientX, e.clientY);

    if (tool === 'laser') {
      setLaserPos(point);
      return;
    }

    if (!isDrawingRef.current || !lastPointRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = 22;
      ctx.strokeStyle = 'rgba(0,0,0,1)';
    } else if (tool === 'highlighter') {
      ctx.globalCompositeOperation = 'multiply';
      ctx.lineWidth = 18;
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.45)';
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineWidth = 2.6;
      ctx.strokeStyle = inkColor;
    }

    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();
    ctx.restore();

    lastPointRef.current = point;
  };

  const handlePointerUp = () => {
    if (isDrawingRef.current) {
      setStrokeCount((c) => c + 1);
    }
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  const clearBoard = () => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = container.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);
    setStrokeCount(0);
  };

  const handleContainerPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();

    if (isDraggingCurtainRef.current) {
      const y = e.clientY - rect.top;
      const pct = Math.max(10, Math.min(88, (y / rect.height) * 100));
      setCurtainHeightPct(pct);
    }

    if (isDraggingRulerRef.current) {
      const x = e.clientX - rect.left - rulerDragOffsetRef.current.x;
      const y = e.clientY - rect.top - rulerDragOffsetRef.current.y;
      setRulerPos({
        x: Math.max(8, Math.min(rect.width - 240, x)),
        y: Math.max(8, Math.min(rect.height - 56, y)),
      });
    }
  };

  const stopDraggingOverlays = () => {
    isDraggingCurtainRef.current = false;
    isDraggingRulerRef.current = false;
  };

  return (
    <section
      id="atelier"
      aria-labelledby="atelier-heading"
      className="border-y border-stone-300 bg-[#F4F0E8] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-widest text-[#1E3A8A]">
              Banc d’essai interactif · Mode Tableau &amp; Mode Bureau
            </p>
            <h2
              id="atelier-heading"
              className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Éprouver le geste OpenBoard sans rien installer
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
              Testez ci-dessous la philosophie d’interface qui distingue OpenBoard : basculez entre
              la planche vectorielle (Mode Tableau) et la surimpression directe sur un document
              (Mode Bureau), puis manipulez la règle graduée ou le rideau de masquage.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex border border-stone-300 bg-[#FBF9F5] p-1">
              <button
                type="button"
                onClick={() => setMode('tableau')}
                className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  mode === 'tableau'
                    ? 'bg-[#1E3A8A] text-white'
                    : 'text-stone-700 hover:text-[#1C1917]'
                }`}
              >
                <Presentation className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Mode Tableau</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('bureau')}
                className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  mode === 'bureau'
                    ? 'bg-[#1E3A8A] text-white'
                    : 'text-stone-700 hover:text-[#1C1917]'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Mode Bureau</span>
              </button>
            </div>

            {mode === 'tableau' && (
              <div className="inline-flex border border-stone-300 bg-[#FBF9F5] p-1">
                {(['vierge', 'quadrille', 'ligne'] as PaperGrid[]).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGrid(g)}
                    className={`px-2.5 py-1.5 text-xs font-medium capitalize transition-colors whitespace-nowrap shrink-0 ${
                      grid === g
                        ? 'bg-[#1C1917] text-[#FBF9F5]'
                        : 'text-stone-600 hover:text-[#1C1917]'
                    }`}
                  >
                    {g === 'vierge' ? 'Vierge' : g === 'quadrille' ? 'Quadrillé' : 'Ligné'}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Simulated OpenBoard Frame */}
        <div className="border border-stone-300 bg-white shadow-sm">
          {/* Interactive Surface */}
          <div
            ref={containerRef}
            onPointerMove={handleContainerPointerMove}
            onPointerUp={stopDraggingOverlays}
            onPointerLeave={() => {
              stopDraggingOverlays();
              setLaserPos(null);
            }}
            className="relative h-[420px] w-full overflow-hidden select-none touch-none sm:h-[460px]"
          >
            {/* Background Layer: Either Tableau Paper or Simulated Desktop Document */}
            {mode === 'tableau' ? (
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-white"
                style={
                  grid === 'quadrille'
                    ? {
                        backgroundImage:
                          'linear-gradient(to right, rgba(30, 58, 138, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(30, 58, 138, 0.08) 1px, transparent 1px)',
                        backgroundSize: '28px 28px',
                      }
                    : grid === 'ligne'
                      ? {
                          backgroundImage:
                            'linear-gradient(to bottom, rgba(30, 58, 138, 0.11) 1px, transparent 1px)',
                          backgroundSize: '100% 32px',
                        }
                      : undefined
                }
              />
            ) : (
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#EFECE6] p-4 sm:p-6"
              >
                <div className="mx-auto h-full max-w-3xl border border-stone-300 bg-[#FBF9F5] p-5 shadow-xs">
                  <div className="mb-3 flex items-center justify-between border-b border-stone-200 pb-2 text-xs text-stone-500">
                    <span className="font-mono">manuel_geometrie_cycle4.pdf</span>
                    <span>Page 14 / 128</span>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="font-serif text-lg font-semibold text-[#1C1917]">
                        Extrait de manuel annotable en direct
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-stone-600">
                        En Mode Bureau, OpenBoard laisse apparaître vos manuels PDF, sites
                        scientifiques ou tableurs. Tracez directement par-dessus avec le stylet ou
                        le surligneur sans changer de fenêtre.
                      </p>
                    </div>
                    <div className="border border-stone-200 bg-white p-3">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#1E3A8A]">
                        Observation en classe
                      </p>
                      <p className="mt-1.5 text-xs text-stone-700">
                        Astuce : entourez l’hypoténuse au stylet bleu ou masquez la formule avec le
                        rideau pour interroger les élèves.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Drawing Canvas */}
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={`relative z-10 h-full w-full ${
                tool === 'laser'
                  ? 'cursor-none'
                  : tool === 'eraser'
                    ? 'cursor-cell'
                    : 'cursor-crosshair'
              }`}
            />

            {/* Laser Pointer Overlay */}
            {tool === 'laser' && laserPos && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2"
                style={{ left: laserPos.x, top: laserPos.y }}
              >
                <div className="h-5 w-5 rounded-full bg-[#DC2626]/25 flex items-center justify-center">
                  <div className="h-2.5 w-2.5 rounded-full bg-[#DC2626] shadow-sm" />
                </div>
              </div>
            )}

            {/* Virtual Graduated Ruler (Draggable) */}
            {showRuler && (
              <div
                onPointerDown={(e) => {
                  e.stopPropagation();
                  isDraggingRulerRef.current = true;
                  rulerDragOffsetRef.current = {
                    x: e.nativeEvent.offsetX,
                    y: e.nativeEvent.offsetY,
                  };
                }}
                style={{ left: rulerPos.x, top: rulerPos.y }}
                className="absolute z-20 flex h-12 w-64 cursor-grab active:cursor-grabbing flex-col justify-between border border-[#1C1917]/50 bg-[#FBF9F5]/90 px-2 py-1 backdrop-blur-xs shadow-sm"
              >
                <div className="flex justify-between">
                  {Array.from({ length: 13 }).map((_, idx) => (
                    <div key={idx} className="flex flex-col items-center">
                      <div className={`w-px bg-[#1C1917] ${idx % 2 === 0 ? 'h-3' : 'h-1.5'}`} />
                      {idx % 2 === 0 && (
                        <span className="font-mono text-[9px] text-stone-700 tabular-nums">
                          {idx}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
                <span className="font-mono text-[10px] tracking-wider text-stone-500">
                  Règle OpenBoard · Glisser
                </span>
              </div>
            )}

            {/* OpenBoard Curtain / Rideau de masquage */}
            {showCurtain && (
              <div
                style={{ height: `${curtainHeightPct}%` }}
                className="absolute right-0 bottom-0 left-0 z-20 flex flex-col justify-between border-t-2 border-[#1E3A8A] bg-[#1C1917]/95 text-[#FBF9F5]"
              >
                <button
                  type="button"
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    isDraggingCurtainRef.current = true;
                  }}
                  className="mx-auto -mt-3.5 inline-flex items-center gap-2 bg-[#1E3A8A] px-3 py-1 text-xs font-medium text-white shadow-sm cursor-ns-resize whitespace-nowrap"
                >
                  <span>Rideau de masquage · Glisser verticalement</span>
                </button>
                <div className="p-4 text-center">
                  <p className="font-serif text-sm italic text-stone-300">
                    Zone masquée aux élèves — tirez la poignée bleue pour révéler la suite du
                    raisonnement.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* OpenBoard Style Bottom Dock */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 bg-[#FBF9F5] px-4 py-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setTool('pen')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  tool === 'pen'
                    ? 'bg-[#1C1917] text-white'
                    : 'border border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
                }`}
              >
                <Pen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Stylet</span>
              </button>

              <button
                type="button"
                onClick={() => setTool('highlighter')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  tool === 'highlighter'
                    ? 'bg-[#1C1917] text-white'
                    : 'border border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
                }`}
              >
                <Highlighter className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Surligneur</span>
              </button>

              <button
                type="button"
                onClick={() => setTool('eraser')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  tool === 'eraser'
                    ? 'bg-[#1C1917] text-white'
                    : 'border border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
                }`}
              >
                <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Gomme</span>
              </button>

              <button
                type="button"
                onClick={() => setTool('laser')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  tool === 'laser'
                    ? 'bg-[#1C1917] text-white'
                    : 'border border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
                }`}
              >
                <Crosshair className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Laser</span>
              </button>

              <span className="mx-1 hidden h-5 w-px bg-stone-300 sm:inline-block" aria-hidden="true" />

              {/* Ink Swatches */}
              <div className="flex items-center gap-1.5 px-1" role="group" aria-label="Couleur d’encre">
                {(
                  [
                    { hex: '#1E3A8A', label: 'Bleu Lapis' },
                    { hex: '#1C1917', label: 'Encre Noire' },
                    { hex: '#9A3412', label: 'Terre Cuite' },
                  ] as const
                ).map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    aria-label={c.label}
                    onClick={() => {
                      setInkColor(c.hex);
                      if (tool === 'eraser' || tool === 'laser') setTool('pen');
                    }}
                    className={`h-7 w-7 border transition-transform ${
                      inkColor === c.hex && tool === 'pen'
                        ? 'scale-110 border-[#1C1917] ring-2 ring-[#1E3A8A]/30'
                        : 'border-stone-300'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowRuler((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  showRuler
                    ? 'bg-[#1E3A8A] text-white'
                    : 'border border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
                }`}
              >
                <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Règle</span>
              </button>

              <button
                type="button"
                onClick={() => setShowCurtain((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  showCurtain
                    ? 'bg-[#1E3A8A] text-white'
                    : 'border border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
                }`}
              >
                <PanelTopClose className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Rideau</span>
              </button>

              <button
                type="button"
                onClick={drawDemoLesson}
                className="inline-flex items-center gap-1.5 border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-stone-700 transition-colors hover:bg-stone-100 whitespace-nowrap shrink-0"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Schéma</span>
              </button>

              <button
                type="button"
                onClick={clearBoard}
                className="inline-flex items-center gap-1.5 border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-stone-700 transition-colors hover:bg-stone-100 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Effacer</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
          <span>
            Astuce pédagogique : activez le Rideau ou la Règle et faites glisser directement sur la
            planche.
          </span>
          <span className="font-mono tabular-nums">
            {strokeCount > 0 ? `${strokeCount} tracé(s) sur la planche` : 'Planche vierge'}
          </span>
        </div>
      </div>
    </section>
  );
}

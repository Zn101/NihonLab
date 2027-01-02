import React, { useEffect, useRef, useState } from 'react';
import { Locale } from '../../types/domain';

interface Point {
  x: number;
  y: number;
}

interface Props {
  kanji: string;
  locale: Locale;
}

export const KanjiWritingPad: React.FC<Props> = ({ kanji, locale }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [strokes, setStrokes] = useState<Point[][]>([]);
  const [drawing, setDrawing] = useState(false);
  const [showGuide, setShowGuide] = useState(true);
  const currentStrokeRef = useRef<Point[]>([]);

  // Reset strokes when user selects a different Kanji
  useEffect(() => {
    setStrokes([]);
    currentStrokeRef.current = [];
  }, [kanji]);

  const redraw = (allStrokes: Point[][], activeStroke?: Point[]) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width;
    ctx.clearRect(0, 0, size, size);

    // Washi paper background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, size, size);

    // Traditional Japanese genkouyoushi crosshair grid
    ctx.save();
    ctx.strokeStyle = '#E5E2D9';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(size / 2, 0);
    ctx.lineTo(size / 2, size);
    ctx.moveTo(0, size / 2);
    ctx.lineTo(size, size / 2);
    ctx.stroke();
    ctx.restore();

    // Ghost trace guide
    if (showGuide) {
      ctx.save();
      ctx.fillStyle = 'rgba(28, 36, 43, 0.12)';
      ctx.font = `700 ${Math.round(size * 0.72)}px "Noto Serif JP", serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(kanji, size / 2, size / 2 + 6);
      ctx.restore();
    }

    // Sumi ink strokes
    ctx.save();
    ctx.strokeStyle = '#1C242B';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const drawPath = (pts: Point[]) => {
      if (pts.length === 0) return;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      if (pts.length === 1) {
        ctx.lineTo(pts[0].x + 0.5, pts[0].y + 0.5);
      } else {
        for (let i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i].x, pts[i].y);
        }
      }
      ctx.stroke();
    };

    allStrokes.forEach(drawPath);
    if (activeStroke && activeStroke.length > 0) {
      drawPath(activeStroke);
    }
    ctx.restore();
  };

  useEffect(() => {
    redraw(strokes);
  }, [strokes, showGuide, kanji]);

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getPos(e);
    currentStrokeRef.current = [pt];
    setDrawing(true);
    redraw(strokes, currentStrokeRef.current);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing) return;
    const pt = getPos(e);
    currentStrokeRef.current.push(pt);
    redraw(strokes, currentStrokeRef.current);
  };

  const handlePointerUp = () => {
    if (!drawing) return;
    setDrawing(false);
    if (currentStrokeRef.current.length > 0) {
      const finished = [...currentStrokeRef.current];
      currentStrokeRef.current = [];
      setStrokes((prev) => [...prev, finished]);
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-[#1C242B]">
          {locale === 'vi' ? 'Ô tập viết (vẽ chuột / cảm ứng)' : 'Practice Pad (mouse / touch)'}
        </span>
        <span className="font-mono text-[#5A6570]">
          {strokes.length} {locale === 'vi' ? 'nét' : strokes.length === 1 ? 'stroke' : 'strokes'}
        </span>
      </div>

      <canvas
        ref={canvasRef}
        width={240}
        height={240}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="w-full max-w-[240px] aspect-square border border-[#1C242B] touch-none cursor-crosshair block mx-auto"
      />

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <button
          type="button"
          onClick={() => setShowGuide((v) => !v)}
          className="text-[#1E3A5F] font-medium underline underline-offset-4 cursor-pointer"
        >
          {showGuide
            ? locale === 'vi'
              ? 'Ẩn chữ mờ'
              : 'Hide guide'
            : locale === 'vi'
            ? 'Hiện chữ mờ'
            : 'Show guide'}
        </button>
        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={strokes.length === 0}
            onClick={() => setStrokes((prev) => prev.slice(0, -1))}
            className="text-[#5A6570] hover:text-[#1C242B] disabled:opacity-40 cursor-pointer"
          >
            {locale === 'vi' ? 'Hoàn tác' : 'Undo'}
          </button>
          <button
            type="button"
            disabled={strokes.length === 0}
            onClick={() => setStrokes([])}
            className="text-[#C83E2B] font-semibold disabled:opacity-40 cursor-pointer"
          >
            {locale === 'vi' ? 'Xóa hết' : 'Clear'}
          </button>
        </div>
      </div>
    </div>
  );
};

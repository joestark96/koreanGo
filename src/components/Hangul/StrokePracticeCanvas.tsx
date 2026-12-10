import React, { useRef, useState } from 'react';
import { RotateCcw, Eye, EyeOff } from 'lucide-react';

interface StrokePracticeCanvasProps {
  character: string;
}

export const StrokePracticeCanvas: React.FC<StrokePracticeCanvasProps> = ({ character }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [showGuide, setShowGuide] = useState(true);

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height
    };
  };

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCoords(e);
    ctx.strokeStyle = '#1cb0f6';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const endDraw = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-64 h-64 rounded-3xl border-4 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 overflow-hidden shadow-inner">
        {/* Grid lines */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <div className="w-full h-[1px] border-t border-dashed border-gray-200 dark:border-gray-700" />
        </div>
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <div className="h-full w-[1px] border-l border-dashed border-gray-200 dark:border-gray-700" />
        </div>

        {/* Guide character */}
        {showGuide && (
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center text-[130px] font-black text-gray-200 dark:text-gray-700/70 select-none">
            {character}
          </div>
        )}

        <canvas
          ref={canvasRef}
          width={256}
          height={256}
          onPointerDown={startDraw}
          onPointerMove={draw}
          onPointerUp={endDraw}
          onPointerLeave={endDraw}
          className="relative z-10 w-full h-full touch-none cursor-crosshair"
        />
      </div>

      <div className="flex gap-3 mt-4">
        <button
          onClick={clearCanvas}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 border-b-4 border-gray-300 dark:border-gray-700 font-bold text-sm text-gray-700 dark:text-gray-200 active:border-b-0 active:translate-y-1"
        >
          <RotateCcw className="w-4 h-4" />
          Limpiar
        </button>
        <button
          onClick={() => setShowGuide((g) => !g)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-100 dark:bg-sky-900/40 border-b-4 border-sky-300 dark:border-sky-800 font-bold text-sm text-sky-700 dark:text-sky-300 active:border-b-0 active:translate-y-1"
        >
          {showGuide ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          {showGuide ? 'Ocultar guía' : 'Mostrar guía'}
        </button>
      </div>
    </div>
  );
};

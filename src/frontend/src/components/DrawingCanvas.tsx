import { useEffect, useRef, useState } from "react";

const COLORS = [
  "#FF6B6B",
  "#FF922B",
  "#FFD93D",
  "#6BCB77",
  "#4D96FF",
  "#CC5DE8",
  "#845EF7",
  "#1a1a1a",
  "#ffffff",
];
const SIZES = [4, 8, 14, 22];

export function DrawingCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [color, setColor] = useState("#FF6B6B");
  const [size, setSize] = useState(8);
  const [isDrawing, setIsDrawing] = useState(false);
  const lastPos = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#fffef5";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  function getPos(
    e: React.MouseEvent | React.TouchEvent,
    canvas: HTMLCanvasElement,
  ) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    if ("touches" in e) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY,
      };
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }

  function startDraw(e: React.MouseEvent | React.TouchEvent) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    e.preventDefault();
    setIsDrawing(true);
    lastPos.current = getPos(e, canvas);
  }

  function draw(e: React.MouseEvent | React.TouchEvent) {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    e.preventDefault();
    const ctx = canvas.getContext("2d");
    if (!ctx || !lastPos.current) return;
    const pos = getPos(e, canvas);
    ctx.beginPath();
    ctx.moveTo(lastPos.current.x, lastPos.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.strokeStyle = color;
    ctx.lineWidth = size;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
    lastPos.current = pos;
  }

  function stopDraw() {
    setIsDrawing(false);
    lastPos.current = null;
  }

  function clearCanvas() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#fffef5";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Color palette */}
      <div className="flex flex-wrap gap-2 justify-center">
        {COLORS.map((c) => (
          <button
            type="button"
            key={c}
            data-ocid="draw.toggle"
            onClick={() => setColor(c)}
            className="rounded-full border-4 transition-transform hover:scale-110"
            style={{
              width: 36,
              height: 36,
              background: c,
              borderColor: color === c ? "#1a1a1a" : "rgba(0,0,0,0.15)",
              transform: color === c ? "scale(1.3)" : undefined,
              boxShadow:
                color === c ? "0 0 0 2px white, 0 0 0 4px #1a1a1a" : undefined,
            }}
            aria-label={`Color ${c}`}
          />
        ))}
      </div>

      {/* Brush sizes */}
      <div className="flex gap-2 justify-center items-center">
        <span className="font-fredoka text-sm text-gray-500">Brush:</span>
        {SIZES.map((s) => (
          <button
            type="button"
            key={s}
            data-ocid="draw.button"
            onClick={() => setSize(s)}
            className="rounded-full bg-gray-800 transition-transform hover:scale-110"
            style={{
              width: s * 2 + 8,
              height: s * 2 + 8,
              outline: size === s ? "3px solid oklch(0.60 0.19 230)" : "none",
              outlineOffset: 2,
            }}
            aria-label={`Brush size ${s}`}
          />
        ))}
      </div>

      {/* Canvas */}
      <div
        className="relative rounded-2xl overflow-hidden border-4 border-gray-200 shadow-inner"
        style={{ userSelect: "none" }}
      >
        <canvas
          ref={canvasRef}
          data-ocid="draw.canvas_target"
          width={600}
          height={300}
          className="w-full touch-none cursor-crosshair"
          style={{ background: "#fffef5", display: "block" }}
          onMouseDown={startDraw}
          onMouseMove={draw}
          onMouseUp={stopDraw}
          onMouseLeave={stopDraw}
          onTouchStart={startDraw}
          onTouchMove={draw}
          onTouchEnd={stopDraw}
        />
      </div>

      {/* Clear button */}
      <button
        type="button"
        data-ocid="draw.delete_button"
        className="game-btn bg-kids-red text-white w-full py-3 font-fredoka text-lg"
        style={{ background: "oklch(0.62 0.22 25)" }}
        onClick={clearCanvas}
      >
        🗑️ Clear Canvas
      </button>
    </div>
  );
}

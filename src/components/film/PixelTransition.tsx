import { useEffect, useRef } from "react";

interface Tile { x: number; y: number; delay: number; vx: number; vy: number; rotation: number }

export function PixelTransition({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    let frame = 0;
    const start = performance.now();
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const phone = window.innerWidth < 640;
    const lite = window.matchMedia("(max-width: 1023px)").matches;
    const cols = phone ? 12 : lite ? 20 : 28;
    const rows = phone ? 20 : lite ? 14 : 16;
    const tileWidth = window.innerWidth / cols;
    const tileHeight = window.innerHeight / rows;
    const tiles: Tile[] = [];

    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < cols; col += 1) {
        const dx = col - cols * 0.58;
        const dy = row - rows * 0.72;
        tiles.push({
          x: col * tileWidth,
          y: row * tileHeight,
          delay: Math.sqrt(dx * dx + dy * dy) * 18,
          vx: dx * 0.012,
          vy: dy * 0.012,
          rotation: ((col * 17 + row * 31) % 24) - 12,
        });
      }
    }

    const draw = (now: number) => {
      const elapsed = now - start;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const phase = Math.min(elapsed / 720, 1);
      const flood = Math.max(0, Math.min(1, (elapsed - 60) / 420));
      const reveal = Math.max(0, Math.min(1, (elapsed - 390) / 330));

      context.fillStyle = "#07111f";
      for (const tile of tiles) {
        const local = Math.max(0, Math.min(1, (elapsed - tile.delay) / 260));
        if (local <= 0) continue;
        const size = Math.max(0, flood * (1 - reveal * 0.82));
        const split = reveal * (12 + tile.delay * 0.08);
        context.save();
        context.translate(
          tile.x + tileWidth * 0.5 + tile.vx * split,
          tile.y + tileHeight * 0.5 + tile.vy * split
        );
        context.rotate((tile.rotation * Math.PI / 180) * reveal);
        context.globalAlpha = size;
        context.fillRect(
          -tileWidth * 0.52 * size,
          -tileHeight * 0.52 * size,
          tileWidth * size,
          tileHeight * size
        );
        context.restore();
      }

      if (phase < 1) frame = window.requestAnimationFrame(draw);
    };
    frame = window.requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      context.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[50] ${active ? "block" : "hidden"}`}
    />
  );
}

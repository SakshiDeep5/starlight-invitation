import { useEffect, useRef } from "react";

type Spark = { x: number; y: number; life: number; size: number; hue: number };

export function WandCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    document.body.classList.add("wand-cursor");

    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let raf = 0;
    const sparks: Spark[] = [];
    const pos = { x: -100, y: -100 };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const move = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX - 14}px, ${e.clientY - 14}px, 0)`;
      }
      for (let i = 0; i < 2; i++) {
        sparks.push({
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          life: 1,
          size: Math.random() * 3 + 1.2,
          hue: 40 + Math.random() * 260,
        });
      }
      if (sparks.length > 160) sparks.splice(0, sparks.length - 160);
    };

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]!;
        s.life -= 0.022;
        s.y += 0.35;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(s.life, 0);
        ctx.fillStyle = `hsl(${s.hue} 90% 78%)`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(loop);
    };
    loop();

    window.addEventListener("pointermove", move);
    window.addEventListener("resize", resize);
    return () => {
      document.body.classList.remove("wand-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[90] hidden md:block"
      />
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[95] hidden h-7 w-7 md:block"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7 drop-shadow-[0_0_8px_rgba(253,230,138,0.9)]">
          <path
            d="M12 2l2.3 6.1L20.5 10l-5.4 3.4L16.6 20 12 16.4 7.4 20l1.5-6.6L3.5 10l6.2-1.9z"
            fill="oklch(0.93 0.12 95)"
            stroke="oklch(0.72 0.12 315)"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </>
  );
}

import { useEffect, useRef } from 'react';

/**
 * Lightweight canvas fireworks component.
 * Fires a burst on mount, then occasional bursts.
 */
export default function Fireworks({ active = true }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const particlesRef = useRef([]);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const COLORS = [
      'rgba(216, 184, 117,',
      'rgba(245, 200, 140,',
      'rgba(255, 230, 180,',
      'rgba(200, 150, 100,',
      'rgba(255, 200, 200,',
      'rgba(200, 180, 255,',
    ];

    const burst = (x, y) => {
      const count = window.innerWidth < 600 ? 28 : 40;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
        const speed = Math.random() * 3.5 + 1.2;
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - Math.random() * 1.5,
          life: 1,
          decay: Math.random() * 0.018 + 0.012,
          r: Math.random() * 2.5 + 0.8,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        });
      }
    };

    // Initial bursts
    const initialBursts = () => {
      const w = canvas.width;
      const h = canvas.height;
      burst(w * 0.25 + Math.random() * w * 0.5, h * 0.2 + Math.random() * h * 0.3);
      setTimeout(() => {
        burst(w * 0.2 + Math.random() * w * 0.6, h * 0.15 + Math.random() * h * 0.35);
      }, 300);
      setTimeout(() => {
        burst(w * 0.3 + Math.random() * w * 0.4, h * 0.1 + Math.random() * h * 0.4);
      }, 600);
    };

    initialBursts();

    // Scheduled bursts every 2.2s
    const scheduleBurst = () => {
      timeoutRef.current = setTimeout(() => {
        const w = canvas.width;
        const h = canvas.height;
        burst(w * 0.15 + Math.random() * w * 0.7, h * 0.1 + Math.random() * h * 0.5);
        scheduleBurst();
      }, 2200 + Math.random() * 1000);
    };
    scheduleBurst();

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current = particlesRef.current.filter((p) => p.life > 0);

      particlesRef.current.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.07; // gravity
        p.vx *= 0.97;
        p.life -= p.decay;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${Math.max(0, p.life)})`;
        ctx.fill();
      });

      animRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      clearTimeout(timeoutRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 10,
      }}
      aria-hidden="true"
    />
  );
}

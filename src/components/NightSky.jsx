import { useEffect, useRef, useMemo } from 'react';

/**
 * NightSky – Canvas bầu trời đêm đầy sao và mặt trăng.
 *
 * Layers (từ dưới lên):
 *   1. Gradient nền navy nhiều lớp (CSS, không phải canvas)
 *   2. Canvas: mặt trăng + quầng sáng + mây mỏng + sao nhiều lớp
 *
 * Props:
 *   showMoon   – hiển thị mặt trăng (default true)
 *   moonX      – vị trí trăng theo % chiều rộng (default 0.72)
 *   moonY      – vị trí trăng theo % chiều cao (default 0.18)
 *   starDensity – 'low' | 'normal' | 'high' (default 'normal')
 *   opacity    – opacity toàn bộ canvas (default 1)
 */
export default function NightSky({
  showMoon = true,
  moonX = 0.72,
  moonY = 0.18,
  starDensity = 'normal',
  opacity = 1,
}) {
  const canvasRef = useRef(null);
  const animRef   = useRef(null);
  const stateRef  = useRef(null); // giữ trạng thái giữa các frame

  // seed cố định để sao không nhảy khi re-render
  const seed = useMemo(() => Math.random() * 10000 | 0, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas  = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    /* ---- Resize ---- */
    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
      buildScene();
    };

    /* ---- Pseudo-random seeded ---- */
    let rng = seed;
    const rand = () => {
      rng ^= rng << 13; rng ^= rng >> 17; rng ^= rng << 5;
      return (rng >>> 0) / 0xFFFFFFFF;
    };

    /* ---- Tạo các ngôi sao ---- */
    function buildScene() {
      rng = seed; // reset seed cho mỗi lần build
      const W = canvas.width;
      const H = canvas.height;
      const isMobile = W < 768;
      const densityMap = { low: 0.6, normal: 1, high: 1.4 };
      const factor = densityMap[starDensity] ?? 1;
      const baseCount = isMobile ? 160 : 260;
      const COUNT = Math.round(baseCount * factor);

      // 3 lớp sao: xa (nhỏ, mờ), giữa, gần (lớn, sáng)
      const stars = Array.from({ length: COUNT }, (_, i) => {
        const layer = i < COUNT * 0.5 ? 0 : i < COUNT * 0.82 ? 1 : 2;
        const baseR  = [0.4, 0.8, 1.4][layer];
        const baseO  = [0.25, 0.45, 0.75][layer];
        const twinkleAmp = [0.08, 0.18, 0.32][layer];
        // tránh vùng mặt trăng và phần dưới màn hình
        let cx, cy;
        do {
          cx = rand() * W;
          cy = rand() * H * 0.88; // không xuống quá 88%
        } while (
          showMoon &&
          Math.hypot(cx - W * moonX, cy - H * moonY) < (isMobile ? 55 : 80)
        );
        return {
          x: cx, y: cy,
          r: baseR + rand() * baseR * 0.8,
          baseOpacity: baseO * (0.7 + rand() * 0.3),
          twinkleAmp,
          twinkleSpeed: 0.004 + rand() * 0.012,
          twinklePhase: rand() * Math.PI * 2,
          twinkle: layer > 0 && !reduced, // lớp xa đứng yên để tạo chiều sâu
        };
      });

      // Hạt bụi sáng: rất nhỏ, trôi rất chậm
      const dustCount = isMobile ? 18 : 32;
      const dust = Array.from({ length: dustCount }, () => ({
        x: rand() * W,
        y: rand() * H * 0.75,
        r: 0.3 + rand() * 0.5,
        opacity: 0.08 + rand() * 0.14,
        vx: (rand() - 0.5) * 0.08,
        vy: -0.04 - rand() * 0.06,
      }));

      // Mây mỏng: 2–3 dải nằm ngang quanh mặt trăng
      const clouds = showMoon && !reduced ? Array.from({ length: 2 }, (_, i) => ({
        x: rand() * W,
        y: H * moonY + (i === 0 ? -H * 0.04 : H * 0.05),
        w: W * (0.3 + rand() * 0.25),
        h: 18 + rand() * 14,
        opacity: 0.04 + rand() * 0.05,
        speed: 0.06 + rand() * 0.08,
      })) : [];

      stateRef.current = { stars, dust, clouds, W, H, t: 0 };
    }

    /* ---- Vẽ mặt trăng ---- */
    function drawMoon(W, H) {
      if (!showMoon) return;
      const mx = W * moonX;
      const my = H * moonY;
      const isMobile = W < 768;
      const mr = isMobile ? 28 : 40;

      // Quầng sáng ngoài cùng (rất mờ)
      const halo2 = ctx.createRadialGradient(mx, my, mr, mx, my, mr * 4.5);
      halo2.addColorStop(0,   'rgba(220, 215, 190, 0.09)');
      halo2.addColorStop(0.4, 'rgba(200, 195, 165, 0.04)');
      halo2.addColorStop(1,   'rgba(0,0,0,0)');
      ctx.beginPath();
      ctx.arc(mx, my, mr * 4.5, 0, Math.PI * 2);
      ctx.fillStyle = halo2;
      ctx.fill();

      // Quầng sáng gần (ấm hơn)
      const halo1 = ctx.createRadialGradient(mx, my, mr * 0.9, mx, my, mr * 2.4);
      halo1.addColorStop(0,   'rgba(240, 232, 200, 0.22)');
      halo1.addColorStop(0.5, 'rgba(220, 210, 175, 0.09)');
      halo1.addColorStop(1,   'rgba(0,0,0,0)');
      ctx.beginPath();
      ctx.arc(mx, my, mr * 2.4, 0, Math.PI * 2);
      ctx.fillStyle = halo1;
      ctx.fill();

      // Thân trăng
      const moonGrad = ctx.createRadialGradient(
        mx - mr * 0.25, my - mr * 0.25, mr * 0.1,
        mx, my, mr
      );
      moonGrad.addColorStop(0,   '#f5f0e0');
      moonGrad.addColorStop(0.4, '#ede4c8');
      moonGrad.addColorStop(0.8, '#d8cca8');
      moonGrad.addColorStop(1,   '#c8bc94');
      ctx.beginPath();
      ctx.arc(mx, my, mr, 0, Math.PI * 2);
      ctx.fillStyle = moonGrad;
      ctx.fill();

      // Vân trăng: vài vệt sáng mờ
      ctx.save();
      ctx.globalAlpha = 0.07;
      ctx.beginPath();
      ctx.arc(mx - mr * 0.2, my - mr * 0.15, mr * 0.35, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(mx + mr * 0.3, my + mr * 0.2, mr * 0.2, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.fill();
      ctx.restore();

      // Viền mờ
      ctx.beginPath();
      ctx.arc(mx, my, mr, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 248, 220, 0.18)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    /* ---- Vẽ 1 frame ---- */
    function draw() {
      const s = stateRef.current;
      if (!s) { animRef.current = requestAnimationFrame(draw); return; }
      const { W, H, stars, dust, clouds } = s;
      s.t += 1;
      const t = s.t;

      ctx.clearRect(0, 0, W, H);

      // Mặt trăng
      drawMoon(W, H);

      // Mây mỏng (trôi chậm)
      clouds.forEach((c) => {
        c.x += c.speed;
        if (c.x > W + c.w / 2) c.x = -c.w / 2;
        const cg = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.h * 2.5);
        cg.addColorStop(0,   `rgba(210, 205, 185, ${c.opacity})`);
        cg.addColorStop(0.5, `rgba(190, 185, 165, ${c.opacity * 0.5})`);
        cg.addColorStop(1,   'rgba(0,0,0,0)');
        ctx.beginPath();
        ctx.ellipse(c.x, c.y, c.w / 2, c.h, 0, 0, Math.PI * 2);
        ctx.fillStyle = cg;
        ctx.fill();
      });

      // Sao
      stars.forEach((star) => {
        let alpha = star.baseOpacity;
        if (star.twinkle) {
          const phase = star.twinklePhase + t * star.twinkleSpeed;
          alpha += Math.sin(phase) * star.twinkleAmp;
          alpha = Math.max(0.05, Math.min(1, alpha));
        }
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(248, 244, 225, ${alpha})`;
        ctx.fill();

        // Tia sáng nhỏ cho sao lớn
        if (star.r > 1.3 && star.twinkle) {
          const glow = ctx.createRadialGradient(
            star.x, star.y, 0, star.x, star.y, star.r * 3
          );
          glow.addColorStop(0,   `rgba(255, 250, 230, ${alpha * 0.5})`);
          glow.addColorStop(1,   'rgba(0,0,0,0)');
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.r * 3, 0, Math.PI * 2);
          ctx.fillStyle = glow;
          ctx.fill();
        }
      });

      // Bụi sáng
      dust.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;
        if (d.y < -4) { d.y = H * 0.75; d.x = Math.random() * W; }
        if (d.x < -2) d.x = W + 2;
        if (d.x > W + 2) d.x = -2;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(248, 240, 210, ${d.opacity})`;
        ctx.fill();
      });

      animRef.current = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showMoon, moonX, moonY, starDensity, seed]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        opacity,
        zIndex: 1,
        display: 'block',
      }}
      aria-hidden="true"
    />
  );
}

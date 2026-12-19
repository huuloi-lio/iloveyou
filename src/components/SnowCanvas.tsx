import { useEffect, useRef } from 'react';

export interface BurstEvent {
  x: number;
  y: number;
  count?: number;
  color?: string;
  id: number;
}

interface SnowCanvasProps {
  /** Độ dày tuyết rơi: nhẹ / vừa / mạnh */
  intensity?: 'soft' | 'normal' | 'rush';
  /** Hiển thị chòm sao trái tim xanh trắng phát sáng ở phân cảnh mở quà */
  constellation?: 'none' | 'heart';
  /** Sự kiện bùng nổ hạt sáng băng tuyết */
  burst?: BurstEvent | null;
  /** Cho phép nhấn anywhere để tạo tia sao xanh cyan */
  interactive?: boolean;
  onSkyTap?: (x: number, y: number) => void;
}

interface Flake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  driftAmp: number;
  driftFreq: number;
  phase: number;
  alpha: number;
  tint: boolean;
}

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  cyan: boolean;
}

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface HeartDot {
  ox: number;
  oy: number;
  size: number;
  phase: number;
  alpha: number;
}

export function SnowCanvas({
  intensity = 'normal',
  constellation = 'none',
  burst = null,
  interactive = false,
  onSkyTap,
}: SnowCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparksRef = useRef<SparkParticle[]>([]);
  const lastBurstIdRef = useRef<number>(-1);
  const intensityRef = useRef(intensity);
  const constellationRef = useRef(constellation);
  const heartBlendRef = useRef(0);

  intensityRef.current = intensity;
  constellationRef.current = constellation;

  const spawnBurst = (cx: number, cy: number, count = 34, color = '#A7E8F5') => {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.38;
      const speed = 1.2 + Math.random() * 4.8;
      sparksRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - Math.random() * 1.6,
        life: 0,
        maxLife: 42 + Math.random() * 42,
        size: 1.5 + Math.random() * 2.9,
        color: i % 4 === 0 ? '#F4FCFF' : i % 3 === 0 ? '#55DDF5' : color,
      });
    }
  };

  useEffect(() => {
    if (burst && burst.id !== lastBurstIdRef.current) {
      lastBurstIdRef.current = burst.id;
      spawnBurst(burst.x, burst.y, burst.count ?? 42, burst.color ?? '#A7E8F5');
    }
  }, [burst]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const flakeCount = width < 768 ? 80 : 138;
    const flakes: Flake[] = Array.from({ length: flakeCount }, () => {
      const depth = 0.25 + Math.random() * 0.95;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.9 + depth * 2.6,
        speedY: 0.35 + depth * 1.15,
        driftAmp: 0.25 + depth * 0.55,
        driftFreq: 0.008 + Math.random() * 0.012,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.28 + depth * 0.62,
        tint: Math.random() > 0.5,
      };
    });

    const stars: Star[] = Array.from({ length: width < 768 ? 48 : 88 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.72,
      r: 0.6 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
      speed: 0.014 + Math.random() * 0.025,
      cyan: Math.random() > 0.5,
    }));

    const heartCount = 72;
    const heartDots: HeartDot[] = Array.from({ length: heartCount }, (_, i) => {
      const t = (i / heartCount) * Math.PI * 2;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      return {
        ox: hx,
        oy: hy,
        size: 1.8 + Math.random() * 2.1,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.55 + Math.random() * 0.45,
      };
    });

    let time = 0;

    const render = () => {
      time += 1;
      ctx.clearRect(0, 0, width, height);

      // 1. Ngôi sao xanh cyan & trắng tuyết lấp lánh
      for (const s of stars) {
        const twinkle = 0.35 + 0.65 * Math.sin(time * s.speed + s.phase);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.cyan
          ? `rgba(167, 232, 245, ${twinkle * 0.78})`
          : `rgba(244, 252, 255, ${twinkle * 0.7})`;
        ctx.fill();
      }

      // 2. Tuyết trắng ánh xanh rơi đa lớp
      const speedMult =
        intensityRef.current === 'rush' ? 2.45 : intensityRef.current === 'soft' ? 0.68 : 1;

      for (const f of flakes) {
        f.y += f.speedY * speedMult;
        f.x += Math.sin(time * f.driftFreq + f.phase) * f.driftAmp * speedMult;

        if (f.y > height + 10) {
          f.y = -10;
          f.x = Math.random() * width;
        }
        if (f.x > width + 10) f.x = -10;
        if (f.x < -10) f.x = width + 10;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.tint
          ? `rgba(221, 245, 255, ${f.alpha})`
          : `rgba(244, 252, 255, ${f.alpha})`;
        ctx.fill();
      }

      // 3. Trái tim băng tuyết phát sáng (hiện mượt mà khi mở hộp quà)
      const targetBlend = constellationRef.current === 'heart' ? 1 : 0;
      heartBlendRef.current += (targetBlend - heartBlendRef.current) * 0.045;

      if (heartBlendRef.current > 0.02) {
        const cx = width / 2;
        const cy = width < 768 ? height * 0.34 : height * 0.44;
        const scale = Math.min(width, height) * (width < 768 ? 0.023 : 0.027);
        const pulse = 1 + Math.sin(time * 0.032) * 0.035;

        ctx.save();
        for (const d of heartDots) {
          const tx = cx + d.ox * scale * pulse;
          const ty = cy + d.oy * scale * pulse;
          const x = tx + Math.sin(time * 0.02 + d.phase) * (4 + (1 - heartBlendRef.current) * 160);
          const y = ty + Math.cos(time * 0.025 + d.phase) * (4 + (1 - heartBlendRef.current) * 160);
          const glow = 0.45 + 0.55 * Math.sin(time * 0.055 + d.phase);
          const a = heartBlendRef.current * d.alpha * glow;

          ctx.beginPath();
          ctx.arc(x, y, d.size * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(224, 72, 84, ${a * 0.28})`;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(x, y, d.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 190, 198, ${a})`;
          ctx.fill();
        }
        ctx.restore();
      }

      // 4. Hạt sao & bụi băng lấp lánh
      const sparks = sparksRef.current;
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.life += 1;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.045;
        p.vx *= 0.98;
        const ratio = 1 - p.life / p.maxLife;
        if (ratio <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * ratio, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = ratio;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spawnBurst(x, y, 22, '#A7E8F5');
    onSkyTap?.(x, y);
  };

  return (
    <canvas
      ref={canvasRef}
      onClick={handleClick}
      className={`fixed inset-0 z-20 h-full w-full ${
        interactive ? 'pointer-events-auto cursor-pointer' : 'pointer-events-none'
      }`}
      aria-hidden="true"
    />
  );
}

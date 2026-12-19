import { useEffect, useRef } from 'react';

export interface BurstEvent {
  id: number;
  x: number; // normalized 0..1 or pixel when isPixel=true
  y: number;
  colorMode?: 'gold' | 'mixed' | 'festive';
  count?: number;
  isPixel?: boolean;
}

interface WinterCanvasProps {
  scene: 'intro' | 'transition' | 'wishes' | 'finale';
  pointerX: number; // -1..1
  pointerY: number; // -1..1
  burst: BurstEvent | null;
}

interface Star {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  tint: string;
}

interface Snowflake {
  x: number;
  y: number;
  r: number;
  layer: 0 | 1 | 2;
  speedY: number;
  speedX: number;
  wobbleAmp: number;
  wobbleSpeed: number;
  phase: number;
  alpha: number;
  rotation: number;
  spin: number;
  isCrystal: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
  shape: 'circle' | 'star';
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  outer: number,
  inner: number
) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const radius = i % 2 === 0 ? outer : inner;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

function drawSnowCrystal(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    const branch = r * 0.55;
    const bx = Math.cos(a) * branch;
    const by = Math.sin(a) * branch;
    const arm = r * 0.28;
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(a + 0.65) * arm, by + Math.sin(a + 0.65) * arm);
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(a - 0.65) * arm, by + Math.sin(a - 0.65) * arm);
  }
  ctx.stroke();
}

export function WinterCanvas({ scene, pointerX, pointerY, burst }: WinterCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sceneRef = useRef(scene);
  const pointerRef = useRef({ x: pointerX, y: pointerY });
  const particlesRef = useRef<Particle[]>([]);
  const lastBurstIdRef = useRef<number>(0);

  useEffect(() => {
    sceneRef.current = scene;
  }, [scene]);

  useEffect(() => {
    pointerRef.current = { x: pointerX, y: pointerY };
  }, [pointerX, pointerY]);

  useEffect(() => {
    if (!burst || burst.id === lastBurstIdRef.current) return;
    lastBurstIdRef.current = burst.id;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const originX = burst.isPixel ? burst.x : burst.x * w;
    const originY = burst.isPixel ? burst.y : burst.y * h;
    const count = burst.count ?? 28;

    const palette =
      burst.colorMode === 'festive'
        ? ['#F5D88A', '#FFFFFF', '#C94C55', '#FFEAB0', '#E8737A']
        : burst.colorMode === 'mixed'
          ? ['#F5D88A', '#FFFFFF', '#FFE8A6', '#D5ECFF']
          : ['#F5D88A', '#FFEAB0', '#FFFFFF'];

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const speed = 1.4 + Math.random() * 4.4;
      particlesRef.current.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (burst.colorMode === 'festive' ? 1.8 : 0.9),
        size: 1.6 + Math.random() * 3.8,
        alpha: 1,
        life: 0,
        maxLife: 45 + Math.random() * 42,
        color: palette[Math.floor(Math.random() * palette.length)],
        shape: Math.random() < 0.42 ? 'star' : 'circle',
      });
    }
  }, [burst]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let stars: Star[] = [];
    let flakes: Snowflake[] = [];
    let shootingStar: ShootingStar | null = null;
    let nextShootTime = performance.now() + 5000 + Math.random() * 6000;
    let transitionSpeedBlend = 0;

    const createEntities = () => {
      const starCount = Math.min(130, Math.floor((width * height) / 10500));
      stars = Array.from({ length: starCount }, () => {
        const tintRoll = Math.random();
        return {
          x: Math.random() * width,
          y: Math.random() * height * 0.72,
          r: 0.65 + Math.random() * 1.6,
          baseAlpha: 0.25 + Math.random() * 0.65,
          twinkleSpeed: 0.001 + Math.random() * 0.0024,
          twinklePhase: Math.random() * Math.PI * 2,
          tint: tintRoll < 0.35 ? '#F5D88A' : tintRoll < 0.55 ? '#CDE6FF' : '#FFFFFF',
        };
      });

      const isMobile = width < 768;
      const flakeCount = prefersReduced ? 45 : isMobile ? 75 : 135;
      flakes = Array.from({ length: flakeCount }, (_, i) => {
        const ratio = i / flakeCount;
        const layer: 0 | 1 | 2 = ratio < 0.52 ? 0 : ratio < 0.86 ? 1 : 2;
        const r =
          layer === 0
            ? 0.9 + Math.random() * 1.4
            : layer === 1
              ? 1.8 + Math.random() * 1.9
              : 3.1 + Math.random() * 3.1;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r,
          layer,
          speedY:
            layer === 0
              ? 0.28 + Math.random() * 0.34
              : layer === 1
                ? 0.65 + Math.random() * 0.55
                : 1.05 + Math.random() * 0.85,
          speedX: (Math.random() - 0.5) * 0.22,
          wobbleAmp: layer === 0 ? 0.16 : layer === 1 ? 0.38 : 0.65,
          wobbleSpeed: 0.0006 + Math.random() * 0.0014,
          phase: Math.random() * Math.PI * 2,
          alpha:
            layer === 0
              ? 0.24 + Math.random() * 0.32
              : layer === 1
                ? 0.45 + Math.random() * 0.35
                : 0.5 + Math.random() * 0.35,
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.018,
          isCrystal: layer === 2 && Math.random() < 0.52,
        };
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createEntities();
    };

    resize();
    window.addEventListener('resize', resize);

    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.67, 2.2);
      lastTime = now;

      const currentScene = sceneRef.current;
      const targetBlend = currentScene === 'transition' ? 1 : 0;
      transitionSpeedBlend += (targetBlend - transitionSpeedBlend) * 0.05;

      const px = pointerRef.current.x;
      const py = pointerRef.current.y;

      ctx.clearRect(0, 0, width, height);

      // 1. Twinkling starfield
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = prefersReduced
          ? s.baseAlpha
          : s.baseAlpha * (0.55 + 0.45 * Math.sin(now * s.twinkleSpeed + s.twinklePhase));
        const sx = s.x - px * 6;
        const sy = s.y - py * 4;

        ctx.globalAlpha = twinkle;
        ctx.fillStyle = s.tint;
        if (s.r > 1.75) {
          drawFourPointStar(ctx, sx, sy, s.r * 1.9, s.r * 0.48);
        } else {
          ctx.beginPath();
          ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2. Occasional shooting star
      if (!prefersReduced && !shootingStar && now >= nextShootTime) {
        shootingStar = {
          x: width * (0.12 + Math.random() * 0.52),
          y: height * (0.06 + Math.random() * 0.24),
          vx: 8.5 + Math.random() * 4.5,
          vy: 3.1 + Math.random() * 2.1,
          length: 95 + Math.random() * 55,
          life: 0,
          maxLife: 44 + Math.random() * 18,
        };
        nextShootTime = now + 7500 + Math.random() * 8000;
      }

      if (shootingStar) {
        shootingStar.life += dt;
        shootingStar.x += shootingStar.vx * dt;
        shootingStar.y += shootingStar.vy * dt;
        const progress = shootingStar.life / shootingStar.maxLife;
        const fade = Math.sin(Math.min(1, progress) * Math.PI);
        const tailX = shootingStar.x - shootingStar.vx * (shootingStar.length / 10);
        const tailY = shootingStar.y - shootingStar.vy * (shootingStar.length / 10);

        const grad = ctx.createLinearGradient(shootingStar.x, shootingStar.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 248, 220, ${fade * 0.9})`);
        grad.addColorStop(0.35, `rgba(245, 216, 138, ${fade * 0.42})`);
        grad.addColorStop(1, 'rgba(245, 216, 138, 0)');

        ctx.globalAlpha = 1;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(shootingStar.x, shootingStar.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        if (shootingStar.life >= shootingStar.maxLife) {
          shootingStar = null;
        }
      }

      // 3. Layered parallax snowflakes (with gentle warp drift in transition scene)
      const windBias = px * 0.72;
      const cx = width * 0.5;
      const cy = height * 0.48;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        const depthMul = f.layer === 0 ? 0.55 : f.layer === 1 ? 1 : 1.45;
        const drift = Math.sin(now * f.wobbleSpeed + f.phase) * f.wobbleAmp;

        if (!prefersReduced) {
          f.y += f.speedY * dt * (1 + transitionSpeedBlend * 0.85);
          f.x += (f.speedX + drift + windBias * depthMul * 0.65) * dt;
          f.rotation += f.spin * dt;

          // Subtle radial push during camera zoom transition
          if (transitionSpeedBlend > 0.05) {
            const dx = f.x - cx;
            const dy = f.y - cy;
            f.x += dx * 0.0085 * transitionSpeedBlend * depthMul * dt;
            f.y += dy * 0.0065 * transitionSpeedBlend * depthMul * dt;
          }
        }

        if (f.y > height + 16) {
          f.y = -12;
          f.x = Math.random() * width;
        }
        if (f.x > width + 18) f.x = -14;
        if (f.x < -18) f.x = width + 14;

        ctx.globalAlpha = f.alpha;
        if (f.isCrystal) {
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rotation);
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.88)';
          ctx.lineWidth = 0.85;
          drawSnowCrystal(ctx, f.r * 1.4);
          ctx.restore();
        } else {
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();

          if (f.layer === 2 && !prefersReduced) {
            ctx.globalAlpha = f.alpha * 0.22;
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r * 2.1, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // 4. Interactive golden stardust & festive bursts
      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 0.048 * dt;
        p.vx *= 0.985;
        p.vy *= 0.985;

        const lifeRatio = 1 - p.life / p.maxLife;
        ctx.globalAlpha = lifeRatio * lifeRatio;
        ctx.fillStyle = p.color;

        if (p.shape === 'star') {
          drawFourPointStar(ctx, p.x, p.y, p.size * 1.85 * lifeRatio, p.size * 0.52 * lifeRatio);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(0.4, p.size * lifeRatio), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}

import { useEffect, useRef, useState } from 'react';
import { CHRISTMAS_CONFIG } from '../config';
import { christmasAudio } from '../audio/christmasAudio';

interface SceneIceBreakProps {
  onShatterComplete: () => void;
  onBurst: (x: number, y: number, count?: number, color?: string) => void;
  onRushSnow: (rush: boolean) => void;
}

interface ImpactRipple {
  id: number;
  x: number;
  y: number;
}

interface DynamicCrack {
  id: number;
  paths: string[];
  width: number;
}

interface Shard {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  size: number;
  pts: Array<{ x: number; y: number }>;
  alpha: number;
  shade: string;
}

function generateCrackBranches(localX: number, localY: number, intensity: number): string[] {
  const paths: string[] = [];
  const branchCount = intensity > 0.5 ? 5 : 4;

  for (let i = 0; i < branchCount; i++) {
    const angle = (Math.PI * 2 * i) / branchCount + (Math.random() - 0.5) * 0.85;
    let cx = localX;
    let cy = localY;
    let d = `M ${cx.toFixed(1)} ${cy.toFixed(1)}`;
    const segs = 2 + Math.floor(Math.random() * 2);
    for (let s = 0; s < segs; s++) {
      const len = (28 + Math.random() * 48) * (0.7 + intensity * 0.65);
      const jitter = (Math.random() - 0.5) * 0.7;
      cx = Math.max(22, Math.min(278, cx + Math.cos(angle + jitter) * len));
      cy = Math.max(22, Math.min(318, cy + Math.sin(angle + jitter) * len));
      d += ` L ${cx.toFixed(1)} ${cy.toFixed(1)}`;
    }
    paths.push(d);
  }
  return paths;
}

export function SceneIceBreak({
  onShatterComplete,
  onBurst,
  onRushSnow,
}: SceneIceBreakProps) {
  const totalHits = Math.max(1, CHRISTMAS_CONFIG.iceBreak.hitsRequired);
  const [hits, setHits] = useState(0);
  const [hitPulse, setHitPulse] = useState<'none' | 'light' | 'heavy'>('none');
  const [ripples, setRipples] = useState<ImpactRipple[]>([]);
  const [cracks, setCracks] = useState<DynamicCrack[]>([]);
  const [shattering, setShattering] = useState(false);
  const [zooming, setZooming] = useState(false);

  const shardCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const timersRef = useRef<number[]>([]);
  const unlockedRef = useRef(false);

  const progress = Math.min(1, hits / totalHits);
  const stage =
    hits === 0
      ? 1
      : hits === 1
      ? 2
      : hits <= 2
      ? 3
      : hits < totalHits
      ? 4
      : 5;

  const schedule = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const runShardExplosion = (cx: number, cy: number) => {
    const canvas = shardCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const shades = [
      'rgba(244,252,255,0.9)',
      'rgba(167,232,245,0.84)',
      'rgba(114,201,232,0.8)',
      'rgba(85,221,245,0.74)',
      'rgba(197,234,245,0.86)',
    ];

    const shards: Shard[] = Array.from({ length: 42 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 42 + (Math.random() - 0.5) * 0.45;
      const speed = 3.8 + Math.random() * 11.8;
      const size = 14 + Math.random() * 34;
      const sides = 3 + Math.floor(Math.random() * 3);
      const pts = Array.from({ length: sides }, (__, s) => {
        const a = (Math.PI * 2 * s) / sides + (Math.random() - 0.5) * 0.55;
        const r = size * (0.55 + Math.random() * 0.55);
        return { x: Math.cos(a) * r, y: Math.sin(a) * r };
      });
      return {
        x: cx + (Math.random() - 0.5) * 90,
        y: cy + (Math.random() - 0.5) * 110,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - Math.random() * 3.8,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.22,
        size,
        pts,
        alpha: 1,
        shade: shades[i % shades.length],
      };
    });

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      let alive = 0;

      for (const s of shards) {
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.22;
        s.vx *= 0.985;
        s.rot += s.vRot;
        s.alpha -= 0.014;
        if (s.alpha <= 0.02) continue;
        alive += 1;

        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rot);
        ctx.globalAlpha = s.alpha;
        ctx.beginPath();
        s.pts.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.closePath();
        ctx.fillStyle = s.shade;
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = 'rgba(255,255,255,0.92)';
        ctx.stroke();
        ctx.restore();
      }

      if (alive > 0) {
        rafRef.current = window.requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafRef.current = window.requestAnimationFrame(animate);
  };

  const handleIceTap = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (shattering || zooming) return;

    if (!unlockedRef.current) {
      unlockedRef.current = true;
      christmasAudio.unlock();
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX || rect.left + rect.width / 2;
    const clickY = e.clientY || rect.top + rect.height / 2;
    const pctX = ((clickX - rect.left) / rect.width) * 100;
    const pctY = ((clickY - rect.top) / rect.height) * 100;
    const svgX = ((clickX - rect.left) / rect.width) * 300;
    const svgY = ((clickY - rect.top) / rect.height) * 340;

    const nextHits = Math.min(totalHits, hits + 1);
    const nextProgress = nextHits / totalHits;
    setHits(nextHits);

    const rippleId = Date.now() + Math.random();
    setRipples((prev) => [...prev.slice(-5), { id: rippleId, x: pctX, y: pctY }]);
    schedule(() => {
      setRipples((prev) => prev.filter((r) => r.id !== rippleId));
    }, 600);

    setCracks((prev) => [
      ...prev,
      {
        id: rippleId,
        paths: generateCrackBranches(svgX, svgY, nextProgress),
        width: nextProgress > 0.55 ? 2.7 : 1.9 + nextProgress,
      },
    ]);

    if (nextHits < totalHits) {
      christmasAudio.playIceCrack(nextProgress);
      onBurst(clickX, clickY, nextProgress > 0.55 ? 26 : 16, '#A7E8F5');
      setHitPulse(nextProgress > 0.5 ? 'heavy' : 'light');
      schedule(() => setHitPulse('none'), 380);
      return;
    }

    // PHÁ BĂNG HOÀN TOÀN -> PHÁT BÀI NHẠC ĐÍNH KÈM NGAY LẬP TỨC!
    christmasAudio.playIceShatter();
    christmasAudio.startMusic();
    setHitPulse('heavy');
    onRushSnow(true);

    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    onBurst(cx, cy, 80, '#A7E8F5');

    schedule(() => {
      setShattering(true);
      runShardExplosion(cx, cy);
      onBurst(cx, cy, 54, '#F4FCFF');
    }, 170);

    schedule(() => {
      setZooming(true);
    }, 560);

    schedule(() => {
      onRushSnow(false);
      onShatterComplete();
    }, 1680);
  };

  const teaseLines = CHRISTMAS_CONFIG.iceBreak.teaseLines;
  const teaseText = hits >= totalHits ? '' : teaseLines[Math.min(teaseLines.length - 1, hits)];

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#071525]">
      <canvas
        ref={shardCanvasRef}
        className="pointer-events-none fixed inset-0 z-40 h-full w-full"
        aria-hidden="true"
      />

      {/* Nền xanh đêm băng giá thuần khiết, không dùng ảnh nền */}
      <div
        className={`absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,#123B5A_0%,#0B1F38_48%,#071525_100%)] transition-all duration-[1200ms] ease-out ${
          zooming ? 'scale-125 brightness-125 opacity-65' : 'scale-100 opacity-100'
        }`}
      />

      {/* Khu vực trung tâm zoom mượt xuyên qua sau khi băng vỡ */}
      <div
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-5"
        style={{
          transformOrigin: '50% 48%',
          transform: zooming ? 'scale(2.9)' : 'scale(1)',
          opacity: zooming ? 0.1 : 1,
          transition: zooming
            ? 'transform 1.15s cubic-bezier(0.55, 0.02, 0.35, 1), opacity 1.05s ease-in'
            : 'transform 0.4s ease-out',
        }}
      >
        <div
          className={`mb-5 text-center transition-all duration-500 sm:mb-7 ${
            shattering ? 'opacity-0 -translate-y-4' : 'opacity-100'
          }`}
        >
          <p className="text-xs tracking-[0.22em] text-[#C5EAF5]/90 sm:text-sm">
            {CHRISTMAS_CONFIG.iceBreak.recipientLabel}
          </p>
          <h1 className="font-display mt-1.5 text-4xl font-semibold tracking-tight text-[#F4FCFF] drop-shadow-[0_0_24px_rgba(85,221,245,0.45)] sm:text-6xl">
            {CHRISTMAS_CONFIG.iceBreak.title}
          </h1>
        </div>

        {/* KHỐI BĂNG TRONG SUỐT ĐA GIÁC TƯƠNG TÁC TRỰC TIẾP (không hiện số lần) */}
        <div className="relative flex items-center justify-center">
          <div
            className="animate-glow-pulse pointer-events-none absolute -inset-12 rounded-full transition-opacity duration-500"
            style={{
              background: `radial-gradient(circle, rgba(85,221,245,${0.22 + progress * 0.42}) 0%, rgba(114,201,232,${0.08 + progress * 0.2}) 48%, transparent 74%)`,
            }}
          />

          <button
            type="button"
            onClick={handleIceTap}
            aria-label="Chạm vào khối băng để phá vỡ"
            className={`relative cursor-pointer focus:outline-none rounded-[42px] transition-opacity duration-200 ${
              shattering
                ? 'opacity-0 scale-125 pointer-events-none'
                : stage === 4 && hitPulse === 'none'
                ? 'animate-ice-tremble'
                : hitPulse === 'heavy'
                ? 'animate-ice-hit-heavy'
                : hitPulse === 'light'
                ? 'animate-ice-hit-light'
                : 'hover:scale-[1.02] active:scale-[0.96]'
            }`}
          >
            {ripples.map((r) => (
              <span
                key={r.id}
                className="animate-ice-ripple pointer-events-none absolute z-30 h-20 w-20 rounded-full border-2 border-[#F4FCFF] shadow-[0_0_20px_rgba(85,221,245,0.9)]"
                style={{ left: `${r.x}%`, top: `${r.y}%` }}
                aria-hidden="true"
              />
            ))}

            <svg
              viewBox="0 0 300 340"
              className="relative h-[300px] w-[264px] overflow-visible drop-shadow-[0_24px_55px_rgba(7,21,37,0.85)] sm:h-[364px] sm:w-[320px]"
              fill="none"
            >
              <defs>
                <linearGradient id="iceBody" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F4FCFF" stopOpacity="0.62" />
                  <stop offset="28%" stopColor="#A7E8F5" stopOpacity="0.46" />
                  <stop offset="68%" stopColor="#72C9E8" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#123B5A" stopOpacity="0.72" />
                </linearGradient>

                <linearGradient id="iceFacetLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#DDF5FF" stopOpacity="0.58" />
                  <stop offset="100%" stopColor="#123B5A" stopOpacity="0.22" />
                </linearGradient>

                <linearGradient id="iceFacetRight" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#55DDF5" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#0B1F38" stopOpacity="0.56" />
                </linearGradient>

                <radialGradient id="innerSurpriseGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#F4FCFF" stopOpacity={0.55 + progress * 0.45} />
                  <stop offset="45%" stopColor="#55DDF5" stopOpacity={0.28 + progress * 0.55} />
                  <stop offset="100%" stopColor="#72C9E8" stopOpacity="0" />
                </radialGradient>

                <clipPath id="iceClip">
                  <polygon points="94,22 212,18 274,84 264,234 218,312 86,318 28,246 34,94" />
                </clipPath>
              </defs>

              <ellipse cx="150" cy="316" rx="112" ry="18" fill="rgba(167,232,245,0.22)" />
              <ellipse cx="150" cy="316" rx="82" ry="10" fill="rgba(85,221,245,0.3)" />

              <g clipPath="url(#iceClip)">
                <circle
                  cx="150"
                  cy="176"
                  r={72 + progress * 48}
                  fill="url(#innerSurpriseGlow)"
                />

                <g
                  opacity={0.48 + progress * 0.5}
                  transform={`translate(150, 182) scale(${0.92 + progress * 0.14})`}
                >
                  <path
                    d="M0 -72 L10 -38 L42 -32 L14 -16 L22 16 L0 -4 L-22 16 L-14 -16 L-42 -32 L-10 -38 Z"
                    fill="#F4FCFF"
                    opacity={0.65 + progress * 0.35}
                    className="animate-twinkle"
                  />
                  <rect x="-44" y="2" width="88" height="62" rx="8" fill="#123B5A" stroke="#A7E8F5" strokeWidth="2.5" />
                  <rect x="-10" y="2" width="20" height="62" fill="#A7E8F5" />
                  <rect x="-50" y="-12" width="100" height="18" rx="5" fill="#1B557E" stroke="#DDF5FF" strokeWidth="2" />
                  <rect x="-11" y="-12" width="22" height="18" fill="#F4FCFF" />
                  <path d="M0 -12 C-16 -34, -36 -24, -22 -12 Z" fill="#A7E8F5" />
                  <path d="M0 -12 C16 -34, 36 -24, 22 -12 Z" fill="#A7E8F5" />
                </g>

                <polygon
                  points="94,22 212,18 274,84 264,234 218,312 86,318 28,246 34,94"
                  fill="url(#iceBody)"
                />

                <polygon points="94,22 164,108 34,94" fill="url(#iceFacetLeft)" />
                <polygon points="212,18 274,84 164,108" fill="url(#iceFacetRight)" />
                <polygon points="34,94 164,108 128,236 28,246" fill="rgba(221,245,255,0.16)" />
                <polygon points="274,84 264,234 188,248 164,108" fill="rgba(18,59,90,0.3)" />
                <polygon points="28,246 128,236 86,318" fill="rgba(167,232,245,0.22)" />
                <polygon points="188,248 264,234 218,312" fill="rgba(85,221,245,0.2)" />

                <g className="animate-sheen-sweep">
                  <rect x="-40" y="-20" width="76" height="390" fill="rgba(244,252,255,0.42)" />
                </g>

                <line x1="68" y1="62" x2="112" y2="124" stroke="#F4FCFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.55" />
                <line x1="56" y1="90" x2="80" y2="126" stroke="#F4FCFF" strokeWidth="2" strokeLinecap="round" opacity="0.4" />

                {stage >= 2 && (
                  <g
                    stroke={stage >= 4 ? '#F4FCFF' : '#DDF5FF'}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity={0.78}
                  >
                    <path d="M98 76 L118 118 L104 146" strokeWidth="2.1" />
                    <path d="M210 102 L188 134 L196 156" strokeWidth="1.9" />
                  </g>
                )}

                {stage >= 3 && (
                  <g
                    stroke={stage >= 4 ? '#F4FCFF' : '#A7E8F5'}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                      filter: stage >= 4 ? 'drop-shadow(0 0 8px #55DDF5)' : undefined,
                    }}
                  >
                    <path d="M118 118 L156 144 L188 134" strokeWidth="2.6" />
                    <path d="M156 144 L144 196 L112 240 L86 276" strokeWidth="2.5" />
                    <path d="M144 196 L194 218 L236 244" strokeWidth="2.3" />
                    <path d="M62 178 L104 146 L132 162" strokeWidth="2" />
                  </g>
                )}

                {stage >= 4 && (
                  <g
                    stroke="#FFFFFF"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                      filter: 'drop-shadow(0 0 12px #55DDF5) drop-shadow(0 0 22px #A7E8F5)',
                    }}
                  >
                    <path d="M94 22 L118 118 L164 108 L212 18" strokeWidth="3.1" />
                    <path d="M34 94 L104 146 L156 144 L274 84" strokeWidth="2.9" />
                    <path d="M156 144 L188 248 L218 312" strokeWidth="3.1" />
                    <path d="M28 246 L112 240 L144 196" strokeWidth="2.7" />
                  </g>
                )}

                {cracks.map((crack) => (
                  <g
                    key={crack.id}
                    stroke={stage >= 4 ? '#FFFFFF' : '#E9FAFF'}
                    strokeWidth={crack.width}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity={stage >= 4 ? 0.98 : 0.85}
                    style={{
                      filter:
                        stage >= 3
                          ? 'drop-shadow(0 0 6px rgba(85,221,245,0.85))'
                          : undefined,
                    }}
                  >
                    {crack.paths.map((d, idx) => (
                      <path key={idx} d={d} />
                    ))}
                  </g>
                ))}
              </g>

              <polygon
                points="94,22 212,18 274,84 264,234 218,312 86,318 28,246 34,94"
                stroke="#DDF5FF"
                strokeWidth="3"
                strokeLinejoin="round"
                opacity="0.92"
              />
              <path
                d="M96 22 Q128 8 156 20 Q186 10 212 18"
                stroke="#F4FCFF"
                strokeWidth="7"
                strokeLinecap="round"
                opacity="0.88"
              />
              <circle cx="52" cy="84" r="4" fill="#F4FCFF" opacity="0.82" className="animate-twinkle" />
              <circle cx="250" cy="116" r="3.5" fill="#A7E8F5" opacity="0.88" className="animate-twinkle-delay" />
              <circle cx="70" cy="264" r="3" fill="#F4FCFF" opacity="0.72" className="animate-twinkle-delay" />
              <circle cx="234" cy="272" r="4" fill="#DDF5FF" opacity="0.78" className="animate-twinkle" />
            </svg>
          </button>
        </div>

        {/* Chỉ hiện gợi ý nhẹ nhàng — KHÔNG hiện số lần, KHÔNG hiện thanh tiến trình */}
        <div
          className={`mt-6 min-h-[44px] text-center transition-all duration-500 sm:mt-8 ${
            shattering ? 'opacity-0 translate-y-4' : 'opacity-100'
          }`}
        >
          <p
            key={hits}
            className="animate-line-reveal text-sm font-medium text-[#DDF5FF] drop-shadow-[0_2px_10px_rgba(7,21,37,0.85)] sm:text-[15px]"
          >
            {hits === 0 ? CHRISTMAS_CONFIG.iceBreak.instruction : teaseText}
          </p>
        </div>
      </div>

      {/* Ánh sáng xanh trắng bùng tỏa toàn màn hình khi camera bay xuyên qua băng vỡ */}
      <div
        className={`pointer-events-none fixed inset-0 z-50 bg-[radial-gradient(circle_at_50%_48%,#F4FCFF_0%,#A7E8F5_32%,rgba(85,221,245,0.6)_60%,rgba(7,21,37,0.92)_100%)] transition-opacity duration-[780ms] ${
          zooming ? 'opacity-95' : 'opacity-0'
        }`}
      />
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { CHRISTMAS_CONFIG } from '../config';
import { christmasAudio } from '../audio/christmasAudio';
import { PhotoChristmasTree } from './PhotoChristmasTree';

interface SceneGiftProps {
  onNext: () => void;
  onBurst: (x: number, y: number, count?: number, color?: string) => void;
  onHeartConstellation: (active: boolean) => void;
}

/**
 * Cảnh 4: Hộp quà tự lắc -> bùng sáng -> cây thông Noel hiện ra rõ nét với 5 bức ảnh treo trên cành.
 */
export function SceneGift({
  onNext,
  onBurst,
  onHeartConstellation,
}: SceneGiftProps) {
  const [stage, setStage] = useState<'closed' | 'opening' | 'tree'>('closed');
  const boxRef = useRef<HTMLDivElement | null>(null);
  const onNextRef = useRef(onNext);
  const onBurstRef = useRef(onBurst);
  const onHeartRef = useRef(onHeartConstellation);

  onNextRef.current = onNext;
  onBurstRef.current = onBurst;
  onHeartRef.current = onHeartConstellation;

  useEffect(() => {
    const timers: number[] = [];

    timers.push(
      window.setTimeout(() => {
        christmasAudio.playGiftOpen();
        setStage('opening');

        const el = boxRef.current;
        if (el) {
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          onBurstRef.current(cx, cy - 24, 72, '#A7E8F5');
          timers.push(window.setTimeout(() => onBurstRef.current(cx - 80, cy - 90, 38, '#F4FCFF'), 220));
          timers.push(window.setTimeout(() => onBurstRef.current(cx + 85, cy - 85, 38, '#E04854'), 360));
        }

        // Mở cây thông gắn 5 ảnh ngay sau khi nắp hộp bật tung
        timers.push(
          window.setTimeout(() => {
            onHeartRef.current(false);
            setStage('tree');
          }, 820)
        );

        // Ngắm trọn cây thông + 5 ảnh rồi chuyển mượt sang màn kết có chữ chúc
        timers.push(
          window.setTimeout(() => {
            onNextRef.current();
          }, 820 + 6800)
        );
      }, 1350)
    );

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_46%,#123B5A_0%,#0B1F38_54%,#071525_100%)] px-4 sm:px-6">
      {/* Vầng tia sáng xoay dịu sau hộp quà và cây thông */}
      <div
        className={`pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-1000 sm:h-[720px] sm:w-[720px] ${
          stage === 'closed' ? 'opacity-20' : 'opacity-65'
        }`}
      >
        <div
          className="animate-ray-rotate h-full w-full rounded-full"
          style={{
            background:
              'repeating-conic-gradient(from 0deg, rgba(167,232,245,0.18) 0deg 14deg, transparent 14deg 36deg)',
            maskImage: 'radial-gradient(circle, black 10%, transparent 66%)',
            WebkitMaskImage: 'radial-gradient(circle, black 10%, transparent 66%)',
          }}
        />
      </div>

      {stage !== 'tree' && (
        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="mb-8 transition-opacity duration-500">
            <p className="text-xs tracking-[0.22em] text-[#A7E8F5] sm:text-sm">
              Và món quà đặc biệt cuối cùng
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#F4FCFF] drop-shadow-[0_0_24px_rgba(85,221,245,0.3)] sm:text-5xl">
              Dành riêng cho cậu
            </h2>
          </div>

          <div
            ref={boxRef}
            className={`relative ${stage === 'closed' ? 'animate-gift-wiggle' : ''}`}
          >
            <div className="animate-glow-pulse pointer-events-none absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(85,221,245,0.36)_0%,transparent_70%)]" />

            <svg viewBox="0 0 240 240" className="relative h-56 w-56 drop-shadow-[0_24px_45px_rgba(7,21,37,0.75)] sm:h-68 sm:w-68">
              <ellipse
                cx="120"
                cy="112"
                rx="78"
                ry="22"
                fill="#F4FCFF"
                opacity={stage === 'opening' ? 0.95 : 0}
                style={{ transition: 'opacity 0.45s ease' }}
              />

              <g>
                <rect
                  x="42"
                  y="108"
                  width="156"
                  height="104"
                  rx="10"
                  fill="url(#boxNavy)"
                  stroke="#72C9E8"
                  strokeWidth="2.5"
                />
                <rect x="106" y="108" width="28" height="104" fill="url(#ribbonCyan)" />
                <rect x="42" y="108" width="156" height="14" fill="rgba(7,21,37,0.28)" />
              </g>

              <g className={stage === 'opening' ? 'animate-lid-off' : ''}>
                <path
                  d="M120 78 C98 40, 56 48, 72 78 C84 86, 108 82, 120 78 Z"
                  fill="url(#ribbonCyan)"
                  stroke="#0B1F38"
                  strokeWidth="2"
                />
                <path
                  d="M120 78 C142 40, 184 48, 168 78 C156 86, 132 82, 120 78 Z"
                  fill="url(#ribbonCyan)"
                  stroke="#0B1F38"
                  strokeWidth="2"
                />
                <ellipse cx="120" cy="79" rx="14" ry="10" fill="#F4FCFF" stroke="#123B5A" strokeWidth="2" />

                <rect
                  x="30"
                  y="78"
                  width="180"
                  height="38"
                  rx="8"
                  fill="url(#lidNavy)"
                  stroke="#A7E8F5"
                  strokeWidth="2.5"
                />
                <rect x="104" y="78" width="32" height="38" fill="url(#ribbonCyan)" />
              </g>

              <defs>
                <linearGradient id="boxNavy" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#1B557E" />
                  <stop offset="58%" stopColor="#123B5A" />
                  <stop offset="100%" stopColor="#0B1F38" />
                </linearGradient>
                <linearGradient id="lidNavy" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#266E9E" />
                  <stop offset="100%" stopColor="#123B5A" />
                </linearGradient>
                <linearGradient id="ribbonCyan" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F4FCFF" />
                  <stop offset="50%" stopColor="#A7E8F5" />
                  <stop offset="100%" stopColor="#72C9E8" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      )}

      {stage === 'tree' && (
        <div className="relative z-30 flex flex-col items-center text-center">
          <p className="animate-line-reveal mb-2 text-xs tracking-[0.22em] text-[#A7E8F5] sm:text-sm">
            {CHRISTMAS_CONFIG.giftLetter.salutation}
          </p>
          <PhotoChristmasTree />
        </div>
      )}
    </div>
  );
}

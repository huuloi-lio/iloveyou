import { CHRISTMAS_CONFIG } from '../config';

/**
 * Cây thông Giáng Sinh xanh băng dáng rộng & to rõ,
 * treo 5 khung ảnh kỷ niệm thoáng đãng, không chồng lấn để dễ ngắm từng bức ảnh.
 */
export function PhotoChristmasTree({ instant = false }: { instant?: boolean }) {
  const photos = CHRISTMAS_CONFIG.treePhotos;

  return (
    <div
      className={`relative mx-auto w-[320px] sm:w-[460px] md:w-[500px] lg:w-[560px] ${
        instant ? '' : 'animate-tree-burst'
      }`}
    >
      {/* Vầng sáng xanh cyan dịu phía sau cây thông */}
      <div className="animate-glow-pulse pointer-events-none absolute inset-x-2 top-[6%] bottom-[6%] rounded-full bg-[radial-gradient(circle,rgba(85,221,245,0.28)_0%,rgba(114,201,232,0.1)_52%,transparent_76%)]" />

      <div className="relative aspect-[14/15] w-full">
        {/* CÂY THÔNG XANH BĂNG TUYẾT DÁNG RỘNG */}
        <svg
          viewBox="0 0 560 600"
          className="h-full w-full drop-shadow-[0_24px_56px_rgba(0,0,0,0.58)]"
          fill="none"
        >
          <defs>
            <linearGradient id="treeTop" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9CE1F5" />
              <stop offset="100%" stopColor="#1B5B82" />
            </linearGradient>
            <linearGradient id="treeMid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5BB8D9" />
              <stop offset="100%" stopColor="#123B5A" />
            </linearGradient>
            <linearGradient id="treeBot" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B96BA" />
              <stop offset="100%" stopColor="#0B1F38" />
            </linearGradient>
            <linearGradient id="trunkGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0B1F38" />
              <stop offset="50%" stopColor="#1C4E73" />
              <stop offset="100%" stopColor="#071525" />
            </linearGradient>
            <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F4FCFF" stopOpacity="1" />
              <stop offset="45%" stopColor="#55DDF5" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#55DDF5" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Đế tuyết mềm dưới gốc cây */}
          <ellipse cx="280" cy="548" rx="220" ry="26" fill="rgba(167,232,245,0.22)" />
          <ellipse cx="280" cy="548" rx="154" ry="15" fill="rgba(221,245,255,0.34)" />

          {/* Thân cây */}
          <rect x="252" y="492" width="56" height="58" rx="7" fill="url(#trunkGrad)" />

          {/* Tầng 4 (rộng nhất) */}
          <path
            d="M280 288 L46 502 Q160 526 280 510 Q400 526 514 502 Z"
            fill="url(#treeBot)"
            stroke="#A7E8F5"
            strokeOpacity="0.48"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M68 492 Q132 512 192 496 Q280 518 368 496 Q428 512 492 492"
            stroke="#F4FCFF"
            strokeOpacity="0.6"
            strokeWidth="5.5"
            strokeLinecap="round"
          />

          {/* Tầng 3 */}
          <path
            d="M280 206 L88 398 Q184 420 280 404 Q376 420 472 398 Z"
            fill="url(#treeMid)"
            stroke="#DDF5FF"
            strokeOpacity="0.54"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M110 388 Q174 406 232 390 Q280 406 328 390 Q386 406 450 388"
            stroke="#F4FCFF"
            strokeOpacity="0.65"
            strokeWidth="5"
            strokeLinecap="round"
          />

          {/* Tầng 2 */}
          <path
            d="M280 128 L138 294 Q208 316 280 302 Q352 316 422 294 Z"
            fill="url(#treeTop)"
            stroke="#F4FCFF"
            strokeOpacity="0.58"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M158 286 Q216 302 280 288 Q344 302 402 286"
            stroke="#F4FCFF"
            strokeOpacity="0.72"
            strokeWidth="4.5"
            strokeLinecap="round"
          />

          {/* Tầng 1 (ngọn cây) */}
          <path
            d="M280 62 L192 184 Q236 202 280 190 Q324 202 368 184 Z"
            fill="url(#treeTop)"
            stroke="#F4FCFF"
            strokeOpacity="0.75"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />

          {/* Dây kim tuyến ánh xanh vắt mềm trên cây */}
          <path
            d="M214 156 Q280 186 346 156"
            stroke="#DDF5FF"
            strokeWidth="2.8"
            strokeDasharray="6 6"
            opacity="0.72"
          />
          <path
            d="M164 268 Q280 314 396 260"
            stroke="#A7E8F5"
            strokeWidth="3"
            strokeDasharray="7 7"
            opacity="0.76"
          />
          <path
            d="M116 376 Q280 426 444 368"
            stroke="#DDF5FF"
            strokeWidth="3.2"
            strokeDasharray="7 7"
            opacity="0.76"
          />
          <path
            d="M78 480 Q280 532 482 472"
            stroke="#A7E8F5"
            strokeWidth="3.4"
            strokeDasharray="8 8"
            opacity="0.72"
          />

          {/* Đèn nhấp nháy & châu đỏ nhỏ điểm xuyết sinh động */}
          {[
            [248, 128, false],
            [316, 136, false],
            [208, 224, false],
            [354, 222, true],
            [280, 240, false],
            [188, 342, true],
            [374, 336, false],
            [280, 356, true],
            [148, 456, false],
            [412, 452, false],
            [244, 476, true],
            [318, 478, false],
            [280, 428, false],
          ].map(([cx, cy, isRed], idx) => (
            <circle
              key={idx}
              cx={cx as number}
              cy={cy as number}
              r={isRed ? 7.5 : 5.4}
              fill={isRed ? '#E04854' : idx % 2 === 0 ? '#F4FCFF' : '#55DDF5'}
              className={idx % 2 === 0 ? 'animate-twinkle' : 'animate-twinkle-delay'}
              style={{
                filter: isRed
                  ? 'drop-shadow(0 0 8px rgba(224,72,84,0.8))'
                  : 'drop-shadow(0 0 9px rgba(85,221,245,0.95))',
              }}
            />
          ))}

          {/* Ngôi sao pha lê phát sáng trên đỉnh cây thông */}
          <circle cx="280" cy="50" r="48" fill="url(#starGlow)" className="animate-glow-pulse" />
          <path
            d="M280 10 L292 38 L322 40 L298 58 L306 88 L280 72 L254 88 L262 58 L238 40 L268 38 Z"
            fill="#F4FCFF"
            stroke="#A7E8F5"
            strokeWidth="2.2"
            style={{ filter: 'drop-shadow(0 0 20px rgba(85,221,245,0.95))' }}
          />
        </svg>

        {/* 5 KHUNG ẢNH KỶ NIỆM CỠ LỚN, THOÁNG RỘNG TRÊN CÂY THÔNG */}
        {photos.map((photo, idx) => (
          <div
            key={photo.src}
            className={`pointer-events-none absolute z-20 ${instant ? '' : 'animate-photo-pop'}`}
            style={
              {
                top: `${photo.topPct}%`,
                left: `${photo.leftPct}%`,
                animationDelay: instant ? undefined : `${photo.delayMs}ms`,
                transform: instant
                  ? `translate(-50%, -50%) rotate(${photo.rotateDeg}deg)`
                  : undefined,
                '--orn-rot': `${photo.rotateDeg}deg`,
              } as React.CSSProperties
            }
          >
            <div
              className="animate-ornament-sway flex flex-col items-center"
              style={{ animationDelay: `${idx * 0.45}s` }}
            >
              {/* Dây treo mảnh & chốt pha lê */}
              <span className="h-3.5 w-[1.5px] bg-[#A7E8F5]/85 shadow-[0_0_6px_#55DDF5]" />
              <span className="-mt-1 mb-0.5 h-3 w-3 rounded-full border border-[#F4FCFF] bg-[#E04854] shadow-[0_0_10px_rgba(224,72,84,0.85)]" />

              {/* Khung ảnh Polaroid to rõ, thoáng đẹp */}
              <div className="rounded-lg border border-[#A7E8F5]/85 bg-[#F4FCFF] p-1.5 pb-2.5 shadow-[0_12px_32px_rgba(7,21,37,0.75),0_0_20px_rgba(85,221,245,0.32)]">
                <div className="relative h-[74px] w-[66px] overflow-hidden rounded-[4px] bg-[#0B1F38] sm:h-[104px] sm:w-[92px] md:h-[116px] md:w-[102px]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                    style={{
                      objectPosition: photo.objectPosition ?? '50% 35%',
                      transform: photo.scale ? `scale(${photo.scale})` : undefined,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface WinterBackdropProps {
  scene: 'intro' | 'transition' | 'wishes' | 'finale';
  pointerX: number;
  pointerY: number;
}

const LEFT_BULBS = [
  { x: 36, y: 26, color: '#F5D88A', delay: '0s' },
  { x: 92, y: 46, color: '#C94C55', delay: '0.6s' },
  { x: 152, y: 58, color: '#FFFFFF', delay: '1.1s' },
  { x: 214, y: 52, color: '#F5D88A', delay: '0.3s' },
  { x: 274, y: 34, color: '#C94C55', delay: '1.5s' },
  { x: 326, y: 12, color: '#F5D88A', delay: '0.9s' },
];

const RIGHT_BULBS = [
  { x: 36, y: 12, color: '#F5D88A', delay: '0.4s' },
  { x: 90, y: 35, color: '#FFFFFF', delay: '1.3s' },
  { x: 148, y: 52, color: '#C94C55', delay: '0.7s' },
  { x: 210, y: 58, color: '#F5D88A', delay: '1.6s' },
  { x: 270, y: 45, color: '#FFFFFF', delay: '0.2s' },
  { x: 326, y: 25, color: '#C94C55', delay: '1.0s' },
];

function SantaSleighSVG({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 86"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sleighTrail" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F5D88A" stopOpacity="0" />
          <stop offset="100%" stopColor="#F5D88A" stopOpacity="0.65" />
        </linearGradient>
      </defs>

      {/* Golden stardust trail */}
      <path
        d="M0 64 Q42 54 78 58"
        stroke="url(#sleighTrail)"
        strokeWidth="2.4"
        strokeDasharray="3 6"
        strokeLinecap="round"
      />
      <circle cx="24" cy="59" r="1.6" fill="#F5D88A" opacity="0.7" />
      <circle cx="48" cy="54" r="1.2" fill="#FFFFFF" opacity="0.8" />
      <circle cx="62" cy="61" r="1.8" fill="#F5D88A" opacity="0.6" />

      {/* Reins */}
      <path
        d="M118 46 Q150 40 176 48 Q198 44 218 46"
        stroke="#F5D88A"
        strokeWidth="1.2"
        strokeOpacity="0.75"
        fill="none"
      />

      {/* Sleigh silhouette */}
      <g fill="#0A1728" stroke="#F5D88A" strokeWidth="0.9" strokeOpacity="0.45">
        {/* Runners */}
        <path
          d="M52 68 Q68 72 114 70 Q126 69 128 60"
          fill="none"
          stroke="#F5D88A"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <line x1="72" y1="62" x2="72" y2="69" stroke="#F5D88A" strokeWidth="1.4" />
        <line x1="104" y1="60" x2="104" y2="69" stroke="#F5D88A" strokeWidth="1.4" />
        {/* Body */}
        <path d="M58 56 C54 44 62 34 72 34 L76 44 L106 44 L116 39 C121 44 121 55 112 60 L66 61 C60 61 59 58 58 56 Z" />
        {/* Gift sack */}
        <ellipse cx="75" cy="36" rx="10" ry="12" fill="#183B56" />
        {/* Santa silhouette */}
        <circle cx="96" cy="31" r="6.5" fill="#10243A" />
        {/* Hat */}
        <path d="M90 29 Q94 18 106 23 L100 30 Z" fill="#C94C55" stroke="none" />
        <circle cx="107" cy="23.5" r="2.2" fill="#FFFFFF" stroke="none" />
        <path d="M88 38 C90 34 102 34 104 42 L104 45 L87 45 Z" fill="#C94C55" stroke="none" />
      </g>

      {/* Back Reindeer */}
      <g transform="translate(158, 32)" fill="#0B192B">
        <ellipse cx="22" cy="22" rx="14" ry="7" />
        <path d="M31 18 L39 7 L43 10 L36 22 Z" />
        <ellipse cx="43" cy="9" rx="5.5" ry="3.6" transform="rotate(-10 43 9)" />
        {/* Antlers */}
        <path
          d="M40 6 L37 -4 M38 0 L34 -1 M42 6 L45 -3 M44 0 L48 -1"
          stroke="#F5D88A"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Legs */}
        <path
          d="M12 26 L5 36 M16 27 L14 38 M29 26 L36 37 M32 25 L41 33"
          stroke="#0B192B"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>

      {/* Lead Reindeer (Rudolph glow nose!) */}
      <g transform="translate(212, 26)" fill="#0B192B">
        <ellipse cx="22" cy="22" rx="14.5" ry="7.2" />
        <path d="M31 18 L40 6 L44 9 L36 22 Z" />
        <ellipse cx="44" cy="8.5" rx="6" ry="3.8" transform="rotate(-8 44 8.5)" />
        {/* Antlers */}
        <path
          d="M41 5 L38 -5 M39 -1 L35 -2 M43 5 L47 -4 M45 -1 L49 -2"
          stroke="#F5D88A"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Legs */}
        <path
          d="M11 26 L3 35 M17 27 L14 38 M29 25 L38 35 M32 24 L43 30"
          stroke="#0B192B"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Warm red Rudolph nose */}
        <circle cx="50" cy="8.5" r="2.1" fill="#C94C55" />
        <circle cx="50" cy="8.5" r="5" fill="#C94C55" opacity="0.32" />
      </g>
    </svg>
  );
}

export function WinterBackdrop({ scene, pointerX, pointerY }: WinterBackdropProps) {
  // Subtle cinematic camera transforms per scene
  const horizonTransform =
    scene === 'intro'
      ? `translate3d(${pointerX * -10}px, ${pointerY * -4}px, 0) scale(1)`
      : scene === 'transition'
        ? `translate3d(${pointerX * -16}px, 18px, 0) scale(1.16)`
        : scene === 'wishes'
          ? `translate3d(${pointerX * -12}px, 6px, 0) scale(1.07)`
          : `translate3d(${pointerX * -8}px, 2px, 0) scale(1.02)`;

  const moonStyle =
    scene === 'intro'
      ? { transform: `translate3d(${pointerX * -6}px, ${pointerY * -4}px, 0) scale(1)` }
      : scene === 'transition'
        ? { transform: `translate3d(${pointerX * -8}px, -18px, 0) scale(1.22)` }
        : scene === 'wishes'
          ? { transform: `translate3d(${pointerX * -5}px, -24px, 0) scale(0.92)` }
          : { transform: `translate3d(${pointerX * -5}px, -10px, 0) scale(1.1)` };

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* 1. Deep winter night sky gradient */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          background:
            'radial-gradient(ellipse 110% 72% at 50% 18%, #183B56 0%, #10243A 46%, #050B16 100%)',
        }}
      />

      {/* 2. Subtle northern aurora glow ribbons */}
      <div
        className="animate-aurora absolute -top-[10%] left-[6%] h-[42vh] w-[88vw] rounded-full blur-[78px]"
        style={{
          background:
            'linear-gradient(105deg, rgba(24,59,86,0.08) 0%, rgba(125,205,215,0.20) 38%, rgba(245,216,138,0.16) 66%, rgba(24,59,86,0.05) 100%)',
        }}
      />
      <div
        className="animate-aurora-rev absolute top-[4%] right-[-6%] h-[30vh] w-[62vw] rounded-full blur-[72px]"
        style={{
          background:
            'linear-gradient(250deg, rgba(201,76,85,0.11) 0%, rgba(245,216,138,0.12) 45%, rgba(24,59,86,0.05) 100%)',
        }}
      />

      {/* 3. Luminous winter full moon */}
      <div
        className="absolute top-[11%] right-[12%] sm:top-[12%] sm:right-[16%] transition-transform duration-[1400ms] ease-out"
        style={moonStyle}
      >
        {/* Outer atmospheric halo */}
        <div
          className="animate-moon-halo absolute -inset-16 rounded-full blur-2xl"
          style={{
            background:
              'radial-gradient(circle, rgba(245,216,138,0.32) 0%, rgba(24,59,86,0.14) 55%, transparent 78%)',
          }}
        />
        {/* Moon disc */}
        <svg className="relative h-20 w-20 sm:h-28 sm:w-28" viewBox="0 0 120 120" fill="none">
          <defs>
            <radialGradient id="winterMoonGrad" cx="38%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="68%" stopColor="#FFF4D2" />
              <stop offset="100%" stopColor="#E6C97F" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="48" fill="url(#winterMoonGrad)" />
          <circle cx="44" cy="46" r="8" fill="#E6C97F" opacity="0.22" />
          <circle cx="74" cy="66" r="11" fill="#D4B263" opacity="0.16" />
          <circle cx="58" cy="78" r="5" fill="#D4B263" opacity="0.18" />
        </svg>
      </div>

      {/* 4. Overhead fairy light garlands in top corners */}
      <svg
        className="animate-garland-sway absolute top-0 left-0 h-20 w-64 sm:h-24 sm:w-96 opacity-90"
        viewBox="0 0 360 88"
        fill="none"
      >
        <path
          d="M-6 8 Q158 92 340 -4"
          stroke="#183B56"
          strokeWidth="2.2"
          strokeOpacity="0.85"
        />
        {LEFT_BULBS.map((b, i) => (
          <g key={i} transform={`translate(${b.x}, ${b.y})`}>
            <rect x="-2.5" y="-5" width="5" height="5" rx="1" fill="#183B56" />
            <circle
              cx="0"
              cy="4"
              r="14"
              fill={b.color}
              opacity="0.16"
              className="animate-bulb-twinkle"
              style={{ animationDelay: b.delay }}
            />
            <ellipse
              cx="0"
              cy="4"
              rx="4.2"
              ry="5.6"
              fill={b.color}
              className="animate-bulb-twinkle"
              style={{ animationDelay: b.delay }}
            />
          </g>
        ))}
      </svg>

      <svg
        className="animate-garland-sway absolute top-0 right-0 hidden h-20 w-64 sm:block sm:h-24 sm:w-96 opacity-90"
        viewBox="0 0 360 88"
        fill="none"
        style={{ animationDelay: '1.2s' }}
      >
        <path
          d="M20 -4 Q202 92 366 8"
          stroke="#183B56"
          strokeWidth="2.2"
          strokeOpacity="0.85"
        />
        {RIGHT_BULBS.map((b, i) => (
          <g key={i} transform={`translate(${b.x}, ${b.y})`}>
            <rect x="-2.5" y="-5" width="5" height="5" rx="1" fill="#183B56" />
            <circle
              cx="0"
              cy="4"
              r="14"
              fill={b.color}
              opacity="0.16"
              className="animate-bulb-twinkle"
              style={{ animationDelay: b.delay }}
            />
            <ellipse
              cx="0"
              cy="4"
              rx="4.2"
              ry="5.6"
              fill={b.color}
              className="animate-bulb-twinkle"
              style={{ animationDelay: b.delay }}
            />
          </g>
        ))}
      </svg>

      {/* 5. Santa Claus & Reindeer Sleigh gliding across the winter sky */}
      {scene === 'transition' && (
        <div
          key="transition-sleigh"
          className="animate-sleigh-transition fixed top-[22%] sm:top-[20%] left-0 z-10 w-56 sm:w-72 md:w-80 drop-shadow-[0_0_24px_rgba(245,216,138,0.38)]"
        >
          <SantaSleighSVG className="h-auto w-full" />
        </div>
      )}

      {scene === 'finale' && (
        <div
          key="finale-sleigh"
          className="animate-sleigh-finale fixed top-[16%] left-0 z-10 w-44 sm:w-56 opacity-80 drop-shadow-[0_0_16px_rgba(245,216,138,0.3)]"
        >
          <SantaSleighSVG className="h-auto w-full" />
        </div>
      )}

      {/* 6. Layered Snow Hills, Pine Forest & Warm Distant Cabins */}
      <div
        className="absolute inset-x-0 bottom-0 h-[38vh] min-h-[220px] max-h-[380px] origin-bottom transition-transform duration-[1400ms] ease-out"
        style={{ transform: horizonTransform }}
      >
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 340"
          preserveAspectRatio="xMidYMax slice"
          fill="none"
        >
          <defs>
            <linearGradient id="farHillGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#183B56" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#0C1C30" />
            </linearGradient>
            <linearGradient id="midHillGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#142C46" />
              <stop offset="100%" stopColor="#091525" />
            </linearGradient>
            <linearGradient id="frontSnowGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#264D6E" />
              <stop offset="32%" stopColor="#12273E" />
              <stop offset="100%" stopColor="#050B16" />
            </linearGradient>
            <linearGradient id="snowCapRim" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Far mountain hill */}
          <path
            d="M0 192 Q240 112 520 170 T1040 156 T1440 132 L1440 340 L0 340 Z"
            fill="url(#farHillGrad)"
          />
          <path
            d="M0 192 Q240 112 520 170 T1040 156 T1440 132"
            stroke="#FFFFFF"
            strokeOpacity="0.16"
            strokeWidth="2"
            fill="none"
          />

          {/* Distant snowy cabins with warm glowing windows */}
          <g transform="translate(1078, 128)">
            <polygon points="0,24 22,8 44,24" fill="#0B192B" />
            <polygon points="-3,24 22,5 47,24 44,26 22,9 0,26" fill="#DCEBFB" opacity="0.65" />
            <rect x="6" y="23" width="32" height="22" fill="#0C1C30" />
            <rect x="12" y="29" width="7" height="7" rx="1" fill="#F5D88A" className="animate-cabin-window" />
            <rect x="25" y="29" width="7" height="7" rx="1" fill="#F5D88A" className="animate-cabin-window" style={{ animationDelay: '0.8s' }} />
            {/* Chimney smoke */}
            <rect x="30" y="9" width="5" height="9" fill="#0A1728" />
          </g>

          <g transform="translate(1140, 140)">
            <polygon points="0,18 16,6 32,18" fill="#0B192B" />
            <polygon points="-2,18 16,4 34,18 32,20 16,7 0,20" fill="#DCEBFB" opacity="0.58" />
            <rect x="4" y="18" width="24" height="17" fill="#0C1C30" />
            <rect x="11" y="23" width="6" height="6" rx="1" fill="#F5D88A" className="animate-cabin-window" style={{ animationDelay: '1.6s' }} />
          </g>

          {/* Distant cozy cabin on left slope */}
          <g transform="translate(226, 134)">
            <polygon points="0,20 18,6 36,20" fill="#0B192B" />
            <polygon points="-2,20 18,4 38,20 36,22 18,7 0,22" fill="#DCEBFB" opacity="0.62" />
            <rect x="5" y="20" width="26" height="18" fill="#0C1C30" />
            <rect x="10" y="25" width="6" height="6" rx="1" fill="#F5D88A" className="animate-cabin-window" style={{ animationDelay: '0.4s' }} />
            <rect x="20" y="25" width="6" height="6" rx="1" fill="#F5D88A" className="animate-cabin-window" style={{ animationDelay: '1.9s' }} />
          </g>

          {/* Midground hill */}
          <path
            d="M0 226 Q320 164 680 218 T1440 190 L1440 340 L0 340 Z"
            fill="url(#midHillGrad)"
          />

          {/* Subtle pine forest silhouettes along sides (keeps center clean) */}
          <g className="animate-pine-sway">
            <path d="M58 232 L78 172 L98 232 Z" fill="#0B1B2E" />
            <path d="M64 205 L78 164 L92 205 Z" fill="#0F263D" />
            <path d="M69 182 L78 158 L87 182 Z" fill="#DCEBFB" opacity="0.22" />
          </g>
          <g className="animate-pine-sway" style={{ animationDelay: '1.1s' }}>
            <path d="M112 238 L138 156 L164 238 Z" fill="#091627" />
            <path d="M120 202 L138 148 L156 202 Z" fill="#102941" />
            <path d="M127 174 L138 146 L149 174 Z" fill="#DCEBFB" opacity="0.2" />
          </g>
          <g className="animate-pine-sway" style={{ animationDelay: '2.1s' }}>
            <path d="M170 242 L188 186 L206 242 Z" fill="#0C1C30" />
            <path d="M175 216 L188 178 L201 216 Z" fill="#14314B" />
          </g>

          <g className="animate-pine-sway" style={{ animationDelay: '0.6s' }}>
            <path d="M1248 228 L1272 152 L1296 228 Z" fill="#0A192B" />
            <path d="M1255 194 L1272 146 L1289 194 Z" fill="#112B44" />
            <path d="M1261 170 L1272 144 L1283 170 Z" fill="#DCEBFB" opacity="0.22" />
          </g>
          <g className="animate-pine-sway" style={{ animationDelay: '1.7s' }}>
            <path d="M1310 232 L1338 144 L1366 232 Z" fill="#081424" />
            <path d="M1318 192 L1338 138 L1358 192 Z" fill="#102942" />
            <path d="M1326 164 L1338 135 L1350 164 Z" fill="#DCEBFB" opacity="0.24" />
          </g>
          <g className="animate-pine-sway" style={{ animationDelay: '2.6s' }}>
            <path d="M1374 236 L1394 176 L1414 236 Z" fill="#0C1C30" />
          </g>

          {/* Foreground snow bank with moonlight rim */}
          <path
            d="M0 264 Q360 218 720 258 T1440 242 L1440 340 L0 340 Z"
            fill="url(#frontSnowGrad)"
          />
          <path
            d="M0 264 Q360 218 720 258 T1440 242"
            stroke="url(#snowCapRim)"
            strokeWidth="5"
            fill="none"
          />

          {/* Soft golden pool on ground where main gift/tree rests */}
          <ellipse
            cx="720"
            cy="282"
            rx={scene === 'wishes' ? 320 : 210}
            ry="24"
            fill="#F5D88A"
            opacity={scene === 'intro' ? 0.14 : scene === 'finale' ? 0.16 : 0.1}
          />
        </svg>
      </div>

      {/* Subtle edge vignette to keep typography crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 85% at 50% 48%, transparent 50%, rgba(5,11,22,0.52) 100%)',
        }}
      />
    </div>
  );
}

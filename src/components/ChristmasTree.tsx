import { useState } from 'react';

interface ChristmasTreeProps {
  compact?: boolean;
  onOrnamentInteract: (clientX: number, clientY: number, index: number, isGift?: boolean) => void;
}

const BAUBLES = [
  { id: 0, cx: 146, cy: 132, r: 9.5, color: '#C94C55', highlight: '#F3949B' },
  { id: 1, cx: 176, cy: 146, r: 8.5, color: '#F5D88A', highlight: '#FFF6D6' },
  { id: 2, cx: 124, cy: 190, r: 10.5, color: '#F5D88A', highlight: '#FFF6D6' },
  { id: 3, cx: 162, cy: 204, r: 11, color: '#C94C55', highlight: '#F3949B' },
  { id: 4, cx: 198, cy: 196, r: 9, color: '#FFFFFF', highlight: '#FFFFFF' },
  { id: 5, cx: 104, cy: 256, r: 11, color: '#C94C55', highlight: '#F3949B' },
  { id: 6, cx: 144, cy: 268, r: 10.5, color: '#FFFFFF', highlight: '#FFFFFF' },
  { id: 7, cx: 184, cy: 262, r: 11.5, color: '#F5D88A', highlight: '#FFF6D6' },
  { id: 8, cx: 218, cy: 254, r: 9.5, color: '#C94C55', highlight: '#F3949B' },
  { id: 9, cx: 128, cy: 318, r: 10.5, color: '#F5D88A', highlight: '#FFF6D6' },
  { id: 10, cx: 174, cy: 324, r: 11, color: '#C94C55', highlight: '#F3949B' },
  { id: 11, cx: 218, cy: 316, r: 10, color: '#F5D88A', highlight: '#FFF6D6' },
];

const FAIRY_LIGHTS = [
  { x: 160, y: 100, c: '#F5D88A', d: '0.1s' },
  { x: 138, y: 144, c: '#FFFFFF', d: '0.7s' },
  { x: 184, y: 136, c: '#F5D88A', d: '1.2s' },
  { x: 158, y: 176, c: '#FFEAB0', d: '0.4s' },
  { x: 112, y: 208, c: '#F5D88A', d: '1.5s' },
  { x: 148, y: 222, c: '#FFFFFF', d: '0.9s' },
  { x: 192, y: 216, c: '#F5D88A', d: '1.9s' },
  { x: 210, y: 238, c: '#FFEAB0', d: '0.6s' },
  { x: 96, y: 280, c: '#F5D88A', d: '1.1s' },
  { x: 136, y: 292, c: '#FFFFFF', d: '0.2s' },
  { x: 178, y: 286, c: '#F5D88A', d: '1.4s' },
  { x: 224, y: 282, c: '#FFFFFF', d: '0.8s' },
  { x: 108, y: 332, c: '#FFEAB0', d: '1.7s' },
  { x: 156, y: 342, c: '#F5D88A', d: '0.5s' },
  { x: 202, y: 338, c: '#FFFFFF', d: '1.3s' },
  { x: 242, y: 326, c: '#F5D88A', d: '1.0s' },
];

const MINI_GIFTS = [
  { id: 'peace', x: 76, y: 356, w: 48, h: 36, body: '#C94C55', ribbon: '#F5D88A', label: 'Bình an' },
  { id: 'luck', x: 186, y: 360, w: 54, h: 34, body: '#183B56', ribbon: '#F5D88A', label: 'May mắn' },
  { id: 'warmth', x: 228, y: 350, w: 38, h: 42, body: '#B8893A', ribbon: '#FFFFFF', label: 'Ấm áp' },
];

export function ChristmasTree({ compact = false, onOrnamentInteract }: ChristmasTreeProps) {
  const [swingingIds, setSwingingIds] = useState<Record<number, number>>({});
  const [giftPopup, setGiftPopup] = useState<{ id: string; text: string; key: number } | null>(null);

  const handleBaubleClick = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setSwingingIds((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    onOrnamentInteract(e.clientX, e.clientY, id, false);
  };

  const handleGiftClick = (e: React.MouseEvent, id: string, label: string, idx: number) => {
    e.stopPropagation();
    setGiftPopup({ id, text: label, key: Date.now() });
    onOrnamentInteract(e.clientX, e.clientY, idx + 3, true);
  };

  return (
    <div
      className={`relative mx-auto flex flex-col items-center justify-end select-none ${
        compact
          ? 'w-[165px] sm:w-[205px] max-h-[27vh]'
          : 'w-[180px] sm:w-[260px] lg:w-[360px] max-h-[30vh] lg:max-h-[62vh]'
      }`}
    >
      {/* Floating joyful tooltip from mini gift tap */}
      {giftPopup && (
        <div
          key={giftPopup.key}
          className="animate-pop-tooltip pointer-events-none absolute bottom-16 left-1/2 z-30 whitespace-nowrap font-display-christmas text-lg font-semibold text-[#F5D88A] drop-shadow-[0_2px_12px_rgba(5,11,22,0.9)]"
        >
          {giftPopup.text}
        </div>
      )}

      {/* Ambient warm halo behind the tree */}
      <div
        className="pointer-events-none absolute inset-x-4 bottom-8 top-12 rounded-full blur-3xl opacity-55"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(245,216,138,0.22) 0%, rgba(24,59,86,0.26) 46%, transparent 76%)',
        }}
      />

      <svg
        viewBox="0 0 320 420"
        className="relative h-full w-auto max-h-full max-w-full overflow-visible drop-shadow-[0_18px_36px_rgba(5,11,22,0.72)]"
        fill="none"
        role="img"
        aria-label="Cây thông Noel lung linh với quả châu và hộp quà"
      >
        <defs>
          <linearGradient id="treeTopGrad" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#2A616F" />
            <stop offset="100%" stopColor="#143647" />
          </linearGradient>
          <linearGradient id="treeMidGrad" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#215362" />
            <stop offset="100%" stopColor="#102C3D" />
          </linearGradient>
          <linearGradient id="treeBaseGrad" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#1A4554" />
            <stop offset="100%" stopColor="#0C2131" />
          </linearGradient>
          <linearGradient id="trunkGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3B2518" />
            <stop offset="50%" stopColor="#5C3B26" />
            <stop offset="100%" stopColor="#2E1B11" />
          </linearGradient>
          <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#F5D88A" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#F5D88A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Snow shadow beneath tree & gifts */}
        <ellipse cx="160" cy="396" rx="128" ry="16" fill="#050B16" opacity="0.55" />
        <ellipse cx="160" cy="394" rx="116" ry="10" fill="#FFFFFF" opacity="0.08" />

        {/* Wooden Trunk */}
        <rect x="142" y="344" width="36" height="50" rx="4" fill="url(#trunkGrad)" />

        {/* Tier 4 (Bottom wide bough) */}
        <path
          d="M160 226 C118 286 72 326 42 346 C76 360 116 364 160 364 C204 364 244 360 278 346 C248 326 202 286 160 226 Z"
          fill="url(#treeBaseGrad)"
        />
        <path
          d="M44 345 C78 358 118 362 160 362 C202 362 242 358 276 345 C258 342 234 346 210 340 C192 349 174 349 160 341 C146 349 128 349 110 340 C86 346 62 342 44 345 Z"
          fill="#DCEBFB"
          opacity="0.22"
        />

        {/* Tier 3 */}
        <path
          d="M160 166 C126 218 86 254 62 276 C94 289 126 293 160 293 C194 293 226 289 258 276 C234 254 194 218 160 166 Z"
          fill="url(#treeMidGrad)"
        />
        <path
          d="M64 275 C94 287 126 291 160 291 C194 291 226 287 256 275 C236 271 214 276 196 270 C180 279 168 278 160 271 C152 278 140 279 124 270 C106 276 84 271 64 275 Z"
          fill="#DCEBFB"
          opacity="0.24"
        />

        {/* Tier 2 */}
        <path
          d="M160 112 C132 158 100 188 82 208 C108 219 134 222 160 222 C186 222 212 219 238 208 C220 188 188 158 160 112 Z"
          fill="url(#treeMidGrad)"
        />
        <path
          d="M84 207 C108 217 134 220 160 220 C186 220 212 217 236 207 C216 203 196 209 180 203 C170 210 150 210 140 203 C124 209 104 203 84 207 Z"
          fill="#DCEBFB"
          opacity="0.26"
        />

        {/* Tier 1 (Top crown bough) */}
        <path
          d="M160 58 C142 98 118 124 102 146 C122 154 140 156 160 156 C180 156 198 154 218 146 C202 124 178 98 160 58 Z"
          fill="url(#treeTopGrad)"
        />
        <path
          d="M104 145 C122 153 140 155 160 155 C180 155 198 153 216 145 C198 142 178 147 160 141 C142 147 122 142 104 145 Z"
          fill="#FFFFFF"
          opacity="0.28"
        />

        {/* Delicate draped gold garland ribbons */}
        <path
          d="M114 134 Q162 158 204 128"
          stroke="#F5D88A"
          strokeWidth="2.4"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />
        <path
          d="M92 194 Q156 226 226 184"
          stroke="#F5D88A"
          strokeWidth="2.8"
          strokeOpacity="0.68"
          strokeLinecap="round"
        />
        <path
          d="M72 260 Q158 298 248 250"
          stroke="#F5D88A"
          strokeWidth="3.2"
          strokeOpacity="0.72"
          strokeLinecap="round"
        />
        <path
          d="M58 326 Q156 364 264 316"
          stroke="#F5D88A"
          strokeWidth="3.2"
          strokeOpacity="0.62"
          strokeLinecap="round"
        />

        {/* Warm twinkling fairy bulbs */}
        {FAIRY_LIGHTS.map((light, i) => (
          <g key={i}>
            <circle
              cx={light.x}
              cy={light.y}
              r="11"
              fill={light.c}
              opacity="0.22"
              className="animate-bulb-twinkle"
              style={{ animationDelay: light.d }}
            />
            <circle
              cx={light.x}
              cy={light.y}
              r="3.2"
              fill={light.c}
              className="animate-bulb-twinkle"
              style={{ animationDelay: light.d }}
            />
          </g>
        ))}

        {/* Clickable Glass Baubles */}
        {BAUBLES.map((b) => {
          const swingCount = swingingIds[b.id] ?? 0;
          return (
            <g
              key={`${b.id}-${swingCount}`}
              className={`cursor-pointer ${swingCount > 0 ? 'animate-ornament-swing' : ''}`}
              style={{ transformOrigin: `${b.cx}px ${b.cy - b.r - 4}px` }}
              onClick={(e) => handleBaubleClick(e, b.id)}
            >
              {/* Invisible expanded tap target */}
              <circle cx={b.cx} cy={b.cy} r={b.r + 8} fill="transparent" />
              {/* Ornament cap & hook */}
              <rect x={b.cx - 3} y={b.cy - b.r - 3} width="6" height="4" rx="1" fill="#F5D88A" />
              {/* Sphere */}
              <circle cx={b.cx} cy={b.cy} r={b.r} fill={b.color} />
              {/* Specular reflection */}
              <ellipse
                cx={b.cx - b.r * 0.3}
                cy={b.cy - b.r * 0.32}
                rx={b.r * 0.34}
                ry={b.r * 0.22}
                transform={`rotate(-28 ${b.cx - b.r * 0.3} ${b.cy - b.r * 0.32})`}
                fill={b.highlight}
                opacity="0.72"
              />
            </g>
          );
        })}

        {/* North Star Crown Topper */}
        <g transform="translate(160, 50)" className="animate-star-crown">
          <circle cx="0" cy="0" r="34" fill="url(#starGlow)" />
          <path
            d="M0 -24 L6.2 -7.8 L23 -7.8 L9.6 2.8 L14.5 19.5 L0 9.4 L-14.5 19.5 L-9.6 2.8 L-23 -7.8 L-6.2 -7.8 Z"
            fill="#F5D88A"
            stroke="#FFF6D6"
            strokeWidth="1.2"
          />
          <circle cx="0" cy="0" r="5" fill="#FFFFFF" opacity="0.88" />
        </g>

        {/* Interactive Mini Wrapped Gifts Under the Tree */}
        {MINI_GIFTS.map((g, idx) => (
          <g
            key={g.id}
            className="cursor-pointer transition-transform duration-200 hover:-translate-y-1"
            onClick={(e) => handleGiftClick(e, g.id, g.label, idx)}
          >
            <rect x={g.x} y={g.y} width={g.w} height={g.h} rx="4" fill={g.body} />
            <rect x={g.x - 2} y={g.y - 4} width={g.w + 4} height="9" rx="2.5" fill={g.body} />
            <rect x={g.x + g.w / 2 - 4} y={g.y - 4} width="8" height={g.h + 4} fill={g.ribbon} />
            <rect x={g.x} y={g.y + g.h / 2 - 3} width={g.w} height="6" fill={g.ribbon} opacity="0.85" />
            <circle cx={g.x + g.w / 2 - 5} cy={g.y - 6} r="4" fill={g.ribbon} />
            <circle cx={g.x + g.w / 2 + 5} cy={g.y - 6} r="4" fill={g.ribbon} />
          </g>
        ))}
      </svg>
    </div>
  );
}

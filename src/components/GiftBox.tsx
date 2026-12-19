interface GiftBoxProps {
  isOpening: boolean;
  onOpen: () => void;
}

export function GiftBox({ isOpening, onOpen }: GiftBoxProps) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        if (!isOpening) onOpen();
      }}
      aria-label="Mở hộp quà Giáng Sinh"
      className="group relative flex h-48 w-48 sm:h-56 sm:w-56 items-center justify-center bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D88A] rounded-2xl"
    >
      {/* Ground radial glow beneath the gift */}
      <div
        className="pointer-events-none absolute bottom-3 h-12 w-40 rounded-full blur-xl transition-transform duration-500 group-hover:scale-110"
        style={{
          background:
            'radial-gradient(ellipse, rgba(245,216,138,0.45) 0%, rgba(201,76,85,0.18) 50%, transparent 78%)',
        }}
      />

      {/* Rising golden light beam triggered when opened */}
      {isOpening && (
        <div
          className="animate-light-beam pointer-events-none absolute bottom-16 left-1/2 h-72 w-40 -translate-x-1/2 origin-bottom blur-md"
          style={{
            background:
              'linear-gradient(to top, rgba(255,255,255,0.92) 0%, rgba(245,216,138,0.72) 38%, rgba(245,216,138,0) 100%)',
            clipPath: 'polygon(30% 100%, 70% 100%, 100% 0%, 0% 0%)',
          }}
        />
      )}

      {/* Floating & hover-wiggle gift container */}
      <div className={isOpening ? 'scale-105 transition-transform duration-500' : 'animate-gift-float'}>
        <div className={isOpening ? '' : 'animate-gift-wiggle-hover'}>
          <svg
            viewBox="0 0 220 210"
            className="h-44 w-44 sm:h-52 sm:w-52 overflow-visible drop-shadow-[0_18px_28px_rgba(5,11,22,0.72)]"
            fill="none"
          >
            <defs>
              <linearGradient id="boxFrontGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#DC5E67" />
                <stop offset="55%" stopColor="#C94C55" />
                <stop offset="100%" stopColor="#8F2D36" />
              </linearGradient>
              <linearGradient id="boxLidGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#E46B73" />
                <stop offset="50%" stopColor="#C94C55" />
                <stop offset="100%" stopColor="#9B333C" />
              </linearGradient>
              <linearGradient id="goldRibbonVert" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#D7B25C" />
                <stop offset="35%" stopColor="#FCE7AC" />
                <stop offset="68%" stopColor="#F5D88A" />
                <stop offset="100%" stopColor="#C89E44" />
              </linearGradient>
              <linearGradient id="goldRibbonHoriz" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FCE7AC" />
                <stop offset="55%" stopColor="#F5D88A" />
                <stop offset="100%" stopColor="#C89E44" />
              </linearGradient>
              <radialGradient id="insideGlowGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="60%" stopColor="#F5D88A" />
                <stop offset="100%" stopColor="#F5D88A" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Box soft shadow on snow */}
            <ellipse cx="110" cy="184" rx="70" ry="12" fill="#050B16" opacity="0.52" />

            {/* Warm glow inside box when opening */}
            {isOpening && (
              <ellipse cx="110" cy="94" rx="58" ry="20" fill="url(#insideGlowGrad)" />
            )}

            {/* Gift Box Body */}
            <rect x="44" y="92" width="132" height="90" rx="8" fill="url(#boxFrontGrad)" />
            {/* Subtle top-edge inner shadow under lid */}
            <rect x="44" y="92" width="132" height="14" rx="2" fill="#631C23" opacity="0.42" />
            {/* Left sheen */}
            <rect x="52" y="106" width="10" height="68" rx="4" fill="#FFFFFF" opacity="0.09" />

            {/* Vertical Gold Ribbon on body */}
            <rect x="97" y="92" width="26" height="90" fill="url(#goldRibbonVert)" />
            {/* Horizontal Gold Ribbon on body */}
            <rect x="44" y="132" width="132" height="16" fill="url(#goldRibbonHoriz)" opacity="0.92" />
            {/* Center satin highlight knot */}
            <rect x="97" y="132" width="26" height="16" fill="#FCE7AC" opacity="0.7" />

            {/* Little decorative snowflakes printed delicately on wrapping paper */}
            <circle cx="68" cy="118" r="2.2" fill="#F5D88A" opacity="0.38" />
            <circle cx="152" cy="118" r="2.2" fill="#F5D88A" opacity="0.38" />
            <circle cx="68" cy="164" r="2.6" fill="#FFFFFF" opacity="0.25" />
            <circle cx="152" cy="164" r="2.6" fill="#FFFFFF" opacity="0.25" />

            {/* Gift Lid + Sculpted Satin Bow (animates flying off on open) */}
            <g className={isOpening ? 'animate-gift-lid-open' : ''}>
              {/* Bow Back Loops */}
              <path
                d="M110 64 C90 36 56 38 62 60 C66 74 92 72 110 64 Z"
                fill="url(#goldRibbonVert)"
                stroke="#B98E34"
                strokeWidth="1"
              />
              <path
                d="M110 64 C130 36 164 38 158 60 C154 74 128 72 110 64 Z"
                fill="url(#goldRibbonVert)"
                stroke="#B98E34"
                strokeWidth="1"
              />
              {/* Bow Inner Shadows */}
              <path
                d="M104 61 C88 47 70 49 72 58 C74 64 90 64 104 61 Z"
                fill="#A97D28"
                opacity="0.36"
              />
              <path
                d="M116 61 C132 47 150 49 148 58 C146 64 130 64 116 61 Z"
                fill="#A97D28"
                opacity="0.36"
              />
              {/* Hanging Ribbon Tails */}
              <path
                d="M102 66 Q92 78 82 88 L90 88 L94 82 L106 68 Z"
                fill="url(#goldRibbonVert)"
              />
              <path
                d="M118 66 Q128 78 138 88 L130 88 L126 82 L114 68 Z"
                fill="url(#goldRibbonVert)"
              />
              {/* Center Bow Knot */}
              <rect x="98" y="54" width="24" height="16" rx="6" fill="#FCE7AC" stroke="#C89E44" strokeWidth="1" />

              {/* Lid rectangle */}
              <rect x="34" y="66" width="152" height="30" rx="7" fill="url(#boxLidGrad)" />
              {/* Top specular sheen on lid */}
              <rect x="42" y="70" width="136" height="6" rx="3" fill="#FFFFFF" opacity="0.16" />
              {/* Lid Vertical Gold Ribbon */}
              <rect x="97" y="66" width="26" height="30" fill="url(#goldRibbonVert)" />
              {/* Bottom crisp rim */}
              <rect x="34" y="92" width="152" height="4" rx="2" fill="#82252D" opacity="0.45" />
            </g>

            {/* Tiny twinkling stars floating near the ribbon */}
            {!isOpening && (
              <>
                <path
                  d="M42 48 L44 54 L50 56 L44 58 L42 64 L40 58 L34 56 L40 54 Z"
                  fill="#F5D88A"
                  className="animate-bulb-twinkle"
                />
                <path
                  d="M178 42 L179.6 46.5 L184 48 L179.6 49.5 L178 54 L176.4 49.5 L172 48 L176.4 46.5 Z"
                  fill="#FFFFFF"
                  className="animate-bulb-twinkle"
                  style={{ animationDelay: '0.9s' }}
                />
              </>
            )}
          </svg>
        </div>
      </div>
    </button>
  );
}

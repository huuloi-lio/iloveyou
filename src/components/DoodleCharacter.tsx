import { useState } from 'react';
import { DoodleMood } from '../config';
import { christmasAudio } from '../audio/christmasAudio';

interface DoodleCharacterProps {
  mood: DoodleMood;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
}

interface FloatingHeart {
  id: number;
  left: number;
}

/**
 * Nhân vật doodle mùa đông xanh băng tuyết đáng yêu:
 * Chớp mắt, nghiêng đầu, vẫy tay, má ửng xanh hồng dịu và bật tim pha lê khi chạm vào!
 */
export function DoodleCharacter({
  mood,
  size = 'lg',
  interactive = true,
}: DoodleCharacterProps) {
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);
  const [giggling, setGiggling] = useState(false);

  const dims =
    size === 'sm' ? 'w-24 h-28' : size === 'md' ? 'w-32 h-36 sm:w-36 sm:h-40' : 'w-40 h-44 sm:w-48 sm:h-52';

  const handleTap = () => {
    if (!interactive) return;
    christmasAudio.playPop();
    setGiggling(true);
    const now = Date.now();
    setHearts((prev) => [
      ...prev.slice(-6),
      { id: now, left: 28 + Math.random() * 44 },
    ]);
    window.setTimeout(() => setGiggling(false), 520);
    window.setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== now));
    }, 1650);
  };

  return (
    <div className="relative flex items-center justify-center">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="animate-heart-rise pointer-events-none absolute -top-2 z-20 text-lg text-[#E04854] drop-shadow-[0_0_10px_rgba(224,72,84,0.75)]"
          style={{ left: `${h.left}%` }}
          aria-hidden="true"
        >
          ❤
        </span>
      ))}

      <button
        type="button"
        onClick={handleTap}
        aria-label="Chạm vào nhân vật để trêu"
        className={`relative focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A7E8F5]/80 rounded-full transition-transform duration-200 ${
          interactive ? 'cursor-pointer hover:scale-105 active:scale-95' : 'cursor-default'
        } ${giggling ? 'scale-110 -rotate-3' : 'animate-doodle-bounce'}`}
      >
        <svg
          viewBox="0 0 200 220"
          className={`${dims} drop-shadow-[0_14px_34px_rgba(7,21,37,0.65)]`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Vầng sáng xanh băng dịu phía sau nhân vật */}
          <circle cx="100" cy="126" r="76" fill="url(#doodleIceHalo)" opacity="0.6" />

          {/* Tay trái */}
          <g className={mood === 'waving' || mood === 'excited' ? 'animate-doodle-wave' : ''}>
            <path
              d="M52 152 C34 142, 26 126, 30 112"
              stroke="#F4FCFF"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <circle cx="30" cy="110" r="10" fill="#72C9E8" stroke="#0B1F38" strokeWidth="3" />
          </g>

          {/* Tay phải */}
          <path
            d="M148 152 C164 148, 174 156, 170 166"
            stroke="#F4FCFF"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <circle cx="169" cy="166" r="10" fill="#72C9E8" stroke="#0B1F38" strokeWidth="3" />

          {/* Thân tròn tuyết trắng ánh xanh */}
          <ellipse
            cx="100"
            cy="170"
            rx="50"
            ry="38"
            fill="#F4FCFF"
            stroke="#0B1F38"
            strokeWidth="3.5"
          />

          {/* Cúc áo pha lê xanh navy */}
          <circle cx="100" cy="169" r="3.6" fill="#123B5A" />
          <circle cx="100" cy="184" r="3.6" fill="#123B5A" />

          {/* Đầu tròn */}
          <circle
            cx="100"
            cy="108"
            r="52"
            fill="#F4FCFF"
            stroke="#0B1F38"
            strokeWidth="3.5"
          />

          {/* Khăn quàng cổ xanh navy & cyan */}
          <path
            d="M54 144 Q100 162 146 144 L144 156 Q100 174 56 156 Z"
            fill="#123B5A"
            stroke="#071525"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M124 152 L134 186 L118 190 L110 156 Z"
            fill="#123B5A"
            stroke="#071525"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M74 152 Q100 162 126 152"
            stroke="#A7E8F5"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeDasharray="4 4"
          />

          {/* Mũ ông già Noel MÀU ĐỎ có viền và cục bông trắng */}
          <g transform="rotate(-8 100 66)">
            <path
              d="M56 76 C62 32, 118 18, 152 50 C142 52, 134 62, 138 74 Z"
              fill="#D9434F"
              stroke="#0B1F38"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path
              d="M76 58 Q108 38 134 52"
              stroke="#FF9CA5"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.65"
            />
            <rect
              x="48"
              y="66"
              width="98"
              height="19"
              rx="9.5"
              fill="#F4FCFF"
              stroke="#0B1F38"
              strokeWidth="3.5"
            />
            <circle cx="152" cy="54" r="10.5" fill="#F4FCFF" stroke="#0B1F38" strokeWidth="3" />
          </g>

          {/* Má ửng hồng đáng yêu */}
          <ellipse
            cx="72"
            cy="118"
            rx="9"
            ry="5.5"
            fill="#F4A4AC"
            opacity={mood === 'shy' || mood === 'excited' ? 0.88 : 0.6}
          />
          <ellipse
            cx="128"
            cy="118"
            rx="9"
            ry="5.5"
            fill="#F4A4AC"
            opacity={mood === 'shy' || mood === 'excited' ? 0.88 : 0.6}
          />

          {/* Mắt thay đổi theo biểu cảm */}
          <g className="animate-doodle-blink">
            {mood === 'happy' || mood === 'excited' ? (
              <>
                <path d="M74 106 Q82 96 90 106" stroke="#0B1F38" strokeWidth="4" strokeLinecap="round" />
                <path d="M110 106 Q118 96 126 106" stroke="#0B1F38" strokeWidth="4" strokeLinecap="round" />
              </>
            ) : mood === 'cheeky' ? (
              <>
                <circle cx="82" cy="105" r="5" fill="#0B1F38" />
                <circle cx="84" cy="103" r="1.8" fill="#F4FCFF" />
                <path d="M110 106 Q118 98 126 106" stroke="#0B1F38" strokeWidth="4" strokeLinecap="round" />
              </>
            ) : (
              <>
                <circle cx="82" cy="106" r="5.2" fill="#0B1F38" />
                <circle cx="83.8" cy="104" r="1.8" fill="#F4FCFF" />
                <circle cx="118" cy="106" r="5.2" fill="#0B1F38" />
                <circle cx="119.8" cy="104" r="1.8" fill="#F4FCFF" />
              </>
            )}
          </g>

          {/* Miệng thay đổi theo biểu cảm */}
          {mood === 'curious' ? (
            <ellipse cx="100" cy="123" rx="5" ry="5.5" fill="#0B1F38" />
          ) : mood === 'excited' ? (
            <path
              d="M88 120 Q100 135 112 120 Z"
              fill="#72C9E8"
              stroke="#0B1F38"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          ) : mood === 'shy' ? (
            <path d="M92 123 Q100 128 108 123" stroke="#0B1F38" strokeWidth="3.2" strokeLinecap="round" />
          ) : (
            <path d="M89 120 Q100 131 111 120" stroke="#0B1F38" strokeWidth="3.4" strokeLinecap="round" />
          )}

          {/* Mũi nhỏ pha lê xanh */}
          <path d="M98 111 L108 114 L98 117 Z" fill="#55DDF5" stroke="#0B1F38" strokeWidth="2" strokeLinejoin="round" />

          <defs>
            <radialGradient id="doodleIceHalo" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor="#55DDF5" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#55DDF5" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>
      </button>
    </div>
  );
}

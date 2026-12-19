import { useEffect, useMemo, useState } from 'react';
import { CHRISTMAS_CONFIG } from '../config';
import { DoodleCharacter } from './DoodleCharacter';

interface SceneWishesProps {
  onComplete: () => void;
}

function ChapterMotif({ chapterId }: { chapterId: 'fun' | 'care' | 'flirt' }) {
  if (chapterId === 'fun') {
    return (
      <svg viewBox="0 0 120 80" className="h-16 w-24 sm:h-20 sm:w-28" fill="none">
        <path
          d="M60 10 L65 26 L82 26 L68 36 L73 52 L60 42 L47 52 L52 36 L38 26 L55 26 Z"
          fill="#DDF5FF"
          stroke="#55DDF5"
          strokeWidth="1.5"
          className="animate-twinkle origin-center"
        />
        <circle cx="24" cy="24" r="3" fill="#F4FCFF" className="animate-twinkle-delay" />
        <circle cx="96" cy="20" r="3.5" fill="#A7E8F5" className="animate-twinkle" />
        <circle cx="92" cy="54" r="2.5" fill="#55DDF5" className="animate-twinkle-delay" />
        <circle cx="30" cy="58" r="2.5" fill="#A7E8F5" className="animate-twinkle" />
      </svg>
    );
  }

  if (chapterId === 'care') {
    return (
      <svg viewBox="0 0 120 84" className="h-16 w-24 sm:h-20 sm:w-28" fill="none">
        <path
          d="M46 28 C42 20, 50 14, 46 6"
          stroke="#A7E8F5"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="animate-steam"
        />
        <path
          d="M60 26 C56 18, 64 12, 60 4"
          stroke="#F4FCFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="animate-steam"
          style={{ animationDelay: '0.6s' }}
        />
        <path
          d="M74 28 C70 20, 78 14, 74 6"
          stroke="#72C9E8"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="animate-steam"
          style={{ animationDelay: '1.2s' }}
        />
        <rect x="34" y="34" width="48" height="36" rx="8" fill="#123B5A" stroke="#A7E8F5" strokeWidth="2.5" />
        <path d="M82 42 C96 42, 96 62, 82 62" stroke="#A7E8F5" strokeWidth="4" strokeLinecap="round" />
        <path d="M34 46 H82" stroke="#F4FCFF" strokeWidth="3" strokeDasharray="5 5" opacity="0.8" />
        <ellipse cx="58" cy="73" rx="34" ry="4" fill="#A7E8F5" opacity="0.22" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 80" className="h-16 w-24 sm:h-20 sm:w-28" fill="none">
      <path
        d="M60 58 C60 58, 34 42, 34 25 C34 15, 44 10, 52 16 C56 19, 58 22, 60 25 C62 22, 64 19, 68 16 C76 10, 86 15, 86 25 C86 42, 60 58, 60 58 Z"
        fill="#E04854"
        stroke="#FFD5D9"
        strokeWidth="2.2"
        className="animate-float-slow"
        style={{ filter: 'drop-shadow(0 0 14px rgba(224,72,84,0.62))' }}
      />
      <circle cx="22" cy="30" r="2.8" fill="#A7E8F5" className="animate-twinkle" />
      <circle cx="98" cy="24" r="3" fill="#F4FCFF" className="animate-twinkle-delay" />
      <path d="M18 62 Q40 50 56 64" stroke="#A7E8F5" strokeWidth="1.5" strokeDasharray="3 4" opacity="0.6" />
      <path d="M68 64 Q88 52 104 60" stroke="#A7E8F5" strokeWidth="1.5" strokeDasharray="3 4" opacity="0.6" />
    </svg>
  );
}

export function SceneWishes({ onComplete }: SceneWishesProps) {
  const flatWishes = useMemo(
    () =>
      CHRISTMAS_CONFIG.wishChapters.flatMap((ch) =>
        ch.items.map((item) => ({
          ...item,
          chapterId: ch.id,
          chapterTitle: ch.title,
          chapterSubtitle: ch.subtitle,
        }))
      ),
    []
  );

  const [step, setStep] = useState(0);
  const current = flatWishes[step];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (step < flatWishes.length - 1) {
        setStep((s) => s + 1);
      } else {
        onComplete();
      }
    }, current.durationMs);
    return () => window.clearTimeout(timer);
  }, [step, flatWishes.length, current.durationMs, onComplete]);

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_30%,#123B5A_0%,#0B1F38_54%,#071525_100%)] px-6">
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-1000"
        style={{
          background:
            current.chapterId === 'flirt'
              ? 'radial-gradient(circle at 50% 48%, rgba(85,221,245,0.16) 0%, transparent 62%)'
              : current.chapterId === 'care'
              ? 'radial-gradient(circle at 50% 48%, rgba(167,232,245,0.12) 0%, transparent 60%)'
              : 'radial-gradient(circle at 50% 48%, rgba(114,201,232,0.12) 0%, transparent 58%)',
        }}
      />

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
        <div className="mb-3 flex items-center justify-center">
          <ChapterMotif chapterId={current.chapterId} />
        </div>

        <div key={step} className="animate-line-reveal min-h-[164px] max-w-xl px-1 sm:min-h-[180px]">
          <p className="text-xs tracking-[0.22em] text-[#A7E8F5]/85 sm:text-sm">
            {current.chapterTitle} · {current.chapterSubtitle}
          </p>
          <h2 className="font-display mt-3.5 text-balance text-2xl font-medium leading-relaxed text-[#F4FCFF] drop-shadow-[0_4px_22px_rgba(85,221,245,0.24)] sm:text-4xl">
            “{current.text}”
          </h2>
        </div>

        <div className="mt-4">
          <DoodleCharacter mood={current.mood} size="sm" interactive={false} />
        </div>
      </div>
    </div>
  );
}

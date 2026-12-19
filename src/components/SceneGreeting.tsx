import { useEffect, useState } from 'react';
import { CHRISTMAS_CONFIG } from '../config';
import { DoodleCharacter } from './DoodleCharacter';

interface SceneGreetingProps {
  onNext: () => void;
}

export function SceneGreeting({ onNext }: SceneGreetingProps) {
  const lines = CHRISTMAS_CONFIG.greetingLines;
  const [index, setIndex] = useState(0);

  const current = lines[index];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (index < lines.length - 1) {
        setIndex((i) => i + 1);
      } else {
        onNext();
      }
    }, current.durationMs);
    return () => window.clearTimeout(timer);
  }, [index, lines.length, current.durationMs, onNext]);

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_38%,#123B5A_0%,#0B1F38_52%,#071525_100%)] px-6">
      <div className="animate-glow-pulse pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(85,221,245,0.16)_0%,transparent_70%)] sm:h-[520px] sm:w-[520px]" />

      <div className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
        <DoodleCharacter mood={current.mood} size="lg" interactive={false} />

        <div
          key={index}
          className="animate-line-reveal mt-6 min-h-[132px] max-w-lg px-2 sm:mt-8 sm:min-h-[146px]"
        >
          <h2 className="font-display text-balance text-3xl font-semibold leading-snug text-[#F4FCFF] drop-shadow-[0_4px_22px_rgba(85,221,245,0.3)] sm:text-5xl">
            {current.text}
          </h2>
          {current.subtext && (
            <p className="mt-3 text-sm leading-relaxed text-[#C5EAF5] sm:mt-4 sm:text-base">
              {current.subtext}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

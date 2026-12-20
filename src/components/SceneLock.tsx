import { useEffect, useRef, useState } from 'react';
import { Lock } from 'lucide-react';
import { CHRISTMAS_CONFIG } from '../config';
import { christmasAudio } from '../audio/christmasAudio';

interface SceneLockProps {
  onUnlock: () => void;
}

/**
 * Lớp bảo mật mở đầu trước khi vào màn phá băng.
 * Mật khẩu được cấu hình tại CHRISTMAS_CONFIG.passcode.code trong src/config.ts.
 */
export function SceneLock({ onUnlock }: SceneLockProps) {
  const expected = CHRISTMAS_CONFIG.passcode.code;
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const [shaking, setShaking] = useState(false);
  const [unlocking, setUnlocking] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const wrongCountRef = useRef(0);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const verifyCode = (code: string) => {
    if (unlocking) return;

    if (code === expected) {
      setError('');
      setUnlocking(true);
      christmasAudio.unlock();
      christmasAudio.playSparkle();
      window.setTimeout(() => {
        onUnlock();
      }, 420);
      return;
    }

    christmasAudio.playPop();
    const msgs = CHRISTMAS_CONFIG.passcode.wrongMessages;
    setError(msgs[wrongCountRef.current % msgs.length]);
    wrongCountRef.current += 1;
    setShaking(true);
    setValue('');
    window.setTimeout(() => setShaking(false), 450);
    window.setTimeout(() => inputRef.current?.focus(), 60);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, expected.length);
    setValue(digitsOnly);
    if (error) setError('');

    // Tự động kiểm tra ngay khi nhập đủ 6 chữ số cho mượt trên điện thoại
    if (digitsOnly.length === expected.length) {
      window.setTimeout(() => verifyCode(digitsOnly), 120);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value) {
      setShaking(true);
      setError('Nhập mật khẩu trước đã nhé.');
      window.setTimeout(() => setShaking(false), 450);
      return;
    }
    verifyCode(value);
  };

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_40%,#123B5A_0%,#0B1F38_50%,#071525_100%)] px-5">
      {/* Vầng sáng dịu sau khung nhập mật khẩu */}
      <div className="animate-glow-pulse pointer-events-none absolute top-1/2 left-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(85,221,245,0.16)_0%,transparent_72%)] sm:h-[460px] sm:w-[460px]" />

      <div
        className={`relative z-30 w-full max-w-sm rounded-3xl border border-[#A7E8F5]/25 bg-[#0B1F38]/70 px-6 py-8 text-center shadow-[0_24px_70px_rgba(0,0,0,0.55),0_0_40px_rgba(85,221,245,0.08)] backdrop-blur-xl transition-all duration-500 sm:px-8 sm:py-10 ${
          unlocking ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
        } ${shaking ? 'animate-ice-hit-heavy' : ''}`}
      >
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#A7E8F5]/35 bg-[#123B5A]/75 text-[#A7E8F5] shadow-[0_0_24px_rgba(85,221,245,0.22)]">
          <Lock className="h-6 w-6" />
        </div>

        <h1 className="font-display text-3xl font-semibold tracking-tight text-[#F4FCFF] sm:text-4xl">
          {CHRISTMAS_CONFIG.passcode.title}
        </h1>
        <p className="mt-2 text-sm text-[#C5EAF5]/85">
          {CHRISTMAS_CONFIG.passcode.subtitle}
        </p>

        <form onSubmit={handleSubmit} className="mt-6">
          <input
            ref={inputRef}
            type="password"
            inputMode="numeric"
            autoComplete="off"
            value={value}
            onChange={handleChange}
            maxLength={expected.length}
            placeholder="••••••"
            aria-label="Nhập mật khẩu 6 chữ số"
            className="w-full rounded-2xl border border-[#A7E8F5]/30 bg-[#071525]/70 px-4 py-3 text-center text-lg tracking-[0.45em] text-[#F4FCFF] placeholder:tracking-[0.35em] placeholder:text-[#C5EAF5]/35 focus:border-[#A7E8F5] focus:outline-none focus:ring-2 focus:ring-[#55DDF5]/25"
          />

          <button
            type="submit"
            className="mt-4 w-full rounded-2xl border border-[#A7E8F5]/50 bg-[#123B5A] py-3 text-sm font-medium text-[#F4FCFF] shadow-[0_10px_28px_rgba(7,21,37,0.45)] transition-all hover:bg-[#195078] active:scale-[0.98] cursor-pointer"
          >
            Mở khóa
          </button>
        </form>

        <p
          className={`mt-4 min-h-[20px] text-xs transition-opacity duration-200 ${
            error ? 'text-[#FF9CA5] opacity-100' : 'opacity-0'
          }`}
          role="alert"
        >
          {error || '.'}
        </p>
      </div>
    </div>
  );
}

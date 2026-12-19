import { CHRISTMAS_CONFIG } from '../config';
import { PhotoChristmasTree } from './PhotoChristmasTree';

export function SceneFinale() {
  const { finale } = CHRISTMAS_CONFIG;

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_55%_42%,#123B5A_0%,#0B1F38_54%,#071525_100%)] px-4 py-6 sm:px-8">
      <div className="relative z-30 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-4 md:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] md:gap-8">
        {/* Cột lời chúc kết thúc ấm áp */}
        <div className="order-2 animate-line-reveal text-center md:order-1 md:text-left">
          <p className="text-xs tracking-[0.26em] text-[#A7E8F5] sm:text-sm">
            {CHRISTMAS_CONFIG.musicTitle}
          </p>

          <h1 className="font-display mt-2 text-balance text-4xl font-bold leading-[1.06] tracking-tight text-[#F4FCFF] drop-shadow-[0_0_32px_rgba(85,221,245,0.45)] sm:text-6xl">
            {finale.title}
          </h1>

          <p className="mt-2.5 text-base font-medium leading-relaxed text-[#DDF5FF] sm:mt-4 sm:text-xl">
            {finale.subtitle}
          </p>

          <p className="mx-auto mt-2.5 max-w-md text-xs leading-relaxed text-[#C5EAF5]/90 md:mx-0 sm:mt-3 sm:text-base">
            {finale.teaseLine}
          </p>

          <div className="mt-4 inline-block border-t border-[#A7E8F5]/45 pt-3 sm:mt-6 sm:pt-4">
            <p className="font-display text-2xl font-semibold italic text-[#A7E8F5] drop-shadow-[0_0_20px_rgba(85,221,245,0.4)] sm:text-3xl">
              {finale.signature}
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#FFD5D9] drop-shadow-[0_2px_14px_rgba(224,72,84,0.45)] sm:text-base">
              {finale.dedication}
            </p>
          </div>
        </div>

        {/* Cây thông xanh băng cỡ lớn gắn đầy đủ 5 bức ảnh thoáng đẹp */}
        <div className="order-1 flex items-center justify-center md:order-2">
          <PhotoChristmasTree instant />
        </div>
      </div>
    </div>
  );
}

import { ArrowDownRight, Instagram } from 'lucide-react';
import { BRAND } from '../data/content';

interface HeroSectionProps {
  onWaveRobot: () => void;
  onScrollToServices: () => void;
}

export function HeroSection({ onWaveRobot, onScrollToServices }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] flex-col justify-end px-5 pt-28 pb-16 sm:px-8 md:justify-center md:pt-24 md:pb-20"
    >
      {/* Subtle multiplane framing ring behind hero composition */}
      <div
        aria-hidden="true"
        className="aperture-ring hero-parallax-ring pointer-events-none absolute top-[18%] left-1/2 h-[310px] w-[310px] -translate-x-1/2 opacity-60 md:top-1/2 md:left-[68%] md:h-[460px] md:w-[460px] md:-translate-y-1/2"
      />

      <div className="mx-auto w-full max-w-6xl">
        {/* Tap area hint on mobile upper space where robot hovers */}
        <button
          type="button"
          onClick={onWaveRobot}
          aria-label="Cumprimentar o robô 3D"
          className="absolute top-20 right-1/2 h-48 w-64 translate-x-1/2 cursor-pointer bg-transparent md:top-1/2 md:right-12 md:h-96 md:w-[420px] md:translate-x-0 md:-translate-y-1/2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]/60 rounded-3xl"
        />

        <div className="hero-parallax-copy relative z-10 max-w-xl">
          <p className="font-display mb-3 text-xs font-semibold tracking-[0.22em] text-[#22D3EE] uppercase">
            {BRAND.studio}
          </p>

          <h1 className="font-display text-balance text-[clamp(2.85rem,11vw,5.4rem)] leading-[0.94] font-extrabold tracking-[-0.03em] text-white">
            {BRAND.owner}
          </h1>

          <p className="mt-5 max-w-md text-[clamp(1.06rem,3.6vw,1.35rem)] leading-[1.45] font-medium text-[#CBD3E6]">
            {BRAND.tagline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onScrollToServices}
              className="btn-primary-aurora inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#070912]"
            >
              <span>Ver o que eu construo</span>
              <ArrowDownRight className="h-4 w-4 shrink-0" />
            </button>

            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white whitespace-nowrap hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070912]"
            >
              <Instagram className="h-4 w-4 shrink-0 text-[#A78BFA]" />
              <span>Instagram {BRAND.instagramHandle}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

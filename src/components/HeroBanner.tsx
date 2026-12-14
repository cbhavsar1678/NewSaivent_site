import type { ReactNode } from 'react';

interface HeroBannerProps {
  badge?: string;
  title: string;
  subtitle: string;
  children?: ReactNode;
}

export function HeroBanner({
  badge,
  title,
  subtitle,
  children,
}: HeroBannerProps) {
  return (
    <section className="w-full bg-gradient-to-br from-[#FAF8F5] via-[#F3EFE9] to-[#EBE4DA] border-b border-stone-200/90 pt-16 pb-20 px-6 relative overflow-hidden">
      {/* Animated SVG Wave Graphic at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none -z-0 opacity-40">
        <svg
          className="relative block w-[200%] h-12 sm:h-20 animate-wave text-amber-900/15"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 C150,90 350,-40 500,40 C650,120 900,10 1200,60 L1200,120 L0,120 Z"
            fill="currentColor"
          ></path>
        </svg>
      </div>

      <div className="max-w-[1200px] mx-auto relative z-10 text-center">
        {badge && (
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-amber-800 mb-3">
            {badge}
          </p>
        )}
        <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[56px] font-semibold text-stone-900 leading-[1.12] mb-5 text-balance max-w-4xl mx-auto">
          {title}
        </h1>
        <p className="text-sm sm:text-base text-stone-600 max-w-3xl mx-auto leading-relaxed">
          {subtitle}
        </p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}

import type { ReactNode } from 'react';
import { useRef } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  accent?: string;
  href?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
}

/**
 * Glassmorphism Bento card with smooth touch/pointer radial spotlight tracking.
 */
export function SpotlightCard({
  children,
  className = '',
  accent = 'rgba(34, 211, 238, 0.22)',
  href,
  target,
  rel,
  ariaLabel,
}: SpotlightCardProps) {
  const ref = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const coordsRef = useRef({ x: 0, y: 0 });

  const scheduleUpdate = (clientX: number, clientY: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    coordsRef.current.x = clientX - rect.left;
    coordsRef.current.y = clientY - rect.top;
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const targetEl = ref.current;
      if (!targetEl) return;
      targetEl.style.setProperty('--mx', `${coordsRef.current.x}px`);
      targetEl.style.setProperty('--my', `${coordsRef.current.y}px`);
    });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    scheduleUpdate(e.clientX, e.clientY);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.setAttribute('data-spot-active', 'true');
    scheduleUpdate(e.clientX, e.clientY);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.removeAttribute('data-spot-active');
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLElement>) => {
    if (e.touches.length > 0) {
      e.currentTarget.setAttribute('data-spot-active', 'true');
      scheduleUpdate(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    e.currentTarget.removeAttribute('data-spot-active');
  };

  const sharedClasses = `glass-card spotlight-surface rounded-2xl ${className}`;
  const style = { '--spot-color': accent } as React.CSSProperties;

  if (href) {
    return (
      <a
        ref={(node) => {
          ref.current = node;
        }}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        style={style}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className={`${sharedClasses} block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070912]`}
      >
        {children}
      </a>
    );
  }

  return (
    <div
      ref={(node) => {
        ref.current = node;
      }}
      style={style}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={sharedClasses}
    >
      {children}
    </div>
  );
}

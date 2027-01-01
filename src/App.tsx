import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Layers } from 'lucide-react';
import { Chapters } from './components/Chapters';
import { HeroSection } from './components/HeroSection';
import { RobotCanvas, type SceneScrollState } from './components/RobotCanvas';
import { BRAND, CHAPTER_NAV } from './data/content';
import { prefersReducedMotion } from './lib/gpu';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const scrollStateRef = useRef<SceneScrollState>({
    progress: 0,
    pointerX: 0,
    pointerY: 0,
    waveUntil: 0,
  });

  const scrollToServices = useCallback(() => {
    const el = document.getElementById('servicos');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }
  }, []);

  const triggerRobotWave = useCallback(() => {
    scrollStateRef.current.waveUntil = performance.now() + 1800;
  }, []);

  // Global mouse & touch tracking for 3D robot gaze and parallax layers
  useEffect(() => {
    const updatePointer = (clientX: number, clientY: number) => {
      const nx = (clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      scrollStateRef.current.pointerX = Math.max(-1, Math.min(1, nx));
      scrollStateRef.current.pointerY = Math.max(-1, Math.min(1, ny));
    };

    const handlePointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const handlePointerLeave = () => {
      scrollStateRef.current.pointerX = 0;
      scrollStateRef.current.pointerY = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  // GSAP ScrollTrigger choreography (robot poses, multiplane hero, aperture rings, cascading reveals)
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const reduced = prefersReducedMotion();

    // Always track scroll progress even under reduced motion so static resize stays accurate
    const updateProgress = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollStateRef.current.progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    };

    if (reduced) {
      updateProgress();
      return;
    }

    const ctx = gsap.context(() => {
      // Master scrubbed ScrollTrigger driving 3D robot pose & position across chapters
      ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          scrollStateRef.current.progress = self.progress;
        },
      });

      // Multiplane Scroll Hero depth parallax
      gsap.to('.hero-parallax-copy', {
        y: -58,
        ease: 'none',
        scrollTrigger: {
          trigger: '#inicio',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-parallax-ring', {
        scale: 1.48,
        opacity: 0.14,
        ease: 'none',
        scrollTrigger: {
          trigger: '#inicio',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Aperture Scroll Hero rings in Chapter 01
      gsap.fromTo(
        '.aperture-outer',
        { scale: 0.72, opacity: 0.18 },
        {
          scale: 1.24,
          opacity: 0.45,
          ease: 'none',
          scrollTrigger: {
            trigger: '.aperture-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        '.aperture-inner',
        { scale: 0.62, opacity: 0.14 },
        {
          scale: 1.32,
          opacity: 0.36,
          ease: 'none',
          scrollTrigger: {
            trigger: '.aperture-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // Cascading section reveals (only trigger opacity slightly below viewport so visible content never hides)
      const sections = gsap.utils.toArray<HTMLElement>('section');
      sections.forEach((section) => {
        if (section.id === 'inicio') return;
        const items = section.querySelectorAll<HTMLElement>('.reveal-item');
        if (!items.length) return;

        gsap.fromTo(
          items,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
            stagger: 0.08,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, root);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={pageRef}
      className="relative min-h-[100svh] w-full overflow-x-clip bg-[#070912] text-[#F4F6FB]"
    >
      {/* Immediate deep aurora backdrop visible before 3D WebGL initializes */}
      <div
        aria-hidden="true"
        className="aurora-canvas pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="aurora-layer absolute -top-24 -left-24 h-[55vh] w-[85vw] rounded-full bg-[#7c3aed]/20 blur-[110px]" />
        <div className="aurora-layer absolute top-[14%] -right-24 h-[48vh] w-[75vw] rounded-full bg-[#22d3ee]/16 blur-[105px]" />
        <div className="aurora-layer absolute bottom-[-10%] left-[22%] h-[42vh] w-[65vw] rounded-full bg-[#f59e0b]/11 blur-[115px]" />
        <div className="subtle-grid absolute inset-0" />
      </div>

      {/* Interactive 3D Three.js Companion Robot */}
      <RobotCanvas scrollStateRef={scrollStateRef} />

      {/* Top Navigation Bar — compact single row (3 zones) */}
      <header className="glass-bar fixed inset-x-0 top-0 z-40 h-14 px-5 sm:px-8">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-6">
          <a
            href="#inicio"
            className="font-display text-sm font-extrabold tracking-[0.16em] text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] rounded"
          >
            {BRAND.studio}
          </a>

          <nav
            aria-label="Navegação dos capítulos"
            className="hidden items-center gap-7 md:flex"
          >
            {CHAPTER_NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm font-medium text-[#B6BFD3] whitespace-nowrap shrink-0 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] rounded"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center justify-center rounded-lg border border-white/15 bg-white/5 px-3.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:border-[#A78BFA]/60 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
          >
            {BRAND.instagramHandle}
          </a>
        </div>
      </header>

      {/* Main Scroll Story */}
      <main className="relative z-10">
        <HeroSection
          onWaveRobot={triggerRobotWave}
          onScrollToServices={scrollToServices}
        />
        <Chapters />
      </main>

      {/* Fixed Floating Action Button — "Ver serviços" */}
      <div className="pb-safe pointer-events-none fixed right-4 bottom-0 z-40 sm:right-6">
        <button
          type="button"
          onClick={scrollToServices}
          className="glass-bar pointer-events-auto inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold text-white shadow-[0_12px_30px_-10px_rgba(0,0,0,0.9)] transition-all hover:border-[#22D3EE]/60 hover:text-[#22D3EE] active:scale-[0.97] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
        >
          <Layers className="h-3.5 w-3.5 shrink-0 text-[#22D3EE]" />
          <span>Ver serviços</span>
        </button>
      </div>
    </div>
  );
}

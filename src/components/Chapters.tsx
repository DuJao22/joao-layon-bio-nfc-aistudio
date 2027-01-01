import { ArrowUpRight, Instagram, Play } from 'lucide-react';
import {
  BRAND,
  COURSES,
  LAB_PROJECTS,
  LAYON_WORK,
  ROBOT_VIDEO_POSTER,
  ROBOT_VIDEO_URL,
  STORE_DEMOS,
  STORE_SERVICE,
} from '../data/content';
import { SpotlightCard } from './SpotlightCard';

function ChapterHeader({
  number,
  label,
  headline,
  align = 'left',
}: {
  number: string;
  label: string;
  headline: string;
  align?: 'left' | 'right';
}) {
  const isRight = align === 'right';
  return (
    <div
      className={`reveal-item max-w-2xl ${
        isRight ? 'md:ml-auto md:text-right' : ''
      }`}
    >
      <div
        className={`mb-3 flex items-center gap-3 text-xs font-medium text-[#9BA6BF] ${
          isRight ? 'md:justify-end' : ''
        }`}
      >
        <span className="font-mono-num text-[#22D3EE]">{number}</span>
        <span aria-hidden="true">·</span>
        <span>{label}</span>
      </div>
      <h2 className="font-display text-balance text-[clamp(2rem,6.8vw,3.35rem)] leading-[1.06] font-bold tracking-[-0.025em] text-white">
        {headline}
      </h2>
    </div>
  );
}

export function Chapters() {
  const hasVideoSource = Boolean(ROBOT_VIDEO_URL.trim());

  return (
    <div className="relative z-10">
      {/* CAPÍTULO 01 — SERVIÇOS PARA LOJAS (com Aperture Scroll Hero rings) */}
      <section
        id="servicos"
        className="aperture-section relative px-5 py-24 sm:px-8 md:py-32"
      >
        {/* Aperture iris rings driven gently by GSAP ScrollTrigger */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-12 flex justify-center overflow-hidden"
        >
          <div className="aperture-ring aperture-outer h-[360px] w-[360px] opacity-40 md:h-[620px] md:w-[620px]" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-24 flex justify-center overflow-hidden"
        >
          <div className="aperture-ring aperture-inner h-[260px] w-[260px] opacity-35 md:h-[460px] md:w-[460px]" />
        </div>

        <div className="relative mx-auto max-w-6xl">
          <ChapterHeader
            number="01"
            label="Serviços para lojas"
            headline="Vitrine e cardápio prontos para a sua loja."
          />

          {/* Featured offer card */}
          <SpotlightCard
            accent="rgba(34, 211, 238, 0.25)"
            className="reveal-item mt-10 p-6 sm:p-8"
          >
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {STORE_SERVICE.title}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-[#CBD3E6]">
                  {STORE_SERVICE.description}
                </p>
              </div>
              <div className="shrink-0 md:text-right">
                <p className="font-display text-4xl font-extrabold tracking-tight text-[#22D3EE] tabular-nums sm:text-5xl">
                  {STORE_SERVICE.price}
                </p>
                <p className="mt-1 text-sm font-medium text-[#9BA6BF]">
                  {STORE_SERVICE.priceNote}
                </p>
              </div>
            </div>
          </SpotlightCard>

          {/* 3 Real Demo Cards */}
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {STORE_DEMOS.map((demo) => (
              <SpotlightCard
                key={demo.id}
                href={demo.url}
                target="_blank"
                rel="noopener noreferrer"
                accent={demo.accent}
                ariaLabel={`Abrir demo: ${demo.title}`}
                className="reveal-item group overflow-hidden p-3"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0b0f1c]">
                  <img
                    src={demo.image}
                    alt={demo.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#070912]/75 via-[#070912]/15 to-transparent"
                  />
                </div>

                <div className="p-3 pt-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-[#9BA6BF]">
                        {demo.category}
                      </p>
                      <h4 className="font-display mt-1 text-lg font-bold text-white">
                        {demo.title}
                      </h4>
                    </div>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors group-hover:border-[#22D3EE]/50 group-hover:text-[#22D3EE]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#B6BFD3]">
                    {demo.description}
                  </p>
                  <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#22D3EE]">
                    <span>Abrir demonstração</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* CAPÍTULO 02 — LAYON WORK + ESPAÇO DE VÍDEO "robô em ação" */}
      <section id="layon-work" className="relative px-5 py-24 sm:px-8 md:py-32">
        <div className="mx-auto max-w-6xl">
          <ChapterHeader
            number="02"
            label="Layon Work"
            headline="Empresa publica. Freelancer aceita. Trabalho fechado."
          />

          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
            {/* Layon Work Card — SEM PREÇO */}
            <SpotlightCard
              href={LAYON_WORK.url}
              target="_blank"
              rel="noopener noreferrer"
              accent="rgba(167, 139, 250, 0.28)"
              ariaLabel="Abrir Layon Work"
              className="reveal-item group flex flex-col justify-between p-6 sm:p-8 lg:col-span-5"
            >
              <div>
                <p className="text-xs font-medium text-[#A78BFA]">
                  {LAYON_WORK.subtitle}
                </p>
                <h3 className="font-display mt-2 text-3xl font-bold tracking-tight text-white">
                  {LAYON_WORK.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#CBD3E6]">
                  {LAYON_WORK.description}
                </p>

                <ol className="mt-8 divide-y divide-white/10 border-t border-b border-white/10">
                  {LAYON_WORK.steps.map((step) => (
                    <li
                      key={step.number}
                      className="flex items-center gap-4 py-3.5 text-sm sm:text-base"
                    >
                      <span className="font-mono-num text-xs text-[#22D3EE]">
                        {step.number}
                      </span>
                      <span className="font-medium text-white">{step.label}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#A78BFA] transition-transform group-hover:translate-x-0.5">
                <span>{LAYON_WORK.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </SpotlightCard>

            {/* Espaço de vídeo pronto para receber MP4 futuro */}
            <figure className="reveal-item glass-card flex flex-col overflow-hidden rounded-2xl p-3 lg:col-span-7">
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#1d1140] via-[#0c1a30] to-[#2c1b09]">
                <video
                  poster={ROBOT_VIDEO_POSTER}
                  playsInline
                  muted
                  loop
                  controls={hasVideoSource}
                  autoPlay={hasVideoSource}
                  preload="none"
                  aria-label="robô em ação"
                  className="h-full w-full object-cover"
                >
                  {hasVideoSource ? (
                    <source src={ROBOT_VIDEO_URL} type="video/mp4" />
                  ) : null}
                </video>

                {/* Layered aurora gradient scrim preserving contrast over the poster */}
                {!hasVideoSource ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-[#070912]/80 via-[#120d2a]/25 to-[#22d3ee]/10"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-[#070912]/55 text-white shadow-lg">
                      <Play className="ml-0.5 h-5 w-5" />
                    </div>
                  </div>
                ) : null}
              </div>

              <figcaption className="flex items-center justify-between px-3 pt-3 pb-1 text-sm text-[#CBD3E6]">
                <span className="font-medium text-white">robô em ação</span>
                <span className="text-xs text-[#8490AA]">
                  {hasVideoSource ? 'MP4 ativo' : 'Espaço reservado para MP4'}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* CAPÍTULO 03 — FORMAÇÕES */}
      <section id="formacoes" className="relative px-5 py-24 sm:px-8 md:py-32">
        <div className="mx-auto max-w-6xl">
          <ChapterHeader
            number="03"
            label="Formações"
            headline="Aprenda na prática o que eu uso todos os dias."
          />

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {COURSES.map((course) => (
              <SpotlightCard
                key={course.id}
                href={course.url}
                target="_blank"
                rel="noopener noreferrer"
                accent={course.accent}
                ariaLabel={`Acessar formação: ${course.title}`}
                className="reveal-item group flex min-h-[250px] flex-col justify-between p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {course.title}
                    </h3>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors group-hover:border-[#22D3EE]/50 group-hover:text-[#22D3EE]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-3 text-base leading-relaxed text-[#CBD3E6]">
                    {course.description}
                  </p>
                </div>

                <div className="mt-8 flex items-end justify-between gap-4 border-t border-white/10 pt-5">
                  <p className="font-display text-3xl font-extrabold tracking-tight text-white tabular-nums sm:text-4xl">
                    {course.price}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#22D3EE]">
                    <span>Acessar</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* CAPÍTULO 04 — LABORATÓRIO (Bento Grid com spotlight) */}
      <section id="laboratorio" className="relative px-5 py-24 sm:px-8 md:py-32">
        <div className="mx-auto max-w-6xl">
          <ChapterHeader
            number="04"
            label="Laboratório"
            headline="Ideias que saíram do papel e estão no ar."
          />

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {LAB_PROJECTS.map((project) => (
              <SpotlightCard
                key={project.id}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                accent={project.accent}
                ariaLabel={`Abrir projeto: ${project.title}`}
                className={`reveal-item group flex min-h-[178px] flex-col justify-between p-6 ${project.span}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#9BA6BF]">
                      {project.domain}
                    </p>
                    <h3 className="font-display mt-1.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
                      {project.title}
                    </h3>
                  </div>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors group-hover:border-[#A78BFA]/60 group-hover:text-[#A78BFA]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <p className="mt-4 max-w-md text-sm leading-relaxed text-[#B6BFD3]">
                  {project.description}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* FECHAMENTO */}
      <section id="contato" className="relative px-5 pt-20 pb-28 sm:px-8 md:pt-28 md:pb-32">
        <div className="mx-auto max-w-4xl">
          <SpotlightCard
            accent="rgba(245, 158, 11, 0.2)"
            className="reveal-item p-8 text-center sm:p-12"
          >
            <h2 className="font-display text-balance mx-auto max-w-2xl text-[clamp(1.75rem,5.8vw,2.85rem)] leading-[1.12] font-bold tracking-[-0.025em] text-white">
              {BRAND.closingText}
            </h2>

            <div className="mt-8 flex justify-center">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-aurora inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl px-7 py-3.5 text-sm font-bold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#070912]"
              >
                <Instagram className="h-4 w-4 shrink-0" />
                <span>Abrir Instagram {BRAND.instagramHandle}</span>
              </a>
            </div>
          </SpotlightCard>

          <footer className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#8490AA] sm:flex-row">
            <span className="font-display font-semibold tracking-[0.14em] text-[#B6BFD3] uppercase">
              {BRAND.owner} — {BRAND.studio}
            </span>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Instagram {BRAND.instagramHandle}
            </a>
          </footer>
        </div>
      </section>
    </div>
  );
}

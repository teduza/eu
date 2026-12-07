import { PositionPaperSection } from '../components/PositionPaperSection';
import { Reveal } from '../components/Reveal';
import { useLanguage } from '../i18n/LanguageContext';

const EU_STAR_ANGLES = Array.from({ length: 12 }, (_, idx) => (idx * 30 * Math.PI) / 180);

export function HomePage() {
  const { t, hrefFor, navigateToPage } = useLanguage();

  return (
    <div id="top">
      {/* Section 1: European Institutional Hero with Understated Halftone Texture */}
      <section className="relative overflow-hidden bg-[#081B5E] text-white">
        {/* Subtle European halftone engraving dot texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255, 255, 255, 0.14) 1px, transparent 1px)',
            backgroundSize: '10px 10px',
            WebkitMaskImage:
              'radial-gradient(ellipse 85% 75% at 78% 36%, #000000 10%, transparent 80%)',
            maskImage:
              'radial-gradient(ellipse 85% 75% at 78% 36%, #000000 10%, transparent 80%)',
          }}
        />

        {/* Subtle 12-star European constellation arc */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 400"
          className="pointer-events-none absolute -top-16 -right-20 h-[480px] w-[480px] text-[#F5DF66]/14"
          fill="currentColor"
        >
          {EU_STAR_ANGLES.map((angle, i) => {
            const cx = 200 + 150 * Math.cos(angle);
            const cy = 200 + 150 * Math.sin(angle);
            return (
              <polygon
                key={i}
                points="0,-10 2.9,-3.1 10,-3.1 4.2,1.2 6.4,8.1 0,3.8 -6.4,8.1 -4.2,1.2 -10,-3.1 -2.9,-3.1"
                transform={`translate(${cx.toFixed(1)}, ${cy.toFixed(1)})`}
              />
            );
          })}
        </svg>

        <div className="relative mx-auto max-w-6xl px-4 pt-16 pb-16 sm:px-6 sm:pt-24 sm:pb-20 lg:px-8">
          <div className="max-w-4xl space-y-6">
            <div className="eu-hero-enter flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#F5DF66]" aria-hidden="true" />
              <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#F5DF66] uppercase">
                {t.hero.badge}
              </p>
            </div>

            <div className="eu-hero-enter-delay-1 space-y-2">
              <p
                aria-hidden="true"
                className="font-sans text-2xl font-extrabold tracking-[0.06em] uppercase text-transparent [-webkit-text-stroke:1.25px_rgba(255,255,255,0.78)] sm:text-3xl lg:text-4xl"
              >
                {t.hero.outlineKicker}
              </p>
              <h1
                className="font-sans font-extrabold leading-[1.04] tracking-tight text-white [text-wrap:balance]"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4.35rem)' }}
              >
                {t.hero.title}
              </h1>
            </div>

            <p className="eu-hero-enter-delay-1 max-w-2xl text-lg leading-relaxed text-slate-200 sm:text-xl">
              {t.hero.subtitle}
            </p>

            <div className="eu-hero-enter-delay-2 flex flex-wrap items-center gap-4 pt-3">
              <a
                href="#position-paper"
                onClick={(e) => navigateToPage(e, 'home', '#position-paper')}
                className="inline-flex min-h-[46px] items-center whitespace-nowrap bg-[#F5DF66] px-6 py-3 font-sans text-sm font-bold text-[#081B5E] transition-all duration-150 hover:bg-[#FFF08F] active:scale-[0.98]"
              >
                {t.hero.primaryCta} →
              </a>

              <a
                href={t.hero.secondaryCtaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center whitespace-nowrap border border-white/35 px-6 py-3 font-sans text-sm font-semibold text-white transition-all duration-150 hover:border-[#F5DF66] hover:text-[#F5DF66] active:scale-[0.98]"
              >
                {t.hero.secondaryCta} ↗
              </a>
            </div>
          </div>

          {/* 3-Column Hairline-Separated Initiative Pillars */}
          <div className="eu-hero-enter-delay-2 mt-16 grid grid-cols-1 divide-y divide-white/15 border-t border-white/15 pt-8 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {t.hero.highlights.map((item, idx) => (
              <div
                key={item.value}
                className={`py-4 sm:py-0 ${idx === 0 ? 'sm:pr-8' : idx === 1 ? 'sm:px-8' : 'sm:pl-8'}`}
              >
                <p className="font-sans text-lg font-bold tracking-tight text-[#F5DF66]">
                  {item.value}
                </p>
                <p className="mt-1 text-xs font-medium tracking-wide text-slate-300">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Crisp European Cultural Dual-Tone Bottom Split Edge */}
        <div className="grid h-3 w-full grid-cols-2" aria-hidden="true">
          <div className="bg-white" />
          <div className="bg-[#F5DF66]" />
        </div>
      </section>

      {/* Section 2: Architectural Bottlenecks (Open Architectural Grid) */}
      <section
        id="mission"
        className="border-b border-[#D8E0ED] bg-white py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-3">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#081C64] uppercase">
              {t.bottlenecks.kicker}
            </p>
            <h2 className="font-sans text-3xl font-bold tracking-tight text-[#081C64] sm:text-4xl">
              {t.bottlenecks.title}
            </h2>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              {t.bottlenecks.lead}
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-12">
            {t.bottlenecks.cards.map((card, idx) => (
              <Reveal key={card.index} delayMs={idx * 70}>
                <article className="border-t-2 border-t-[#081C64] pt-6">
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-sm font-bold text-[#081C64] tabular-nums">
                      {card.index}
                    </span>
                    <span className="h-[3px] w-7 bg-[#F5DF66]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-sans text-xl font-bold text-[#081C64]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                    {card.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Sovereign Edge AI Architecture (Serene Ice-Blue EU Index) */}
      <section
        id="architecture"
        className="border-b border-[#D8E0ED] bg-[#F4F7FC] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="space-y-4 lg:col-span-5">
              <div className="flex items-center" aria-hidden="true">
                <span className="h-[3px] w-14 bg-[#081C64]" />
                <span className="h-[3px] w-7 bg-[#F5DF66]" />
              </div>
              <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#081C64] uppercase">
                {t.architecture.kicker}
              </p>
              <h2 className="font-sans text-3xl font-bold leading-tight tracking-tight text-[#081C64] [text-wrap:balance] sm:text-4xl">
                {t.architecture.title}
              </h2>
              <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                {t.architecture.lead}
              </p>
            </Reveal>

            <div className="divide-y divide-[#D8E0ED] border-y border-[#D8E0ED] lg:col-span-7">
              {t.architecture.pillars.map((pillar, idx) => (
                <Reveal key={pillar.index} delayMs={idx * 70}>
                  <article className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:gap-6">
                    <div className="sm:col-span-2">
                      <span className="font-mono text-xl font-bold text-[#081C64] tabular-nums">
                        {pillar.index}
                      </span>
                    </div>
                    <div className="space-y-2 sm:col-span-10">
                      <h3 className="font-sans text-lg font-bold text-[#081C64] sm:text-xl">
                        {pillar.title}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Open Editorial Policy Memorandum (December 2026) */}
      <PositionPaperSection />

      {/* Section 5: Leadership & Framed Studio Portrait */}
      <section
        id="leadership"
        className="w-full border-b border-[#D8E0ED] bg-[#F4F7FC] py-16 sm:py-24"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 md:grid-cols-12 md:gap-12 lg:px-8">
          <Reveal className="md:col-span-4">
            <div className="mx-auto max-w-[260px] border border-[#D8E0ED] border-t-[3px] border-t-[#081C64] bg-[#141619] md:mx-0 md:max-w-[300px]">
              <img
                src={t.media.founderPhotoSrc}
                alt={t.media.founderPhotoAlt}
                title={t.media.founderPhotoAlt}
                width={1024}
                height={1280}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                className="aspect-[4/5] w-full object-cover object-top select-none"
              />
            </div>
          </Reveal>

          <Reveal delayMs={70} className="space-y-4 md:col-span-8">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#081C64] uppercase">
              {t.leadership.kicker}
            </p>
            <h2 className="font-sans text-2xl font-bold leading-tight text-[#081C64] sm:text-3xl lg:text-4xl">
              {t.leadership.title}
            </h2>
            <div className="space-y-1 font-mono text-xs tracking-[0.06em] text-slate-500">
              <p>
                <span className="font-semibold text-[#081C64]">
                  {t.founder.initiativeBaseLabel}:
                </span>{' '}
                {t.founder.initiativeBaseValue}
              </p>
              <p>
                <span className="font-semibold text-[#081C64]">
                  {t.founder.birthDateLabel}:
                </span>{' '}
                {t.founder.birthDateValue}
              </p>
            </div>
            <p className="max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
              {t.leadership.statement}
            </p>
            <div className="pt-2">
              <a
                href={hrefFor('founder')}
                onClick={(e) => navigateToPage(e, 'founder')}
                className="inline-flex min-h-[44px] items-center whitespace-nowrap bg-[#081C64] px-6 py-2.5 font-sans text-sm font-bold text-white transition-all duration-150 hover:bg-[#051449] active:scale-[0.98]"
              >
                {t.leadership.founderLinkLabel} →
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 6: Minimalist Institutional Affiliated Structures Strip */}
      <section id="ecosystem" className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <Reveal className="space-y-3 lg:col-span-5">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#081C64] uppercase">
              {t.entities.kicker}
            </p>
            <h2 className="font-sans text-2xl font-bold tracking-tight text-[#081C64] sm:text-3xl">
              {t.entities.title}
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              {t.entities.summary}
            </p>
          </Reveal>

          <Reveal delayMs={70} className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12">
              {t.entities.items.map((entity) => (
                <a
                  key={entity.name}
                  href={entity.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-start gap-4 transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <div
                    className={`flex h-16 w-16 items-center justify-center ${
                      entity.blackEmblem
                        ? 'rounded-full bg-black p-3'
                        : 'bg-transparent'
                    }`}
                  >
                    <img
                      src={entity.logoSrc}
                      alt={entity.logoAlt}
                      title={entity.logoAlt}
                      width={64}
                      height={64}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="max-h-full max-w-full object-contain select-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-sans text-base font-bold text-[#081C64] transition-colors group-hover:text-[#003399]">
                      {entity.name}
                    </h3>
                    <p className="font-mono text-[11px] tracking-wide text-slate-500 uppercase">
                      {entity.jurisdiction}
                    </p>
                    <p className="pt-0.5 font-mono text-xs font-medium text-[#081C64] underline decoration-[#D8E0ED] underline-offset-4 transition-colors group-hover:decoration-[#081C64]">
                      {entity.domainLabel} ↗
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

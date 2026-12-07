import { Reveal } from '../components/Reveal';
import { FOUNDER_IDENTITY } from '../data/content';
import { useLanguage } from '../i18n/LanguageContext';

export function FounderPage() {
  const { lang, t, hrefFor, navigateToPage } = useLanguage();

  const profileLinks = [
    { label: 'LinkedIn', href: FOUNDER_IDENTITY.linkedin },
    { label: 'Wikidata · Q141447666', href: FOUNDER_IDENTITY.wikidata },
    { label: 'ORCID', href: FOUNDER_IDENTITY.orcid },
    {
      label: 'Google Knowledge Graph',
      href: lang === 'ru' ? FOUNDER_IDENTITY.kgRu : FOUNDER_IDENTITY.kgEn,
    },
  ];

  return (
    <div>
      {/* Top EU Ice-Blue Identity Band with Crisp Studio Portrait */}
      <section className="border-b border-[#D8E0ED] bg-[#F4F7FC] py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 md:grid-cols-12 md:gap-12 lg:px-8">
          <div className="eu-hero-enter md:col-span-4">
            <div className="mx-auto max-w-[260px] border border-[#D8E0ED] border-t-[3px] border-t-[#081C64] bg-[#141619] md:mx-0 md:max-w-[320px]">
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
          </div>

          <div className="eu-hero-enter-delay-1 space-y-4 md:col-span-8">
            <div className="flex items-center" aria-hidden="true">
              <span className="h-[3px] w-14 bg-[#081C64]" />
              <span className="h-[3px] w-7 bg-[#F5DF66]" />
            </div>

            <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#081C64] uppercase">
              {t.founder.kicker}
            </p>

            <h1
              className="font-sans font-extrabold leading-tight tracking-tight text-[#081C64]"
              style={{ fontSize: 'clamp(1.75rem, 3.6vw, 3rem)' }}
            >
              {t.founder.name}
            </h1>

            <div className="space-y-1 font-mono text-xs tracking-[0.06em] text-slate-600">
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
                <time dateTime={FOUNDER_IDENTITY.birthDateIso}>
                  {t.founder.birthDateValue}
                </time>
              </p>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
              {t.founder.lead}
            </p>
          </div>
        </div>
      </section>

      {/* Engineering & R&D Track Record (Unboxed Architectural Columns) */}
      <section className="border-b border-[#D8E0ED] bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-sans text-2xl font-bold tracking-tight text-[#081C64] sm:text-3xl">
              {t.founder.trackRecordTitle}
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-12">
            {t.founder.trackRecordItems.map((item, idx) => (
              <Reveal key={item.title} delayMs={idx * 70}>
                <article className="border-t-2 border-t-[#081C64] pt-6">
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-sm font-bold text-[#081C64] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="h-[2px] w-6 bg-[#F5DF66]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-sans text-lg font-bold text-[#081C64]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                    {item.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission in Europe & Verified Registry */}
      <section className="bg-[#F4F7FC] py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <Reveal className="lg:col-span-4">
            <h2 className="font-sans text-2xl font-bold tracking-tight text-[#081C64] sm:text-3xl">
              {t.founder.missionTitle}
            </h2>
          </Reveal>

          <Reveal delayMs={60} className="max-w-2xl space-y-6 lg:col-span-8">
            <p className="text-base leading-relaxed text-slate-700 sm:text-lg">
              {t.founder.missionBody}
            </p>

            <div className="space-y-3 border-t border-[#D8E0ED] pt-6">
              <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#081C64] uppercase">
                {t.founder.profilesLabel}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {profileLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="whitespace-nowrap border border-[#D8E0ED] bg-white px-3.5 py-2 font-mono text-xs font-medium text-[#081C64] transition-all duration-150 hover:border-[#081C64] active:scale-[0.97]"
                  >
                    {item.label} ↗
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <a
                href={hrefFor('home')}
                onClick={(e) => navigateToPage(e, 'home')}
                className="inline-flex items-center whitespace-nowrap font-sans text-sm font-semibold text-[#081C64] transition-colors hover:text-[#003399]"
              >
                ← {t.founder.backToOverviewLabel}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

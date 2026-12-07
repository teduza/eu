import { Reveal } from '../components/Reveal';
import { FOUNDER_IDENTITY, INITIATIVE_RECORD } from '../data/content';
import { useLanguage } from '../i18n/LanguageContext';

export function ContactPage() {
  const { t, hrefFor, navigateToPage } = useLanguage();

  return (
    <div>
      <section className="border-b border-[#D8E0ED] bg-[#F4F7FC] py-16 sm:py-24">
        <div className="eu-hero-enter mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center" aria-hidden="true">
            <span className="h-[3px] w-14 bg-[#081C64]" />
            <span className="h-[3px] w-7 bg-[#F5DF66]" />
          </div>
          <p className="mt-5 font-mono text-xs font-semibold tracking-[0.14em] text-[#081C64] uppercase">
            {t.contact.kicker}
          </p>
          <h1
            className="mt-3 font-sans font-extrabold tracking-tight text-[#081C64]"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
          >
            {t.contact.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {t.contact.intro}
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <Reveal className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <dl className="divide-y divide-[#D8E0ED] border-y border-[#D8E0ED]">
            {/* Direct Email */}
            <div className="grid grid-cols-1 items-baseline gap-3 py-7 sm:grid-cols-12 sm:gap-8">
              <dt className="font-mono text-xs font-semibold tracking-[0.14em] text-[#081C64] uppercase sm:col-span-4">
                {t.contact.emailLabel}
              </dt>
              <dd className="sm:col-span-8">
                <a
                  href={`mailto:${INITIATIVE_RECORD.email}`}
                  className="font-sans text-xl font-bold text-[#081C64] underline decoration-[#081C64]/35 underline-offset-4 transition-colors hover:text-[#003399] sm:text-2xl"
                >
                  {INITIATIVE_RECORD.email}
                </a>
              </dd>
            </div>

            {/* Jurisdiction & Base */}
            <div className="grid grid-cols-1 items-baseline gap-3 py-7 sm:grid-cols-12 sm:gap-8">
              <dt className="font-mono text-xs font-semibold tracking-[0.14em] text-[#081C64] uppercase sm:col-span-4">
                {t.contact.headquartersLabel}
              </dt>
              <dd className="font-sans text-lg font-medium text-[#081C64] sm:col-span-8">
                {t.contact.headquartersValue}
              </dd>
            </div>

            {/* Public Collective */}
            <div className="grid grid-cols-1 items-baseline gap-3 py-7 sm:grid-cols-12 sm:gap-8">
              <dt className="font-mono text-xs font-semibold tracking-[0.14em] text-[#081C64] uppercase sm:col-span-4">
                {t.contact.collectiveLabel}
              </dt>
              <dd className="sm:col-span-8">
                <a
                  href={INITIATIVE_RECORD.openCollectiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-lg font-semibold text-[#081C64] underline decoration-[#D8E0ED] underline-offset-4 transition-colors hover:text-[#003399]"
                >
                  Open Collective · sarkisian-for-eu ↗
                </a>
              </dd>
            </div>

            {/* Official Instagram */}
            <div className="grid grid-cols-1 items-baseline gap-3 py-7 sm:grid-cols-12 sm:gap-8">
              <dt className="font-mono text-xs font-semibold tracking-[0.14em] text-[#081C64] uppercase sm:col-span-4">
                {t.contact.instagramLabel}
              </dt>
              <dd className="sm:col-span-8">
                <a
                  href={INITIATIVE_RECORD.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-lg font-semibold text-[#081C64] underline decoration-[#D8E0ED] underline-offset-4 transition-colors hover:text-[#003399]"
                >
                  Instagram · {INITIATIVE_RECORD.instagramHandle} ↗
                </a>
              </dd>
            </div>

            {/* Verified Channels */}
            <div className="grid grid-cols-1 items-baseline gap-3 py-7 sm:grid-cols-12 sm:gap-8">
              <dt className="font-mono text-xs font-semibold tracking-[0.14em] text-[#081C64] uppercase sm:col-span-4">
                {t.contact.channelsLabel}
              </dt>
              <dd className="flex flex-wrap items-center gap-3 sm:col-span-8">
                <a
                  href={hrefFor('founder')}
                  onClick={(e) => navigateToPage(e, 'founder')}
                  className="whitespace-nowrap border border-[#D8E0ED] bg-[#F4F7FC] px-3.5 py-2 font-mono text-xs font-medium text-[#081C64] transition-all duration-150 hover:border-[#081C64] active:scale-[0.97]"
                >
                  {t.contact.founderProfileLabel}
                </a>
                <a
                  href={FOUNDER_IDENTITY.linkedin}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="whitespace-nowrap border border-[#D8E0ED] bg-white px-3.5 py-2 font-mono text-xs font-medium text-[#081C64] transition-all duration-150 hover:border-[#081C64] active:scale-[0.97]"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={FOUNDER_IDENTITY.orcid}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="whitespace-nowrap border border-[#D8E0ED] bg-white px-3.5 py-2 font-mono text-xs font-medium text-[#081C64] transition-all duration-150 hover:border-[#081C64] active:scale-[0.97]"
                >
                  ORCID ↗
                </a>
                <a
                  href={FOUNDER_IDENTITY.wikidata}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="whitespace-nowrap border border-[#D8E0ED] bg-white px-3.5 py-2 font-mono text-xs font-medium text-[#081C64] transition-all duration-150 hover:border-[#081C64] active:scale-[0.97]"
                >
                  Wikidata · Q141447666 ↗
                </a>
              </dd>
            </div>
          </dl>

          <p className="mt-8 text-sm leading-relaxed text-slate-600">
            {t.contact.note}
          </p>
        </Reveal>
      </section>
    </div>
  );
}

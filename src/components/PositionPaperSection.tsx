import { Reveal } from './Reveal';
import { useLanguage } from '../i18n/LanguageContext';

export function PositionPaperSection() {
  const { t } = useLanguage();
  const paper = t.positionPaper;

  return (
    <section
      id="position-paper"
      className="border-b border-[#D8E0ED] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <article className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Clean Dual-Tone Rule + December 2026 Heading (No Clunky Square PNG) */}
          <Reveal className="space-y-5 lg:col-span-5">
            <div className="flex items-center" aria-hidden="true">
              <span className="h-[3px] w-14 bg-[#081C64]" />
              <span className="h-[3px] w-7 bg-[#F5DF66]" />
            </div>

            <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#081C64] uppercase">
              {paper.kicker} · {paper.year}
            </p>

            <h2 className="font-sans text-2xl font-bold leading-snug tracking-tight text-[#081C64] [text-wrap:balance] sm:text-3xl">
              {paper.title}
            </h2>

            <p className="pt-1 font-sans text-sm font-semibold text-slate-600">
              {paper.authorLine}
            </p>
          </Reveal>

          {/* Right Column: Serene Unboxed Memorandum Narrative + Hairline Commitments */}
          <Reveal delayMs={70} className="space-y-7 lg:col-span-7">
            <div className="max-w-prose space-y-5 text-[16px] leading-[1.75] text-slate-700">
              <p>{paper.summaryParagraph}</p>
              <p className="font-medium text-[#081C64]">
                {paper.researchParagraph}
              </p>
              <p>{paper.closingParagraph}</p>
            </div>

            <div className="border-t border-[#D8E0ED] pt-7">
              <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#081C64] uppercase">
                {paper.pillarIntro}
              </p>
              <ul className="mt-4 divide-y divide-[#D8E0ED] border-b border-[#D8E0ED]">
                {paper.pillarBullets.map((item, idx) => (
                  <li
                    key={item.lead}
                    className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-4"
                  >
                    <span className="font-mono text-xs font-semibold text-[#081C64] tabular-nums sm:col-span-1">
                      0{idx + 1}
                    </span>
                    <div className="sm:col-span-11">
                      <p className="font-sans text-sm font-bold text-[#081C64]">
                        {item.lead}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {item.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </article>
      </div>
    </section>
  );
}

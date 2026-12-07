import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { INITIATIVE_RECORD } from '../data/content';
import { useLanguage } from '../i18n/LanguageContext';
import type { PageKey } from '../i18n/routing';

export function Layout({ children }: { children: React.ReactNode }) {
  const { page, t, hrefFor, navigateToPage } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: Array<{
    key: string;
    targetPage: PageKey;
    hash?: string;
    label: string;
    isCurrent: boolean;
  }> = [
    {
      key: 'mission',
      targetPage: 'home',
      hash: '#mission',
      label: t.nav.mission,
      isCurrent: false,
    },
    {
      key: 'architecture',
      targetPage: 'home',
      hash: '#architecture',
      label: t.nav.architecture,
      isCurrent: false,
    },
    {
      key: 'position-paper',
      targetPage: 'home',
      hash: '#position-paper',
      label: t.nav.positionPaper,
      isCurrent: false,
    },
    {
      key: 'founder',
      targetPage: 'founder',
      label: t.nav.founder,
      isCurrent: page === 'founder',
    },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetPage: PageKey,
    hash?: string
  ) => {
    setMobileMenuOpen(false);
    navigateToPage(e, targetPage, hash);
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-white text-slate-900">
      {/* Refined 3-Zone European Institutional Top Bar (No Visible Language Toggle) */}
      <header className="sticky top-0 z-50 w-full border-t-[3px] border-t-[#081C64] border-b border-[#D8E0ED]/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
          {/* Zone 1: Circular Medallion EU Crest + Single-Line Brand Title */}
          <a
            href={hrefFor('home')}
            onClick={(e) => handleNavClick(e, 'home')}
            className="group flex min-w-0 shrink-0 items-center gap-3 whitespace-nowrap transition-transform duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#081C64]"
          >
            <img
              src={t.media.logoSrc}
              alt={t.media.logoAlt}
              title={t.media.logoAlt}
              width={36}
              height={36}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-8 w-8 shrink-0 rounded-full object-cover ring-1 ring-[#081C64]/20 transition-transform duration-200 group-hover:scale-105 sm:h-9 sm:w-9"
            />
            <span className="font-sans text-[13px] font-bold tracking-tight text-[#081C64] sm:text-[15px]">
              {t.brandName}
            </span>
          </a>

          {/* Zone 2: Primary Navigation (4 Single-Line Links) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 md:flex lg:gap-8"
          >
            {navLinks.map((item) => (
              <a
                key={item.key}
                href={
                  item.hash
                    ? `${hrefFor(item.targetPage)}${item.hash}`
                    : hrefFor(item.targetPage)
                }
                onClick={(e) => handleNavClick(e, item.targetPage, item.hash)}
                aria-current={item.isCurrent ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1.5 font-sans text-[13px] font-semibold tracking-[0.01em] transition-colors duration-150 after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:origin-left after:transition-transform after:duration-200 after:ease-out ${
                  item.isCurrent
                    ? 'text-[#081C64] after:scale-x-100 after:bg-[#081C64]'
                    : 'text-slate-600 after:scale-x-0 after:bg-[#F5DF66] hover:text-[#081C64] hover:after:scale-x-100'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={hrefFor('contact')}
              onClick={(e) => handleNavClick(e, 'contact')}
              aria-current={page === 'contact' ? 'page' : undefined}
              className={`hidden whitespace-nowrap px-4 py-2 font-sans text-xs font-bold transition-all duration-150 active:scale-[0.98] md:inline-flex ${
                page === 'contact'
                  ? 'bg-[#F5DF66] text-[#081B5E]'
                  : 'bg-[#081C64] text-white hover:bg-[#051449]'
              }`}
            >
              {t.nav.contact}
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? t.nav.menuClose : t.nav.menuOpen}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xs border border-[#D8E0ED] text-[#081C64] transition-transform duration-150 active:scale-[0.95] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="animate-page-enter border-t border-[#D8E0ED] bg-[#F4F7FC] px-4 py-3 md:hidden"
          >
            {[
              ...navLinks,
              {
                key: 'contact',
                targetPage: 'contact' as PageKey,
                label: t.nav.contact,
                isCurrent: page === 'contact',
              },
            ].map((item) => (
              <a
                key={item.key}
                href={
                  item.hash
                    ? `${hrefFor(item.targetPage)}${item.hash}`
                    : hrefFor(item.targetPage)
                }
                onClick={(e) => handleNavClick(e, item.targetPage, item.hash)}
                aria-current={item.isCurrent ? 'page' : undefined}
                className={`block border-b border-[#D8E0ED] py-2.5 font-sans text-sm font-semibold last:border-b-0 ${
                  item.isCurrent ? 'text-[#081C64]' : 'text-slate-700'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* European Institutional Footer */}
      <footer className="border-t-[3px] border-t-[#F5DF66] bg-[#061854] text-slate-300">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
            <div className="space-y-1.5">
              <div className="flex items-center gap-3">
                <img
                  src={t.media.logoSrc}
                  alt={t.media.logoAlt}
                  title={t.media.logoAlt}
                  width={28}
                  height={28}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-7 w-7 shrink-0 rounded-full object-cover ring-1 ring-[#F5DF66]/35"
                />
                <p className="text-sm font-medium text-white">{t.footer.copyright}</p>
              </div>
              <p className="pl-10 text-xs text-slate-300">
                {t.footer.supportedByPrefix} {t.footer.supportedByEntity} ·{' '}
                <a
                  href={t.footer.companionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[#F5DF66] underline decoration-[#F5DF66]/40 underline-offset-2 transition-colors hover:text-white"
                >
                  {t.footer.companionDomain}
                </a>
              </p>
            </div>

            <nav
              aria-label="Footer"
              className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium"
            >
              <a
                href={hrefFor('founder')}
                onClick={(e) => handleNavClick(e, 'founder')}
                className="whitespace-nowrap text-white transition-colors hover:text-[#F5DF66]"
              >
                {t.footer.founderLabel}
              </a>
              <span aria-hidden="true" className="text-white/25">
                |
              </span>
              <a
                href={hrefFor('contact')}
                onClick={(e) => handleNavClick(e, 'contact')}
                className="whitespace-nowrap text-white transition-colors hover:text-[#F5DF66]"
              >
                {t.footer.contactLabel}
              </a>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <a
                href={INITIATIVE_RECORD.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap font-mono text-white transition-colors hover:text-[#F5DF66]"
              >
                Instagram {t.footer.instagramLabel}
              </a>
              <span aria-hidden="true" className="hidden text-white/25 sm:inline">
                ·
              </span>
              <a
                href={`mailto:${INITIATIVE_RECORD.email}`}
                className="whitespace-nowrap font-mono text-[#F5DF66] transition-colors hover:text-white"
              >
                {INITIATIVE_RECORD.email}
              </a>
            </nav>
          </div>

          {/* Standard Independent Legal Notice */}
          <p className="mt-5 max-w-4xl text-xs leading-relaxed text-slate-400">
            {t.footer.legalNotice}
          </p>
        </div>
      </footer>
    </div>
  );
}

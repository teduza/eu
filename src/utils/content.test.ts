import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { CONTENT, FOUNDER_IDENTITY, INITIATIVE_RECORD } from '../data/content';
import {
  buildHref,
  detectLanguageFromLocation,
  detectPageFromLocation,
  getPageTitle,
} from '../i18n/routing';
import { getNextLanguage, normalizeLanguage } from './validation';

const ROOT_DIR = path.resolve(import.meta.dirname, '../..');

test('CONTENT exposes complete EN and RU dictionaries with matching structure and Founder data', () => {
  assert.equal(CONTENT.en.bottlenecks.cards.length, 3);
  assert.equal(CONTENT.ru.bottlenecks.cards.length, 3);

  assert.equal(CONTENT.en.architecture.pillars.length, 3);
  assert.equal(CONTENT.ru.architecture.pillars.length, 3);

  assert.equal(CONTENT.en.positionPaper.pillarBullets.length, 3);
  assert.equal(CONTENT.ru.positionPaper.pillarBullets.length, 3);

  assert.equal(CONTENT.en.founder.trackRecordItems.length, 3);
  assert.equal(CONTENT.ru.founder.trackRecordItems.length, 3);

  assert.equal(CONTENT.en.entities.items.length, 2);
  assert.equal(CONTENT.ru.entities.items.length, 2);
  assert.equal(CONTENT.en.entities.items[0].name, 'M.A.R.S. COMPANION LLC');
  assert.equal(CONTENT.en.entities.items[0].blackEmblem, true);
  assert.equal(CONTENT.en.entities.items[1].name, 'Sarkisian Inc.');
  assert.equal(CONTENT.en.entities.items[1].blackEmblem, false);

  assert.equal(FOUNDER_IDENTITY.birthDateIso, '2008-05-14');
  assert.equal(CONTENT.en.founder.birthDateValue, 'May 14, 2008');
  assert.equal(CONTENT.ru.founder.birthDateValue, '14 мая 2008 г.');

  assert.equal(INITIATIVE_RECORD.foundingDateIso, '2026-12-07');
  assert.match(CONTENT.en.hero.badge, /December 7, 2026/);
  assert.match(CONTENT.ru.hero.badge, /7 декабря 2026/);
  assert.match(CONTENT.en.leadership.statement, /December 7, 2026/);
  assert.match(CONTENT.ru.leadership.statement, /7 декабря 2026/);
  assert.match(CONTENT.en.founder.missionBody, /December 7, 2026/);
  assert.match(CONTENT.ru.founder.missionBody, /7 декабря 2026/);
  assert.equal(INITIATIVE_RECORD.email, 'contact@teduza.com');
  assert.equal(
    INITIATIVE_RECORD.openCollectiveUrl,
    'https://opencollective.com/sarkisian-for-eu'
  );
  assert.equal(
    INITIATIVE_RECORD.instagramUrl,
    'https://www.instagram.com/sarkisian.eu/'
  );
  assert.equal(INITIATIVE_RECORD.instagramHandle, '@sarkisian.eu');
  assert.equal(CONTENT.en.founder.initiativeBaseLabel, 'Initiative Base');
  assert.equal(CONTENT.en.founder.birthDateLabel, 'Date of Birth');
  assert.equal(CONTENT.ru.founder.initiativeBaseLabel, 'Штаб-квартира инициативы');
  assert.equal(CONTENT.ru.founder.birthDateLabel, 'Дата рождения');
  assert.equal(
    CONTENT.en.hero.secondaryCtaUrl,
    'https://opencollective.com/sarkisian-for-eu'
  );
  assert.equal(CONTENT.en.footer.companionUrl, 'https://company.teduza.com');
  assert.equal(CONTENT.en.footer.companionDomain, 'company.teduza.com');
  assert.equal(CONTENT.en.footer.instagramLabel, '@sarkisian.eu');
  assert.equal(CONTENT.ru.footer.contactLabel, 'Контакты');
  assert.equal(CONTENT.en.nav.positionPaper, 'Policy Brief');
  assert.equal(CONTENT.ru.nav.positionPaper, 'Меморандум');
  assert.equal(CONTENT.en.positionPaper.year, 'December 2026');
  assert.equal(CONTENT.ru.positionPaper.year, 'Декабрь 2026');
  assert.match(CONTENT.en.footer.legalNotice, /^Legal Notice:/);
  assert.match(CONTENT.ru.footer.legalNotice, /^Правовое уведомление:/);
});

test('Research sections credit M.A.R.S. COMPANION LLC and omit field/cadet phrasing', () => {
  assert.match(CONTENT.en.positionPaper.researchParagraph, /M\.A\.R\.S\. COMPANION LLC/);
  assert.match(CONTENT.ru.positionPaper.researchParagraph, /M\.A\.R\.S\. COMPANION LLC/);
  assert.match(CONTENT.en.leadership.statement, /M\.A\.R\.S\. COMPANION LLC/);
  assert.match(CONTENT.ru.leadership.statement, /M\.A\.R\.S\. COMPANION LLC/);

  const homeResearchText = JSON.stringify({
    enPaper: CONTENT.en.positionPaper,
    ruPaper: CONTENT.ru.positionPaper,
    enLead: CONTENT.en.leadership,
    ruLead: CONTENT.ru.leadership,
  }).toLowerCase();

  assert.equal(homeResearchText.includes('sarkisian inc'), false);
  assert.equal(homeResearchText.includes('cadet'), false);
  assert.equal(homeResearchText.includes('кадет'), false);
  assert.equal(homeResearchText.includes('полевые условия'), false);
});

test('Multi-directory routing resolves root EN and /ru/ directory paths accurately', () => {
  assert.equal(detectLanguageFromLocation('/'), 'en');
  assert.equal(detectLanguageFromLocation('/founder/'), 'en');
  assert.equal(detectLanguageFromLocation('/contact/'), 'en');
  assert.equal(detectLanguageFromLocation('/ru/'), 'ru');
  assert.equal(detectLanguageFromLocation('/ru'), 'ru');
  assert.equal(detectLanguageFromLocation('/ru/founder/'), 'ru');
  assert.equal(detectLanguageFromLocation('/ru/contact/'), 'ru');

  assert.equal(detectPageFromLocation('/'), 'home');
  assert.equal(detectPageFromLocation('/ru/'), 'home');
  assert.equal(detectPageFromLocation('/founder/'), 'founder');
  assert.equal(detectPageFromLocation('/ru/founder/'), 'founder');
  assert.equal(detectPageFromLocation('/contact/'), 'contact');
  assert.equal(detectPageFromLocation('/ru/contact/'), 'contact');

  assert.equal(buildHref('home', 'en'), '/');
  assert.equal(buildHref('home', 'ru'), '/ru/');
  assert.equal(buildHref('founder', 'en'), '/founder/');
  assert.equal(buildHref('founder', 'ru'), '/ru/founder/');
  assert.equal(buildHref('contact', 'en'), '/contact/');
  assert.equal(buildHref('contact', 'ru'), '/ru/contact/');

  assert.match(getPageTitle('founder', 'en'), /Aleksandr Sarkisian/);
  assert.match(getPageTitle('founder', 'ru'), /Саркисян Александр Давидович/);
});

test('CONTENT contains no moderation, fiscal sponsorship, or platform-submission phrasing', () => {
  const serialized = JSON.stringify(CONTENT).toLowerCase();
  const forbiddenTerms = [
    'fiscal sponsor',
    'fiscal host',
    'moderation',
    'модерац',
    'фискальн',
    'подготовлено для',
    'prepared for',
    'pending approval',
  ];

  for (const term of forbiddenTerms) {
    assert.equal(
      serialized.includes(term),
      false,
      `Forbidden term found in CONTENT: ${term}`
    );
  }
});

test('Language helpers normalize and toggle cleanly between en and ru', () => {
  assert.equal(normalizeLanguage(undefined), 'en');
  assert.equal(normalizeLanguage('fr'), 'en');
  assert.equal(normalizeLanguage('ru'), 'ru');
  assert.equal(getNextLanguage('en'), 'ru');
  assert.equal(getNextLanguage('ru'), 'en');
});

test('Image Sitemap, Instagram links, JSON-LD ImageObjects, hidden EN/RU toggle, and GitHub cleanliness are valid', () => {
  const sitemapXml = fs.readFileSync(path.join(ROOT_DIR, 'public/sitemap.xml'), 'utf8');
  const robotsTxt = fs.readFileSync(path.join(ROOT_DIR, 'public/robots.txt'), 'utf8');

  const expectedCanonicalUrls = [
    'https://sarkisian.eu.cc/',
    'https://sarkisian.eu.cc/founder/',
    'https://sarkisian.eu.cc/contact/',
    'https://sarkisian.eu.cc/ru/',
    'https://sarkisian.eu.cc/ru/founder/',
    'https://sarkisian.eu.cc/ru/contact/',
  ];

  for (const url of expectedCanonicalUrls) {
    assert.equal(sitemapXml.includes(`<loc>${url}</loc>`), true, `Missing in sitemap: ${url}`);
  }

  assert.equal(
    sitemapXml.includes('xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'),
    true
  );

  const expectedIndexedImages = [
    'https://sarkisian.eu.cc/sarkisian-eu-logo.png',
    'https://sarkisian.eu.cc/aleksandr-sarkisian.jpg',
    'https://sarkisian.eu.cc/partners/mars-companion-logo.png',
    'https://sarkisian.eu.cc/partners/sarkisian-inc-logo.png',
    'https://sarkisian.eu.cc/ru/sarkisian-eu-logo.png',
    'https://sarkisian.eu.cc/ru/sarkisian-aleksandr-davidovich.jpg',
  ];

  for (const imgUrl of expectedIndexedImages) {
    assert.equal(
      sitemapXml.includes(`<image:loc>${imgUrl}</image:loc>`),
      true,
      `Missing image in sitemap: ${imgUrl}`
    );
  }

  assert.match(robotsTxt, /Sitemap:\s*https:\/\/sarkisian\.eu\.cc\/sitemap\.xml/);

  const htmlPaths = [
    'index.html',
    'founder/index.html',
    'contact/index.html',
    'ru/index.html',
    'ru/founder/index.html',
    'ru/contact/index.html',
  ];

  for (const relPath of htmlPaths) {
    const html = fs.readFileSync(path.join(ROOT_DIR, relPath), 'utf8');
    assert.equal(html.includes('favicon.svg'), false, `Deleted SVG favicon referenced in ${relPath}`);
    assert.equal(html.includes('favicon.ico'), true, `Missing favicon.ico in ${relPath}`);
    assert.equal(html.includes('favicon-32x32.png'), true, `Missing 32x32 PNG favicon in ${relPath}`);
    assert.equal(html.includes('sarkisian-eu-logo.png'), true, `Missing PNG crest reference in ${relPath}`);
    assert.equal(html.includes('application/ld+json'), true, `Missing JSON-LD in ${relPath}`);
    assert.equal(html.includes('ImageObject'), true, `Missing ImageObject schema in ${relPath}`);
    assert.equal(html.includes('primaryImageOfPage'), true, `Missing primaryImageOfPage in ${relPath}`);
    assert.equal(
      html.includes('https://www.instagram.com/sarkisian.eu/'),
      true,
      `Missing Instagram URL in ${relPath}`
    );
    assert.equal(
      html.includes('"foundingDate": "2026-12-07"'),
      true,
      `Missing foundingDate 2026-12-07 in ${relPath}`
    );
  }
  assert.equal(fs.existsSync(path.join(ROOT_DIR, 'public/favicon.ico')), true);
  assert.equal(fs.existsSync(path.join(ROOT_DIR, 'public/favicon-32x32.png')), true);

  for (const founderHtmlPath of ['founder/index.html', 'ru/founder/index.html']) {
    const founderHtml = fs.readFileSync(path.join(ROOT_DIR, founderHtmlPath), 'utf8');
    assert.equal(founderHtml.includes('https://aleksandrsarkisian.space/'), true);
    assert.equal(founderHtml.includes('https://company.teduza.com/'), true);
  }

  const founderPageTsx = fs.readFileSync(
    path.join(ROOT_DIR, 'src/pages/FounderPage.tsx'),
    'utf8'
  );
  assert.equal(founderPageTsx.includes('aleksandrsarkisian.space'), false);
  assert.equal(founderPageTsx.includes('entityHome'), false);
  assert.equal(founderPageTsx.includes('marsCompanion'), false);
  assert.equal(founderPageTsx.includes('teduza'), false);

  const layoutTsx = fs.readFileSync(
    path.join(ROOT_DIR, 'src/components/Layout.tsx'),
    'utf8'
  );
  assert.equal(layoutTsx.includes('switchLanguageReload'), false);
  assert.equal(layoutTsx.includes('Language selector'), false);
  assert.equal(layoutTsx.includes('Выбор языка'), false);

  assert.equal(fs.existsSync(path.join(ROOT_DIR, 'README.md')), false);
});

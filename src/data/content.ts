import type { Language } from '../i18n/routing';
export type { Language };

export const FOUNDER_IDENTITY = {
  birthDateIso: '2008-05-14',
  entityHome: 'https://aleksandrsarkisian.space/',
  linkedin: 'https://www.linkedin.com/in/aleksandr-sarkisian/',
  wikidata: 'https://www.wikidata.org/wiki/Q141447666',
  orcid: 'https://orcid.org/0009-0007-6747-2634',
  kgEn: 'https://www.google.com/search?kgmid=/g/11zyrqjbq9&hl=en',
  kgRu: 'https://www.google.com/search?kgmid=/g/11zyrqjbq9&hl=ru',
  marsCompanion: 'https://company.teduza.com/',
} as const;

export const INITIATIVE_RECORD = {
  foundingDateIso: '2026-12-07',
  email: 'contact@teduza.com',
  openCollectiveUrl: 'https://opencollective.com/sarkisian-for-eu',
  instagramUrl: 'https://www.instagram.com/sarkisian.eu/',
  instagramHandle: '@sarkisian.eu',
  companionUrl: 'https://company.teduza.com',
  companionDomain: 'company.teduza.com',
  locationEn: 'Brussels, Belgium',
  locationRu: 'Брюссель, Бельгия',
} as const;

export interface NumberedItem {
  index: string;
  title: string;
  description: string;
}

export interface PaperBulletPoint {
  lead: string;
  body: string;
}

export interface TrackRecordItem {
  title: string;
  body: string;
}

export interface LocalizedContent {
  brandName: string;
  domain: string;
  nav: {
    mission: string;
    architecture: string;
    positionPaper: string;
    founder: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    badge: string;
    outlineKicker: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    secondaryCtaUrl: string;
    highlights: Array<{ value: string; label: string }>;
  };
  bottlenecks: {
    kicker: string;
    title: string;
    lead: string;
    cards: NumberedItem[];
  };
  architecture: {
    kicker: string;
    title: string;
    lead: string;
    pillars: NumberedItem[];
  };
  positionPaper: {
    kicker: string;
    year: string;
    title: string;
    authorLine: string;
    summaryParagraph: string;
    researchParagraph: string;
    pillarIntro: string;
    pillarBullets: PaperBulletPoint[];
    closingParagraph: string;
  };
  leadership: {
    kicker: string;
    title: string;
    statement: string;
    founderLinkLabel: string;
  };
  entities: {
    kicker: string;
    title: string;
    summary: string;
    items: Array<{
      name: string;
      jurisdiction: string;
      domainLabel: string;
      url: string;
      logoSrc: string;
      logoAlt: string;
      blackEmblem: boolean;
    }>;
  };
  founder: {
    kicker: string;
    name: string;
    role: string;
    initiativeBaseLabel: string;
    initiativeBaseValue: string;
    birthDateLabel: string;
    birthDateValue: string;
    lead: string;
    trackRecordTitle: string;
    trackRecordItems: TrackRecordItem[];
    missionTitle: string;
    missionBody: string;
    profilesLabel: string;
    backToOverviewLabel: string;
  };
  contact: {
    kicker: string;
    title: string;
    intro: string;
    emailLabel: string;
    headquartersLabel: string;
    headquartersValue: string;
    collectiveLabel: string;
    instagramLabel: string;
    channelsLabel: string;
    founderProfileLabel: string;
    note: string;
  };
  footer: {
    copyright: string;
    legalNotice: string;
    supportedByPrefix: string;
    supportedByEntity: string;
    companionDomain: string;
    companionUrl: string;
    founderLabel: string;
    contactLabel: string;
    instagramLabel: string;
  };
  media: {
    logoSrc: string;
    logoAlt: string;
    founderPhotoSrc: string;
    founderPhotoAlt: string;
  };
}

export const CONTENT: Record<Language, LocalizedContent> = {
  en: {
    brandName: 'Sarkisian for EU Initiative',
    domain: 'sarkisian.eu.cc',
    nav: {
      mission: 'Mission',
      architecture: 'Architecture',
      positionPaper: 'Policy Brief',
      founder: 'Founder',
      contact: 'Contact',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    hero: {
      badge: 'Independent European R&D Initiative · Brussels · Founded December 7, 2026',
      outlineKicker: 'Sovereign Edge AI',
      title: 'Sarkisian for EU Initiative',
      subtitle:
        'Solving Europe’s AI Sovereignty Bottleneck through Offline-First, Cryptographically Protected Edge Intelligence.',
      primaryCta: 'Read Policy Brief',
      secondaryCta: 'Open Collective',
      secondaryCtaUrl: 'https://opencollective.com/sarkisian-for-eu',
      highlights: [
        { value: 'Offline-First', label: 'Zero External Cloud Reliance' },
        { value: '26 Patents', label: 'UK IPO Filings · M.A.R.S. COMPANION LLC' },
        { value: 'Security by Design', label: 'Hardware-Protected Inference' },
      ],
    },
    bottlenecks: {
      kicker: 'Strategic Assessment',
      title: 'Architectural Bottlenecks',
      lead: 'Structural vulnerabilities across European energy, logistics, manufacturing, and emergency response that regulation alone cannot solve.',
      cards: [
        {
          index: '01',
          title: 'Connectivity Fragility',
          description:
            'When networks degrade, jam, or go down entirely, cloud-dependent AI becomes useless at the exact moment critical infrastructure needs it most.',
        },
        {
          index: '02',
          title: 'Data Exposure & Compliance Friction',
          description:
            'Streaming sensitive operational telemetry to centralized non-European servers creates continuous GDPR and EU AI Act risks.',
        },
        {
          index: '03',
          title: 'Compute Bottlenecks',
          description:
            'Waiting years for hyperscale GPU clusters slows down immediate AI deployment on existing European industrial hardware.',
        },
      ],
    },
    architecture: {
      kicker: 'Sovereign Edge AI',
      title: 'Sovereign Edge AI Architecture',
      lead: 'Replacing centralized cloud dependency with deterministic, hardware-protected intelligence running directly on European industrial hardware.',
      pillars: [
        {
          index: '01',
          title: 'True Zero-Connectivity Autonomy',
          description:
            'Running lightweight, deterministic AI models directly on low-power edge devices and microcontrollers, completely independent of external servers.',
        },
        {
          index: '02',
          title: 'Cryptographic Model & Data Protection',
          description:
            'Ensuring model weights and local inference remain encrypted and tamper-proof on the hardware itself (Security & Privacy by Design).',
        },
        {
          index: '03',
          title: 'Resilient Peer-to-Peer Coordination',
          description:
            'Enabling autonomous nodes across energy, logistics, and emergency response systems to coordinate locally without a central point of failure.',
        },
      ],
    },
    positionPaper: {
      kicker: 'Executive Memorandum · Brussels',
      year: 'December 2026',
      title:
        'Solving Europe’s AI Sovereignty Bottleneck: Offline-First & Cryptographically Protected Infrastructure',
      authorLine: 'Aleksandr Sarkisian',
      summaryParagraph:
        'While Europe leads globally on AI governance through the EU AI Act, most critical systems—across energy, logistics, manufacturing, and emergency response—remain structurally reliant on non-European clouds and uninterrupted connectivity. Regulation alone cannot eliminate connectivity fragility, cross-border telemetry exposure, or multi-year hyperscale compute delays.',
      researchParagraph:
        'Through our R&D work at M.A.R.S. COMPANION LLC—backed by 26 patent applications filed with the UK Intellectual Property Office (UK IPO)—we focus on replacing cloud dependency with Sovereign Edge AI:',
      pillarIntro: 'Core Architectural Commitments',
      pillarBullets: [
        {
          lead: 'Zero-Connectivity Autonomy',
          body: 'Deterministic inference executed locally on low-power edge devices and microcontrollers without external server reliance.',
        },
        {
          lead: 'Hardware Cryptographic Protection',
          body: 'Model weights and operational telemetry remain encrypted and tamper-proof on-device (Security & Privacy by Design).',
        },
        {
          lead: 'Resilient P2P Coordination',
          body: 'Autonomous industrial and emergency nodes coordinate locally with no single central point of failure.',
        },
      ],
      closingParagraph:
        'Europe does not merely need larger centralized models; it needs resilient, autonomous intelligence that safeguards critical infrastructure under any conditions. We invite European industrial engineers, R&D teams, and infrastructure operators to collaborate.',
    },
    leadership: {
      kicker: 'Initiative Leadership',
      title: 'Aleksandr Sarkisian',
      statement:
        'Founded on December 7, 2026 by Aleksandr Sarkisian, systems architect and founder of M.A.R.S. COMPANION LLC (Armenia), backed by 26 patent applications filed with the UK Intellectual Property Office (UK IPO). Sarkisian for EU Initiative bridges deep-tech edge engineering with European critical infrastructure resilience.',
      founderLinkLabel: 'View Founder Profile',
    },
    entities: {
      kicker: 'Engineering Ecosystem',
      title: 'Affiliated Structures',
      summary:
        'Independent R&D and systems engineering entities advancing resilient edge intelligence and software architectures.',
      items: [
        {
          name: 'M.A.R.S. COMPANION LLC',
          jurisdiction: 'Kapan, Armenia',
          domainLabel: 'company.teduza.com',
          url: 'https://company.teduza.com',
          logoSrc: '/partners/mars-companion-logo.png',
          logoAlt: 'M.A.R.S. COMPANION LLC emblem',
          blackEmblem: true,
        },
        {
          name: 'Sarkisian Inc.',
          jurisdiction: 'Iowa, United States',
          domainLabel: 'sarkisian-inc.us',
          url: 'https://sarkisian-inc.us',
          logoSrc: '/partners/sarkisian-inc-logo.png',
          logoAlt: 'Sarkisian Inc. engraved emblem',
          blackEmblem: false,
        },
      ],
    },
    founder: {
      kicker: 'Founder & Principal Systems Architect',
      name: 'Aleksandr Sarkisian',
      role: 'Founder & Principal Systems Architect — Sarkisian for EU Initiative',
      initiativeBaseLabel: 'Initiative Base',
      initiativeBaseValue: 'Brussels, Belgium · European Union · Founded December 7, 2026',
      birthDateLabel: 'Date of Birth',
      birthDateValue: 'May 14, 2008',
      lead: 'Aleksandr Sarkisian is a systems architect, deep-tech entrepreneur, and researcher specializing in Offline-First Edge AI, deterministic computing architectures, and hardware-level cryptographic protection.',
      trackRecordTitle: 'Engineering & R&D Track Record',
      trackRecordItems: [
        {
          title: 'Intellectual Property Portfolio',
          body: 'Sole inventor behind 26 patent applications filed with the UK Intellectual Property Office (UK IPO) in 2026, covering computational resource orchestration, microkernel real-time operating systems, cryptographic neural network protection, and autonomous peer-to-peer networks.',
        },
        {
          title: 'M.A.R.S. COMPANION LLC (Armenia)',
          body: 'Founder and Director of the Kapan-based engineering company developing sovereign, offline-capable AI ecosystems designed to operate entirely locally without external cloud dependencies.',
        },
        {
          title: 'Sarkisian Inc. (United States)',
          body: 'Founder of the Iowa-registered technology corporation focused on advanced software architecture, systems engineering, and resilient AI frameworks.',
        },
      ],
      missionTitle: 'Mission in Europe',
      missionBody:
        'Guided by the core engineering principle that critical infrastructure cannot rely on fragile cloud connectivity, Aleksandr founded the Sarkisian for EU Initiative on December 7, 2026. Through this platform, he collaborates with European engineers, industrial teams, and R&D institutions to advance sovereign, privacy-by-design edge intelligence across Europe.',
      profilesLabel: 'Official Profiles & Academic Registry',
      backToOverviewLabel: 'Back to Overview',
    },
    contact: {
      kicker: 'Direct Correspondence',
      title: 'Institutional Contact',
      intro:
        'Direct communication for European industrial engineers, R&D consortia, and critical infrastructure operators regarding technical collaboration.',
      emailLabel: 'Official Email',
      headquartersLabel: 'Jurisdiction & Base',
      headquartersValue: 'Brussels, Belgium · European Union',
      collectiveLabel: 'Public Collective',
      instagramLabel: 'Official Instagram',
      channelsLabel: 'Verified Profiles',
      founderProfileLabel: 'Founder Dossier',
      note: 'All technical, engineering, and institutional inquiries are received directly at contact@teduza.com.',
    },
    footer: {
      copyright: '© 2026 Sarkisian for EU Initiative • Brussels, Belgium',
      legalNotice:
        'Legal Notice: Sarkisian for EU Initiative is an independent, private research and technology initiative. It is not affiliated with, endorsed by, or acting on behalf of the European Union, the European Commission, or any official EU institution or government agency.',
      supportedByPrefix: 'Supported by',
      supportedByEntity: 'M.A.R.S. COMPANION LLC',
      companionDomain: 'company.teduza.com',
      companionUrl: 'https://company.teduza.com',
      founderLabel: 'Founder',
      contactLabel: 'Contact',
      instagramLabel: '@sarkisian.eu',
    },
    media: {
      logoSrc: '/sarkisian-eu-logo.png',
      logoAlt: 'Sarkisian for EU Initiative Official Crest',
      founderPhotoSrc: '/aleksandr-sarkisian.jpg',
      founderPhotoAlt: 'Aleksandr Sarkisian — Founder & Principal Systems Architect',
    },
  },
  ru: {
    brandName: 'Sarkisian for EU Initiative',
    domain: 'sarkisian.eu.cc',
    nav: {
      mission: 'Миссия',
      architecture: 'Архитектура',
      positionPaper: 'Меморандум',
      founder: 'Основатель',
      contact: 'Контакты',
      menuOpen: 'Открыть меню',
      menuClose: 'Закрыть меню',
    },
    hero: {
      badge: 'Независимая европейская R&D-инициатива · Брюссель · Основана 7 декабря 2026 г.',
      outlineKicker: 'Суверенный Edge AI',
      title: 'Sarkisian for EU Initiative',
      subtitle:
        'Решение проблемы цифрового суверенитета ИИ в Европе через автономный периферийный ИИ (Offline-First) и аппаратную криптозащиту.',
      primaryCta: 'Читать меморандум',
      secondaryCta: 'Open Collective',
      secondaryCtaUrl: 'https://opencollective.com/sarkisian-for-eu',
      highlights: [
        { value: 'Offline-First', label: 'Без зависимости от облака' },
        { value: '26 патентов', label: 'Заявки UK IPO · M.A.R.S. COMPANION LLC' },
        { value: 'Security by Design', label: 'Аппаратная защита вычислений' },
      ],
    },
    bottlenecks: {
      kicker: 'Стратегический анализ',
      title: 'Архитектурные вызовы',
      lead: 'Структурные уязвимости в энергетике, логистике, промышленности и службах реагирования, которые невозможно закрыть одним лишь регулированием.',
      cards: [
        {
          index: '01',
          title: 'Хрупкость связи',
          description:
            'Когда сеть деградирует, подавляется или пропадает полностью, облачный ИИ становится бесполезным именно в критический момент.',
        },
        {
          index: '02',
          title: 'Уязвимость данных и комплаенс',
          description:
            'Передача чувствительной телеметрии на внешние серверы создаёт постоянные риски безопасности и нагрузку по GDPR и AI Act.',
        },
        {
          index: '03',
          title: 'Дефицит вычислений',
          description:
            'Ожидание строительства гипермасштабных GPU-кластеров годами тормозит внедрение ИИ на существующем промышленном оборудовании.',
        },
      ],
    },
    architecture: {
      kicker: 'Суверенный Edge AI',
      title: 'Архитектура суверенного Edge AI',
      lead: 'Замена облачной зависимости на детерминированный, криптографически защищённый интеллект, работающий непосредственно на промышленном оборудовании Европы.',
      pillars: [
        {
          index: '01',
          title: 'Полная автономность (Zero-Connectivity)',
          description:
            'Запуск лёгких детерминированных ИИ-моделей напрямую на маломощных устройствах и микроконтроллерах без привязки к внешним серверам.',
        },
        {
          index: '02',
          title: 'Криптографическая защита моделей и данных',
          description:
            'Шифрование весов нейросетей и защита локальных вычислений от взлома на уровне «железа» (Security by Design).',
        },
        {
          index: '03',
          title: 'Отказоустойчивая P2P-координация',
          description:
            'Локальное взаимодействие автономных узлов в энергетике, логистике и службах реагирования без центральной точки отказа.',
        },
      ],
    },
    positionPaper: {
      kicker: 'Программный меморандум · Брюссель',
      year: 'Декабрь 2026',
      title:
        'Решение проблемы цифрового суверенитета ИИ в Европе: автономность (Offline-First) и аппаратная криптозащита',
      authorLine: 'Саркисян Александр Давидович',
      summaryParagraph:
        'Несмотря на передовое европейское регулирование (EU AI Act), большинство критически важных систем в энергетике, логистике, промышленности и службах реагирования остаются зависимыми от внешних облачных платформ и стабильной связи. Одно лишь регулирование не устраняет хрупкость каналов связи, риски утечки телеметрии и многолетнее ожидание гипермасштабных GPU-кластеров.',
      researchParagraph:
        'В рамках исследований M.A.R.S. COMPANION LLC — подкреплённых 26 патентными заявками в Ведомстве интеллектуальной собственности Великобритании (UK IPO) — мы развиваем архитектуру суверенного периферийного ИИ (Sovereign Edge AI):',
      pillarIntro: 'Ключевые инженерные принципы',
      pillarBullets: [
        {
          lead: 'Полная автономность (Zero-Connectivity)',
          body: 'Детерминированный инференс непосредственно на маломощных устройствах и микроконтроллерах без обращения к внешним серверам.',
        },
        {
          lead: 'Криптографическая защита на уровне «железа»',
          body: 'Веса моделей и рабочие данные остаются зашифрованными и защищёнными от несанкционированного доступа на самом устройстве (Security & Privacy by Design).',
        },
        {
          lead: 'Отказоустойчивая P2P-координация',
          body: 'Автономные узлы обмениваются данными и согласуют действия локально без единой центральной точки отказа.',
        },
      ],
      closingParagraph:
        'Европе необходимы не просто более крупные централизованные модели, а отказоустойчивый автономный интеллект, защищающий критическую инфраструктуру в любых условиях. Инициатива открыта к совместной работе с европейскими инженерами, R&D-командами и промышленными операторами.',
    },
    leadership: {
      kicker: 'Руководство инициативы',
      title: 'Саркисян Александр Давидович',
      statement:
        'Инициатива основана 7 декабря 2026 года Александром Саркисяном — системным архитектором, учредителем M.A.R.S. COMPANION LLC (Армения), автором 26 патентных заявок в Ведомстве интеллектуальной собственности Великобритании (UK IPO). Проект объединяет глубокие инженерные разработки в сфере автономного ИИ с задачами устойчивости критической инфраструктуры Европы.',
      founderLinkLabel: 'Страница основателя',
    },
    entities: {
      kicker: 'Инженерная экосистема',
      title: 'Аффилированные структуры',
      summary:
        'Независимые исследовательские и технологические компании, развивающие суверенные системы Edge AI и отказоустойчивое ПО.',
      items: [
        {
          name: 'M.A.R.S. COMPANION LLC',
          jurisdiction: 'г. Капан, Армения',
          domainLabel: 'company.teduza.com',
          url: 'https://company.teduza.com',
          logoSrc: '/partners/mars-companion-logo.png',
          logoAlt: 'Эмблема M.A.R.S. COMPANION LLC',
          blackEmblem: true,
        },
        {
          name: 'Sarkisian Inc.',
          jurisdiction: 'Айова, США',
          domainLabel: 'sarkisian-inc.us',
          url: 'https://sarkisian-inc.us',
          logoSrc: '/partners/sarkisian-inc-logo.png',
          logoAlt: 'Гравюрная эмблема Sarkisian Inc.',
          blackEmblem: false,
        },
      ],
    },
    founder: {
      kicker: 'Основатель и главный системный архитектор',
      name: 'Саркисян Александр Давидович',
      role: 'Основатель и главный системный архитектор — Sarkisian for EU Initiative',
      initiativeBaseLabel: 'Штаб-квартира инициативы',
      initiativeBaseValue: 'Брюссель, Бельгия · Европейский союз · Основана 7 декабря 2026 г.',
      birthDateLabel: 'Дата рождения',
      birthDateValue: '14 мая 2008 г.',
      lead: 'Александр Саркисян — системный архитектор, технологический предприниматель и исследователь в области автономного периферийного ИИ (Offline-First Edge AI), детерминированных вычислительных архитектур и аппаратной криптозащиты.',
      trackRecordTitle: 'Инженерный опыт и проекты',
      trackRecordItems: [
        {
          title: 'Портфель интеллектуальной собственности',
          body: 'Единственный автор 26 патентных заявок, зарегистрированных в Ведомстве интеллектуальной собственности Великобритании (UK IPO) в 2026 году в сферах оркестрации вычислительных ресурсов, микроядерных ОС реального времени, криптографической защиты нейросетей и автономных P2P-сетей.',
        },
        {
          title: 'M.A.R.S. COMPANION LLC (Армения)',
          body: 'Основатель и директор инженерной компании (г. Капан), разрабатывающей суверенную программную экосистему автономного ИИ, работающего полностью локально без облачных серверов.',
        },
        {
          title: 'Sarkisian Inc. (США)',
          body: 'Основатель технологической корпорации (штат Айова), сфокусированной на программной архитектуре, системном инжиниринге и отказоустойчивых ИИ-решениях.',
        },
      ],
      missionTitle: 'Миссия в Европе',
      missionBody:
        'Руководствуясь главным инженерным принципом — критическая инфраструктура не должна зависеть от уязвимых облачных соединений, — Александр основал Sarkisian for EU Initiative 7 декабря 2026 года. В рамках инициативы он объединяет усилия с европейскими инженерами, промышленными командами и исследовательскими центрами для развития суверенного и защищённого ИИ в Европе.',
      profilesLabel: 'Официальные профили и научные реестры',
      backToOverviewLabel: 'На главную',
    },
    contact: {
      kicker: 'Прямая корреспонденция',
      title: 'Контакты инициативы',
      intro:
        'Прямая связь для европейских промышленных инженеров, R&D-команд и операторов критической инфраструктуры по вопросам сотрудничества и технической экспертизы.',
      emailLabel: 'Электронная почта',
      headquartersLabel: 'Базирование',
      headquartersValue: 'Брюссель, Бельгия · Европейский союз',
      collectiveLabel: 'Публичный коллектив',
      instagramLabel: 'Официальный Instagram',
      channelsLabel: 'Верифицированные профили',
      founderProfileLabel: 'Профиль основателя',
      note: 'Вся официальная переписка и технические запросы принимаются напрямую по адресу contact@teduza.com.',
    },
    footer: {
      copyright: '© 2026 Sarkisian for EU Initiative • Брюссель, Бельгия',
      legalNotice:
        'Правовое уведомление: Sarkisian for EU Initiative является независимой частной исследовательской и технологической инициативой. Инициатива не аффилирована с Европейским союзом, Европейской комиссией или какими-либо официальными органами и учреждениями ЕС и не выступает от их имени.',
      supportedByPrefix: 'Создано при поддержке',
      supportedByEntity: 'M.A.R.S. COMPANION LLC',
      companionDomain: 'company.teduza.com',
      companionUrl: 'https://company.teduza.com',
      founderLabel: 'Основатель',
      contactLabel: 'Контакты',
      instagramLabel: '@sarkisian.eu',
    },
    media: {
      logoSrc: '/ru/sarkisian-eu-logo.png',
      logoAlt: 'Официальный герб Sarkisian for EU Initiative',
      founderPhotoSrc: '/ru/sarkisian-aleksandr-davidovich.jpg',
      founderPhotoAlt: 'Саркисян Александр Давидович — основатель и главный системный архитектор',
    },
  },
};

export type Locale = 'fr' | 'en' | 'ar';

export interface Dict {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    about: string;
    projects: string;
    lifestyle: string;
    heritage: string;
    news: string;
    contact: string;
    phoneLabel: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    kicker: string;
    titleLines: [string, string, string];
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scroll: string;
    finder: {
      cityLabel: string;
      cityAll: string;
      typeLabel: string;
      typeAll: string;
      typeVillas: string;
      typeApartments: string;
      typeOffices: string;
      projectLabel: string;
      projectAll: string;
      submit: string;
    };
  };
  manifesto: {
    eyebrow: string;
    since: string;
    text: string;
    highlightWords: string[];
    sub: string;
  };
  figures: {
    eyebrow: string;
    title: string;
    items: Array<{
      prefix?: string;
      value: string;
      suffix?: string;
      label: string;
      note: string;
    }>;
  };
  projects: {
    eyebrow: string;
    title: string;
    sub: string;
    discoverCta: string;
    startingFrom: string;
    items: {
      'chrifia-hills': {
        city: string;
        location: string;
        badge: string;
        price: string;
        typologies: string[];
        description: string;
        cta: string;
      };
      'chrifia-square': {
        city: string;
        location: string;
        badge: string;
        price: string;
        typologies: string[];
        description: string;
        cta: string;
      };
      'yacoub': {
        city: string;
        location: string;
        badge: string;
        price: string;
        typologies: string[];
        description: string;
        ctaLiving: string;
        ctaBusiness: string;
      };
    };
  };
  ecosystems: {
    eyebrow: string;
    title: string;
    sub: string;
    tabs: Array<{
      num: string;
      title: string;
      short: string;
      tag: string;
      heading: string;
      body: string;
      cta: string;
      projectKey: 'chrifia-hills' | 'chrifia-square' | 'yacoub-living' | 'yacoub-business';
    }>;
  };
  simulator: {
    eyebrow: string;
    title: string;
    sub: string;
    presetsLabel: string;
    presets: Array<{
      name: string;
      subtitle: string;
      price: number;
      projectKey: 'chrifia-hills' | 'chrifia-square' | 'yacoub-living' | 'yacoub-business';
    }>;
    priceLabel: string;
    downLabel: string;
    yearsLabel: string;
    yearsUnit: string;
    rateLabel: string;
    monthlyLabel: string;
    monthlyUnit: string;
    disclaimer: string;
    loanAmountLabel: string;
    downAmountLabel: string;
    interestTotalLabel: string;
    capitalLabel: string;
    interestLabel: string;
    ctaPrefix: string;
  };
  heritage: {
    eyebrow: string;
    title: string;
    sub: string;
    milestones: Array<{
      year: string;
      phase: string;
      projects: string;
    }>;
  };
  values: {
    eyebrow: string;
    title: string;
    sub: string;
    items: Array<{
      num: string;
      title: string;
      desc: string;
    }>;
  };
  president: {
    eyebrow: string;
    quote: string;
    name: string;
    role: string;
  };
  news: {
    eyebrow: string;
    title: string;
    sub: string;
    readMore: string;
    close: string;
    highlightsLabel: string;
    articles: Array<{
      tag: string;
      date: string;
      readTime: string;
      title: string;
      excerpt: string;
      highlights: string[];
      paragraphs: string[];
      ctaLabel?: string;
      projectKey?: 'chrifia-hills' | 'chrifia-square' | 'yacoub-living' | 'yacoub-business';
    }>;
  };
  contact: {
    eyebrow: string;
    title: string;
    sub: string;
    chooserTitle: string;
    cards: Array<{
      name: string;
      city: string;
      offer: string;
      projectKey: 'chrifia-hills' | 'chrifia-square' | 'yacoub-living' | 'yacoub-business';
    }>;
    addressLabel: string;
    addressValue: string;
    directionsCta: string;
    phoneLabel: string;
    hours: string;
    whatsappLabel: string;
    whatsappCta: string;
    emailLabel: string;
  };
  footer: {
    tagline: string;
    navTitle: string;
    projectsTitle: string;
    contactTitle: string;
    rights: string;
    backToTop: string;
  };
}

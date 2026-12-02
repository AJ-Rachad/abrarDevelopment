export type ProjectKey = 'chrifia-hills' | 'chrifia-square' | 'yacoub-living' | 'yacoub-business';

export const PROJECT_URLS: Record<ProjectKey, string> = {
  'chrifia-hills': 'https://www.chrifia-hills.com/',
  'chrifia-square': 'https://www.chrifiasquare.com/',
  'yacoub-living': 'https://www.yacoubliving.com/',
  'yacoub-business': 'https://www.yacoubbusiness.com/',
};

export const PROJECT_LOGOS: Record<ProjectKey | 'yacoub-bl', string> = {
  'chrifia-hills': 'logos/chrifia-hills.svg',
  'chrifia-square': 'logos/chrifia-square.svg',
  'yacoub-bl': 'logos/yacoub-bl.svg',
  'yacoub-living': 'logos/yacoub-living.svg',
  'yacoub-business': 'logos/yacoub-business.svg',
};

export const COMPANY_INFO = {
  name: 'Abrar Development',
  phoneDisplay: '+212 (0) 5 22 78 76 61',
  phoneHref: 'tel:+212522787661',
  whatsappHref: 'https://wa.me/212770701701',
  email: 'contact@abrardevelopment.com',
  mapsHref: 'https://www.google.com/maps/search/?api=1&query=Lotissement+la+Colline+Lot+11+Sidi+Maarouf+Casablanca+Maroc',
  socials: {
    linkedin: 'https://www.linkedin.com/company/abrar-development/posts/?feedView=all',
    instagram: 'https://www.instagram.com/abrar_development/',
    facebook: 'https://www.facebook.com/abrardevelopment',
  },
};

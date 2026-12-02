const TRACK_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'fbclid',
  'gclid',
  'ttclid',
];

const STORAGE_KEY = 'abrar_corporate_attribution';

function captureIncomingParams(): Record<string, string> {
  let saved: Record<string, string> = {};
  try {
    saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    saved = {};
  }

  const current = new URLSearchParams(window.location.search);
  let updated = false;
  for (const key of TRACK_KEYS) {
    const val = current.get(key);
    if (val) {
      saved[key] = val;
      updated = true;
    }
  }

  if (updated) {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // ignore storage errors
    }
  }
  return saved;
}

export function decorateOutboundUrl(rawHref: string, placement: string): string {
  const saved = captureIncomingParams();
  const out = new URL(rawHref);

  for (const key of TRACK_KEYS) {
    if (saved[key] && !out.searchParams.has(key)) {
      out.searchParams.set(key, saved[key]);
    }
  }

  if (!out.searchParams.has('utm_source')) {
    out.searchParams.set('utm_source', 'abrardevelopment');
    out.searchParams.set('utm_medium', 'referral');
    out.searchParams.set('utm_content', placement);
  }

  return out.toString();
}

export function initOutboundLinks() {
  const saved = captureIncomingParams();

  // Preserve query params on language switch links
  document.querySelectorAll<HTMLAnchorElement>('[data-lang-link]').forEach((a) => {
    if (Object.keys(saved).length > 0) {
      const url = new URL(a.href, window.location.origin);
      for (const [k, v] of Object.entries(saved)) {
        url.searchParams.set(k, v);
      }
      a.href = url.pathname + url.search + window.location.hash;
    }
  });

  // Decorate project outbound CTAs
  document.querySelectorAll<HTMLAnchorElement>('[data-project-outbound]').forEach((a) => {
    const placement = a.dataset.placement || 'cta';
    a.href = decorateOutboundUrl(a.href, placement);

    if (!a.dataset.boundClick) {
      a.dataset.boundClick = '1';
      a.addEventListener('click', () => {
        const w = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
        w.dataLayer = w.dataLayer || [];
        w.dataLayer.push({
          event: 'project_outbound_click',
          project: a.dataset.projectOutbound,
          placement,
          locale: a.dataset.locale || 'fr',
        });
      });
    }
  });
}

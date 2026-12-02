import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { decorateOutboundUrl } from './outbound';

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;
let heroInterval: number | null = null;

function cleanup() {
  if (activeLenis) {
    activeLenis.destroy();
    activeLenis = null;
  }
  if (heroInterval) {
    window.clearInterval(heroInterval);
    heroInterval = null;
  }
  ScrollTrigger.getAll().forEach((st) => st.kill());
}

function initPreloader(reduceMotion: boolean) {
  const preloader = document.getElementById('abrar-preloader');
  if (!preloader) return;

  const alreadySeen = sessionStorage.getItem('abrar_preloader_seen') === '1';
  if (reduceMotion || alreadySeen) {
    preloader.remove();
    return;
  }

  sessionStorage.setItem('abrar_preloader_seen', '1');
  const percentEl = document.getElementById('preloader-percent');
  const paths = preloader.querySelectorAll<SVGElement>('.logo-path, [data-logo-wordmark] path');
  const counter = { val: 0 };

  if (paths.length) {
    gsap.fromTo(
      paths,
      { opacity: 0, y: 6 },
      { opacity: 1, y: 0, duration: 0.45, stagger: 0.025, ease: 'power2.out' }
    );
  }

  gsap.to(counter, {
    val: 100,
    duration: 1.15,
    ease: 'power2.out',
    onUpdate: () => {
      if (percentEl) percentEl.textContent = String(Math.round(counter.val)).padStart(2, '0');
    },
    onComplete: () => {
      gsap.to(preloader, {
        opacity: 0,
        duration: 0.55,
        ease: 'power2.inOut',
        onComplete: () => preloader.remove(),
      });
    },
  });
}

function initHeaderAndMobileMenu() {
  const header = document.getElementById('site-header');
  const activeLangPill = document.querySelector<HTMLElement>('[data-lang-active="true"]');
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const closeBtn = document.getElementById('mobile-menu-close');
  const drawer = document.getElementById('mobile-drawer');

  const updateHeader = () => {
    if (!header) return;
    const scrolled = window.scrollY > 80;
    if (scrolled) {
      header.classList.remove('bg-midnight/30', 'text-white', 'border-white/10');
      header.classList.add('bg-white/95', 'text-navy', 'border-navy/10', 'shadow-sm');
      if (activeLangPill) {
        activeLangPill.classList.remove('bg-white', 'text-navy');
        activeLangPill.classList.add('bg-navy', 'text-white');
      }
    } else {
      header.classList.add('bg-midnight/30', 'text-white', 'border-white/10');
      header.classList.remove('bg-white/95', 'text-navy', 'border-navy/10', 'shadow-sm');
      if (activeLangPill) {
        activeLangPill.classList.add('bg-white', 'text-navy');
        activeLangPill.classList.remove('bg-navy', 'text-white');
      }
    }
  };

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => {
      drawer.classList.remove('hidden');
      drawer.classList.add('flex');
      toggleBtn.setAttribute('aria-expanded', 'true');
      drawer.setAttribute('aria-hidden', 'false');
    });
  }

  const closeDrawer = () => {
    if (!drawer || !toggleBtn) return;
    drawer.classList.add('hidden');
    drawer.classList.remove('flex');
    toggleBtn.setAttribute('aria-expanded', 'false');
    drawer.setAttribute('aria-hidden', 'true');
  };

  closeBtn?.addEventListener('click', closeDrawer);
  drawer?.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });
}

function initHeroSliderAndFinder(reduceMotion: boolean) {
  const slides = document.querySelectorAll<HTMLElement>('[data-hero-slide]');
  const tabs = document.querySelectorAll<HTMLElement>('[data-hero-tab]');
  let current = 0;

  const setSlide = (nextIdx: number) => {
    current = (nextIdx + slides.length) % slides.length;
    slides.forEach((s, i) => {
      s.classList.toggle('opacity-100', i === current);
      s.classList.toggle('opacity-0', i !== current);
    });
    tabs.forEach((t, i) => {
      const bar = t.querySelector<HTMLElement>('.hero-tab-bar');
      if (bar) {
        bar.classList.toggle('w-full', i === current);
        bar.classList.toggle('w-0', i !== current);
      }
    });
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      setSlide(i);
      if (heroInterval) {
        window.clearInterval(heroInterval);
        heroInterval = window.setInterval(() => setSlide(current + 1), 6500);
      }
    });
  });

  if (!reduceMotion && slides.length > 1) {
    heroInterval = window.setInterval(() => setSlide(current + 1), 6500);
  }

  // Hero Property Finder Bar
  const form = document.getElementById('hero-finder-form') as HTMLFormElement | null;
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const city = (document.getElementById('finder-city') as HTMLSelectElement)?.value;
      const type = (document.getElementById('finder-type') as HTMLSelectElement)?.value;
      const proj = (document.getElementById('finder-project') as HTMLSelectElement)?.value;
      const urls = JSON.parse(form.dataset.urls || '{}') as Record<string, string>;

      if (proj && proj !== 'all' && urls[proj]) {
        window.open(decorateOutboundUrl(urls[proj], 'hero_finder'), '_blank', 'noopener,noreferrer');
        return;
      }

      if (city === 'casablanca' && type === 'offices') {
        window.open(decorateOutboundUrl(urls['yacoub-business'], 'hero_finder'), '_blank', 'noopener,noreferrer');
        return;
      }
      if (city === 'casablanca' && type === 'apartments') {
        window.open(decorateOutboundUrl(urls['yacoub-living'], 'hero_finder'), '_blank', 'noopener,noreferrer');
        return;
      }
      if (city === 'casablanca') {
        document.getElementById('project-yacoub')?.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      if (type === 'villas') {
        document.getElementById('project-chrifia-hills')?.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      if (type === 'apartments') {
        document.getElementById('project-chrifia-square')?.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      document.getElementById('projets')?.scrollIntoView({ behavior: 'smooth' });
    });
  }
}

function initEcosystemsAndSimulator() {
  // Ecosystems tab switcher
  const ecoTabs = document.querySelectorAll<HTMLElement>('[data-eco-tab]');
  const ecoImgs = document.querySelectorAll<HTMLElement>('[data-eco-img]');
  const ecoCopies = document.querySelectorAll<HTMLElement>('[data-eco-copy]');

  ecoTabs.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      ecoTabs.forEach((t, i) => {
        const active = i === idx;
        t.classList.toggle('bg-white', active);
        t.classList.toggle('text-navy', active);
        t.classList.toggle('border-white/30', active);
        t.classList.toggle('shadow-xl', active);
        t.classList.toggle('bg-navy-elevated/60', !active);
        t.classList.toggle('text-white', !active);
        t.classList.toggle('border-white/10', !active);
      });
      ecoImgs.forEach((img, i) => {
        img.classList.toggle('opacity-100', i === idx);
        img.classList.toggle('opacity-0', i !== idx);
        img.classList.toggle('pointer-events-none', i !== idx);
      });
      ecoCopies.forEach((c, i) => {
        c.classList.toggle('opacity-100', i === idx);
        c.classList.toggle('opacity-0', i !== idx);
        c.classList.toggle('pointer-events-none', i !== idx);
      });
    });
  });

  // MAD Mortgage Simulator
  const simRoot = document.getElementById('mad-simulator');
  if (!simRoot) return;

  const urls = JSON.parse(simRoot.dataset.urls || '{}') as Record<string, string>;
  const yearsUnit = simRoot.dataset.yearsUnit || 'ans';
  const ctaPrefix = simRoot.dataset.ctaPrefix || 'Poursuivre sur';

  const priceInput = document.getElementById('sim-price') as HTMLInputElement;
  const downInput = document.getElementById('sim-down') as HTMLInputElement;
  const yearsInput = document.getElementById('sim-years') as HTMLInputElement;
  const rateInput = document.getElementById('sim-rate') as HTMLInputElement;
  const ctaLink = document.getElementById('sim-cta-link') as HTMLAnchorElement | null;
  const ctaText = document.getElementById('sim-cta-text');

  const fmt = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

  const recalc = () => {
    const price = Number(priceInput.value);
    const downPct = Number(downInput.value);
    const years = Number(yearsInput.value);
    const rate = Number(rateInput.value);

    const downAmt = price * (downPct / 100);
    const principal = price - downAmt;
    const r = rate / 100 / 12;
    const n = years * 12;

    const monthly = r === 0 ? principal / n : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPaid = monthly * n;
    const totalInterest = Math.max(0, totalPaid - principal);
    const capPct = totalPaid > 0 ? Math.round((principal / totalPaid) * 100) : 100;

    (document.getElementById('sim-price-display') as HTMLElement).textContent = `${fmt(price)} MAD`;
    (document.getElementById('sim-down-display') as HTMLElement).textContent = `${downPct}% (${fmt(downAmt)} MAD)`;
    (document.getElementById('sim-years-display') as HTMLElement).textContent = `${years} ${yearsUnit}`;
    (document.getElementById('sim-rate-display') as HTMLElement).textContent = `${rate.toFixed(2)} %`;

    (document.getElementById('sim-monthly') as HTMLElement).textContent = fmt(monthly);
    (document.getElementById('sim-loan-amount') as HTMLElement).textContent = `${fmt(principal)} MAD`;
    (document.getElementById('sim-down-amount') as HTMLElement).textContent = `${fmt(downAmt)} MAD`;
    (document.getElementById('sim-interest-total') as HTMLElement).textContent = `${fmt(totalInterest)} MAD`;

    (document.getElementById('sim-bar-capital') as HTMLElement).style.width = `${capPct}%`;
    (document.getElementById('sim-bar-interest') as HTMLElement).style.width = `${100 - capPct}%`;
  };

  [priceInput, downInput, yearsInput, rateInput].forEach((el) => el?.addEventListener('input', recalc));

  document.querySelectorAll<HTMLElement>('[data-sim-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      priceInput.value = btn.dataset.simPreset || '650000';
      document.querySelectorAll<HTMLElement>('[data-sim-preset]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('bg-white', active);
        b.classList.toggle('text-navy', active);
        b.classList.toggle('border-white', active);
        b.classList.toggle('bg-white/5', !active);
        b.classList.toggle('text-white', !active);
        b.classList.toggle('border-white/15', !active);
      });

      const key = btn.dataset.simProject || 'chrifia-square';
      const name = btn.dataset.simName || 'Chrifia Square';
      if (ctaLink && urls[key]) {
        ctaLink.href = decorateOutboundUrl(urls[key], 'simulator');
        ctaLink.dataset.projectOutbound = key;
      }
      if (ctaText) ctaText.textContent = `${ctaPrefix} ${name}`;
      recalc();
    });
  });

  recalc();
}

function initNewsModal() {
  const dialog = document.getElementById('article-dialog') as HTMLDialogElement | null;
  if (!dialog) return;

  const articles = JSON.parse(dialog.dataset.articles || '[]') as Array<{
    tag: string;
    date: string;
    readTime: string;
    title: string;
    highlights: string[];
    paragraphs: string[];
    ctaLabel?: string;
    projectKey?: string;
  }>;
  const urls = JSON.parse(dialog.dataset.urls || '{}') as Record<string, string>;
  const highlightsLabel = dialog.dataset.highlightsLabel || 'Points clés';
  const cardImgs = document.querySelectorAll<HTMLImageElement>('.news-card-img');

  document.querySelectorAll<HTMLElement>('[data-open-article]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.openArticle);
      const art = articles[idx];
      if (!art) return;

      const dialogImg = document.getElementById('article-dialog-img') as HTMLImageElement | null;
      const sourceImg = cardImgs[idx];
      if (dialogImg && sourceImg) {
        dialogImg.src = sourceImg.currentSrc || sourceImg.src;
        dialogImg.alt = art.title;
      }

      (document.getElementById('article-dialog-tag') as HTMLElement).textContent = art.tag;
      (document.getElementById('article-dialog-date') as HTMLElement).textContent = art.date;
      (document.getElementById('article-dialog-read') as HTMLElement).textContent = art.readTime;
      (document.getElementById('article-dialog-title') as HTMLElement).textContent = art.title;
      (document.getElementById('article-dialog-highlights-title') as HTMLElement).textContent = highlightsLabel;

      const hlList = document.getElementById('article-dialog-highlights-list') as HTMLElement;
      hlList.innerHTML = '';
      art.highlights?.forEach((h) => {
        const li = document.createElement('li');
        li.className = 'rounded-full border border-navy/10 bg-white px-3 py-1 text-xs font-medium text-navy';
        li.textContent = h;
        hlList.appendChild(li);
      });

      const body = document.getElementById('article-dialog-body') as HTMLElement;
      body.innerHTML = '';
      art.paragraphs.forEach((p) => {
        const el = document.createElement('p');
        el.textContent = p;
        body.appendChild(el);
      });

      const footer = document.getElementById('article-dialog-footer') as HTMLElement;
      const cta = document.getElementById('article-dialog-cta') as HTMLAnchorElement;
      const ctaLabelEl = document.getElementById('article-dialog-cta-label') as HTMLElement;
      if (art.projectKey && art.ctaLabel && urls[art.projectKey]) {
        cta.href = decorateOutboundUrl(urls[art.projectKey], 'news_modal');
        ctaLabelEl.textContent = art.ctaLabel;
        footer.classList.remove('hidden');
      } else {
        footer.classList.add('hidden');
      }

      dialog.showModal();
    });
  });

  document.getElementById('article-dialog-close')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
}

function initScrollAnimations() {
  const rtl = document.documentElement.dir === 'rtl';

  // Hero entrance
  gsap.from('.hero-line', {
    yPercent: 105,
    duration: 0.9,
    stagger: 0.12,
    ease: 'power3.out',
    delay: 0.15,
  });

  // Key Figures roll-up counters
  gsap.utils.toArray<HTMLElement>('.figure-counter').forEach((el) => {
    const target = Number(el.dataset.target || '0');
    if (!target) return;
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 1.4,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '#figures',
        start: 'top 80%',
        once: true,
      },
      onUpdate: () => {
        el.textContent = Math.round(obj.val)
          .toString()
          .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
      },
    });
  });

  // Manifesto word-by-word scroll illumination
  const words = gsap.utils.toArray<HTMLElement>('.manifesto-word');
  if (words.length) {
    gsap.fromTo(
      words,
      { opacity: 0.18 },
      {
        opacity: 1,
        stagger: 0.04,
        ease: 'none',
        scrollTrigger: {
          trigger: '#manifesto-text',
          start: 'top 80%',
          end: 'bottom 55%',
          scrub: true,
        },
      }
    );
  }

  // Project arch-mask expansion
  gsap.utils.toArray<HTMLElement>('.project-scene').forEach((scene) => {
    const media = scene.querySelector<HTMLElement>('.project-media');
    if (!media) return;
    gsap.fromTo(
      media,
      { '--arch': 0 },
      {
        '--arch': 1,
        ease: 'none',
        scrollTrigger: {
          trigger: scene,
          start: 'top 80%',
          end: 'center center',
          scrub: 0.6,
        },
      }
    );
  });

  // Horizontal Heritage Timeline on Desktop
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    const track = document.getElementById('heritage-track');
    const viewport = document.getElementById('heritage-viewport');
    if (!track || !viewport) return;

    const distance = track.scrollWidth - viewport.clientWidth;
    if (distance <= 0) return;

    gsap.to(track, {
      x: rtl ? distance : -distance,
      ease: 'none',
      scrollTrigger: {
        trigger: '#heritage',
        start: 'top 15%',
        end: () => `+=${distance}`,
        pin: true,
        scrub: 0.8,
        invalidateOnRefresh: true,
      },
    });
  });
}

function initCursor() {
  const cursor = document.getElementById('abrar-cursor');
  const label = document.getElementById('abrar-cursor-label');
  if (!cursor || !window.matchMedia('(pointer: fine)').matches) return;

  const move = (e: MouseEvent) => {
    cursor.style.transform = `translate3d(${e.clientX - 18}px, ${e.clientY - 18}px, 0)`;
  };
  window.addEventListener('mousemove', move, { passive: true });

  document.querySelectorAll<HTMLElement>('[data-cursor-label]').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      if (label) {
        label.textContent = el.dataset.cursorLabel || '';
        label.classList.remove('opacity-0');
      }
      cursor.style.width = '92px';
      cursor.style.height = '92px';
    });
    el.addEventListener('mouseleave', () => {
      if (label) label.classList.add('opacity-0');
      cursor.style.width = '36px';
      cursor.style.height = '36px';
    });
  });
}

export function initMotion() {
  cleanup();
  document.documentElement.classList.replace('no-js', 'js');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  initPreloader(reduceMotion);
  initHeaderAndMobileMenu();
  initHeroSliderAndFinder(reduceMotion);
  initEcosystemsAndSimulator();
  initNewsModal();

  if (reduceMotion) return;

  activeLenis = new Lenis({ lerp: 0.09 });
  activeLenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => activeLenis?.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  initScrollAnimations();
  initCursor();
}

document.addEventListener('astro:before-swap', cleanup);

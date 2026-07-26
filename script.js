/* =========================================================
   JagaNadi — script.js
   Vanilla JS interactivity. No build step required.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Icons ---------- */
  if (window.lucide) lucide.createIcons();

  /* ---------- AOS ---------- */
  if (window.AOS) {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
    });
  }

  /* ---------- Language switcher (ID / EN) ---------- */
  const LANG_STORAGE_KEY = 'jaganadi-lang';
  const supportedLangs = ['id', 'en'];

  const getStoredLang = () => {
    try {
      const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
      return supportedLangs.includes(stored) ? stored : null;
    } catch (e) {
      return null;
    }
  };

  const storeLang = (lang) => {
    try { window.localStorage.setItem(LANG_STORAGE_KEY, lang); } catch (e) { /* ignore */ }
  };

  const applyLanguage = (lang) => {
    if (!supportedLangs.includes(lang)) lang = 'id';

    document.documentElement.setAttribute('lang', lang);

    // Text content swap
    document.querySelectorAll('[data-id][data-en]').forEach((el) => {
      const value = lang === 'en' ? el.dataset.en : el.dataset.id;
      if (value !== undefined) el.innerHTML = value;
    });

    // Placeholder swap
    document.querySelectorAll('[data-placeholder-id][data-placeholder-en]').forEach((el) => {
      const value = lang === 'en' ? el.dataset.placeholderEn : el.dataset.placeholderId;
      if (value !== undefined) el.setAttribute('placeholder', value);
    });

    // Title-attribute tooltip swap
    document.querySelectorAll('[data-title-id][data-title-en]').forEach((el) => {
      const value = lang === 'en' ? el.dataset.titleEn : el.dataset.titleId;
      if (value !== undefined) el.setAttribute('title', value);
    });

    // aria-label swap
    document.querySelectorAll('[data-aria-id][data-aria-en]').forEach((el) => {
      const value = lang === 'en' ? el.dataset.ariaEn : el.dataset.ariaId;
      if (value !== undefined) el.setAttribute('aria-label', value);
    });

    // Meta tag content swap (title, description, og:*, twitter:*)
    document.querySelectorAll('title[data-id][data-en], meta[data-id][data-en]').forEach((el) => {
      const value = lang === 'en' ? el.dataset.en : el.dataset.id;
      if (value === undefined) return;
      if (el.tagName.toLowerCase() === 'title') {
        el.textContent = value;
      } else {
        el.setAttribute('content', value);
      }
    });

    // Showcase caption follows the active showcase tab
    const activeTab = document.querySelector('.showcase-tab.is-active');
    const caption = document.getElementById('showcaseCaption');
    if (activeTab && caption) {
      const captionValue = lang === 'en' ? activeTab.dataset.captionEn : activeTab.dataset.captionId;
      if (captionValue !== undefined) caption.innerHTML = captionValue;
    }

    // Toggle active state on both desktop & mobile pill switches
    document.querySelectorAll('.lang-toggle').forEach((toggle) => {
      toggle.querySelectorAll('[data-lang-opt]').forEach((opt) => {
        opt.classList.toggle('is-active', opt.dataset.langOpt === lang);
      });
    });

    storeLang(lang);
  };

  const initialLang = getStoredLang() || 'id';
  applyLanguage(initialLang);

  document.querySelectorAll('#langToggle, #langToggleMobile').forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'id';
      const next = current === 'id' ? 'en' : 'id';
      applyLanguage(next);
    });
  });

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Sticky navbar ---------- */
  const navbar = document.getElementById('navbar');
  const onScrollNav = () => {
    if (!navbar) return;
    navbar.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  onScrollNav();
  window.addEventListener('scroll', onScrollNav, { passive: true });

  /* ---------- Mobile menu ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const iconOpen = document.getElementById('menuIconOpen');
  const iconClose = document.getElementById('menuIconClose');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      const expanded = !mobileMenu.classList.contains('hidden');
      menuToggle.setAttribute('aria-expanded', String(expanded));
      iconOpen.classList.toggle('hidden', expanded);
      iconClose.classList.toggle('hidden', !expanded);
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuToggle.setAttribute('aria-expanded', 'false');
        iconOpen.classList.remove('hidden');
        iconClose.classList.add('hidden');
      });
    });
  }

  /* ---------- Counter animation ---------- */
  const counters = document.querySelectorAll('[data-counter]');
  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.target || '0');
    const duration = 1200;
    const start = performance.now();
    const startVal = 0;

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(startVal + (target - startVal) * eased);
      el.textContent = value;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if (counters.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach((c) => counterObserver.observe(c));
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach((item) => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!question || !answer) return;

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      document.querySelectorAll('.faq-item.is-open').forEach((openItem) => {
        if (openItem !== item) {
          openItem.classList.remove('is-open');
          openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        }
      });

      item.classList.toggle('is-open', !isOpen);
      question.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  /* ---------- Product showcase tabs ---------- */
  const showcaseImg = document.getElementById('showcaseImg');
  const showcaseCaption = document.getElementById('showcaseCaption');
  const showcaseTabs = document.querySelectorAll('.showcase-tab');

  showcaseTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const newSrc = tab.dataset.img;
      const currentLang = document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'id';
      const newCaption = currentLang === 'en' ? tab.dataset.captionEn : tab.dataset.captionId;
      if (!showcaseImg || !newSrc) return;

      showcaseImg.style.opacity = '0';
      setTimeout(() => {
        showcaseImg.setAttribute('src', newSrc);
        showcaseImg.style.opacity = '1';
      }, 150);

      if (showcaseCaption && newCaption) showcaseCaption.innerHTML = newCaption;

      showcaseTabs.forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
    });
  });
  if (showcaseImg) showcaseImg.style.transition = 'opacity 0.2s ease, transform 0.5s ease';

  /* ---------- Hero parallax (mouse-move) ---------- */
  const heroParallax = document.getElementById('heroParallax');
  if (heroParallax && window.matchMedia('(pointer: fine)').matches) {
    const depthEls = heroParallax.querySelectorAll('[data-depth]');
    heroParallax.addEventListener('mousemove', (e) => {
      const rect = heroParallax.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;

      depthEls.forEach((el) => {
        const depth = parseFloat(el.dataset.depth || '0');
        el.style.transform = `translate(${relX * depth}px, ${relY * depth}px)`;
      });
    });
    heroParallax.addEventListener('mouseleave', () => {
      depthEls.forEach((el) => { el.style.transform = 'translate(0,0)'; });
    });
  }

  /* ---------- Back to top ---------- */
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('is-visible', window.scrollY > 600);
    }, { passive: true });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Contact form -> WhatsApp redirect ---------- */
  const waForm = document.getElementById('waForm');
  if (waForm) {
    waForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const button = waForm.querySelector('button[type="submit"]');
      const currentLang = document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'id';

      // Ambil data dari input
      const name = document.getElementById('name').value;
      const org = document.getElementById('org').value;
      const email = document.getElementById('email').value;
      const message = document.getElementById('message').value;

      // Format pesan
      const waNumber = '6285715338556'; // Nomor Anda
      const text = currentLang === 'en'
        ? `Hello, I'm ${name} from ${org}.%0AEmail: ${email}%0A%0AMessage: ${message}`
        : `Halo, saya ${name} dari ${org}.%0AEmail: ${email}%0A%0APesan: ${message}`;

      // Redirect ke WhatsApp
      window.open(`https://wa.me/${waNumber}?text=${text}`, '_blank');

      if (button) {
        const original = button.innerHTML;
        button.innerHTML = currentLang === 'en'
          ? 'Message ready — opening WhatsApp…'
          : 'Pesan siap — membuka WhatsApp…';
        setTimeout(() => {
          button.innerHTML = original;
          if (window.lucide) lucide.createIcons();
        }, 2600);
      }
    });
  }

});
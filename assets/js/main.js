(function () {
  'use strict';

  /* ---------- Header shadow on scroll + measured header height ---------- */
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const setHeaderHeight = () =>
      document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px');
    setHeaderHeight();
    window.addEventListener('resize', setHeaderHeight, { passive: true });
    if ('ResizeObserver' in window) new ResizeObserver(setHeaderHeight).observe(header);
  }

  /* ---------- Floating WhatsApp appears after the hero ---------- */
  const waFloat = document.querySelector('.wa-float');
  const heroSection = document.querySelector('.hero');
  if (waFloat && heroSection) {
    if ('IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          waFloat.classList.toggle('is-visible', !entries[0].isIntersecting);
        },
        { threshold: 0.05 }
      );
      heroObserver.observe(heroSection);
    } else {
      waFloat.classList.add('is-visible');
    }
  }

  /* ---------- Mobile menu ---------- */
  const menuDialog = document.getElementById('mobile-menu');
  const menuToggle = document.querySelector('.menu-toggle');
  const menuClose = document.querySelector('.menu-close');

  if (menuDialog && menuToggle) {
    menuToggle.addEventListener('click', () => {
      menuDialog.showModal();
      menuToggle.setAttribute('aria-expanded', 'true');
    });
    menuDialog.addEventListener('close', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
    });
    if (menuClose) {
      menuClose.addEventListener('click', () => menuDialog.close());
    }
    menuDialog.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', () => menuDialog.close());
    });
  }

  /* ---------- Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxMeta = document.getElementById('lightbox-meta');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const buttons = Array.from(document.querySelectorAll('.gallery__btn'));

  if (lightbox && lightboxImg && buttons.length) {
    let visible = [];
    let index = 0;

    const getVisible = () =>
      buttons.filter((btn) => !btn.closest('.gallery__item').classList.contains('is-hidden'));

    const render = () => {
      const btn = visible[index];
      if (!btn) return;
      const thumb = btn.querySelector('img');
      const full = thumb ? thumb.dataset.full || thumb.src : '';
      lightboxImg.src = full;
      lightboxImg.alt = thumb ? thumb.alt : '';
      lightboxTitle.textContent = btn.dataset.title || '';
      lightboxMeta.textContent = btn.dataset.meta || '';
      const pad = (n) => String(n).padStart(2, '0');
      lightboxCounter.textContent = pad(index + 1) + ' / ' + pad(visible.length);
    };

    const open = (btn) => {
      visible = getVisible();
      index = Math.max(0, visible.indexOf(btn));
      render();
      lightbox.showModal();
    };

    const step = (dir) => {
      if (!visible.length) return;
      index = (index + dir + visible.length) % visible.length;
      render();
    };

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => open(btn));
    });

    const prevBtn = lightbox.querySelector('.lightbox__nav--prev');
    const nextBtn = lightbox.querySelector('.lightbox__nav--next');
    const closeBtn = lightbox.querySelector('.lightbox__close');

    if (prevBtn) prevBtn.addEventListener('click', () => step(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => step(1));
    if (closeBtn) closeBtn.addEventListener('click', () => lightbox.close());

    lightbox.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        step(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        step(1);
      }
    });
  }

  /* ---------- Portfolio filters ---------- */
  const filterButtons = Array.from(document.querySelectorAll('.filter'));
  const galleryItems = Array.from(document.querySelectorAll('.gallery__item'));

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === button;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      galleryItems.forEach((item) => {
        const hide = filter !== 'all' && item.dataset.category !== filter;
        item.classList.toggle('is-hidden', hide);
      });
    });
  });

  /* ---------- Experience links pre-select the occasion ---------- */
  const eventTypeSelect = document.getElementById('event-type');
  document.querySelectorAll('[data-interest]').forEach((link) => {
    link.addEventListener('click', () => {
      if (eventTypeSelect) eventTypeSelect.value = link.dataset.interest;
    });
  });

  /* ---------- Enquiry form (demo) ---------- */
  const form = document.getElementById('enquiry-form');
  const success = document.getElementById('form-success');
  const resetBtn = document.getElementById('form-reset');

  if (form && success) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      // shortcut: demo submit only — POST to Formspree / Web3Forms / CRM before launch
      form.hidden = true;
      success.hidden = false;
      success.focus();
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        success.hidden = true;
        form.hidden = false;
        const firstField = form.querySelector('#name');
        if (firstField) firstField.focus();
      });
    }
  }

  /* ---------- Scroll reveal ---------- */
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in-view'));
  }

  /* ---------- Light-dismiss fallback for browsers without closedby ---------- */
  if (window.HTMLDialogElement && !('closedBy' in HTMLDialogElement.prototype)) {
    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOnBackdrop = false;
      dialog.addEventListener('pointerdown', (event) => {
        pressedOnBackdrop = event.target === dialog;
      });
      dialog.addEventListener('pointerup', (event) => {
        if (pressedOnBackdrop && event.target === dialog) dialog.close();
      });
    });
  }
})();

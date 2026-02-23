(() => {
  const BREAKPOINT_MOBILE = 768;
  const DEFAULT_CONTACT_NUMBER = '9848065529';
  const DEFAULT_COUNTRY_CODE = '91';

  document.addEventListener('DOMContentLoaded', () => {
    setupMobileMenu();
    setupSlider();
    setupScrollAnimations();
    setupCourseDetails();
    setupContactChoices();
    setupContactForm();
  });

  function setupMobileMenu() {
    const header = document.querySelector('.site-header');
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');

    if (!header || !menuToggle || !mobileNav) {
      return;
    }

    const closeMenu = () => {
      if (!mobileNav.classList.contains('is-open')) {
        return;
      }
      mobileNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    };

    const toggleMenu = () => {
      const isOpen = mobileNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    };

    menuToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      toggleMenu();
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (event) => {
      if (!header.contains(event.target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > BREAKPOINT_MOBILE) {
        closeMenu();
      }
    });
  }

  function setupSlider() {
    const slider = document.querySelector('.slider');
    if (!slider) {
      return;
    }

    const slides = Array.from(slider.querySelectorAll('.slide'));
    const dots = Array.from(document.querySelectorAll('.slider-dot'));

    if (!slides.length) {
      return;
    }

    let activeIndex = slides.findIndex((slide) => slide.classList.contains('active'));
    if (activeIndex < 0) {
      activeIndex = 0;
    }

    let timerId = null;
    const intervalMs = 4200;

    const setActiveSlide = (index) => {
      const targetIndex = (index + slides.length) % slides.length;

      slides.forEach((slide, slideIndex) => {
        slide.classList.toggle('active', slideIndex === targetIndex);
      });

      dots.forEach((dot, dotIndex) => {
        const isActive = dotIndex === targetIndex;
        dot.classList.toggle('active', isActive);
        dot.setAttribute('aria-current', isActive ? 'true' : 'false');
      });

      activeIndex = targetIndex;
    };

    const stopAutoPlay = () => {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    };

    const startAutoPlay = () => {
      stopAutoPlay();
      if (slides.length <= 1) {
        return;
      }
      timerId = setInterval(() => {
        setActiveSlide(activeIndex + 1);
      }, intervalMs);
    };

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        setActiveSlide(index);
        startAutoPlay();
      });
    });

    slider.addEventListener('mouseenter', stopAutoPlay);
    slider.addEventListener('mouseleave', startAutoPlay);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopAutoPlay();
      } else {
        startAutoPlay();
      }
    });

    setActiveSlide(activeIndex);
    startAutoPlay();
  }

  function setupScrollAnimations() {
    const animatedItems = document.querySelectorAll('.fade-in');
    if (!animatedItems.length) {
      return;
    }

    if (!('IntersectionObserver' in window)) {
      animatedItems.forEach((item) => item.classList.add('visible'));
      return;
    }

    animatedItems.forEach((item, index) => {
      const delayMs = (index % 4) * 55;
      item.style.transitionDelay = `${delayMs}ms`;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -12% 0px'
      }
    );

    animatedItems.forEach((item) => observer.observe(item));
  }

  function setupCourseDetails() {
    const toggleButtons = Array.from(document.querySelectorAll('.details-toggle'));
    if (!toggleButtons.length) {
      return;
    }

    const panels = [];

    const setPanelState = (button, panel, expanded) => {
      const transitionEndHandler = () => {
        if (!panel.classList.contains('is-open')) {
          panel.hidden = true;
        }
      };

      if (expanded) {
        panel.hidden = false;
        panel.classList.add('is-open');
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      } else {
        panel.style.maxHeight = '0px';
        panel.classList.remove('is-open');
        panel.addEventListener('transitionend', transitionEndHandler, { once: true });
      }

      button.setAttribute('aria-expanded', String(expanded));
    };

    toggleButtons.forEach((button, index) => {
      const courseCard = button.closest('.course-large-card');
      const panel = courseCard ? courseCard.querySelector('.course-extra') : null;

      if (!panel) {
        return;
      }

      if (!panel.id) {
        panel.id = `course-extra-${index + 1}`;
      }

      button.setAttribute('aria-controls', panel.id);
      button.setAttribute('aria-expanded', 'false');

      panel.hidden = true;
      panel.style.maxHeight = '0px';
      panel.classList.remove('is-open');

      panels.push({ button, panel });

      button.addEventListener('click', () => {
        const nextState = !panel.classList.contains('is-open');
        setPanelState(button, panel, nextState);
      });
    });

    window.addEventListener('resize', () => {
      panels.forEach(({ panel }) => {
        if (panel.classList.contains('is-open')) {
          panel.style.maxHeight = `${panel.scrollHeight}px`;
        }
      });
    });
  }

  function setupContactChoices() {
    const modal = document.getElementById('contact-choice-modal');
    if (!modal) {
      return;
    }

    const dialog = modal.querySelector('.contact-modal-dialog');
    const whatsappLink = modal.querySelector('[data-contact-action="whatsapp"]');
    const callLink = modal.querySelector('[data-contact-action="call"]');
    const closeControls = Array.from(modal.querySelectorAll('[data-contact-modal-close]'));

    if (!dialog || !whatsappLink || !callLink || !closeControls.length) {
      return;
    }

    const allInteractive = Array.from(document.querySelectorAll('a, button'));
    const contactTriggers = allInteractive.filter((node) => {
      if (modal.contains(node) || node.hasAttribute('disabled')) {
        return false;
      }

      const href = (node.getAttribute('href') || '').trim().toLowerCase();
      const text = (node.textContent || '').trim().toLowerCase();

      return (
        node.hasAttribute('data-contact-choice') ||
        href.startsWith('tel:') ||
        href.includes('wa.me/') ||
        href.includes('api.whatsapp.com') ||
        text.includes('contact now')
      );
    });

    if (!contactTriggers.length) {
      return;
    }

    let lastFocusedNode = null;

    const normalizeNumber = (value) => {
      const digits = (value || '').replace(/[^\d]/g, '');

      if (!digits) {
        return `${DEFAULT_COUNTRY_CODE}${DEFAULT_CONTACT_NUMBER}`;
      }

      if (digits.length === 10) {
        return `${DEFAULT_COUNTRY_CODE}${digits}`;
      }

      if (digits.length === 11 && digits.startsWith('0')) {
        return `${DEFAULT_COUNTRY_CODE}${digits.slice(1)}`;
      }

      if (digits.length >= 12 && digits.startsWith(DEFAULT_COUNTRY_CODE)) {
        return digits;
      }

      return digits;
    };

    const resolveNumber = (trigger) => {
      if (!trigger) {
        return DEFAULT_CONTACT_NUMBER;
      }

      const explicitNumber = trigger.getAttribute('data-contact-number');
      if (explicitNumber) {
        return explicitNumber;
      }

      const href = (trigger.getAttribute('href') || '').trim();
      if (href.toLowerCase().startsWith('tel:')) {
        return href.replace(/^tel:/i, '');
      }

      const waMatch = href.match(/wa\.me\/(\d+)/i) || href.match(/[?&]phone=(\d+)/i);
      if (waMatch && waMatch[1]) {
        return waMatch[1];
      }

      return DEFAULT_CONTACT_NUMBER;
    };

    const setActionLinks = (numberValue) => {
      const number = normalizeNumber(numberValue);
      whatsappLink.setAttribute('href', `https://wa.me/${number}`);
      whatsappLink.setAttribute('target', '_blank');
      whatsappLink.setAttribute('rel', 'noopener');
      callLink.setAttribute('href', `tel:+${number}`);
    };

    const getFocusableNodes = () =>
      Array.from(modal.querySelectorAll('a[href], button:not([disabled])')).filter((node) => !node.hidden);

    const closeModal = () => {
      if (modal.hidden) {
        return;
      }

      modal.hidden = true;
      modal.classList.remove('is-open');
      document.body.classList.remove('modal-open');

      if (lastFocusedNode && typeof lastFocusedNode.focus === 'function') {
        lastFocusedNode.focus();
      }
    };

    const openModal = (trigger) => {
      lastFocusedNode = trigger;
      setActionLinks(resolveNumber(trigger));

      modal.hidden = false;
      modal.classList.add('is-open');
      document.body.classList.add('modal-open');

      const focusableNodes = getFocusableNodes();
      if (focusableNodes.length) {
        focusableNodes[0].focus();
      }
    };

    contactTriggers.forEach((trigger) => {
      trigger.addEventListener('click', (event) => {
        event.preventDefault();
        openModal(trigger);
      });
    });

    closeControls.forEach((control) => {
      control.addEventListener('click', closeModal);
    });

    [whatsappLink, callLink].forEach((actionControl) => {
      actionControl.addEventListener('click', closeModal);
    });

    modal.addEventListener('click', (event) => {
      if (!dialog.contains(event.target)) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (modal.hidden) {
        return;
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key !== 'Tab') {
        return;
      }

      const focusableNodes = getFocusableNodes();
      if (!focusableNodes.length) {
        return;
      }

      const firstNode = focusableNodes[0];
      const lastNode = focusableNodes[focusableNodes.length - 1];

      if (event.shiftKey && document.activeElement === firstNode) {
        event.preventDefault();
        lastNode.focus();
      } else if (!event.shiftKey && document.activeElement === lastNode) {
        event.preventDefault();
        firstNode.focus();
      }
    });

    setActionLinks(DEFAULT_CONTACT_NUMBER);
  }

  function setupContactForm() {
    const form = document.querySelector('.contact-form');
    const statusNode = document.getElementById('form-status');

    if (!form || !statusNode) {
      return;
    }

    let clearStatusTimeout = null;

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const translatedMessage =
        window.RoyalLanguage && typeof window.RoyalLanguage.getTranslation === 'function'
          ? window.RoyalLanguage.getTranslation('form_success')
          : 'Message sent successfully. We will contact you shortly.';

      statusNode.textContent = translatedMessage;
      statusNode.classList.add('is-success');
      form.reset();

      if (clearStatusTimeout) {
        clearTimeout(clearStatusTimeout);
      }

      clearStatusTimeout = window.setTimeout(() => {
        statusNode.textContent = '';
        statusNode.classList.remove('is-success');
      }, 3600);
    });
  }
})();

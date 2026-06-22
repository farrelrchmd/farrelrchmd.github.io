/* ============================================================
   FARREL RACHMADI — PORTFOLIO SCRIPT
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     LOADING SCREEN
  --------------------------------------------------------- */
  const loadingScreen = document.getElementById('loadingScreen');
  if (loadingScreen) {
    window.setTimeout(() => {
      loadingScreen.classList.add('hidden');
    }, reduceMotion ? 0 : 600);
  }

  /* ---------------------------------------------------------
     FOOTER YEAR
  --------------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------------------------------------------------
     MOBILE NAV TOGGLE
  --------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------------------------------------------------------
     SCROLL-SPY: highlight active nav link
  --------------------------------------------------------- */
  const sections = document.querySelectorAll('main .section');
  const navAnchors = document.querySelectorAll('.nav-links a');

  if (sections.length && navAnchors.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navAnchors.forEach((a) => {
              a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );
    sections.forEach((section) => spy.observe(section));
  }

  /* ---------------------------------------------------------
     ROLE TICKER (typewriter effect in the hero)
  --------------------------------------------------------- */
  const tickerEl = document.getElementById('roleTickerText');
  const roles = ['Data Analyst', 'Business Intelligence', 'Process Automation', 'Applied AI / ML'];

  if (tickerEl) {
    if (reduceMotion) {
      tickerEl.textContent = roles.join(' · ');
    } else {
      let roleIndex = 0;
      let charIndex = 0;
      let deleting = false;

      const tick = () => {
        const current = roles[roleIndex];

        if (!deleting) {
          charIndex += 1;
          tickerEl.textContent = current.slice(0, charIndex);
          if (charIndex === current.length) {
            deleting = true;
            window.setTimeout(tick, 1600);
            return;
          }
          window.setTimeout(tick, 55);
        } else {
          charIndex -= 1;
          tickerEl.textContent = current.slice(0, charIndex);
          if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            window.setTimeout(tick, 300);
            return;
          }
          window.setTimeout(tick, 28);
        }
      };

      tick();
    }
  }

  /* ---------------------------------------------------------
     EXPERIENCE TAB SWITCHING
  --------------------------------------------------------- */
  const expButtons = document.querySelectorAll('.experience-item');
  const expPanels = document.querySelectorAll('.experience-content');

  expButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');

      expButtons.forEach((b) => b.classList.remove('active'));
      expPanels.forEach((p) => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) targetPanel.classList.add('active');
    });
  });

  /* ---------------------------------------------------------
     PROJECT FILTERING
  --------------------------------------------------------- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category') || '';
        const matches = filter === 'all' || category.includes(filter);
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });

  /* ---------------------------------------------------------
     PROJECT MODAL
  --------------------------------------------------------- */
  const modal = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = modal ? modal.querySelector('.modal-close') : null;
  const modalOverlay = modal ? modal.querySelector('.modal-overlay') : null;

  const buildModalContent = (card) => {
    const title = card.getAttribute('data-title') || '';
    const subtitle = card.getAttribute('data-subtitle') || '';
    const tags = (card.getAttribute('data-tags') || '').split(',').filter(Boolean);
    const description = card.getAttribute('data-description') || '';
    const features = (card.getAttribute('data-features') || '').split('|').filter(Boolean);
    const tools = card.getAttribute('data-tools') || '';
    const role = card.getAttribute('data-role') || '';
    const year = card.getAttribute('data-year') || '';

    let links = [];
    try {
      links = JSON.parse(card.getAttribute('data-links') || '[]');
    } catch (e) {
      links = [];
    }

    const tagsHTML = tags.map((t) => `<span>${t.trim()}</span>`).join('');
    const featuresHTML = features.map((f) => `<li>${f.trim()}</li>`).join('');
    const linksHTML = links
      .map(
        (l) =>
          `<a href="${l.url}" target="_blank" rel="noopener">${l.text} <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>`
      )
      .join('');

    modalBody.innerHTML = `
      <p class="modal-eyebrow">Project Detail</p>
      <h2>${title}</h2>
      <p class="modal-subtitle">${subtitle}</p>
      <div class="modal-tags">${tagsHTML}</div>
      <p class="modal-desc">${description}</p>
      ${
        featuresHTML
          ? `<p class="modal-section-title">Key Features</p><ul class="modal-features">${featuresHTML}</ul>`
          : ''
      }
      <div class="modal-meta-grid">
        <div><span class="modal-meta-label">Role</span><span class="modal-meta-value">${role}</span></div>
        <div><span class="modal-meta-label">Year</span><span class="modal-meta-value">${year}</span></div>
        <div><span class="modal-meta-label">Tools</span><span class="modal-meta-value">${tools}</span></div>
      </div>
      ${linksHTML ? `<div class="modal-links">${linksHTML}</div>` : ''}
    `;
  };

  const openModal = (card) => {
    if (!modal || !modalBody) return;
    buildModalContent(card);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  projectCards.forEach((card) => {
    card.addEventListener('click', (e) => {
      // Avoid double-trigger when clicking the explicit detail button
      openModal(card);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
      closeModal();
    }
  });

  /* ---------------------------------------------------------
     SCROLL REVEAL
  --------------------------------------------------------- */
  const revealTargets = document.querySelectorAll(
    '.pillar-card, .skill-category, .credential-item, .cert-item, .project-card, .contact-card, .story-quote'
  );
  revealTargets.forEach((el) => el.classList.add('reveal'));

  if ('IntersectionObserver' in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('in-view'));
  }
});

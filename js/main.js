/* ============================================
   MAIN — Init, Rendering, Scroll, Navigation
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  renderSkills();
  renderFeaturedProjects();
  renderExperience();
  renderAchievements();
  renderEducation();
  renderContact();
  initScrollReveal();
  initActiveNavTracking();
});

/* ==========================================
   THEME TOGGLE
   ========================================== */
function initTheme() {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;

  const saved = localStorage.getItem('portfolio-theme');
  if (saved === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  }

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'light' ? null : 'light';

    // Enable transition class
    document.documentElement.classList.add('theme-transitioning');

    if (next) {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('portfolio-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('portfolio-theme', 'dark');
    }

    setTimeout(() => {
      document.documentElement.classList.remove('theme-transitioning');
    }, 400);
  });
}

/* ==========================================
   NAVBAR
   ========================================== */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('nav-hamburger');
  const mobileNav = document.getElementById('nav-mobile');
  const mobileLinks = mobileNav ? mobileNav.querySelectorAll('.navbar__link') : [];

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  // Hamburger toggle
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileNav.classList.toggle('active');
      document.body.classList.toggle('modal-open');
    });
  }

  // Close mobile nav on link click
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileNav.classList.remove('active');
      document.body.classList.remove('modal-open');
    });
  });
}

/* ==========================================
   SKILLS (Redesigned card grid)
   ========================================== */
function renderSkills() {
  const container = document.getElementById('skills-container');
  if (!container) return;

  const skillIconMap = {
    'Programming Languages': `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
    'Web Technologies': `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`,
    'Tools & Platforms': `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>`,
    'Strengths': `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`
  };

  container.innerHTML = SKILLS.map((group, gi) => `
    <div class="skill-card reveal stagger-${gi + 1}">
      <div class="skill-card__header">
        <div class="skill-card__icon">${skillIconMap[group.category] || ''}</div>
        <h4 class="skill-card__title">${group.category}</h4>
      </div>
      <div class="skill-card__tags">
        ${group.items.map(skill => `<span class="skill-chip">${skill}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

/* ==========================================
   FEATURED PROJECTS
   ========================================== */
function renderFeaturedProjects() {
  const container = document.getElementById('projects-container');
  if (!container) return;

  const featured = PROJECTS.filter(p => p.featured);

  container.innerHTML = featured.map((p, i) => {
    const techTags = p.technologies.slice(0, 4).map(t => `<span class="tag">${t}</span>`).join('');
    const moreCount = p.technologies.length - 4;
    const moreBadge = moreCount > 0 ? `<span class="tag tag--muted">+${moreCount}</span>` : '';

    const contextHTML = p.context
      ? `<div class="project-card__context-badge card__label"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg> ${escapeHTML(p.context)}</div>`
      : '';

    const githubLink = p.github
      ? `<a href="${p.github}" target="_blank" rel="noopener" class="btn--icon" aria-label="GitHub"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg></a>`
      : '';

    const demoLink = p.demo
      ? `<a href="${p.demo}" target="_blank" rel="noopener" class="btn btn--sm btn--outline">Live Demo <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a>`
      : '';

    return `
      <div class="card project-card reveal stagger-${i + 1}">
        ${contextHTML}
        <h3 class="card__title">${escapeHTML(p.title)}</h3>
        <p class="card__subtitle">${escapeHTML(p.description)}</p>
        <div class="tags" style="margin-bottom: var(--space-lg);">${techTags}${moreBadge}</div>
        <div class="card__footer">
          <span class="tag tag--muted">${escapeHTML(p.type)}</span>
          <div class="card__links" style="display:flex;gap:var(--space-sm);align-items:center;">${githubLink}${demoLink}</div>
        </div>
      </div>
    `;
  }).join('');
}

/* ==========================================
   EXPERIENCE (Internships + Featured Certs)
   ========================================== */
function renderExperience() {
  const internshipContainer = document.getElementById('internship-container');
  const certsContainer = document.getElementById('certs-featured-container');
  if (!internshipContainer || !certsContainer) return;

  // Internship
  const intern = INTERNSHIPS[0];
  if (intern) {
    internshipContainer.innerHTML = `
      <div class="internship-card reveal">
        <div class="internship-card__header">
          <div>
            <h3 class="internship-card__role">${escapeHTML(intern.role)}</h3>
            <div class="internship-card__company">${escapeHTML(intern.company)}</div>
          </div>
          <span class="tag">${escapeHTML(intern.type)}</span>
        </div>
        <div class="internship-card__meta">
          <span><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg> ${escapeHTML(intern.duration)}</span>
          <span><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> ${escapeHTML(intern.description)}</span>
        </div>
      </div>
    `;
  }

  // Featured certs
  const featured = CERTIFICATIONS.filter(c => c.featured);
  certsContainer.innerHTML = featured.map((c, i) => {
    const detailsHTML = c.details ? `<p class="cert-card__details">${escapeHTML(c.details)}</p>` : '';
    const dateHTML = c.date ? `<span class="cert-card__date">${escapeHTML(c.date)}</span>` : '';

    return `
      <div class="cert-card reveal stagger-${i + 1}">
        <div class="cert-card__issuer">${escapeHTML(c.issuer)}</div>
        <h4 class="cert-card__name">${escapeHTML(c.name)}</h4>
        ${detailsHTML}
        ${dateHTML}
      </div>
    `;
  }).join('');
}

/* ==========================================
   ACHIEVEMENTS
   ========================================== */
function renderAchievements() {
  const container = document.getElementById('achievements-container');
  if (!container) return;

  const iconMap = {
    'trophy': '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></svg>',
    'zap': '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>',
    'award': '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path></svg>',
    'book-open': '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>'
  };

  container.innerHTML = ACHIEVEMENTS.map((a, i) => `
    <div class="highlight-card reveal stagger-${i + 1}">
      <div class="highlight-card__icon">${iconMap[a.icon] || ''}</div>
      <div class="highlight-card__content">
        <h4>${escapeHTML(a.title)}</h4>
        <p>${escapeHTML(a.description)}</p>
      </div>
    </div>
  `).join('');
}

/* ==========================================
   EDUCATION
   ========================================== */
function renderEducation() {
  const container = document.getElementById('education-container');
  if (!container) return;

  container.innerHTML = EDUCATION.map((e, i) => `
    <div class="timeline__item reveal stagger-${i + 1}">
      <div class="timeline__dot"></div>
      <div class="timeline__period">${escapeHTML(e.period)}</div>
      <h4 class="timeline__title">${escapeHTML(e.degree)}</h4>
      <p class="timeline__subtitle">${escapeHTML(e.institution)}</p>
      ${e.university ? `<p class="timeline__detail">${escapeHTML(e.university)}</p>` : ''}
      <p class="timeline__detail">${escapeHTML(e.result)}</p>
    </div>
  `).join('');
}

/* ==========================================
   CONTACT
   ========================================== */
function renderContact() {
  const container = document.getElementById('contact-items');
  if (!container) return;

  const items = [
    {
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>',
      label: 'Email',
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`
    },
    {
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>',
      label: 'Phone',
      value: PROFILE.phone,
      href: `tel:${PROFILE.phone.replace(/\s/g, '')}`
    },
    {
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>',
      label: 'Location',
      value: PROFILE.location,
      href: null
    }
  ];

  container.innerHTML = items.map(item => `
    <div class="contact__item">
      <div class="contact__item-icon">${item.icon}</div>
      <div>
        <div class="contact__item-label">${item.label}</div>
        <div class="contact__item-value">${item.href ? `<a href="${item.href}">${escapeHTML(item.value)}</a>` : escapeHTML(item.value)}</div>
      </div>
    </div>
  `).join('');
}

/* ==========================================
   SCROLL REVEAL (Intersection Observer)
   ========================================== */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal, .reveal--left, .reveal--right, .reveal--scale');

  if (!reveals.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  reveals.forEach(el => observer.observe(el));
}

/* ==========================================
   ACTIVE NAV TRACKING
   ========================================== */
function initActiveNavTracking() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar__link[href^="#"]');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${entry.target.id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, {
    threshold: 0.2,
    rootMargin: `-${parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 64}px 0px -40% 0px`
  });

  sections.forEach(section => observer.observe(section));
}

/* ==========================================
   UTILITY
   ========================================== */
function escapeHTML(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

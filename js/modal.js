/* ============================================
   MODAL — View All Overlay Logic
   ============================================ */

const Modal = (() => {
    let currentOverlay = null;
    let previousFocus = null;

    function createOverlay(title, contentHTML) {
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-label', title);

        overlay.innerHTML = `
      <div class="modal">
        <div class="modal__header">
          <h3 class="modal__title">${title}</h3>
          <button class="modal__close" aria-label="Close modal" id="modal-close-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div class="modal__body">
          ${contentHTML}
        </div>
      </div>
    `;

        return overlay;
    }

    function open(title, contentHTML) {
        if (currentOverlay) close();

        previousFocus = document.activeElement;
        const overlay = createOverlay(title, contentHTML);
        document.body.appendChild(overlay);
        currentOverlay = overlay;

        // Lock body scroll
        document.body.classList.add('modal-open');

        // Animate in
        requestAnimationFrame(() => {
            overlay.classList.add('active');
        });

        // Close button
        overlay.querySelector('#modal-close-btn').addEventListener('click', close);

        // Backdrop click
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) close();
        });

        // Escape key
        document.addEventListener('keydown', handleEscape);

        // Focus trap
        const closeBtn = overlay.querySelector('#modal-close-btn');
        closeBtn.focus();
    }

    function close() {
        if (!currentOverlay) return;

        currentOverlay.classList.remove('active');

        currentOverlay.addEventListener('transitionend', () => {
            if (currentOverlay && currentOverlay.parentNode) {
                currentOverlay.parentNode.removeChild(currentOverlay);
            }
            currentOverlay = null;
            document.body.classList.remove('modal-open');
            document.removeEventListener('keydown', handleEscape);

            // Restore focus
            if (previousFocus) {
                previousFocus.focus();
                previousFocus = null;
            }
        }, { once: true });
    }

    function handleEscape(e) {
        if (e.key === 'Escape') close();
    }

    // --- Project Modal Content ---
    function openProjects() {
        const html = `<div class="grid grid--2">${PROJECTS.map(p => renderProjectCard(p)).join('')}</div>`;
        open('All Projects', html);
    }

    function renderProjectCard(p) {
        const techTags = p.technologies.slice(0, 5).map(t => `<span class="tag">${t}</span>`).join('');
        const moreCount = p.technologies.length - 5;
        const moreBadge = moreCount > 0 ? `<span class="tag tag--muted">+${moreCount}</span>` : '';

        const contextHTML = p.context
            ? `<div class="card__label">${escapeHTML(p.context)}</div>`
            : '';

        const typeHTML = p.type
            ? `<span class="tag tag--muted">${escapeHTML(p.type)}</span>`
            : '';

        const githubLink = p.github
            ? `<a href="${p.github}" target="_blank" rel="noopener" class="btn--icon" aria-label="GitHub Repository"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg></a>`
            : '';

        const demoLink = p.demo
            ? `<a href="${p.demo}" target="_blank" rel="noopener" class="btn btn--sm btn--outline">Live Demo <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a>`
            : '';

        return `
      <div class="card project-card">
        ${contextHTML}
        <h4 class="card__title">${escapeHTML(p.title)}</h4>
        <p class="card__subtitle">${escapeHTML(p.description)}</p>
        <div class="tags" style="margin-bottom: var(--space-lg);">${techTags}${moreBadge}</div>
        <div class="card__footer">
          ${typeHTML}
          <div class="card__links">${githubLink}${demoLink}</div>
        </div>
      </div>
    `;
    }

    // --- Certification Modal Content ---
    function openCertifications() {
        const allItems = [...INTERNSHIPS.map(i => renderInternshipItem(i)), ...CERTIFICATIONS.map(c => renderCertItem(c))];
        const html = `<div class="cert-cards">${allItems.join('')}</div>`;
        open('All Certifications & Internships', html);
    }

    function renderInternshipItem(i) {
        return `
      <div class="cert-card" style="border-color: var(--accent-border);">
        <div class="cert-card__issuer">${escapeHTML(i.company)}</div>
        <h4 class="cert-card__name">${escapeHTML(i.role)}</h4>
        <p class="cert-card__details">${escapeHTML(i.type)} · ${escapeHTML(i.duration)}</p>
        <span class="cert-card__date">${i.issueDate ? 'Issued: ' + escapeHTML(i.issueDate) : ''}</span>
      </div>
    `;
    }

    function renderCertItem(c) {
        const dateHTML = c.date ? `<span class="cert-card__date">${escapeHTML(c.date)}</span>` : '';
        const detailsHTML = c.details ? `<p class="cert-card__details">${escapeHTML(c.details)}</p>` : '';
        const certLink = c.certificate
            ? `<a href="${c.certificate}" target="_blank" class="cert-card__link">View Certificate <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a>`
            : '';

        return `
      <div class="cert-card">
        <div class="cert-card__issuer">${escapeHTML(c.issuer)}</div>
        <h4 class="cert-card__name">${escapeHTML(c.name)}</h4>
        ${detailsHTML}
        ${dateHTML}
        ${certLink}
      </div>
    `;
    }

    function escapeHTML(str) {
        if (!str) return '';
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    return { open, close, openProjects, openCertifications, renderProjectCard };
})();

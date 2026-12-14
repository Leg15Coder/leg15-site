(() => {
  const dataEl = document.getElementById('site-data');
  const siteData = dataEl ? JSON.parse(dataEl.textContent || '{}') : {};
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  /* 1. Supernova ambient background */
  const canvas = document.getElementById('supernova-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let blobs = [];

    const palette = [
      { r: 168, g: 85, b: 247 },
      { r: 244, g: 63, b: 94 },
      { r: 59, g: 130, b: 246 },
      { r: 6, g: 182, b: 212 },
      { r: 16, g: 185, b: 129 },
      { r: 245, g: 158, b: 11 },
      { r: 139, g: 92, b: 246 },
      { r: 52, g: 211, b: 153 }
    ];

    class SupernovaBlob {
      constructor() {
        this.reset(true);
      }

      reset(initial = false) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        const minDim = Math.min(width, height) || 800;
        const roll = Math.random();
        this.radius =
          minDim * (roll < 0.45 ? 0.04 + Math.random() * 0.11 : roll < 0.85 ? 0.14 + Math.random() * 0.24 : 0.3 + Math.random() * 0.42);
        this.maxAlpha = 0.12 + Math.random() * 0.14;
        this.state = initial ? 'fading' : 'flashing';
        this.alpha = initial ? Math.random() * this.maxAlpha : 0;
        this.flashRate = 0.04 + Math.random() * 0.035;
        this.fadeRate = 0.00004 + Math.random() * 0.00004;
        this.color = palette[Math.floor(Math.random() * palette.length)];
      }

      update() {
        if (this.state === 'flashing') {
          this.alpha = Math.min(this.maxAlpha, this.alpha + this.flashRate);
          if (this.alpha >= this.maxAlpha) this.state = 'fading';
          return;
        }
        this.alpha = Math.max(0, this.alpha - this.fadeRate);
        if (this.alpha === 0) this.reset(false);
      }

      draw() {
        if (this.alpha <= 0) return;
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, Math.max(1, this.radius));
        const { r, g, b } = this.color;
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${this.alpha})`);
        grad.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, ${this.alpha * 0.45})`);
        grad.addColorStop(1, 'rgba(3, 5, 8, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(this.x, this.y, Math.max(1, this.radius), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    const initCanvas = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.max(6, Math.floor((width * height) / 170000));
      blobs = Array.from({ length: count }, () => new SupernovaBlob());
    };

    const drawFrame = () => {
      ctx.fillStyle = '#030508';
      ctx.fillRect(0, 0, width, height);
      for (const blob of blobs) {
        if (!reducedMotion) blob.update();
        blob.draw();
      }
      if (!reducedMotion) requestAnimationFrame(drawFrame);
    };

    initCanvas();
    drawFrame();
    window.addEventListener('resize', () => {
      initCanvas();
      if (reducedMotion) drawFrame();
    });
  }

  /* 2. Soft scroll-reveal */
  const sections = document.querySelectorAll('.landing-section');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    sections.forEach((s) => s.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );
    sections.forEach((s) => observer.observe(s));
  }

  /* 3. Horizontal timeline drag-to-scroll & modal with embedded projects */
  const timeline = document.getElementById('timeline-scroll-container');
  if (timeline) {
    let isDragging = false;
    let startX = 0;
    let startScroll = 0;
    timeline.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.roadmap-event')) return;
      isDragging = true;
      startX = e.clientX;
      startScroll = timeline.scrollLeft;
      timeline.setPointerCapture(e.pointerId);
    });
    timeline.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      timeline.scrollLeft = startScroll - (e.clientX - startX);
    });
    timeline.addEventListener('pointerup', () => {
      isDragging = false;
    });
    timeline.addEventListener('pointercancel', () => {
      isDragging = false;
    });
  }

  const modal = document.getElementById('roadmap-modal');
  const modalContent = document.getElementById('modal-content');
  const modalCloseBtn = document.getElementById('roadmap-modal-close');
  let lastFocusedEl = null;

  function openRoadmapModal(id) {
    const data = siteData.events?.[id];
    if (!data || !modal || !modalContent) return;
    lastFocusedEl = document.activeElement;

    const projectsHtml =
      Array.isArray(data.projects) && data.projects.length > 0
        ? `<div class="pt-3 border-t border-white/10 space-y-3">
            <div class="text-xs font-mono uppercase tracking-wider text-cyan-300">
              ${escapeHtml(siteData.modalProjectsTitle || 'Projects')}
            </div>
            <div class="space-y-2.5">
              ${data.projects
                .map(
                  (proj) => `<div class="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2 hover:border-purple-400/40 transition-colors">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <span class="font-bold text-sm text-white">${escapeHtml(proj.name)}</span>
                      <div class="flex flex-wrap gap-1.5">
                        ${(proj.stack || [])
                          .map((t) => `<span class="px-2 py-0.5 rounded-full text-[10px] font-mono bg-purple-500/15 text-purple-200 border border-purple-400/20">${escapeHtml(t)}</span>`)
                          .join('')}
                      </div>
                    </div>
                    <p class="text-xs text-slate-300 leading-relaxed">${escapeHtml(proj.summary)}</p>
                    <a href="${escapeHtml(proj.url)}" target="_blank" rel="noopener noreferrer"
                       class="inline-flex items-center gap-2 text-xs font-mono text-cyan-300 hover:text-white transition-colors">
                      <i class="fa-brands fa-github" aria-hidden="true"></i>
                      <span>${escapeHtml(siteData.modalRepoLabel || 'GitHub')}</span>
                      <i class="fa-solid fa-arrow-up-right-from-square text-[10px]" aria-hidden="true"></i>
                    </a>
                  </div>`
                )
                .join('')}
            </div>
          </div>`
        : '';

    modalContent.innerHTML = `
      <div class="px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/25 text-purple-200 font-mono text-xs font-semibold w-fit">
        ${escapeHtml(data.date)}
      </div>
      <h3 id="roadmap-modal-title" class="text-xl font-bold text-white">${escapeHtml(data.title)}</h3>
      <p class="text-sm text-slate-300 leading-relaxed">${escapeHtml(data.description)}</p>
      ${projectsHtml}
    `;

    modal.setAttribute('aria-hidden', 'false');
    modal.classList.add('is-open');
    modalCloseBtn?.focus();
  }

  function closeRoadmapModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('.roadmap-event[data-event-id]').forEach((card) => {
    const id = card.getAttribute('data-event-id');
    card.addEventListener('click', () => openRoadmapModal(id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openRoadmapModal(id);
      }
    });
  });

  modalCloseBtn?.addEventListener('click', closeRoadmapModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeRoadmapModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('is-open')) {
      closeRoadmapModal();
    }
  });

  /* 4. Course Notes Filter & Search */
  const noteButtons = document.querySelectorAll('.note-filter-btn[data-note-filter]');
  const noteCards = document.querySelectorAll('#notes-grid [data-note-category]');
  const notesSearch = document.getElementById('notes-search');
  const notesEmpty = document.getElementById('notes-empty');
  let activeNoteCategory = 'all';

  function applyNotesFilter() {
    if (!noteCards.length) return;
    const query = (notesSearch?.value || '').trim().toLowerCase();
    let visibleCount = 0;

    noteCards.forEach((card) => {
      const cardCat = card.getAttribute('data-note-category');
      const searchText = card.getAttribute('data-note-search') || '';
      const matchesCat = activeNoteCategory === 'all' || cardCat === activeNoteCategory;
      const matchesSearch = !query || searchText.includes(query);
      const visible = matchesCat && matchesSearch;
      card.classList.toggle('hidden', !visible);
      if (visible) visibleCount += 1;
    });

    if (notesEmpty) {
      notesEmpty.classList.toggle('hidden', visibleCount > 0);
    }
  }

  noteButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeNoteCategory = btn.getAttribute('data-note-filter') || 'all';
      noteButtons.forEach((b) => {
        b.className =
          'note-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all text-slate-400 hover:text-white';
      });
      btn.className =
        'note-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all bg-emerald-600 text-white shadow-lg shadow-emerald-600/25';

      applyNotesFilter();
    });
  });

  notesSearch?.addEventListener('input', applyNotesFilter);

  /* 5. Interactive Skills Orbs + Physics */
  let skillsRafId = 0;

  function enableSkillDragging(field) {
    if (!field) return;
    if (skillsRafId) cancelAnimationFrame(skillsRafId);

    const orbs = [...field.querySelectorAll('.skill-orb')];
    const bodies = orbs.map((orb, index) => ({
      orb,
      x: orb.offsetLeft,
      y: orb.offsetTop,
      vx: reducedMotion ? 0 : (index % 2 ? -1 : 1) * (0.08 + (index % 3) * 0.025),
      vy: reducedMotion ? 0 : ((index % 3) - 1) * 0.035,
      mass: Math.max(1, (orb.offsetWidth * orb.offsetHeight) / 900),
      dragged: false
    }));

    let dragged = null;
    let offsetX = 0;
    let offsetY = 0;
    let lastFrame = performance.now();

    const render = () => {
      for (const body of bodies) {
        body.orb.style.left = `${body.x}px`;
        body.orb.style.top = `${body.y}px`;
      }
    };

    const tick = (now) => {
      const dt = Math.min(2.2, (now - lastFrame) / 16.67);
      lastFrame = now;
      const w = field.clientWidth;
      const h = field.clientHeight;

      for (const body of bodies) {
        if (body.dragged) continue;
        body.x += body.vx * dt;
        body.y += body.vy * dt;
        const maxX = Math.max(0, w - body.orb.offsetWidth);
        const maxY = Math.max(0, h - body.orb.offsetHeight);
        if (body.x <= 0 || body.x >= maxX) {
          body.x = Math.max(0, Math.min(maxX, body.x));
          body.vx *= -1;
        }
        if (body.y <= 0 || body.y >= maxY) {
          body.y = Math.max(0, Math.min(maxY, body.y));
          body.vy *= -1;
        }
      }

      for (let i = 0; i < bodies.length; i += 1) {
        for (let j = i + 1; j < bodies.length; j += 1) {
          const a = bodies[i];
          const b = bodies[j];
          const acx = a.x + a.orb.offsetWidth / 2;
          const acy = a.y + a.orb.offsetHeight / 2;
          const bcx = b.x + b.orb.offsetWidth / 2;
          const bcy = b.y + b.orb.offsetHeight / 2;
          const dx = bcx - acx;
          const dy = bcy - acy;
          const minX = (a.orb.offsetWidth + b.orb.offsetWidth) / 2;
          const minY = (a.orb.offsetHeight + b.orb.offsetHeight) / 2;
          const distance = Math.hypot(dx / (minX || 1), dy / (minY || 1));
          if (distance >= 1) continue;
          const len = Math.hypot(dx, dy) || 1;
          const nx = dx / len;
          const ny = dy / len;
          const overlap = (1 - distance) * Math.min(minX, minY);
          if (!a.dragged) {
            a.x -= nx * overlap * 0.52;
            a.y -= ny * overlap * 0.52;
          }
          if (!b.dragged) {
            b.x += nx * overlap * 0.52;
            b.y += ny * overlap * 0.52;
          }
          const relV = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (relV < 0) {
            const impulse = (-(1 + 0.92) * relV) / (1 / a.mass + 1 / b.mass);
            if (!a.dragged) {
              a.vx -= (impulse * nx) / a.mass;
              a.vy -= (impulse * ny) / a.mass;
            }
            if (!b.dragged) {
              b.vx += (impulse * nx) / b.mass;
              b.vy += (impulse * ny) / b.mass;
            }
          }
        }
      }

      render();
      if (!reducedMotion) skillsRafId = requestAnimationFrame(tick);
    };

    orbs.forEach((orb, index) => {
      const body = bodies[index];
      orb.addEventListener('pointerdown', (e) => {
        dragged = body;
        body.dragged = true;
        const rect = orb.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;
        orb.classList.add('is-dragging');
        orb.setPointerCapture(e.pointerId);
      });
      orb.addEventListener('pointermove', (e) => {
        if (dragged !== body) return;
        const rect = field.getBoundingClientRect();
        body.x = Math.max(0, Math.min(field.clientWidth - orb.offsetWidth, e.clientX - rect.left - offsetX));
        body.y = Math.max(0, Math.min(field.clientHeight - orb.offsetHeight, e.clientY - rect.top - offsetY));
        body.vx = 0;
        body.vy = 0;
        render();
      });
      const release = (e) => {
        if (dragged !== body) return;
        dragged = null;
        body.dragged = false;
        orb.classList.remove('is-dragging');
        if (orb.hasPointerCapture(e.pointerId)) orb.releasePointerCapture(e.pointerId);
      };
      orb.addEventListener('pointerup', release);
      orb.addEventListener('pointercancel', release);
    });

    render();
    if (!reducedMotion) skillsRafId = requestAnimationFrame(tick);
  }

  function switchSkillTab(category) {
    const buttons = document.querySelectorAll('.skill-tab-btn');
    buttons.forEach((btn) => {
      btn.className =
        'skill-tab-btn px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-all';
    });

    const activeBtn = document.getElementById(`tab-btn-${category}`);
    if (activeBtn) {
      activeBtn.className =
        'skill-tab-btn px-4 py-2 rounded-xl text-xs font-semibold bg-purple-600 text-white shadow-lg shadow-purple-600/30 transition-all';
    }

    const container = document.getElementById('skills-tab-content');
    const items = siteData.skills?.[category] || [];
    if (!container) return;

    container.style.opacity = '0';
    setTimeout(() => {
      container.innerHTML = `<div class="skills-field" aria-label="${escapeHtml(siteData.fieldAria || 'Skills')}">
        ${items
          .map((item, index) => {
            const iconClass = item.icon.includes('fa-brands') ? item.icon : `fa-solid ${item.icon}`;
            const left = 8 + ((index * 19) % 76);
            const top = 12 + ((index * 29) % 72);
            return `<button class="skill-orb" type="button" style="--skill-color: var(--skill-${item.tone}); left: ${left}%; top: ${top}%;">
              <i class="${iconClass}" aria-hidden="true"></i>
              <span>${escapeHtml(item.name)}</span>
            </button>`;
          })
          .join('')}
      </div>`;
      enableSkillDragging(container.querySelector('.skills-field'));
      container.style.transition = 'opacity 250ms ease';
      container.style.opacity = '1';
    }, 100);
  }

  document.querySelectorAll('.skill-tab-btn[data-skill-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchSkillTab(btn.getAttribute('data-skill-tab')));
  });
  enableSkillDragging(document.querySelector('#skills-tab-content .skills-field'));

  /* 6. Copy email with Toast */
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toast-text');
  let toastTimer = 0;

  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-copy-email') || siteData.email;
      if (!email) return;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const inp = document.createElement('input');
          inp.value = email;
          document.body.appendChild(inp);
          inp.select();
          document.execCommand('copy');
          document.body.removeChild(inp);
        }
      } catch {
        // Fallback already attempted
      }
      if (toastText) toastText.textContent = email;
      if (toast) {
        toast.classList.remove('translate-y-20', 'opacity-0');
        toast.classList.add('translate-y-0', 'opacity-100');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          toast.classList.remove('translate-y-0', 'opacity-100');
          toast.classList.add('translate-y-20', 'opacity-0');
        }, 3000);
      }
    });
  });
})();

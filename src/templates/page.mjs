import {
  CHANNEL_URL,
  DIGITAL_GARDEN_NOTES_URL,
  EMAIL,
  GITHUB_URL,
  SITE_URL,
  TELEGRAM_URL,
  skillsDatabase
} from '../data/content.mjs';

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function formatSize(bytes, lang) {
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) {
    return `${mb.toFixed(1)} ${lang === 'ru' ? 'МБ' : 'MB'}`;
  }
  const kb = Math.round(bytes / 1024);
  return `${kb} ${lang === 'ru' ? 'КБ' : 'KB'}`;
}

function renderHead({ lang, title, description, canonicalPath, ruPath, enPath, locale, ogImage, jsonLd }) {
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  return `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="author" content="Dmitry Ryazhskikh">
  <meta name="robots" content="index, follow">

  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ru" href="${SITE_URL}${ruPath}">
  <link rel="alternate" hreflang="en" href="${SITE_URL}${enPath}">
  <link rel="alternate" hreflang="x-default" href="${SITE_URL}${ruPath}">

  <meta property="og:type" content="profile">
  <meta property="og:site_name" content="leg15.com">
  <meta property="og:locale" content="${locale}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="${ogImage}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${ogImage}">

  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <link rel="stylesheet" href="/assets/styles.css">

  ${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : ''}
</head>`;
}

export function renderPage(copy, notes) {
  const isRu = copy.lang === 'ru';
  const altUrl = `${SITE_URL}${copy.altPath}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: copy.name,
    url: SITE_URL,
    jobTitle: copy.role,
    email: `mailto:${EMAIL}`,
    sameAs: [GITHUB_URL, TELEGRAM_URL, CHANNEL_URL],
    affiliation: [
      { '@type': 'CollegeOrUniversity', name: 'MIPT' }
    ]
  };

  const clientPayload = {
    lang: copy.lang,
    email: EMAIL,
    modalProjectsTitle: copy.roadmap.modalProjectsTitle,
    modalRepoLabel: copy.roadmap.modalRepoLabel,
    fieldAria: copy.skills.fieldAria,
    events: Object.fromEntries(copy.roadmap.events.map((ev) => [ev.id, ev])),
    skills: Object.fromEntries(
      Object.entries(skillsDatabase).map(([cat, list]) => [
        cat,
        list.map((item) => ({
          name: isRu ? item.nameRu : item.nameEn,
          icon: item.icon,
          tone: item.tone
        }))
      ])
    )
  };

  const safeJsonPayload = JSON.stringify(clientPayload).replaceAll('<', '\\u003c');
  const initialSkills = clientPayload.skills.math;

  const interestTone = {
    rose: {
      iconWrap: 'bg-rose-500/10 text-rose-400',
      tag: 'text-rose-300'
    },
    purple: {
      iconWrap: 'bg-purple-500/10 text-purple-400',
      tag: 'text-purple-300'
    }
  };

  const head = renderHead({
    lang: copy.lang,
    title: copy.metaTitle,
    description: copy.metaDescription,
    canonicalPath: copy.canonicalPath,
    ruPath: '/',
    enPath: '/en/',
    locale: copy.locale,
    ogImage: copy.ogImage,
    jsonLd
  });

  return `<!DOCTYPE html>
<html lang="${copy.lang}" class="dark scroll-smooth">
${head}
<body class="min-h-screen relative text-slate-200 antialiased selection:bg-purple-500/30 selection:text-purple-200">
  <canvas id="supernova-canvas" aria-hidden="true"></canvas>

  <div class="landing-shell relative z-10 max-w-[1350px] mx-auto">
    <header class="landing-section hero-section is-visible relative">
      <!-- Top utility bar -->
      <div class="flex flex-wrap items-center justify-between gap-3 pt-2 pb-6">
        <a href="${copy.canonicalPath}" class="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-slate-400 hover:text-white transition-colors">
          <span class="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-purple-500/15 border border-purple-400/30 text-purple-200 font-bold">ДР</span>
          <span>www.leg15.com</span>
        </a>

        <div class="flex flex-wrap items-center gap-2">
          <a href="${copy.notesPath}"
             class="gemini-button px-3.5 py-2 rounded-xl text-xs font-mono text-emerald-300 hover:text-white inline-flex items-center gap-2">
            <i class="fa-solid fa-book-open text-emerald-400" aria-hidden="true"></i>
            <span>${escapeHtml(copy.notes.title)}</span>
            <span class="px-1.5 py-0.5 rounded-md bg-emerald-500/15 text-[10px] text-emerald-300">${notes.length}</span>
          </a>
          <a href="/cv.pdf" target="_blank" rel="noopener noreferrer"
             class="gemini-button px-3.5 py-2 rounded-xl text-xs font-mono text-purple-200 hover:text-white inline-flex items-center gap-2">
            <i class="fa-regular fa-file-pdf text-rose-400" aria-hidden="true"></i>
            <span>${escapeHtml(copy.cvOpenLabel)}</span>
          </a>
          <a href="/cv.pdf" download="${escapeHtml(copy.cvDownloadFilename)}"
             class="gemini-button px-3.5 py-2 rounded-xl text-xs font-mono text-slate-200 hover:text-white inline-flex items-center gap-2"
             aria-label="${escapeHtml(copy.cvDownloadLabel)}">
            <i class="fa-solid fa-download text-cyan-400" aria-hidden="true"></i>
            <span class="hidden sm:inline">${escapeHtml(copy.cvDownloadLabel)}</span>
          </a>
          <a href="${copy.altPath}" lang="${isRu ? 'en' : 'ru'}" hreflang="${isRu ? 'en' : 'ru'}"
             aria-label="${escapeHtml(copy.altAriaLabel)}"
             class="gemini-button px-3.5 py-2 rounded-xl text-xs font-mono font-semibold text-cyan-300 hover:text-white inline-flex items-center gap-1.5">
            <i class="fa-solid fa-globe text-xs" aria-hidden="true"></i>
            <span>${copy.altLabel}</span>
          </a>
        </div>
      </div>

      <!-- Hero Core -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto py-4">
        <div class="lg:col-span-8 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8">
          <div class="relative shrink-0">
            <div class="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-gradient-to-tr from-purple-600 via-rose-500 to-cyan-400 p-[2px] shadow-2xl shadow-purple-900/40">
              <div class="w-full h-full bg-[#070912] rounded-[22px] flex items-center justify-center overflow-hidden">
                <div class="w-full h-full bg-gradient-to-br from-indigo-950/80 via-slate-900 to-purple-950/80 flex items-center justify-center text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-rose-200 to-cyan-200 font-mono tracking-wider">
                  ДР
                </div>
              </div>
            </div>
          </div>

          <div class="space-y-3">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 text-xs font-mono">
              <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true"></span>
              <span>${escapeHtml(copy.statusBadge)}</span>
            </div>

            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              ${escapeHtml(copy.name)}
            </h1>

            <p class="text-lg sm:text-xl font-semibold text-gradient-cyan">
              ${escapeHtml(copy.role)}
            </p>

            <p class="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              ${escapeHtml(copy.bio)}
            </p>
          </div>
        </div>

        <!-- Quick Contacts Cluster -->
        <div class="lg:col-span-4 flex flex-col gap-3 justify-center w-full">
          <span class="text-xs font-mono uppercase tracking-widest text-slate-400">
            ${escapeHtml(copy.contactsLabel)}
          </span>

          <div class="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5 w-full">
            <a href="${TELEGRAM_URL}" target="_blank" rel="noopener noreferrer"
               class="gemini-button px-5 py-3.5 rounded-2xl flex items-center justify-between text-sm font-medium text-slate-200 hover:text-white group">
              <span class="flex items-center gap-3">
                <i class="fa-brands fa-telegram text-sky-400 text-lg group-hover:scale-110 transition-transform" aria-hidden="true"></i>
                <span>Telegram</span>
              </span>
              <i class="fa-solid fa-arrow-up-right-from-square text-xs text-slate-500 group-hover:text-slate-300" aria-hidden="true"></i>
            </a>

            <a href="${GITHUB_URL}" target="_blank" rel="noopener noreferrer"
               class="gemini-button px-5 py-3.5 rounded-2xl flex items-center justify-between text-sm font-medium text-slate-200 hover:text-white group">
              <span class="flex items-center gap-3">
                <i class="fa-brands fa-github text-slate-200 text-lg group-hover:scale-110 transition-transform" aria-hidden="true"></i>
                <span>GitHub</span>
              </span>
              <i class="fa-solid fa-arrow-up-right-from-square text-xs text-slate-500 group-hover:text-slate-300" aria-hidden="true"></i>
            </a>

            <button type="button" data-copy-email="${EMAIL}"
                    class="gemini-button px-5 py-3.5 rounded-2xl flex items-center justify-between text-sm font-medium text-slate-200 hover:text-white group w-full text-left">
              <span class="flex items-center gap-3">
                <i class="fa-regular fa-envelope text-purple-400 text-lg group-hover:scale-110 transition-transform" aria-hidden="true"></i>
                <span>${escapeHtml(copy.emailLabel)}</span>
              </span>
              <i class="fa-regular fa-copy text-xs text-slate-400 group-hover:text-purple-300" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- Bottom Quick Navigation -->
      <div class="space-y-5 pt-4">
        <nav class="quick-jump" aria-label="Section navigation">
          ${copy.nav
            .map(
              (item) => `<a href="${item.href}"><span>${escapeHtml(item.label)}</span>${
                item.isPage ? '<i class="fa-solid fa-arrow-up-right-from-square text-[10px] opacity-70" aria-hidden="true"></i>' : ''
              }</a>`
            )
            .join('\n          ')}
        </nav>

        <div class="flex justify-center">
          <a class="hero-scroll-cue" href="#roadmap" aria-label="${escapeHtml(copy.scrollCueAria)}">
            <i class="fa-solid fa-arrow-down text-xs" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </header>

    <!-- ROADMAP (REVERSE CHRONOLOGICAL) -->
    <section id="roadmap" class="landing-section roadmap-section space-y-6">
      <div class="space-y-2 max-w-3xl">
        <div class="text-xs font-mono text-purple-400 uppercase tracking-widest">
          ${escapeHtml(copy.roadmap.eyebrow)}
        </div>
        <h2 class="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
          <i class="fa-solid fa-timeline text-cyan-400" aria-hidden="true"></i>
          <span>${escapeHtml(copy.roadmap.title)}</span>
        </h2>
        <p class="text-sm text-slate-400 leading-relaxed">
          ${escapeHtml(copy.roadmap.subtitle)}
        </p>
      </div>

      <div id="timeline-scroll-container" class="no-scrollbar cursor-grab active:cursor-grabbing">
        <div class="timeline-track">
          ${copy.roadmap.events
            .map((event, index) => {
              const pCount = event.projects.length;
              return `<article id="node-${event.id}" class="roadmap-event ${
                index % 2 ? 'roadmap-event--cyan' : 'roadmap-event--violet'
              }" tabindex="0" role="button" data-event-id="${event.id}" aria-label="${escapeHtml(
                `${copy.roadmap.detailsHint}: ${event.title}`
              )}">
            <div>
              <div class="roadmap-event__date">
                <span>${escapeHtml(event.date)}</span>
                <i class="fa-solid ${pCount ? 'fa-folder-open' : 'fa-calendar-day'}" aria-hidden="true"></i>
              </div>
              <h3>${escapeHtml(event.title)}</h3>
            </div>
            <div class="roadmap-event__footer">
              <span>${pCount ? escapeHtml(copy.roadmap.projectsLabel(pCount)) : escapeHtml(copy.roadmap.detailsHint)}</span>
              <i class="fa-solid fa-arrow-up-right-from-square text-[10px]" aria-hidden="true"></i>
            </div>
          </article>`;
            })
            .join('\n          ')}
        </div>
      </div>
    </section>

    <!-- SKILLS SECTION -->
    <section id="skills" class="landing-section skills-section space-y-8">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div class="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-1">
            ${escapeHtml(copy.skills.eyebrow)}
          </div>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
            <i class="fa-solid fa-code-merge text-purple-400" aria-hidden="true"></i>
            <span>${escapeHtml(copy.skills.title)}</span>
          </h2>
        </div>

        <div class="flex flex-wrap gap-2 bg-slate-950/60 border border-white/10 p-1.5 rounded-2xl w-full sm:w-auto">
          ${copy.skills.tabs
            .map(
              (tab, idx) => `<button type="button" data-skill-tab="${tab.id}" id="tab-btn-${tab.id}" class="skill-tab-btn px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                idx === 0
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                  : 'text-slate-400 hover:text-white'
              }">
            <i class="fa-solid ${tab.icon} mr-1.5" aria-hidden="true"></i>${escapeHtml(tab.label)}
          </button>`
            )
            .join('\n          ')}
        </div>
      </div>

      <div id="skills-tab-content" class="min-h-[220px]">
        <div class="skills-field" aria-label="${escapeHtml(copy.skills.fieldAria)}">
          ${initialSkills
            .map((item, index) => {
              const iconClass = item.icon.includes('fa-brands') ? item.icon : `fa-solid ${item.icon}`;
              const left = 8 + ((index * 19) % 76);
              const top = 12 + ((index * 29) % 72);
              return `<button class="skill-orb" type="button" style="--skill-color: var(--skill-${item.tone}); left: ${left}%; top: ${top}%;">
            <i class="${iconClass}" aria-hidden="true"></i>
            <span>${escapeHtml(item.name)}</span>
          </button>`;
            })
            .join('\n          ')}
        </div>
      </div>
    </section>

    <!-- PERSONAL INTERESTS -->
    <section id="interests" class="landing-section space-y-6">
      <div>
        <div class="text-xs font-mono text-rose-400 uppercase tracking-widest mb-1">
          ${escapeHtml(copy.interests.eyebrow)}
        </div>
        <h2 class="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
          <i class="fa-solid fa-compass text-rose-400" aria-hidden="true"></i>
          <span>${escapeHtml(copy.interests.title)}</span>
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        ${copy.interests.items
          .map((item, idx) => {
            const tone = interestTone[item.tone] || interestTone.purple;
            return `<article class="glass-card reveal-stagger rounded-3xl p-8 space-y-4 group" style="transition-delay: ${idx * 80}ms">
          <div class="w-12 h-12 rounded-2xl ${tone.iconWrap} flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
            <i class="fa-solid ${item.icon}" aria-hidden="true"></i>
          </div>
          <h3 class="text-xl font-bold text-white">${escapeHtml(item.title)}</h3>
          <p class="text-sm text-slate-300 leading-relaxed">${escapeHtml(item.description)}</p>
          <div class="flex flex-wrap gap-2 pt-2">
            ${item.tags
              .map((tag) => `<span class="px-3 py-1 rounded-full text-xs font-mono bg-white/5 ${tone.tag}">${escapeHtml(tag)}</span>`)
              .join('\n            ')}
          </div>
        </article>`;
          })
          .join('\n        ')}
      </div>
    </section>

    <!-- SUBTLE NOTES TAB HINT -->
    <section id="notes-hint" class="landing-section notes-teaser-section">
      <div class="glass-card rounded-2xl px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-emerald-500/20">
        <div class="flex items-start sm:items-center gap-4">
          <div class="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/25 text-emerald-300 flex items-center justify-center shrink-0">
            <i class="fa-solid fa-book-open" aria-hidden="true"></i>
          </div>
          <div class="space-y-0.5">
            <div class="text-xs font-mono text-emerald-300/90 uppercase tracking-wider">
              ${escapeHtml(copy.notesTeaser.eyebrow)} · ${notes.length} PDF
            </div>
            <p class="text-sm text-slate-300">
              <span class="font-semibold text-white">${escapeHtml(copy.notesTeaser.title)}</span> - ${escapeHtml(copy.notesTeaser.description)}
            </p>
          </div>
        </div>
        <a href="${copy.notesPath}"
           class="gemini-button px-4 py-2.5 rounded-xl text-xs font-mono text-emerald-200 hover:text-white inline-flex items-center justify-center gap-2 shrink-0 border-emerald-400/30">
          <span>${escapeHtml(copy.notesTeaser.ctaLabel)}</span>
          <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </a>
      </div>
    </section>

    <!-- TELEGRAM CHANNEL -->
    <section id="telegram" class="landing-section min-h-[54svh]">
      <div class="glass-card rounded-3xl p-8 sm:p-10">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div class="md:col-span-8 space-y-3">
            <div class="flex items-center gap-4">
              <img src="/assets/channel-avatar.jpg" alt="${escapeHtml(copy.promo.avatarAlt)}" width="64" height="64" loading="lazy"
                   class="h-16 w-16 rounded-full object-cover ring-2 ring-purple-400/40 shadow-lg shadow-purple-950/40">
              <h2 class="text-2xl sm:text-3xl font-extrabold text-white">
                ${escapeHtml(copy.promo.title)}
              </h2>
            </div>
            <p class="text-sm sm:text-base text-slate-300 leading-relaxed">
              ${escapeHtml(copy.promo.description)}
            </p>
          </div>

          <div class="md:col-span-4 flex justify-start md:justify-end">
            <a href="${CHANNEL_URL}" target="_blank" rel="noopener noreferrer"
               class="w-full sm:w-auto px-7 py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white font-bold text-sm flex items-center justify-center gap-3 shadow-2xl shadow-purple-600/30 hover:scale-[1.03] transition-transform">
              <i class="fa-brands fa-telegram text-xl" aria-hidden="true"></i>
              <span>${escapeHtml(copy.promo.ctaLabel)}</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="site-footer text-center py-8 text-xs font-mono text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/5">
      <span>${escapeHtml(copy.footer)}</span>
      <div class="flex items-center gap-4">
        <a href="${copy.notesPath}" class="hover:text-slate-300 transition-colors">${escapeHtml(copy.notes.title)}</a>
        <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" class="hover:text-slate-300 transition-colors">CV (PDF)</a>
        <a href="${altUrl.replace(SITE_URL, '')}" class="hover:text-slate-300 transition-colors">${copy.altLabel}</a>
        <a href="${GITHUB_URL}" target="_blank" rel="noopener noreferrer" class="hover:text-slate-300 transition-colors">GitHub</a>
      </div>
    </footer>
  </div>

  <!-- Glassmorphism Modal for Timeline Details & Projects -->
  <div id="roadmap-modal" class="roadmap-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="roadmap-modal-title">
    <div id="roadmap-modal-panel" class="roadmap-modal-panel max-w-xl w-full rounded-3xl p-6 sm:p-8 space-y-4 relative max-h-[85vh] overflow-y-auto">
      <button type="button" id="roadmap-modal-close" aria-label="${escapeHtml(copy.roadmap.closeModalAria)}"
              class="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white inline-flex items-center justify-center transition-colors">
        <i class="fa-solid fa-xmark" aria-hidden="true"></i>
      </button>
      <div id="modal-content" class="space-y-4 pr-2"></div>
    </div>
  </div>

  <!-- Toast Notification -->
  <div id="toast" class="fixed bottom-6 right-6 transform translate-y-20 opacity-0 transition-all duration-300 z-50 glass-card px-5 py-4 rounded-2xl flex items-center gap-3 border border-purple-500/30 pointer-events-none">
    <div class="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center">
      <i class="fa-solid fa-check" aria-hidden="true"></i>
    </div>
    <div>
      <div class="text-sm font-bold text-white">${escapeHtml(copy.copiedTitle)}</div>
      <div class="text-xs text-slate-400" id="toast-text">${EMAIL}</div>
    </div>
  </div>

  <script id="site-data" type="application/json">${safeJsonPayload}</script>
  <script src="/assets/main.js" defer></script>
</body>
</html>
`;
}

export function renderNotesPage(copy, notes) {
  const isRu = copy.lang === 'ru';
  const categoryTone = {
    math: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
    ml: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    cs: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
  };

  const head = renderHead({
    lang: copy.lang,
    title: copy.notesPage.metaTitle,
    description: copy.notesPage.metaDescription,
    canonicalPath: copy.notesPath,
    ruPath: '/notes/',
    enPath: '/en/notes/',
    locale: copy.locale,
    ogImage: copy.ogImage,
    jsonLd: null
  });

  const safeJsonPayload = JSON.stringify({ lang: copy.lang, email: EMAIL }).replaceAll('<', '\\u003c');

  return `<!DOCTYPE html>
<html lang="${copy.lang}" class="dark scroll-smooth">
${head}
<body class="min-h-screen relative text-slate-200 antialiased selection:bg-purple-500/30 selection:text-purple-200">
  <canvas id="supernova-canvas" aria-hidden="true"></canvas>

  <div class="landing-shell relative z-10 max-w-[1350px] mx-auto min-h-screen flex flex-col justify-between">
    <div>
      <!-- Top Bar -->
      <header class="flex flex-wrap items-center justify-between gap-3 pt-6 pb-8">
        <div class="flex items-center gap-3">
          <a href="${copy.canonicalPath}"
             class="gemini-button px-3.5 py-2 rounded-xl text-xs font-mono text-slate-200 hover:text-white inline-flex items-center gap-2">
            <i class="fa-solid fa-arrow-left text-purple-400" aria-hidden="true"></i>
            <span>${escapeHtml(copy.notesPage.backToHomeLabel)}</span>
          </a>
          <span class="hidden sm:inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-slate-500">
            <span>www.leg15.com</span>
          </span>
        </div>

        <div class="flex items-center gap-2">
          <a href="/cv.pdf" target="_blank" rel="noopener noreferrer"
             class="gemini-button px-3.5 py-2 rounded-xl text-xs font-mono text-purple-200 hover:text-white inline-flex items-center gap-2">
            <i class="fa-regular fa-file-pdf text-rose-400" aria-hidden="true"></i>
            <span>${escapeHtml(copy.cvOpenLabel)}</span>
          </a>
          <a href="${copy.notesAltPath}" lang="${isRu ? 'en' : 'ru'}" hreflang="${isRu ? 'en' : 'ru'}"
             aria-label="${escapeHtml(copy.altAriaLabel)}"
             class="gemini-button px-3.5 py-2 rounded-xl text-xs font-mono font-semibold text-cyan-300 hover:text-white inline-flex items-center gap-1.5">
            <i class="fa-solid fa-globe text-xs" aria-hidden="true"></i>
            <span>${copy.altLabel}</span>
          </a>
        </div>
      </header>

      <!-- Notes Main Section -->
      <main class="space-y-8 pb-16">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div class="space-y-2 max-w-2xl">
            <div class="text-xs font-mono text-emerald-400 uppercase tracking-widest">
              ${escapeHtml(copy.notes.eyebrow)} · ${notes.length} PDF
            </div>
            <h1 class="text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-3">
              <i class="fa-solid fa-book-open text-emerald-400" aria-hidden="true"></i>
              <span>${escapeHtml(copy.notes.title)}</span>
            </h1>
            <p class="text-sm text-slate-300 leading-relaxed">
              ${escapeHtml(copy.notes.subtitle)}
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2.5">
            <a href="${DIGITAL_GARDEN_NOTES_URL}" target="_blank" rel="noopener noreferrer"
               class="gemini-button px-4 py-2.5 rounded-xl text-xs font-mono text-slate-200 hover:text-white inline-flex items-center gap-2">
              <i class="fa-brands fa-github" aria-hidden="true"></i>
              <span>${escapeHtml(copy.notes.repoLinkLabel)}</span>
            </a>
          </div>
        </div>

        <!-- Filter & Search Controls -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex flex-wrap gap-1.5 bg-slate-950/60 border border-white/10 p-1.5 rounded-2xl w-fit" role="tablist" aria-label="${escapeHtml(copy.notes.title)}">
            ${copy.notes.categories
              .map(
                (cat, idx) => `<button type="button" data-note-filter="${cat.id}" class="note-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  idx === 0
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/25'
                    : 'text-slate-400 hover:text-white'
                }">${escapeHtml(cat.label)}</button>`
              )
              .join('\n            ')}
          </div>

          <div class="relative w-full sm:w-72">
            <i class="fa-solid fa-magnifying-glass text-xs text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true"></i>
            <input id="notes-search" type="search" autocomplete="off"
                   placeholder="${escapeHtml(copy.notesPage.searchPlaceholder)}"
                   aria-label="${escapeHtml(copy.notesPage.searchPlaceholder)}"
                   class="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-950/60 border border-white/10 focus:border-emerald-400/50 focus:outline-none text-xs text-slate-200 placeholder:text-slate-500">
          </div>
        </div>

        <!-- Notes Grid -->
        <div id="notes-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          ${notes
            .map((note) => {
              const title = isRu ? note.titleRu : note.titleEn;
              const desc = isRu ? note.descRu : note.descEn;
              const catLabel = copy.notes.categoryNames[note.category] || note.category;
              const badgeClass = categoryTone[note.category] || categoryTone.math;
              const pdfHref = `/notes/${note.slug}.pdf`;
              const searchBlob = `${title} ${desc} ${catLabel}`.toLowerCase();
              return `<article class="glass-card rounded-2xl p-5 flex flex-col justify-between gap-4" data-note-category="${note.category}" data-note-search="${escapeHtml(searchBlob)}">
            <div class="space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${badgeClass}">${escapeHtml(catLabel)}</span>
                <span class="text-[11px] font-mono text-slate-400">PDF · ${escapeHtml(formatSize(note.sizeBytes, copy.lang))}</span>
              </div>
              <h2 class="text-base font-bold text-white leading-snug">${escapeHtml(title)}</h2>
              <p class="text-xs text-slate-400 leading-relaxed">${escapeHtml(desc)}</p>
            </div>
            <div class="flex items-center gap-2 pt-2 border-t border-white/10">
              <a href="${pdfHref}" target="_blank" rel="noopener noreferrer"
                 class="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-purple-500/20 border border-white/10 hover:border-purple-400/40 text-xs font-mono text-slate-200 hover:text-white transition-all">
                <i class="fa-regular fa-eye text-cyan-400" aria-hidden="true"></i>
                <span>${escapeHtml(copy.notes.openPdfLabel)}</span>
              </a>
              <a href="${pdfHref}" download="${escapeHtml(note.filename)}"
                 class="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-emerald-500/20 border border-white/10 hover:border-emerald-400/40 text-xs font-mono text-slate-200 hover:text-white transition-all"
                 aria-label="${escapeHtml(`${copy.notes.downloadPdfLabel}: ${title}`)}">
                <i class="fa-solid fa-download text-emerald-400" aria-hidden="true"></i>
                <span>${escapeHtml(copy.notes.downloadPdfLabel)}</span>
              </a>
            </div>
          </article>`;
            })
            .join('\n          ')}
        </div>

        <p id="notes-empty" class="hidden text-center text-sm text-slate-400 py-8 font-mono">
          ${escapeHtml(copy.notesPage.emptyLabel)}
        </p>
      </main>
    </div>

    <footer class="site-footer text-center py-8 text-xs font-mono text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/5">
      <span>${escapeHtml(copy.footer)}</span>
      <div class="flex items-center gap-4">
        <a href="${copy.canonicalPath}" class="hover:text-slate-300 transition-colors">${escapeHtml(copy.notesPage.backToHomeLabel)}</a>
        <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" class="hover:text-slate-300 transition-colors">CV (PDF)</a>
        <a href="${copy.notesAltPath}" class="hover:text-slate-300 transition-colors">${copy.altLabel}</a>
      </div>
    </footer>
  </div>

  <script id="site-data" type="application/json">${safeJsonPayload}</script>
  <script src="/assets/main.js" defer></script>
</body>
</html>
`;
}

export function render404Page() {
  return `<!DOCTYPE html>
<html lang="ru" class="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>404 - Страница не найдена | leg15.com</title>
  <meta name="robots" content="noindex, nofollow">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="stylesheet" href="/assets/styles.css">
</head>
<body class="min-h-screen bg-[#030508] text-slate-200 flex items-center justify-center p-6">
  <main class="glass-card max-w-lg w-full rounded-3xl p-8 text-center space-y-5">
    <div class="text-5xl font-extrabold font-mono text-gradient-cyan">404</div>
    <h1 class="text-2xl font-bold text-white">Страница не найдена / Page not found</h1>
    <p class="text-sm text-slate-400">
      Запрошенный адрес не существует на www.leg15.com. Вы можете вернуться на главную страницу или открыть английскую версию.
    </p>
    <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
      <a href="/" class="gemini-button px-5 py-2.5 rounded-xl text-sm font-mono text-white">На главную (RU)</a>
      <a href="/en/" class="gemini-button px-5 py-2.5 rounded-xl text-sm font-mono text-cyan-300">English version</a>
    </div>
  </main>
</body>
</html>
`;
}

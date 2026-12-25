/* ==========================================================================
   CONFIGURAÇÃO DO PERFIL (EDITE AQUI SEUS DADOS REAIS)
   ========================================================================== */
const SITE_CONFIG = {
    brand: 'dev.nick',
    name: 'Lideon.Silva',
    handle: '@Lid.Brasil',
    avatarUrl: '', // Ex.: './assets/avatar.png' (deixe vazio para usar o avatar pixel SVG)
    year: 2026,

    availability: {
        pt: 'Disponível para projetos',
        en: 'Available for projects',
    },

    role: {
        pt: 'Desenvolvedor Full-Stack & Criador de Ferramentas',
        en: 'Full-Stack Developer & Tool Builder',
    },

    bio: {
        pt: 'Transformando ideias em aplicações web rápidas, APIs confiáveis e interfaces com identidade própria. Aqui você encontra meus experimentos, apps e projetos open source.',
        en: 'Turning ideas into fast web apps, reliable APIs, and interfaces with strong identity. Here you can explore my experiments, apps, and open-source builds.',
    },

    about: {
        pt: 'Curioso por natureza e focado em código limpo, gosto de atuar do backend à interface final.\n\nUso este espaço como um catálogo vivo dos projetos que desenvolvo — desde ferramentas CLI e APIs até aplicações web interativas com estética retro-cyber.',
        en: 'Curious by nature and focused on clean code, I enjoy working from the backend all the way to the final interface.\n\nI use this space as a living catalog of the projects I build — from CLI tools and APIs to interactive web apps with a retro-cyber vibe.',
    },

    links: [
        { label: 'GitHub', url: 'https://github.com/lidsilvabr1/', primary: true },
        { label: 'LinkedIn', url: 'https://linkedin.com/in/lidmasil', primary: false },
        { label: 'Email', url: 'mailto:lideonmaia10@gmail.com', primary: false },
    ],

    techStack: [
        {
            title: { pt: 'Frontend & UI', en: 'Frontend & UI' },
            items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Tailwind'],
        },
        {
            title: { pt: 'Backend & Dados', en: 'Backend & Data' },
            items: ['Node.js', 'Python', 'FastAPI', 'REST APIs', 'PostgreSQL', 'Redis'],
        },
        {
            title: { pt: 'DevOps & Ferramentas', en: 'DevOps & Tools' },
            items: ['Git', 'GitHub Actions', 'Docker', 'Linux', 'Vite', 'GitHub Pages'],
        },
    ],
};

/* ==========================================================================
   DICIONÁRIO DE IDIOMAS (PT / EN)
   ========================================================================== */
const I18N = {
    pt: {
        'nav.projects': 'Projetos',
        'nav.about': 'Sobre',
        'nav.stack': 'Stack',
        'nav.contact': 'Contato',
        'controls.light': 'Light',
        'controls.dark': 'Dark',
        'projects.tag': '// ARQUIVO_DE_BUILDS',
        'projects.title': 'Projetos',
        'filters.searchPlaceholder': 'Buscar por nome, descrição, tag ou ano...',
        'filters.allStatuses': 'Todos os status',
        'filters.allTechs': 'Todas as techs',
        'filters.allCategories': 'Todas',
        'filters.clear': 'Limpar filtros ×',
        'status.completed': 'Concluído',
        'status.in_progress': 'Em progresso',
        'status.archived': 'Arquivado',
        'card.viewProject': 'Ver Projeto ↗',
        'card.code': 'Código </>',
        'about.tag': '// README.md',
        'about.title': 'Sobre mim',
        'stats.total': 'Projetos',
        'stats.completed': 'Concluídos',
        'stats.inProgress': 'Em progresso',
        'stats.techs': 'Tecnologias',
        'stack.tag': '// TOOLKIT.config',
        'stack.title': 'Tech Stack',
        'contact.tag': '// PING_ME',
        'contact.title': 'Vamos construir algo?',
        'contact.subtitle': 'Aberto a ideias, colaborações, freelas e trocas técnicas.',
        'footer.builtWith': 'Feito com HTML, CSS & JS puro',
        'footer.backTop': '↑ Topo',
        'empty.title': 'Nenhum projeto encontrado',
        'empty.desc': 'Tente ajustar a busca ou limpar os filtros ativos.',
        'error.title': 'Erro ao carregar projects.json',
        'error.desc':
            'Se você abriu o index.html direto pelo explorador (file://), rode via Live Server, "python -m http.server" ou publique no GitHub Pages.',
        countLabel: (shown, total) =>
            shown === total
                ? `${total} ${total === 1 ? 'projeto' : 'projetos'}`
                : `${shown} de ${total} projetos`,
        categories: {
            web: 'Web App',
            backend: 'Backend / API',
            cli: 'CLI',
            creative: 'Criativo',
            tools: 'Ferramentas',
        },
    },
    en: {
        'nav.projects': 'Projects',
        'nav.about': 'About',
        'nav.stack': 'Stack',
        'nav.contact': 'Contact',
        'controls.light': 'Light',
        'controls.dark': 'Dark',
        'projects.tag': '// BUILD_ARCHIVE',
        'projects.title': 'Projects',
        'filters.searchPlaceholder': 'Search by name, description, tag, or year...',
        'filters.allStatuses': 'All statuses',
        'filters.allTechs': 'All techs',
        'filters.allCategories': 'All',
        'filters.clear': 'Clear filters ×',
        'status.completed': 'Completed',
        'status.in_progress': 'In Progress',
        'status.archived': 'Archived',
        'card.viewProject': 'View Project ↗',
        'card.code': 'Code </>',
        'about.tag': '// README.md',
        'about.title': 'About me',
        'stats.total': 'Projects',
        'stats.completed': 'Completed',
        'stats.inProgress': 'In Progress',
        'stats.techs': 'Technologies',
        'stack.tag': '// TOOLKIT.config',
        'stack.title': 'Tech Stack',
        'contact.tag': '// PING_ME',
        'contact.title': "Let's build something?",
        'contact.subtitle': 'Open to ideas, collaborations, freelance work, and dev chats.',
        'footer.builtWith': 'Built with vanilla HTML, CSS & JS',
        'footer.backTop': '↑ Top',
        'empty.title': 'No projects found',
        'empty.desc': 'Try adjusting your search or clearing the active filters.',
        'error.title': 'Failed to load projects.json',
        'error.desc':
            'If you opened index.html directly via file://, run it with Live Server, "python -m http.server", or deploy it to GitHub Pages.',
        countLabel: (shown, total) =>
            shown === total
                ? `${total} ${total === 1 ? 'project' : 'projects'}`
                : `${shown} of ${total} projects`,
        categories: {
            web: 'Web App',
            backend: 'Backend / API',
            cli: 'CLI',
            creative: 'Creative',
            tools: 'Tools',
        },
    },
};

/* ==========================================================================
   ESTADO DA APLICAÇÃO
   ========================================================================== */
const STORAGE_KEYS = {
    theme: 'devport-theme',
    lang: 'devport-lang',
};

function readStoredPreference(key) {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}

function storePreference(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch {
        // Preferences remain available for the current session.
    }
}

const prefersLightTheme =
    window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
const storedTheme = readStoredPreference(STORAGE_KEYS.theme);
const storedLang = readStoredPreference(STORAGE_KEYS.lang);

const state = {
    theme: storedTheme === 'light' || (!storedTheme && prefersLightTheme) ? 'light' : 'dark',
    lang: storedLang === 'en' ? 'en' : 'pt',
    projects: [],
    loadError: false,
    filters: {
        search: '',
        category: 'all',
        status: 'all',
        tech: 'all',
    },
};

/* ==========================================================================
   UTILITÁRIOS
   ========================================================================== */
function escapeHtml(value = '') {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function safeUrl(url) {
    if (!url || typeof url !== 'string') return '#';
    const trimmed = url.trim();
    if (/https?:\/\/(?:exemplo\.com|example\.com)/i.test(trimmed)) return '#';
    if (/github\.com\/(?:seu-usuario|your-username)(?:\/|$)/i.test(trimmed)) return '#';
    if (
        trimmed.startsWith('https://') ||
        trimmed.startsWith('http://') ||
        trimmed.startsWith('mailto:') ||
        trimmed.startsWith('./') ||
        trimmed.startsWith('/')
    ) {
        return trimmed;
    }
    return '#';
}

function getLocalized(field, fallback = '') {
    if (!field) return fallback;
    if (typeof field === 'string') return field;
    return field[state.lang] || field.pt || field.en || fallback;
}

function t(key) {
    return I18N[state.lang][key] ?? key;
}

function getCategoryLabel(catKey) {
    return I18N[state.lang].categories[catKey] || catKey;
}

/* Avatar pixel SVG padrão (usado se avatarUrl estiver vazio) */
function createPixelAvatarSvg() {
    return `
    <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" role="img" aria-label="Avatar pixel art">
      <rect width="16" height="16" fill="#0d0a1f"/>
      <rect x="0" y="0" width="16" height="2" fill="#1a123d"/>
      <rect x="0" y="14" width="16" height="2" fill="#1a123d"/>
      <!-- Cabelo / Capuz -->
      <rect x="4" y="2" width="8" height="2" fill="#a855f7"/>
      <rect x="3" y="4" width="10" height="5" fill="#7c3aed"/>
      <!-- Rosto -->
      <rect x="4" y="5" width="8" height="5" fill="#1e1b38"/>
      <!-- Visor Cyber Azul Elétrico -->
      <rect x="4" y="6" width="8" height="2" fill="#00d4ff"/>
      <rect x="5" y="6" width="2" height="1" fill="#e0faff"/>
      <rect x="9" y="6" width="2" height="1" fill="#e0faff"/>
      <!-- Corpo -->
      <rect x="3" y="11" width="10" height="4" fill="#2e2361"/>
      <rect x="5" y="11" width="6" height="4" fill="#a855f7"/>
      <rect x="7" y="12" width="2" height="2" fill="#00d4ff"/>
    </svg>
  `;
}

/* Capa retro-cyber SVG gerada automaticamente quando o projeto não tem imagem */
function createFallbackCoverSvg(project, index = 0) {
    const palettes = [
        ['#190f33', '#0b223d', '#a855f7', '#00d4ff'],
        ['#0f1c38', '#24113b', '#00d4ff', '#c084fc'],
        ['#210f3a', '#0c182e', '#7c3aed', '#38bdf8'],
    ];
    const [bg1, bg2, c1, c2] = palettes[index % palettes.length];
    const title = escapeHtml(getLocalized(project.title).slice(0, 20).toUpperCase());
    const codeId = `PRJ_${String(index + 1).padStart(2, '0')}`;

    return `
    <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title}">
      <defs>
        <linearGradient id="g${index}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
        <pattern id="p${index}" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke="${c1}" stroke-opacity="0.22" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="640" height="360" fill="url(#g${index})"/>
      <rect width="640" height="360" fill="url(#p${index})"/>
      <circle cx="510" cy="95" r="110" fill="${c2}" opacity="0.12"/>
      <circle cx="120" cy="275" r="120" fill="${c1}" opacity="0.16"/>
      <rect x="42" y="210" width="556" height="2" fill="${c2}" opacity="0.55"/>
      <text x="42" y="168" fill="${c2}" font-family="JetBrains Mono, monospace" font-size="16" opacity="0.9">&gt;_ ${codeId}</text>
      <text x="42" y="200" fill="#f3f4ff" font-family="Silkscreen, monospace" font-size="26">${title}</text>
      <rect x="42" y="226" width="90" height="6" fill="${c1}"/>
      <rect x="142" y="226" width="38" height="6" fill="${c2}"/>
    </svg>
  `;
}

/* ==========================================================================
   TEMA & IDIOMA
   ========================================================================== */
function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
        themeColor.setAttribute('content', state.theme === 'dark' ? '#0d0a1f' : '#f4f6ff');
    }
    const iconEl = document.getElementById('theme-icon');
    const labelEl = document.getElementById('theme-label');

    if (state.theme === 'dark') {
        iconEl.textContent = '☀';
        labelEl.textContent = t('controls.light');
        labelEl.setAttribute('data-i18n', 'controls.light');
    } else {
        iconEl.textContent = '☾';
        labelEl.textContent = t('controls.dark');
        labelEl.setAttribute('data-i18n', 'controls.dark');
    }
}

function applyTranslations() {
    document.documentElement.lang = state.lang === 'pt' ? 'pt-BR' : 'en';
    document.getElementById('lang-label').textContent = state.lang.toUpperCase();

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.getAttribute('data-i18n-placeholder');
        el.setAttribute('placeholder', t(key));
    });

    applyTheme();
    renderProfile();
    renderAboutAndStack();
    renderFilterOptions();
    renderProjects();
}

/* ==========================================================================
   RENDERIZAÇÃO
   ========================================================================== */
function renderProfile() {
    document.getElementById('brand-name').textContent = SITE_CONFIG.brand;
    document.getElementById('hero-name').textContent = SITE_CONFIG.name;
    document.getElementById('hero-handle').textContent = SITE_CONFIG.handle;
    document.getElementById('hero-availability').textContent = getLocalized(SITE_CONFIG.availability);
    document.getElementById('hero-role').textContent = getLocalized(SITE_CONFIG.role);
    document.getElementById('hero-bio').textContent = getLocalized(SITE_CONFIG.bio);
    document.getElementById('footer-copyright').textContent = `© ${SITE_CONFIG.year} ${SITE_CONFIG.name}`;

    const avatarWrap = document.getElementById('hero-avatar');
    if (SITE_CONFIG.avatarUrl) {
        avatarWrap.innerHTML = `<img src="${escapeHtml(safeUrl(SITE_CONFIG.avatarUrl))}" alt="${escapeHtml(SITE_CONFIG.name)}" />`;
    } else {
        avatarWrap.innerHTML = createPixelAvatarSvg();
    }

    const renderLinks = (containerId) => {
        const el = document.getElementById(containerId);
        el.innerHTML = SITE_CONFIG.links
            .map((link) => {
                const href = safeUrl(link.url);
                const isMail = href.startsWith('mailto:');
                const attrs = isMail ? '' : ' target="_blank" rel="noopener noreferrer"';
                const cls = link.primary ? 'btn btn--primary' : 'btn';
                return `<a class="${cls}" href="${escapeHtml(href)}"${attrs}>${escapeHtml(link.label)} ${isMail ? '✉' : '↗'}</a>`;
            })
            .join('');
    };

    renderLinks('hero-links');
    renderLinks('footer-links');
}

function renderAboutAndStack() {
    document.getElementById('about-text').textContent = getLocalized(SITE_CONFIG.about);

    const uniqueTechs = new Set();
    state.projects.forEach((p) => (p.tags || []).forEach((tag) => uniqueTechs.add(tag)));

    const completedCount = state.projects.filter((p) => p.status === 'completed').length;
    const inProgressCount = state.projects.filter((p) => p.status === 'in_progress').length;

    const statsEl = document.getElementById('about-stats');
    statsEl.innerHTML = [
        { value: state.projects.length, label: t('stats.total') },
        { value: completedCount, label: t('stats.completed') },
        { value: inProgressCount, label: t('stats.inProgress') },
        { value: uniqueTechs.size || SITE_CONFIG.techStack.reduce((acc, g) => acc + g.items.length, 0), label: t('stats.techs') },
    ]
        .map(
            (item) => `
      <div class="stat-item">
        <span class="stat-item__value">${String(item.value).padStart(2, '0')}</span>
        <span class="stat-item__label">${escapeHtml(item.label)}</span>
      </div>
    `
        )
        .join('');

    const stackEl = document.getElementById('stack-grid');
    stackEl.innerHTML = SITE_CONFIG.techStack
        .map(
            (group) => `
      <div class="panel">
        <h3 class="stack-card__title">&gt; ${escapeHtml(getLocalized(group.title))}</h3>
        <div class="stack-list">
          ${group.items.map((item) => `<span class="stack-chip">${escapeHtml(item)}</span>`).join('')}
        </div>
      </div>
    `
        )
        .join('');
}

function renderFilterOptions() {
    const categories = ['all', ...new Set(state.projects.map((p) => p.category).filter(Boolean))];
    const pillsEl = document.getElementById('category-pills');

    pillsEl.innerHTML = categories
        .map((cat) => {
            const label = cat === 'all' ? t('filters.allCategories') : getCategoryLabel(cat);
            const active = state.filters.category === cat ? ' is-active' : '';
            return `<button type="button" class="pill${active}" data-category="${escapeHtml(cat)}">${escapeHtml(label)}</button>`;
        })
        .join('');

    const techs = [...new Set(state.projects.flatMap((p) => p.tags || []))].sort((a, b) =>
        a.localeCompare(b)
    );
    const techSelect = document.getElementById('tech-filter');
    const currentTech = techs.includes(state.filters.tech) ? state.filters.tech : 'all';
    state.filters.tech = currentTech;

    techSelect.innerHTML =
        `<option value="all">${escapeHtml(t('filters.allTechs'))}</option>` +
        techs
            .map(
                (tech) =>
                    `<option value="${escapeHtml(tech)}"${tech === currentTech ? ' selected' : ''}>${escapeHtml(tech)}</option>`
            )
            .join('');
}

function getFilteredProjects() {
    const query = state.filters.search.trim().toLowerCase();

    return state.projects.filter((project) => {
        if (state.filters.category !== 'all' && project.category !== state.filters.category) {
            return false;
        }
        if (state.filters.status !== 'all' && project.status !== state.filters.status) {
            return false;
        }
        if (state.filters.tech !== 'all' && !(project.tags || []).includes(state.filters.tech)) {
            return false;
        }
        if (query) {
            const haystack = [
                getLocalized(project.title),
                getLocalized(project.description),
                project.title?.pt,
                project.title?.en,
                project.description?.pt,
                project.description?.en,
                getCategoryLabel(project.category),
                String(project.year || ''),
                ...(project.tags || []),
            ]
                .filter(Boolean)
                .join(' ')
                .toLowerCase();

            return haystack.includes(query);
        }
        return true;
    });
}

function renderProjects() {
    const grid = document.getElementById('projects-grid');
    const stateBox = document.getElementById('projects-state');
    const countEl = document.getElementById('projects-count');
    const clearBtn = document.getElementById('clear-filters');

    const hasActiveFilter =
        Boolean(state.filters.search.trim()) ||
        state.filters.category !== 'all' ||
        state.filters.status !== 'all' ||
        state.filters.tech !== 'all';

    clearBtn.hidden = !hasActiveFilter;

    if (state.loadError) {
        grid.innerHTML = '';
        countEl.textContent = I18N[state.lang].countLabel(0, 0);
        stateBox.hidden = false;
        stateBox.innerHTML = `<strong>${escapeHtml(t('error.title'))}</strong><span>${escapeHtml(t('error.desc'))}</span>`;
        return;
    }

    const filtered = getFilteredProjects();
    countEl.textContent = I18N[state.lang].countLabel(filtered.length, state.projects.length);

    if (filtered.length === 0) {
        grid.innerHTML = '';
        stateBox.hidden = false;
        stateBox.innerHTML = `<strong>${escapeHtml(t('empty.title'))}</strong><span>${escapeHtml(t('empty.desc'))}</span>`;
        return;
    }

    stateBox.hidden = true;
    grid.innerHTML = filtered
        .map((project, index) => {
            const title = escapeHtml(getLocalized(project.title));
            const desc = escapeHtml(getLocalized(project.description));
            const category = escapeHtml(getCategoryLabel(project.category));
            const statusKey = ['completed', 'in_progress', 'archived'].includes(project.status)
                ? project.status
                : 'completed';
            const statusLabel = escapeHtml(t(`status.${statusKey}`));
            const year = escapeHtml(project.year || '');
            const rawProjectUrl = safeUrl(project.url);
            const hasProjectUrl = rawProjectUrl !== '#';
            const projectUrl = escapeHtml(rawProjectUrl);
            const hasRepo = Boolean(project.repoUrl && safeUrl(project.repoUrl) !== '#');
            const repoUrl = hasRepo ? escapeHtml(safeUrl(project.repoUrl)) : '';

            const mediaContent = project.image
                ? `<img src="${escapeHtml(safeUrl(project.image))}" alt="${title}" loading="lazy" data-fallback-index="${index}" />`
                : createFallbackCoverSvg(project, index);

            const tagsHtml = (project.tags || [])
                .map(
                    (tag) =>
                        `<button type="button" class="tag" data-tag="${escapeHtml(tag)}">${escapeHtml(tag)}</button>`
                )
                .join('');

            return `
        <article class="project-card">
          ${hasProjectUrl
                    ? `<a href="${projectUrl}" class="project-card__media" target="_blank" rel="noopener noreferrer" aria-label="${title}">
                        ${mediaContent}
                        <div class="project-card__top-badges">
                          <span class="status-badge status-badge--${statusKey}">${statusLabel}</span>
                          ${year ? `<span class="year-badge">${year}</span>` : ''}
                        </div>
                      </a>`
                    : `<div class="project-card__media">
                        ${mediaContent}
                        <div class="project-card__top-badges">
                          <span class="status-badge status-badge--${statusKey}">${statusLabel}</span>
                          ${year ? `<span class="year-badge">${year}</span>` : ''}
                        </div>
                      </div>`
                }

          <div class="project-card__body">
            <span class="project-card__category">// ${category}</span>
            <h3 class="project-card__title">
              ${hasProjectUrl
                    ? `<a href="${projectUrl}" target="_blank" rel="noopener noreferrer">${title}</a>`
                    : title
                }
            </h3>
            <p class="project-card__desc">${desc}</p>

            <div class="project-card__tags">${tagsHtml}</div>

            <div class="project-card__actions">
              ${hasProjectUrl
                    ? `<a href="${projectUrl}" class="btn btn--primary" target="_blank" rel="noopener noreferrer">
                        ${escapeHtml(t('card.viewProject'))}
                      </a>`
                    : ''
                }
              ${hasRepo
                    ? `<a href="${repoUrl}" class="btn" target="_blank" rel="noopener noreferrer">${escapeHtml(t('card.code'))}</a>`
                    : ''
                }
            </div>
          </div>
        </article>
      `;
        })
        .join('');

    // Fallback automático se uma imagem externa/local não carregar
    grid.querySelectorAll('img[data-fallback-index]').forEach((img) => {
        img.addEventListener('error', () => {
            const idx = Number(img.getAttribute('data-fallback-index'));
            const project = filtered[idx];
            if (project) {
                img.outerHTML = createFallbackCoverSvg(project, idx);
            }
        });
    });
}

/* ==========================================================================
   CARREGAMENTO DO projects.json & EVENTOS
   ========================================================================== */
async function loadProjects() {
    try {
        const response = await fetch('./projects.json', { cache: 'no-store' });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        state.projects = Array.isArray(data) ? data : [];
        state.loadError = false;
    } catch (err) {
        console.error('Erro ao carregar projects.json:', err);
        state.projects = [];
        state.loadError = true;
    }

    renderAboutAndStack();
    renderFilterOptions();
    renderProjects();
}

function bindEvents() {
    document.getElementById('theme-toggle').addEventListener('click', () => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        storePreference(STORAGE_KEYS.theme, state.theme);
        applyTheme();
    });

    document.getElementById('lang-toggle').addEventListener('click', () => {
        state.lang = state.lang === 'pt' ? 'en' : 'pt';
        storePreference(STORAGE_KEYS.lang, state.lang);
        applyTranslations();
    });

    document.getElementById('search-input').addEventListener('input', (e) => {
        state.filters.search = e.target.value;
        renderProjects();
    });

    document.getElementById('status-filter').addEventListener('change', (e) => {
        state.filters.status = e.target.value;
        renderProjects();
    });

    document.getElementById('tech-filter').addEventListener('change', (e) => {
        state.filters.tech = e.target.value;
        renderProjects();
    });

    document.getElementById('category-pills').addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-category]');
        if (!btn) return;
        state.filters.category = btn.getAttribute('data-category');
        renderFilterOptions();
        renderProjects();
    });

    // Clicar em uma tag dentro do card aplica o filtro por tecnologia
    document.getElementById('projects-grid').addEventListener('click', (e) => {
        const tagBtn = e.target.closest('button[data-tag]');
        if (!tagBtn) return;
        const tag = tagBtn.getAttribute('data-tag');
        state.filters.tech = state.filters.tech === tag ? 'all' : tag;
        document.getElementById('tech-filter').value = state.filters.tech;
        renderProjects();
    });

    document.getElementById('clear-filters').addEventListener('click', () => {
        state.filters = { search: '', category: 'all', status: 'all', tech: 'all' };
        document.getElementById('search-input').value = '';
        document.getElementById('status-filter').value = 'all';
        document.getElementById('tech-filter').value = 'all';
        renderFilterOptions();
        renderProjects();
    });
}

/* Inicialização */
bindEvents();
applyTranslations();
loadProjects();
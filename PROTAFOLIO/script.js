/**
 * LUIS ENRIQUE ALBARES SORIANO — PORTAFOLIO & BLOG PROFESIONAL
 * Motor Multilingüe (ES/EN/FR/DE/RU/ZH), Filtros de Herramientas & Blog, Lector Modal, Ctrl+K y .VCF
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. ARTÍCULOS DEL BLOG (CON SOPORTE MULTILINGÜE)
     ======================================================================== */
  const BLOG_POSTS = [
    {
      id: 'offline-first-sqlite',
      titleKey: 'post1_title',
      descKey: 'post1_desc',
      catKey: 'blog_filter_movil',
      readTime: '6 min',
      date: '2026',
      bodyEs: `
        <p>En operaciones de campo en Nicaragua y Centroamérica, asumir conectividad constante es uno de los errores más costosos al diseñar aplicaciones móviles. Una app que bloquea la captura cuando cae la señal celular termina siendo reemplazada por cuadernos y hojas sueltas.</p>
        <h4>1. Persistencia local como primera capa (SQLite)</h4>
        <p>Tanto en desarrollo nativo con <strong>Kotlin</strong> (Android Studio) como en multiplataforma con <strong>Flutter</strong>, el principio rector de una arquitectura <em>offline-first</em> es que toda escritura ocurre primero en <strong>SQLite</strong> local con un identificador único (UUID), marca de tiempo UTC y estado de sincronización (<code>PENDING</code>, <code>SYNCED</code>, <code>CONFLICT</code>).</p>
        <pre class="reader-code">-- Cola local de sincronización en SQLite
CREATE TABLE sync_queue (
  id TEXT PRIMARY KEY,
  entity TEXT NOT NULL,
  payload_json TEXT NOT NULL,
  created_at TEXT NOT NULL,
  status TEXT DEFAULT 'PENDING',
  retry_count INTEGER DEFAULT 0
);</pre>
        <h4>2. Sincronización automática e idempotente contra .NET</h4>
        <p>Cuando el dispositivo recupera conexión, un trabajador en segundo plano envía los lotes pendientes a una <strong>API RESTful en ASP.NET Core (C#)</strong>. Cada operación incluye su <code>idempotency_key</code> para que, ante reintentos de red, <strong>SQL Server</strong> o <strong>PostgreSQL (Neon / pgAdmin)</strong> jamás dupliquen un registro operativo.</p>
        <blockquote class="reader-quote">“Los datos son el activo estratégico más valioso de una organización; proteger su integridad comienza en el primer segundo en que se capturan en campo.”</blockquote>
        <h4>3. Beneficios medibles en operación</h4>
        <ul>
          <li><strong>Cero pérdida de información</strong> aun en zonas rurales o bodegas sin cobertura.</li>
          <li><strong>Interfaz instantánea</strong> porque las lecturas y escrituras responden desde disco local.</li>
          <li><strong>Trazabilidad completa</strong> al consolidar cada registro en la nube para analítica gerencial.</li>
        </ul>
      `
    },
    {
      id: 'analitica-predictiva-ia',
      titleKey: 'post2_title',
      descKey: 'post2_desc',
      catKey: 'blog_filter_datos',
      readTime: '5 min',
      date: '2026',
      bodyEs: `
        <p>Muchas organizaciones acumulan miles de registros diarios en bases de datos o libros de Excel, pero solo los consultan cuando ya ocurrió una falla o una caída de rendimiento. Pasar de reportes reactivos a <strong>mantenimiento proactivo</strong> exige conectar buena ingeniería de datos con una capa analítica predictiva.</p>
        <h4>1. Modelado relacional limpio antes de cualquier modelo</h4>
        <p>Ninguna herramienta de Inteligencia Artificial compensa una base de datos desordenada. Usando <strong>SQL Server</strong>, <strong>PostgreSQL</strong> y clientes como <strong>pgAdmin, DBeaver y Navicat</strong>, el primer paso es normalizar catálogos, asegurar integridad referencial y registrar eventos con marcas de tiempo consistentes.</p>
        <h4>2. Supervisión en tiempo real y detección de anomalías</h4>
        <p>Sobre ese histórico estructurado se construye un dashboard centralizado que monitorea el estado operativo en tiempo real. Al comparar ventanas actuales frente a patrones históricos, la capa predictiva identifica desviaciones antes de que se conviertan en paradas críticas.</p>
        <pre class="reader-code">-- Ventana móvil de latencia / alertas en PostgreSQL
SELECT servicio,
       AVG(tiempo_ms) OVER (PARTITION BY servicio ORDER BY registrado_en ROWS BETWEEN 24 PRECEDING AND CURRENT ROW) AS media_24h,
       tiempo_ms AS lectura_actual
FROM telemetria_operativa
ORDER BY registrado_en DESC;</pre>
        <h4>3. Decisiones oportunas y precisas</h4>
        <ul>
          <li>Las alertas tempranas priorizan qué atender hoy en lugar de apagar incendios mañana.</li>
          <li>Se complementa con análisis en <strong>Excel Avanzado</strong> y mapas territoriales en <strong>QGIS</strong> cuando la operación tiene componente geográfico.</li>
        </ul>
      `
    },
    {
      id: 'inventario-flutter-dotnet',
      titleKey: 'post3_title',
      descKey: 'post3_desc',
      catKey: 'blog_filter_devops',
      readTime: '5 min',
      date: '2026',
      bodyEs: `
        <p>Controlar existencias en múltiples bodegas exige que la aplicación móvil usada en piso y la consola web de administración hablen exactamente el mismo idioma transaccional. Si el saldo se calcula solo en el cliente, las discrepancias aparecen en cuestión de días.</p>
        <h4>1. Libro mayor de movimientos (Kardex inmutable)</h4>
        <p>En lugar de sobrescribir una columna <code>stock_actual</code> sin rastro, cada entrada, salida, traslado o ajuste genera un registro auditable dentro de una transacción SQL. Así, las APIs en <strong>C# / ASP.NET Core</strong> (construidas en <strong>Visual Studio</strong>) garantizan trazabilidad completa de quién movió qué, cuándo y en qué almacén.</p>
        <h4>2. Una sola API RESTful para móvil y web</h4>
        <p>El cliente móvil en <strong>Flutter (Dart)</strong> y la interfaz web en <strong>JavaScript / Bootstrap</strong> consumen contratos JSON versionados y validados. Esto evita lógica duplicada y mantiene reglas de negocio centralizadas en el backend.</p>
        <blockquote class="reader-quote">“Un inventario confiable no depende de contar más veces, sino de registrar cada movimiento una sola vez con trazabilidad estricta.”</blockquote>
        <ul>
          <li><strong>Sincronización en tiempo real</strong> entre sucursales y bodegas.</li>
          <li><strong>Control de concurrencia</strong> en base de datos para impedir saldos negativos silenciosos.</li>
          <li><strong>Reportes instantáneos</strong> listos para compras, auditoría y gerencia.</li>
        </ul>
      `
    },
    {
      id: 'devops-docker-linux-ia',
      titleKey: 'post4_title',
      descKey: 'post4_desc',
      catKey: 'blog_filter_devops',
      readTime: '4 min',
      date: '2026',
      bodyEs: `
        <p>El desarrollo asistido por Inteligencia Artificial está redefiniendo el ritmo con el que un ingeniero puede diseñar, prototipar y evolucionar software. Sin embargo, producir código más rápido solo genera valor real cuando está respaldado por disciplina de ingeniería, control de versiones y despliegue reproducible.</p>
        <h4>1. IA como acelerador, criterio de ingeniería como filtro</h4>
        <p>Utilizo flujos asistidos por IA desde <strong>Visual Studio Code</strong> y <strong>Visual Studio</strong> para acelerar tareas repetitivas, validar casos borde y documentar APIs, manteniendo siempre la revisión arquitectónica y las decisiones de seguridad bajo control humano estricto.</p>
        <h4>2. Contenedores Docker, Render, Neon y Linux</h4>
        <p>Empaquetar servicios en contenedores <strong>Docker</strong> sobre <strong>servidores Linux</strong> o desplegar continuamente en <strong>Render</strong> con <strong>PostgreSQL serverless en Neon</strong> elimina el clásico problema de "en mi máquina funciona".</p>
        <pre class="reader-code"># Flujo mínimo reproducible de despliegue
git pull origin main
docker compose build --pull
docker compose up -d --remove-orphans</pre>
        <ul>
          <li>Tiempos de entrega optimizados sin sacrificar mantenibilidad.</li>
          <li>Entornos consistentes entre desarrollo, pruebas y producción en la nube.</li>
        </ul>
      `
    },
    {
      id: 'scrum-product-ux',
      titleKey: 'post5_title',
      descKey: 'post5_desc',
      catKey: 'blog_filter_producto',
      readTime: '4 min',
      date: '2026',
      bodyEs: `
        <p>Un sistema técnicamente brillante puede fracasar si resuelve el problema equivocado o si su interfaz genera fricción diaria para quien lo opera. Combinar <strong>Project Ownership</strong>, metodología <strong>Scrum</strong> y <strong>Diseño UX</strong> cierra esa brecha desde el día uno.</p>
        <h4>1. Escuchar el negocio antes de abrir el editor</h4>
        <p>Mi experiencia en atención consultiva comercial y consultoría freelance confirmó una regla simple: los usuarios no piden "microservicios" ni "joins"; necesitan cerrar caja sin errores, localizar inventario rápido o recibir alertas antes de perder una venta.</p>
        <h4>2. Entregas iterativas con feedback real</h4>
        <ul>
          <li><strong>Priorización basada en impacto:</strong> atacar primero el cuello de botella que más valor operativo destraba.</li>
          <li><strong>Diseño UX claro:</strong> menos pasos, jerarquía visual limpia y validación directa con usuarios finales.</li>
          <li><strong>Mejora continua:</strong> medir uso real, ajustar en el siguiente sprint y mantener deuda técnica controlada.</li>
        </ul>
      `
    }
  ];

  /* ========================================================================
     2. TOAST DE NOTIFICACIÓN
     ======================================================================== */
  const toastEl = document.getElementById('monoToast');
  const toastMsg = document.getElementById('monoToastMsg');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl || !toastMsg) return;
    toastMsg.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  /* ========================================================================
     3. MOTOR MULTILINGÜE DE 6 IDIOMAS (ES / EN / FR / DE / RU / ZH)
     ======================================================================== */
  const I18N = window.PORTFOLIO_I18N || {};
  const langSelector = document.getElementById('langSelector');
  let currentLang = localStorage.getItem('luisBlogLang') || 'es';
  if (!I18N[currentLang]) currentLang = 'es';

  function t(key) {
    const dict = I18N[currentLang] || I18N.es || {};
    return dict[key] !== undefined ? dict[key] : ((I18N.es && I18N.es[key]) || key);
  }

  function applyLanguage(lang, notify = false) {
    if (!I18N[lang]) lang = 'es';
    currentLang = lang;
    localStorage.setItem('luisBlogLang', lang);
    const dict = I18N[lang];

    if (dict._meta) {
      document.documentElement.lang = dict._meta.htmlLang || lang;
      if (dict._meta.pageTitle) document.title = dict._meta.pageTitle;
    }

    if (langSelector && langSelector.value !== lang) {
      langSelector.value = lang;
    }

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (k && dict[k] !== undefined) el.textContent = dict[k];
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const k = el.getAttribute('data-i18n-html');
      if (k && dict[k] !== undefined) el.innerHTML = dict[k];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (k && dict[k] !== undefined) el.setAttribute('placeholder', dict[k]);
    });

    updateThemeLabel();
    if (typeof refreshOpenModalsOnLangChange === 'function') {
      refreshOpenModalsOnLangChange();
    }
    if (notify && dict.toast_lang) {
      showToast(dict.toast_lang);
    }
  }

  if (langSelector) {
    langSelector.addEventListener('change', () => {
      applyLanguage(langSelector.value, true);
    });
  }

  /* ========================================================================
     4. MODO CLARO ⇄ MODO OSCURO & TONO DEL RETRATO
     ======================================================================== */
  const btnToggleTheme = document.getElementById('btnToggleTheme');
  const themeToggleLabel = document.getElementById('themeToggleLabel');

  function updateThemeLabel() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (themeToggleLabel) {
      themeToggleLabel.textContent = isDark ? t('util_light') : t('util_dark');
    }
  }

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    localStorage.setItem('luisBlogTheme', isDark ? 'dark' : 'light');
    updateThemeLabel();
  }

  applyTheme(localStorage.getItem('luisBlogTheme') || 'light');

  if (btnToggleTheme) {
    btnToggleTheme.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      showToast(next === 'dark' ? t('util_dark') : t('util_light'));
    });
  }

  const portraitFrame = document.getElementById('portraitFrame');
  const btnTogglePhotoTone = document.getElementById('btnTogglePhotoTone');
  const photoToneLabel = document.getElementById('photoToneLabel');
  if (portraitFrame && btnTogglePhotoTone) {
    btnTogglePhotoTone.addEventListener('click', () => {
      const isBw = portraitFrame.classList.toggle('is-bw');
      if (photoToneLabel) photoToneLabel.textContent = isBw ? 'Color' : 'B&N';
    });
  }

  /* ========================================================================
     5. NAVBAR, MENÚ MÓVIL, PROGRESO DE LECTURA Y BACK TO TOP
     ======================================================================== */
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const scrollBar = document.getElementById('scrollProgressBar');
  const backTopBtn = document.getElementById('backTopBtn');
  const navLinks = Array.from(document.querySelectorAll('.nav-menu .nav-link'));
  const trackedSections = ['perfil', 'blog', 'herramientas', 'proyectos', 'experiencia', 'contacto']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const open = navMenu.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuToggle.innerHTML = open ? '<i class="bi bi-x-lg"></i>' : '<i class="bi bi-list"></i>';
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.innerHTML = '<i class="bi bi-list"></i>';
      });
    });
  }

  function onScrollUpdate() {
    const y = window.scrollY || 0;
    if (navbar) navbar.classList.toggle('scrolled', y > 20);
    if (backTopBtn) backTopBtn.classList.toggle('visible', y > 420);

    if (scrollBar) {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0;
      scrollBar.style.width = `${pct}%`;
    }

    let currentId = trackedSections[0] ? trackedSections[0].id : 'perfil';
    trackedSections.forEach(sec => {
      if (sec.offsetTop - 140 <= y) currentId = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', onScrollUpdate, { passive: true });
  onScrollUpdate();

  if (backTopBtn) {
    backTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ========================================================================
     6. FILTROS Y BUSCADOR DE HERRAMIENTAS, LENGUAJES Y FRAMEWORKS
     ======================================================================== */
  let activeToolCat = 'all';
  const toolFilterBtns = Array.from(document.querySelectorAll('#toolsFilterPills .filter-pill'));
  const toolsSearchInput = document.getElementById('toolsSearchInput');
  const toolCards = Array.from(document.querySelectorAll('#toolsGrid .tool-card'));
  const toolsEmptyState = document.getElementById('toolsEmptyState');
  const btnResetTools = document.getElementById('btnResetTools');

  function applyToolsFilters() {
    const q = (toolsSearchInput ? toolsSearchInput.value : '').trim().toLowerCase();
    let visible = 0;

    toolCards.forEach(card => {
      const cat = card.getAttribute('data-tool-cat') || '';
      const tags = (card.getAttribute('data-tool-tags') || '') + ' ' + (card.textContent || '');
      const match = (activeToolCat === 'all' || cat === activeToolCat) && (!q || tags.toLowerCase().includes(q));
      card.classList.toggle('is-hidden', !match);
      if (match) visible++;
    });

    if (toolsEmptyState) {
      toolsEmptyState.classList.toggle('visible', visible === 0);
    }
  }

  toolFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeToolCat = btn.getAttribute('data-tool-cat') || 'all';
      toolFilterBtns.forEach(b => b.classList.toggle('active', b === btn));
      applyToolsFilters();
    });
  });

  if (toolsSearchInput) toolsSearchInput.addEventListener('input', applyToolsFilters);
  if (btnResetTools) {
    btnResetTools.addEventListener('click', () => {
      activeToolCat = 'all';
      if (toolsSearchInput) toolsSearchInput.value = '';
      toolFilterBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-tool-cat') === 'all'));
      applyToolsFilters();
    });
  }

  /* ========================================================================
     6.5 MODAL DETALLE DE HERRAMIENTAS / LENGUAJES / FRAMEWORKS
     ======================================================================== */
  const TOOLS_META = window.PORTFOLIO_TOOLS_META || {};
  const toolModalBackdrop = document.getElementById('toolModalBackdrop');
  const toolModalCounter = document.getElementById('toolModalCounter');
  const toolModalFooterCount = document.getElementById('toolModalFooterCount');
  const toolModalLogo = document.getElementById('toolModalLogo');
  const toolModalCat = document.getElementById('toolModalCat');
  const toolModalTitle = document.getElementById('toolModalTitle');
  const toolModalLayer = document.getElementById('toolModalLayer');
  const toolModalCadence = document.getElementById('toolModalCadence');
  const toolModalRel = document.getElementById('toolModalRel');
  const toolModalDesc = document.getElementById('toolModalDesc');
  const toolModalUses = document.getElementById('toolModalUses');
  const toolModalRelatedSec = document.getElementById('toolModalRelatedSec');
  const toolModalRelated = document.getElementById('toolModalRelated');
  const toolModalCaseBox = document.getElementById('toolModalCaseBox');
  const toolModalCaseTitle = document.getElementById('toolModalCaseTitle');
  const toolModalCaseBtn = document.getElementById('toolModalCaseBtn');
  const btnCloseToolModal = document.getElementById('btnCloseToolModal');
  const btnPrevTool = document.getElementById('btnPrevTool');
  const btnNextTool = document.getElementById('btnNextTool');

  const toolIdToIdx = {};
  toolCards.forEach((card, idx) => {
    const id = card.getAttribute('data-tool-id');
    if (id) toolIdToIdx[id] = idx;
  });

  let activeToolIdx = 0;
  let activeToolCasePostId = null;

  function openToolModal(idxOrId) {
    const idx = typeof idxOrId === 'number'
      ? idxOrId
      : (toolIdToIdx[idxOrId] !== undefined ? toolIdToIdx[idxOrId] : -1);
    const card = toolCards[idx];
    if (!card || !toolModalBackdrop) return;
    activeToolIdx = idx;

    const toolId = card.getAttribute('data-tool-id') || '';
    const meta = TOOLS_META[toolId] || null;
    const counterText = `${String(idx + 1).padStart(2, '0')} / ${String(toolCards.length).padStart(2, '0')}`;
    if (toolModalCounter) toolModalCounter.textContent = counterText;
    if (toolModalFooterCount) toolModalFooterCount.textContent = counterText;

    const logoBox = card.querySelector('.tool-logo-box');
    if (toolModalLogo && logoBox) {
      toolModalLogo.innerHTML = logoBox.innerHTML;
      toolModalLogo.style.background = logoBox.style.background || '';
      toolModalLogo.style.borderColor = logoBox.style.borderColor || '';
    }
    if (toolModalTitle) toolModalTitle.textContent = card.getAttribute('data-tool-name') || '';
    if (toolModalCat) toolModalCat.textContent = t(card.getAttribute('data-tool-cat-key') || 'cat_lang');
    if (toolModalRel) toolModalRel.textContent = t(card.getAttribute('data-tool-rel-key') || '');
    if (toolModalDesc) toolModalDesc.textContent = t(card.getAttribute('data-tool-desc-key') || '');

    if (toolModalLayer) {
      toolModalLayer.textContent = meta && meta.layerKey ? t(meta.layerKey) : t(card.getAttribute('data-tool-cat-key') || 'cat_lang');
    }
    if (toolModalCadence) {
      toolModalCadence.textContent = meta && meta.cadenceKey ? t(meta.cadenceKey) : t('cadence_core');
    }

    if (toolModalUses) {
      toolModalUses.innerHTML = '';
      const usesList = (meta && meta.uses && (meta.uses[currentLang] || meta.uses.es)) || [];
      usesList.forEach(itemText => {
        const li = document.createElement('li');
        const icon = document.createElement('i');
        icon.className = 'bi bi-check-circle-fill';
        icon.setAttribute('aria-hidden', 'true');
        const span = document.createElement('span');
        span.textContent = itemText;
        li.appendChild(icon);
        li.appendChild(span);
        toolModalUses.appendChild(li);
      });
    }

    if (toolModalRelated && toolModalRelatedSec) {
      toolModalRelated.innerHTML = '';
      const relatedIds = (meta && Array.isArray(meta.related)) ? meta.related.filter(id => toolIdToIdx[id] !== undefined) : [];
      toolModalRelatedSec.style.display = relatedIds.length ? '' : 'none';
      relatedIds.forEach(relId => {
        const relCard = toolCards[toolIdToIdx[relId]];
        const shortLabel = (relCard && relCard.querySelector('h3') && relCard.querySelector('h3').textContent)
          || (relCard && relCard.getAttribute('data-tool-name'))
          || relId;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tool-related-btn';
        btn.setAttribute('data-jump-tool', relId);
        btn.innerHTML = `<span></span><i class="bi bi-arrow-up-right" aria-hidden="true"></i>`;
        btn.querySelector('span').textContent = shortLabel;
        btn.addEventListener('click', () => openToolModal(relId));
        toolModalRelated.appendChild(btn);
      });
    }

    activeToolCasePostId = null;
    if (toolModalCaseBox) {
      const matchedPost = meta && meta.postId ? BLOG_POSTS.find(p => p.id === meta.postId) : null;
      if (matchedPost) {
        activeToolCasePostId = matchedPost.id;
        if (toolModalCaseTitle) toolModalCaseTitle.textContent = t(matchedPost.titleKey);
        toolModalCaseBox.style.display = 'flex';
      } else {
        toolModalCaseBox.style.display = 'none';
      }
    }

    toolModalBackdrop.classList.add('open');
    toolModalBackdrop.setAttribute('aria-hidden', 'false');
    toolModalBackdrop.scrollTop = 0;
    document.body.style.overflow = 'hidden';
  }

  function closeToolModal() {
    if (!toolModalBackdrop) return;
    toolModalBackdrop.classList.remove('open');
    toolModalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (toolModalCaseBtn) {
    toolModalCaseBtn.addEventListener('click', () => {
      const targetPostId = activeToolCasePostId;
      if (!targetPostId) return;
      closeToolModal();
      openPost(targetPostId);
    });
  }

  toolCards.forEach((card, idx) => {
    card.addEventListener('click', () => openToolModal(idx));
  });

  if (btnCloseToolModal) btnCloseToolModal.addEventListener('click', closeToolModal);
  if (toolModalBackdrop) {
    toolModalBackdrop.addEventListener('click', (e) => {
      if (e.target === toolModalBackdrop) closeToolModal();
    });
  }
  if (btnPrevTool) btnPrevTool.addEventListener('click', () => openToolModal((activeToolIdx - 1 + toolCards.length) % toolCards.length));
  if (btnNextTool) btnNextTool.addEventListener('click', () => openToolModal((activeToolIdx + 1) % toolCards.length));

  /* ========================================================================
     6.6 VISOR LIGHTBOX HD DE CERTIFICADOS OFICIALES (PROTAFOLIO/certificados/)
     ======================================================================== */
  const CERTIFICATES = [
    {
      id: 'scrum',
      titleKey: 'cert_inatec_scrum',
      issuer: 'Centro Nacional de Innovación y Tecnología Francisco "El Chele" Moreno (INATEC)',
      meta: 'Presencial · 40 horas · 20 Abr – 27 May 2026 · Reg. No. 001487 · Folio 052',
      preview: 'certificados/Scrum-preview.jpg',
      original: 'certificados/Scrum.pdf',
      isPdf: true
    },
    {
      id: 'git',
      titleKey: 'cert_inatec_git',
      issuer: 'Centro Nacional de Innovación y Tecnología Francisco "El Chele" Moreno (INATEC)',
      meta: 'Presencial · 60 horas · 21 Abr – 28 May 2026 · Reg. No. 001314 · Folio 046',
      preview: 'certificados/Git-preview.jpg',
      original: 'certificados/Git.pdf',
      isPdf: true
    },
    {
      id: 'ux',
      titleKey: 'cert_inatec_ux',
      issuer: 'Centro Nacional de Innovación y Tecnología Francisco "El Chele" Moreno (INATEC)',
      meta: 'Presencial · 40 horas · 21 Abr – 28 May 2026 · Reg. No. 001400 · Folio 049',
      preview: 'certificados/Experiencia-preview.jpg',
      original: 'certificados/Experiencia.pdf',
      isPdf: true
    },
    {
      id: 'cyber',
      titleKey: 'cert_cisco_cyber',
      issuer: 'Cisco Networking Academy',
      meta: '14 Sep 2026 · Cert ID: d0dd7ca7-9f02-470c-ab59-d9dd363f55f5',
      preview: 'certificados/1790222639283.jpg',
      original: 'certificados/1790222639283.jpg',
      isPdf: false
    },
    {
      id: 'net',
      titleKey: 'cert_cisco_net',
      issuer: 'Cisco Networking Academy',
      meta: '13 Sep 2026 · Cert ID: 76ce9126-0152-4d4e-ada7-22958f180d63',
      preview: 'certificados/1790223081693.jpg',
      original: 'certificados/1790223081693.jpg',
      isPdf: false
    },
    {
      id: 'iot',
      titleKey: 'cert_cisco_iot',
      issuer: 'Cisco Networking Academy',
      meta: '13 Sep 2026 · Cert ID: 5fdacf26-b5c3-4ff9-b0db-b5b693a24252',
      preview: 'certificados/1790223216169.jpg',
      original: 'certificados/1790223216169.jpg',
      isPdf: false
    }
  ];

  const certModalBackdrop = document.getElementById('certModalBackdrop');
  const certModalCounter = document.getElementById('certModalCounter');
  const certModalImg = document.getElementById('certModalImg');
  const certModalTitle = document.getElementById('certModalTitle');
  const certModalMeta = document.getElementById('certModalMeta');
  const certModalOpenOrig = document.getElementById('certModalOpenOrig');
  const certModalOrigLabel = document.getElementById('certModalOrigLabel');
  const btnCloseCertModal = document.getElementById('btnCloseCertModal');
  const btnPrevCert = document.getElementById('btnPrevCert');
  const btnNextCert = document.getElementById('btnNextCert');
  let activeCertIdx = 0;

  function openCertModal(certIdOrIdx) {
    const idx = typeof certIdOrIdx === 'number'
      ? certIdOrIdx
      : CERTIFICATES.findIndex(c => c.id === certIdOrIdx);
    if (idx < 0 || !CERTIFICATES[idx] || !certModalBackdrop) return;
    activeCertIdx = idx;
    const cert = CERTIFICATES[idx];

    if (certModalCounter) certModalCounter.textContent = `0${idx + 1} / 0${CERTIFICATES.length}`;
    if (certModalImg) {
      certModalImg.src = cert.preview;
      certModalImg.alt = t(cert.titleKey);
    }
    if (certModalTitle) certModalTitle.textContent = t(cert.titleKey);
    if (certModalMeta) certModalMeta.textContent = `${cert.issuer} • ${cert.meta}`;
    if (certModalOpenOrig) certModalOpenOrig.href = cert.original;
    if (certModalOrigLabel) certModalOrigLabel.textContent = cert.isPdf ? t('cert_download_pdf') : t('cert_open_img');

    certModalBackdrop.classList.add('open');
    certModalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCertModal() {
    if (!certModalBackdrop) return;
    certModalBackdrop.classList.remove('open');
    certModalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-cert]').forEach(btn => {
    btn.addEventListener('click', () => openCertModal(btn.getAttribute('data-open-cert')));
  });

  if (btnCloseCertModal) btnCloseCertModal.addEventListener('click', closeCertModal);
  if (certModalBackdrop) {
    certModalBackdrop.addEventListener('click', (e) => {
      if (e.target === certModalBackdrop) closeCertModal();
    });
  }
  if (btnPrevCert) btnPrevCert.addEventListener('click', () => openCertModal((activeCertIdx - 1 + CERTIFICATES.length) % CERTIFICATES.length));
  if (btnNextCert) btnNextCert.addEventListener('click', () => openCertModal((activeCertIdx + 1) % CERTIFICATES.length));

  /* ========================================================================
     7. BLOG: FILTROS, BUSCADOR Y LECTOR EDITORIAL DE ARTÍCULOS
     ======================================================================== */
  let activeBlogCat = 'all';
  const blogFilterBtns = Array.from(document.querySelectorAll('#blogFilterPills .filter-pill'));
  const blogSearchInput = document.getElementById('blogSearchInput');
  const blogArticles = Array.from(document.querySelectorAll('[data-post-id]'));
  const blogEmptyState = document.getElementById('blogEmptyState');
  const btnResetBlog = document.getElementById('btnResetBlog');

  function applyBlogFilters() {
    const q = (blogSearchInput ? blogSearchInput.value : '').trim().toLowerCase();
    let visibleCount = 0;

    blogArticles.forEach(el => {
      const cat = el.getAttribute('data-blog-cat') || '';
      const txt = (el.textContent || '').toLowerCase();
      const match = (activeBlogCat === 'all' || cat === activeBlogCat) && (!q || txt.includes(q));
      el.classList.toggle('is-hidden', !match);
      if (match) visibleCount++;
    });

    if (blogEmptyState) {
      blogEmptyState.classList.toggle('visible', visibleCount === 0);
    }
  }

  blogFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeBlogCat = btn.getAttribute('data-blog-cat') || 'all';
      blogFilterBtns.forEach(b => b.classList.toggle('active', b === btn));
      applyBlogFilters();
    });
  });

  if (blogSearchInput) blogSearchInput.addEventListener('input', applyBlogFilters);
  if (btnResetBlog) {
    btnResetBlog.addEventListener('click', () => {
      activeBlogCat = 'all';
      if (blogSearchInput) blogSearchInput.value = '';
      blogFilterBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-blog-cat') === 'all'));
      applyBlogFilters();
    });
  }

  const readerBackdrop = document.getElementById('readerBackdrop');
  const readerMetaTop = document.getElementById('readerMetaTop');
  const readerCategory = document.getElementById('readerCategory');
  const readerTitle = document.getElementById('readerTitle');
  const readerBylineSub = document.getElementById('readerBylineSub');
  const readerContent = document.getElementById('readerContent');
  const btnCloseReader = document.getElementById('btnCloseReader');
  const btnCopyPostLink = document.getElementById('btnCopyPostLink');
  const btnNextPost = document.getElementById('btnNextPost');
  const btnReaderContact = document.getElementById('btnReaderContact');
  let activePostIdx = 0;

  function openPost(postId) {
    const idx = BLOG_POSTS.findIndex(p => p.id === postId);
    if (idx === -1 || !readerBackdrop) return;
    activePostIdx = idx;
    const post = BLOG_POSTS[idx];

    const localizedTitle = t(post.titleKey);
    const localizedDesc = t(post.descKey);
    const localizedCat = t(post.catKey);

    if (readerMetaTop) readerMetaTop.textContent = `0${idx + 1} // ${post.readTime.toUpperCase()}`;
    if (readerCategory) readerCategory.textContent = localizedCat;
    if (readerTitle) readerTitle.textContent = localizedTitle;
    if (readerBylineSub) readerBylineSub.textContent = `UNAN-León · ${post.date} · ${post.readTime}`;

    if (readerContent) {
      const langSummaryBanner = currentLang !== 'es'
        ? `<blockquote class="reader-quote">${localizedDesc}</blockquote>`
        : '';
      readerContent.innerHTML = langSummaryBanner + post.bodyEs;
    }

    readerBackdrop.classList.add('open');
    readerBackdrop.setAttribute('aria-hidden', 'false');
    readerBackdrop.scrollTop = 0;
    document.body.style.overflow = 'hidden';
  }

  function closeReader() {
    if (!readerBackdrop) return;
    readerBackdrop.classList.remove('open');
    readerBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  blogArticles.forEach(article => {
    const id = article.getAttribute('data-post-id');
    article.addEventListener('click', () => openPost(id));
    article.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPost(id);
      }
    });
  });

  document.querySelectorAll('[data-open-post]').forEach(btn => {
    btn.addEventListener('click', () => openPost(btn.getAttribute('data-open-post')));
  });

  if (btnCloseReader) btnCloseReader.addEventListener('click', closeReader);
  if (btnReaderContact) btnReaderContact.addEventListener('click', closeReader);
  if (readerBackdrop) {
    readerBackdrop.addEventListener('click', (e) => {
      if (e.target === readerBackdrop) closeReader();
    });
  }

  if (btnNextPost) {
    btnNextPost.addEventListener('click', () => {
      const next = (activePostIdx + 1) % BLOG_POSTS.length;
      openPost(BLOG_POSTS[next].id);
    });
  }

  if (btnCopyPostLink) {
    btnCopyPostLink.addEventListener('click', async () => {
      const post = BLOG_POSTS[activePostIdx];
      const url = `${window.location.origin}${window.location.pathname}#post=${post.id}`;
      try {
        await navigator.clipboard.writeText(url);
        showToast(t('reader_copy_link'));
      } catch (err) {
        showToast(url);
      }
    });
  }

  if (window.location.hash.startsWith('#post=')) {
    const targetPost = window.location.hash.replace('#post=', '').trim();
    if (targetPost) openPost(targetPost);
  }

  /* ========================================================================
     8. COPIAR AL PORTAPAPELES & DESCARGAR .VCF
     ======================================================================== */
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const val = btn.getAttribute('data-copy') || '';
      try {
        await navigator.clipboard.writeText(val);
        showToast(`${t('btn_copy')}: ${val}`);
      } catch (err) {
        showToast(val);
      }
    });
  });

  function downloadVCard() {
    const vcf = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:Albares Soriano;Luis Enrique;;;Ing.',
      'FN:Luis Enrique Albares Soriano',
      'TITLE:Ingeniero en Sistemas — Desarrollo de Software y Análisis de Datos',
      'TEL;TYPE=CELL,VOICE:+50577821952',
      'EMAIL;TYPE=INTERNET:luisenrriquealvaressori@gmail.com',
      'ADR;TYPE=WORK:;;El Viejo;Chinandega;;;Nicaragua',
      'URL:https://www.linkedin.com/in/luis-enrrique-albares-soriano-55396628b',
      'NOTE:C#, Java, JavaScript, Kotlin, PHP, Dart, .NET, Flutter, Docker, Render, Neon, pgAdmin, DBeaver, Navicat, QGIS.',
      'END:VCARD'
    ].join('\r\n');

    const blob = new Blob([vcf], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Luis_Enrique_Albares_Soriano.vcf';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('.VCF');
  }

  ['btnDownloadVcfTop', 'btnHeroSaveVcf', 'btnFooterSaveVcf'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', downloadVCard);
  });

  /* ========================================================================
     9. FORMULARIO DE CONTACTO DIRECTO (WHATSAPP & CORREO)
     ======================================================================== */
  const contactForm = document.getElementById('contactDirectForm');
  const btnSendEmailForm = document.getElementById('btnSendEmailForm');

  function getContactPayload() {
    const name = (document.getElementById('cfName')?.value || '').trim();
    const topic = (document.getElementById('cfTopic')?.value || '').trim();
    const msg = (document.getElementById('cfMessage')?.value || '').trim();
    return { name, topic, msg };
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const { name, topic, msg } = getContactPayload();
      const text = `Hola Luis Enrique, soy ${name}.\nTema: ${topic}\n\n${msg}`;
      window.open(`https://wa.me/50577821952?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      showToast('WhatsApp');
    });
  }

  if (btnSendEmailForm) {
    btnSendEmailForm.addEventListener('click', () => {
      const { name, topic, msg } = getContactPayload();
      if (!name || !msg) {
        showToast(t('form_desc'));
        return;
      }
      const subject = `[Portfolio] ${topic} — ${name}`;
      const body = `Hola Luis Enrique,\n\nSoy ${name}.\nTema: ${topic}\n\n${msg}`;
      window.location.href = `mailto:luisenrriquealvaressori@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }

  /* ========================================================================
     10. COMMAND PALETTE (CTRL+K)
     ======================================================================== */
  const cmdBackdrop = document.getElementById('cmdBackdrop');
  const cmdInput = document.getElementById('cmdInput');
  const cmdList = document.getElementById('cmdList');
  const btnOpenCmd = document.getElementById('btnOpenCmd');
  const btnCloseCmd = document.getElementById('btnCloseCmd');

  function getCmdItems() {
    return [
      { title: t('nav_profile'), sub: 'Luis Enrique Albares Soriano', tag: '00', action: () => { window.location.hash = '#perfil'; } },
      { title: t('blog_title'), sub: t('blog_filter_all'), tag: t('nav_blog'), action: () => { window.location.hash = '#blog'; } },
      { title: t('tools_title'), sub: 'C#, Java, JS, Kotlin, PHP, Docker, Render, Neon, pgAdmin, DBeaver, Navicat, QGIS', tag: t('nav_tools'), action: () => { window.location.hash = '#herramientas'; } },
      { title: t('proj_title'), sub: 'IA · Flutter · Offline-First', tag: t('nav_projects'), action: () => { window.location.hash = '#proyectos'; } },
      { title: t('exp_title'), sub: 'Full Stack · Claro · UNAN-León · Hackathon & Rally 2026', tag: t('nav_experience'), action: () => { window.location.hash = '#experiencia'; } },
      { title: t('util_cv'), sub: 'cv.html', tag: 'PDF', action: () => { window.location.href = 'cv.html'; } },
      { title: t('btn_dl_vcf'), sub: '+505 7782-1952 · luisenrriquealvaressori@gmail.com', tag: '.VCF', action: downloadVCard },
      ...CERTIFICATES.map(c => ({
        title: t(c.titleKey),
        sub: c.issuer,
        tag: 'Cert',
        action: () => openCertModal(c.id)
      })),
      ...toolCards.map((card, idx) => ({
        title: card.getAttribute('data-tool-name') || '',
        sub: t(card.getAttribute('data-tool-rel-key') || ''),
        tag: t(card.getAttribute('data-tool-cat-key') || 'cat_lang'),
        action: () => openToolModal(idx)
      })),
      ...BLOG_POSTS.map(p => ({
        title: t(p.titleKey),
        sub: `${t(p.catKey)} · ${p.readTime}`,
        tag: t('nav_blog'),
        action: () => openPost(p.id)
      }))
    ];
  }

  let cmdFiltered = [];
  let cmdActiveIdx = 0;

  function renderCmd(query = '') {
    if (!cmdList) return;
    const allItems = getCmdItems();
    const q = query.trim().toLowerCase();
    cmdFiltered = q
      ? allItems.filter(item => `${item.title} ${item.sub} ${item.tag}`.toLowerCase().includes(q))
      : allItems;
    cmdActiveIdx = 0;

    if (!cmdFiltered.length) {
      cmdList.innerHTML = `<div style="padding:20px;text-align:center;color:var(--ink-muted);font-size:0.86rem;">${t('tools_empty')}</div>`;
      return;
    }

    cmdList.innerHTML = cmdFiltered.map((it, idx) => `
      <button type="button" class="cmd-item ${idx === 0 ? 'active' : ''}" data-cmd-idx="${idx}">
        <span>
          <span class="cmd-item-title">${it.title}</span>
          <span class="cmd-item-sub">${it.sub}</span>
        </span>
        <span class="cmd-tag">${it.tag}</span>
      </button>
    `).join('');

    cmdList.querySelectorAll('.cmd-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = Number(btn.getAttribute('data-cmd-idx'));
        closeCmd();
        if (cmdFiltered[i]) cmdFiltered[i].action();
      });
    });
  }

  function openCmd() {
    if (!cmdBackdrop) return;
    cmdBackdrop.classList.add('open');
    cmdBackdrop.setAttribute('aria-hidden', 'false');
    renderCmd('');
    if (cmdInput) {
      cmdInput.value = '';
      setTimeout(() => cmdInput.focus(), 30);
    }
  }

  function closeCmd() {
    if (!cmdBackdrop) return;
    cmdBackdrop.classList.remove('open');
    cmdBackdrop.setAttribute('aria-hidden', 'true');
  }

  if (btnOpenCmd) btnOpenCmd.addEventListener('click', openCmd);
  if (btnCloseCmd) btnCloseCmd.addEventListener('click', closeCmd);
  if (cmdBackdrop) {
    cmdBackdrop.addEventListener('click', (e) => {
      if (e.target === cmdBackdrop) closeCmd();
    });
  }

  if (cmdInput) {
    cmdInput.addEventListener('input', () => renderCmd(cmdInput.value));
    cmdInput.addEventListener('keydown', (e) => {
      const nodes = Array.from(cmdList.querySelectorAll('.cmd-item'));
      if (!nodes.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        cmdActiveIdx = (cmdActiveIdx + 1) % nodes.length;
        nodes.forEach((n, i) => n.classList.toggle('active', i === cmdActiveIdx));
        nodes[cmdActiveIdx].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        cmdActiveIdx = (cmdActiveIdx - 1 + nodes.length) % nodes.length;
        nodes.forEach((n, i) => n.classList.toggle('active', i === cmdActiveIdx));
        nodes[cmdActiveIdx].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const chosen = cmdFiltered[cmdActiveIdx];
        closeCmd();
        if (chosen) chosen.action();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdBackdrop && cmdBackdrop.classList.contains('open')) closeCmd();
      else openCmd();
    } else if (e.key === 'Escape') {
      if (cmdBackdrop && cmdBackdrop.classList.contains('open')) closeCmd();
      if (readerBackdrop && readerBackdrop.classList.contains('open')) closeReader();
      if (toolModalBackdrop && toolModalBackdrop.classList.contains('open')) closeToolModal();
      if (certModalBackdrop && certModalBackdrop.classList.contains('open')) closeCertModal();
    } else if (certModalBackdrop && certModalBackdrop.classList.contains('open')) {
      if (e.key === 'ArrowRight') openCertModal((activeCertIdx + 1) % CERTIFICATES.length);
      if (e.key === 'ArrowLeft') openCertModal((activeCertIdx - 1 + CERTIFICATES.length) % CERTIFICATES.length);
    } else if (toolModalBackdrop && toolModalBackdrop.classList.contains('open')) {
      if (e.key === 'ArrowRight') openToolModal((activeToolIdx + 1) % toolCards.length);
      if (e.key === 'ArrowLeft') openToolModal((activeToolIdx - 1 + toolCards.length) % toolCards.length);
    }
  });

  /* ========================================================================
     11. SCROLL REVEAL CALMO + PROTECCIÓN DE IMPRESIÓN + INIT IDIOMA
     ======================================================================== */
  const revealNodes = Array.from(document.querySelectorAll('.reveal'));
  function revealInViewportNow() {
    const vh = window.innerHeight || 900;
    revealNodes.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh + 120) {
        el.classList.add('is-visible');
      }
    });
  }

  if ('IntersectionObserver' in window && revealNodes.length) {
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.02, rootMargin: '80px 0px' });
    revealNodes.forEach(el => obs.observe(el));

    revealInViewportNow();
    window.addEventListener('hashchange', () => setTimeout(revealInViewportNow, 60));
    window.addEventListener('scroll', revealInViewportNow, { passive: true });
    window.addEventListener('beforeprint', () => {
      revealNodes.forEach(el => el.classList.add('is-visible'));
    });
  } else {
    revealNodes.forEach(el => el.classList.add('is-visible'));
  }

  function refreshOpenModalsOnLangChange() {
    if (toolModalBackdrop && toolModalBackdrop.classList.contains('open')) {
      openToolModal(activeToolIdx);
    }
    if (certModalBackdrop && certModalBackdrop.classList.contains('open')) {
      openCertModal(activeCertIdx);
    }
    if (readerBackdrop && readerBackdrop.classList.contains('open') && BLOG_POSTS[activePostIdx]) {
      openPost(BLOG_POSTS[activePostIdx].id);
    }
  }

  applyLanguage(currentLang, false);

  if (window.location.hash.startsWith('#tool=')) {
    const targetTool = window.location.hash.replace('#tool=', '').trim();
    if (targetTool && toolIdToIdx[targetTool] !== undefined) {
      openToolModal(targetTool);
    }
  }
});

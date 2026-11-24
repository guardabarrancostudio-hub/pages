/**
 * LUIS ENRIQUE ALBARES SORIANO — PORTAFOLIO & BLOG PROFESIONAL (BLANCO & NEGRO)
 * Lector Editorial de Artículos, Filtros, Modo Blanco/Negro, Ctrl+K, .VCF y Contacto
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. BASE EDITORIAL DE ARTÍCULOS DEL BLOG
     ======================================================================== */
  const BLOG_POSTS = [
    {
      id: 'offline-first-sqlite',
      categoryLabel: 'Arquitectura Móvil',
      readTime: '6 min lectura',
      date: '2026',
      title: 'Arquitectura Móvil Offline-First con Kotlin, Flutter y SQLite: Cero Pérdida de Datos en Campo',
      body: `
        <p>En operaciones de campo en Nicaragua y Centroamérica, asumir conectividad constante es uno de los errores más costosos al diseñar aplicaciones móviles. Una app que bloquea la captura cuando cae la señal celular termina siendo reemplazada por cuadernos y hojas sueltas.</p>
        <h4>1. Persistencia local como primera capa (SQLite)</h4>
        <p>Tanto en desarrollo nativo con <strong>Kotlin</strong> como en multiplataforma con <strong>Flutter</strong>, el principio rector de una arquitectura <em>offline-first</em> es que toda escritura ocurre primero en <strong>SQLite</strong> local con un identificador único (UUID), marca de tiempo UTC y estado de sincronización (<code>PENDING</code>, <code>SYNCED</code>, <code>CONFLICT</code>).</p>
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
        <p>Cuando el dispositivo recupera conexión, un trabajador en segundo plano envía los lotes pendientes a una <strong>API RESTful en ASP.NET Core</strong>. Cada operación incluye su <code>idempotency_key</code> para que, si un paquete se reenvía tras un corte de red, <strong>SQL Server</strong> o <strong>PostgreSQL</strong> jamás dupliquen un registro operativo.</p>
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
      categoryLabel: 'Datos & IA',
      readTime: '5 min lectura',
      date: '2026',
      title: 'De Registros Operativos a Alertas Tempranas: Analítica Predictiva con IA',
      body: `
        <p>Muchas organizaciones acumulan miles de registros diarios en bases de datos o libros de Excel, pero solo los consultan cuando ya ocurrió una falla o una caída de rendimiento. Pasar de reportes reactivos a <strong>mantenimiento proactivo</strong> exige conectar buena ingeniería de datos con una capa analítica predictiva.</p>
        <h4>1. Modelado relacional limpio antes de cualquier modelo</h4>
        <p>Ninguna herramienta de Inteligencia Artificial compensa una base de datos desordenada. En <strong>SQL Server</strong> y <strong>PostgreSQL</strong>, el primer paso es normalizar catálogos, asegurar integridad referencial y registrar eventos con marcas de tiempo consistentes y métricas cuantificables.</p>
        <h4>2. Supervisión en tiempo real y detección de anomalías</h4>
        <p>Sobre ese histórico estructurado se construye un dashboard centralizado que monitorea el estado operativo de los sistemas en tiempo real. Al comparar ventanas actuales frente a patrones históricos, la capa predictiva identifica desviaciones antes de que se conviertan en paradas críticas.</p>
        <pre class="reader-code">-- Ejemplo conceptual: ventana móvil de latencia / errores en PostgreSQL
SELECT servicio,
       AVG(tiempo_ms) OVER (PARTITION BY servicio ORDER BY registrado_en ROWS BETWEEN 24 PRECEDING AND CURRENT ROW) AS media_24h,
       tiempo_ms AS lectura_actual
FROM telemetria_operativa
ORDER BY registrado_en DESC;</pre>
        <h4>3. Decisiones oportunas y precisas</h4>
        <ul>
          <li>Las alertas tempranas priorizan qué atender hoy en lugar de apagar incendios mañana.</li>
          <li>Se complementa con análisis en <strong>Excel Avanzado</strong> y análisis territorial con <strong>QGIS</strong> cuando la operación tiene componente geográfico.</li>
        </ul>
      `
    },
    {
      id: 'inventario-flutter-dotnet',
      categoryLabel: 'DevOps & .NET',
      readTime: '5 min lectura',
      date: '2026',
      title: 'Inventario Multialmacén en Tiempo Real: Flutter + ASP.NET Core REST APIs',
      body: `
        <p>Controlar existencias en múltiples bodegas exige que la aplicación móvil usada en piso y la consola web de administración hablen exactamente el mismo idioma transaccional. Si el saldo se calcula solo en el cliente, las discrepancias aparecen en cuestión de días.</p>
        <h4>1. Libro mayor de movimientos (Kardex inmutable)</h4>
        <p>En lugar de sobrescribir una columna <code>stock_actual</code> sin rastro, cada entrada, salida, traslado o ajuste genera un registro auditable dentro de una transacción SQL. Así, las APIs en <strong>C# / ASP.NET Core</strong> garantizan trazabilidad completa de quién movió qué, cuándo y en qué almacén.</p>
        <h4>2. Una sola API RESTful para móvil y web</h4>
        <p>El cliente móvil en <strong>Flutter</strong> (ideal para conteos rápidos, recepción y despacho) y la interfaz web consumen contratos JSON versionados y validados. Esto evita lógica duplicada y mantiene reglas de negocio centralizadas en el backend.</p>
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
      categoryLabel: 'DevOps & .NET',
      readTime: '4 min lectura',
      date: '2026',
      title: 'Flujos Asistidos por IA + Docker en Servidores Linux: Velocidad con Disciplina',
      body: `
        <p>El desarrollo asistido por Inteligencia Artificial está redefiniendo el ritmo con el que un ingeniero puede diseñar, prototipar y evolucionar software. Sin embargo, producir código más rápido solo genera valor real cuando está respaldado por disciplina de ingeniería, control de versiones y despliegue reproducible.</p>
        <h4>1. IA como acelerador, criterio de ingeniería como filtro</h4>
        <p>Utilizo flujos asistidos por IA para acelerar tareas repetitivas, validar casos borde, generar pruebas y documentar APIs, manteniendo siempre la revisión arquitectónica, el modelado de datos y las decisiones de seguridad bajo control humano estricto.</p>
        <h4>2. Contenedores Docker y despliegue continuo en Linux</h4>
        <p>Empaquetar servicios <strong>.NET</strong> y bases de datos en contenedores <strong>Docker</strong> sobre <strong>servidores Linux</strong> elimina el clásico problema de "en mi máquina funciona". Combinado con ramas limpias en <strong>Git</strong>, cada versión se despliega de forma predecible y con rollback rápido.</p>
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
      categoryLabel: 'Producto & UX',
      readTime: '4 min lectura',
      date: '2026',
      title: 'Scrum, Project Ownership y Diseño UX: Del Requerimiento al Valor Medible',
      body: `
        <p>Un sistema técnicamente brillante puede fracasar si resuelve el problema equivocado o si su interfaz genera fricción diaria para quien lo opera. Combinar <strong>Project Ownership</strong>, metodología <strong>Scrum</strong> y <strong>Diseño UX</strong> cierra esa brecha desde el día uno.</p>
        <h4>1. Escuchar el negocio antes de abrir el editor</h4>
        <p>Mi paso por atención consultiva comercial y consultoría freelance confirmó una regla simple: los usuarios no piden "microservicios" ni "joins"; necesitan cerrar caja sin errores, localizar inventario rápido o recibir alertas antes de perder una venta.</p>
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
     2. TOAST DE NOTIFICACIÓN MONOCROMÁTICO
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
     3. MODO BLANCO ⇄ NEGRO (CLARO / OSCURO MONOCROMÁTICO)
     ======================================================================== */
  const btnToggleTheme = document.getElementById('btnToggleTheme');
  const themeToggleLabel = document.getElementById('themeToggleLabel');

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    localStorage.setItem('luisBlogTheme', isDark ? 'dark' : 'light');
    if (themeToggleLabel) {
      themeToggleLabel.textContent = isDark ? 'Modo Claro' : 'Modo Oscuro';
    }
  }

  const savedTheme = localStorage.getItem('luisBlogTheme') || 'light';
  applyTheme(savedTheme);

  if (btnToggleTheme) {
    btnToggleTheme.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      showToast(next === 'dark' ? 'Modo Oscuro · Petróleo activado' : 'Modo Claro · Blanco & Petróleo activado');
    });
  }

  /* Toggle Color (default) / B&N en el retrato del Hero */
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
     4. NAVBAR, MENÚ MÓVIL, PROGRESO DE LECTURA Y BACK TO TOP
     ======================================================================== */
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const scrollBar = document.getElementById('scrollProgressBar');
  const backTopBtn = document.getElementById('backTopBtn');
  const navLinks = Array.from(document.querySelectorAll('.nav-menu .nav-link'));
  const trackedSections = ['perfil', 'blog', 'proyectos', 'experiencia', 'stack', 'contacto']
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
     5. BLOG: FILTROS, BUSCADOR Y LECTOR EDITORIAL DE ARTÍCULOS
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

  if (blogSearchInput) {
    blogSearchInput.addEventListener('input', applyBlogFilters);
  }

  if (btnResetBlog) {
    btnResetBlog.addEventListener('click', () => {
      activeBlogCat = 'all';
      if (blogSearchInput) blogSearchInput.value = '';
      blogFilterBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-blog-cat') === 'all'));
      applyBlogFilters();
    });
  }

  // Lector Editorial Modal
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

    if (readerMetaTop) readerMetaTop.textContent = `ENSAYO 0${idx + 1} // ${post.readTime.toUpperCase()}`;
    if (readerCategory) readerCategory.textContent = post.categoryLabel;
    if (readerTitle) readerTitle.textContent = post.title;
    if (readerBylineSub) readerBylineSub.textContent = `Ingeniería en Sistemas · UNAN-León · ${post.date} · ${post.readTime}`;
    if (readerContent) readerContent.innerHTML = post.body;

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
        showToast('Enlace del artículo copiado');
      } catch (err) {
        showToast('Enlace listo en barra de direcciones');
      }
    });
  }

  // Abrir artículo si viene por hash #post=...
  if (window.location.hash.startsWith('#post=')) {
    const targetPost = window.location.hash.replace('#post=', '').trim();
    if (targetPost) openPost(targetPost);
  }

  /* ========================================================================
     6. COPIAR AL PORTAPAPELES & DESCARGAR .VCF
     ======================================================================== */
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const val = btn.getAttribute('data-copy') || '';
      try {
        await navigator.clipboard.writeText(val);
        showToast(`Copiado: ${val}`);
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
      'NOTE:Full Stack (Kotlin, Flutter, C#/.NET, APIs RESTful), SQL Server, PostgreSQL, SQLite, Docker, Linux, IA.',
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
    showToast('Contacto .VCF descargado');
  }

  ['btnDownloadVcfTop', 'btnHeroSaveVcf', 'btnFooterSaveVcf'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', downloadVCard);
  });

  /* ========================================================================
     7. FORMULARIO DE CONTACTO DIRECTO (WHATSAPP & CORREO)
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
      showToast('Abriendo WhatsApp con tu mensaje');
    });
  }

  if (btnSendEmailForm) {
    btnSendEmailForm.addEventListener('click', () => {
      const { name, topic, msg } = getContactPayload();
      if (!name || !msg) {
        showToast('Completa tu nombre y mensaje antes de enviar');
        return;
      }
      const subject = `[Portafolio] ${topic} — ${name}`;
      const body = `Hola Luis Enrique,\n\nSoy ${name}.\nTema: ${topic}\n\n${msg}`;
      window.location.href = `mailto:luisenrriquealvaressori@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }

  /* ========================================================================
     8. COMMAND PALETTE (CTRL+K)
     ======================================================================== */
  const cmdBackdrop = document.getElementById('cmdBackdrop');
  const cmdInput = document.getElementById('cmdInput');
  const cmdList = document.getElementById('cmdList');
  const btnOpenCmd = document.getElementById('btnOpenCmd');
  const btnCloseCmd = document.getElementById('btnCloseCmd');

  const CMD_ITEMS = [
    { title: 'Perfil Profesional y Visión', sub: 'Luis Enrique Albares Soriano · Software y Datos', tag: 'Sección', action: () => { window.location.hash = '#perfil'; } },
    { title: 'Blog Profesional y Artículos Técnicos', sub: '5 ensayos sobre Kotlin, Flutter, .NET, IA y DevOps', tag: 'Blog', action: () => { window.location.hash = '#blog'; } },
    { title: 'Proyectos Destacados', sub: 'Dashboard IA, Inventario Multiplataforma y App Offline-First', tag: 'Proyectos', action: () => { window.location.hash = '#proyectos'; } },
    { title: 'Experiencia, Educación y Logros 2026', sub: 'Full Stack Freelance, Claro, UNAN-León, Hackathon & Rally', tag: 'Carrera', action: () => { window.location.hash = '#experiencia'; } },
    { title: 'Stack Técnico Completo', sub: 'Kotlin, Flutter, C#/.NET, SQL Server, PostgreSQL, Docker, Linux', tag: 'Stack', action: () => { window.location.hash = '#stack'; } },
    { title: 'Hoja de Vida / CV Imprimible en PDF', sub: 'Versión ejecutiva lista para imprimir o guardar en PDF', tag: 'CV PDF', action: () => { window.location.href = 'cv.html'; } },
    { title: 'Descargar Tarjeta de Contacto (.VCF)', sub: '+505 7782-1952 · luisenrriquealvaressori@gmail.com', tag: 'Contacto', action: downloadVCard },
    ...BLOG_POSTS.map(p => ({
      title: p.title,
      sub: `${p.categoryLabel} · ${p.readTime}`,
      tag: 'Artículo',
      action: () => openPost(p.id)
    }))
  ];

  let cmdFiltered = CMD_ITEMS.slice();
  let cmdActiveIdx = 0;

  function renderCmd(query = '') {
    if (!cmdList) return;
    const q = query.trim().toLowerCase();
    cmdFiltered = q
      ? CMD_ITEMS.filter(item => `${item.title} ${item.sub} ${item.tag}`.toLowerCase().includes(q))
      : CMD_ITEMS.slice();
    cmdActiveIdx = 0;

    if (!cmdFiltered.length) {
      cmdList.innerHTML = '<div style="padding:20px;text-align:center;color:var(--ink-muted);font-size:0.86rem;">Sin coincidencias.</div>';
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
    }
  });

  /* ========================================================================
     9. SCROLL REVEAL CALMO + PROTECCIÓN DE IMPRESIÓN
     ======================================================================== */
  const revealNodes = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && revealNodes.length) {
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealNodes.forEach(el => obs.observe(el));

    window.addEventListener('beforeprint', () => {
      revealNodes.forEach(el => el.classList.add('is-visible'));
    });
  } else {
    revealNodes.forEach(el => el.classList.add('is-visible'));
  }
});

/**
 * LUIS ENRIQUE ALBARES SORIANO — PORTAFOLIO & CUADERNO TÉCNICO
 * Motor Multilingüe (6 idiomas + ?lang=), Ficha Independiente de Proyectos,
 * Notas Técnicas ES/EN, Matriz 4 Capas (24), 6 Certificados HD, Focus Trap + inert,
 * ARIA Combobox (Ctrl+K), Scroll-Spy preciso y .VCF
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     0. HELPERS SEGUROS (STORAGE, ANUNCIADOR A11Y, URL)
     ======================================================================== */
  function safeGetStorage(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  function safeSetStorage(key, val) {
    try { localStorage.setItem(key, val); } catch (e) {}
  }

  const liveAnnouncer = document.getElementById('liveAnnouncer');
  function announce(msg) {
    if (!liveAnnouncer) return;
    liveAnnouncer.textContent = '';
    setTimeout(() => { liveAnnouncer.textContent = msg; }, 40);
  }

  /* ========================================================================
     1. DATOS INDEPENDIENTES DE PROYECTOS DE INGENIERÍA (SECCIÓN 01)
     ======================================================================== */
  const PROJECTS_DATA = {
    'monitoring-sql-dotnet': {
      codeKey: 'proj_case_1',
      titleKey: 'proj1_title',
      chips: ['SQL Server', 'PostgreSQL', 'C# / .NET', 'Docker', 'Excel / KPI'],
      deepDivePostId: 'analitica-predictiva-ia',
      es: {
        role: 'Ingeniería de Datos, Backend .NET & Dashboard',
        scope: 'Arquitectura pública · Código cliente privado / NDA',
        problem: 'Los equipos operativos registraban miles de eventos diarios en bases de datos y hojas de cálculo, pero solo detectaban desviaciones cuando ya ocurría una interrupción o parada crítica.',
        decisions: [
          'Normalización de tablas operativas y marcas de tiempo UTC consistentes en SQL Server y PostgreSQL.',
          'Cálculo de líneas base móviles con funciones ventana SQL (AVG/STDDEV sobre ventanas de 24h) para detectar anomalías sin sobrecargar el motor.',
          'Capa API en ASP.NET Core (C#) que expone indicadores consolidados y dispara alertas tempranas hacia el panel en tiempo real.'
        ],
        deliverables: [
          'Esquema relacional de telemetría operativa e índices orientados a series temporales.',
          'Consultas analíticas y vistas SQL para supervisión continua y exportación ejecutiva.',
          'Dashboard centralizado de alertas tempranas desplegado en entorno Docker / Linux.'
        ]
      },
      en: {
        role: 'Data Engineering, .NET Backend & Dashboard',
        scope: 'Public architecture · Private client code / NDA',
        problem: 'Operations teams accumulated thousands of daily records across databases and spreadsheets, yet only spotted failures after downtime had already occurred.',
        decisions: [
          'Normalized operational event schemas with consistent UTC timestamps across SQL Server and PostgreSQL.',
          'Computed rolling 24h baselines using SQL window functions (AVG/STDDEV) to flag statistical deviations early without heavy overhead.',
          'Built an ASP.NET Core (C#) API layer serving consolidated KPIs and automated threshold alerts to a centralized web dashboard.'
        ],
        deliverables: [
          'Time-series friendly relational schema and indexed SQL analytical views.',
          'Alerting rules engine built over historical SQL metrics for proactive maintenance.',
          'Containerized real-time monitoring dashboard deployed on Docker / Linux.'
        ]
      }
    },
    'inventory-flutter-dotnet': {
      codeKey: 'proj_case_2',
      titleKey: 'proj2_title',
      chips: ['Flutter (Dart)', 'C# / ASP.NET Core', 'REST APIs', 'SQL Server / PG'],
      deepDivePostId: 'inventario-flutter-dotnet',
      es: {
        role: 'Full Stack Móvil (Flutter) + Backend .NET & SQL',
        scope: 'Arquitectura pública · Código cliente privado / NDA',
        problem: 'El control de existencias entre varias bodegas sufría descuadres constantes porque las actualizaciones se hacían en hojas sueltas o desde clientes sin validación transaccional centralizada.',
        decisions: [
          'Modelo de Kardex inmutable (append-only): cada entrada, salida o traslado registra usuario, fecha, almacén y saldo resultante dentro de una transacción ACID.',
          'Un único contrato RESTful en ASP.NET Core (C#) consumido simultáneamente por la app móvil Flutter y la consola web.',
          'Control de concurrencia a nivel SQL para impedir ventas o despachos con stock negativo silencioso.'
        ],
        deliverables: [
          'App móvil multiplataforma en Flutter para registro ágil en piso de bodega.',
          'API RESTful tipada en ASP.NET Core con validaciones de negocio y auditoría por movimiento.',
          'Panel web gerencial con existencias consolidadas por almacén y reportes exportables.'
        ]
      },
      en: {
        role: 'Full Stack Mobile (Flutter) + .NET Backend & SQL',
        scope: 'Public architecture · Private client code / NDA',
        problem: 'Multi-warehouse stock tracking suffered recurring mismatches due to disconnected spreadsheets and client-side balance updates lacking transactional locks.',
        decisions: [
          'Immutable append-only inventory ledger: every inbound, outbound, or transfer records actor, timestamp, warehouse, and balance inside an ACID transaction.',
          'Single versioned ASP.NET Core (C#) REST API powering both the Flutter mobile client and the web admin portal.',
          'Database-level concurrency checks preventing silent negative balances across concurrent warehouse operators.'
        ],
        deliverables: [
          'Cross-platform Flutter mobile client for warehouse floor operations.',
          'Typed ASP.NET Core RESTful API with centralized business validations and audit trail.',
          'Web administration dashboard with real-time multi-warehouse stock visibility.'
        ]
      }
    },
    'offline-first-field': {
      codeKey: 'proj_case_3',
      titleKey: 'proj3_title',
      chips: ['Kotlin (Android)', 'Flutter', 'SQLite', 'ASP.NET Core', 'PostgreSQL / SQL'],
      deepDivePostId: 'offline-first-sqlite',
      es: {
        role: 'Arquitectura Móvil Offline-First & Sincronización Cloud',
        scope: 'Arquitectura pública · Código cliente privado / NDA',
        problem: 'En rutas y operaciones de campo con señal celular intermitente o nula, las apps dependientes de red bloquean la captura y obligan a volver al papel, generando pérdida y doble digitación.',
        decisions: [
          'Persistencia local primero sobre SQLite (aplicada en módulos Android nativos con Kotlin y clientes multiplataforma en Flutter) con respuesta instantánea en pantalla.',
          'Cola local sync_queue con UUID por registro e idempotency_key para reintentos seguros sin duplicar datos al reconectar.',
          'Consolidación transaccional en servicios .NET respaldados por SQL Server y PostgreSQL (Neon / Linux).'
        ],
        deliverables: [
          'Esquema local SQLite con estados PENDING / SYNCED / CONFLICT y cola de reintentos.',
          'Worker de sincronización automática en segundo plano tolerante a cortes de red.',
          'Endpoints idempotentes en ASP.NET Core con reconciliación y auditoría en la nube.'
        ]
      },
      en: {
        role: 'Offline-First Mobile Architecture & Cloud Sync',
        scope: 'Public architecture · Private client code / NDA',
        problem: 'In rural or low-coverage field operations, online-only apps stall data entry and force teams back to paper notebooks, causing lost records and manual re-entry.',
        decisions: [
          'Local-first persistence on SQLite (implemented across native Kotlin Android modules and cross-platform Flutter clients) for instant UI responsiveness.',
          'Local sync_queue using client-generated UUIDs and idempotency keys so flaky network retries never duplicate records.',
          'Transactional cloud consolidation via ASP.NET Core APIs backed by SQL Server and PostgreSQL.'
        ],
        deliverables: [
          'SQLite persistence schema with PENDING / SYNCED / CONFLICT state machine.',
          'Background sync worker resilient to mid-flight connection drops.',
          'Idempotent ASP.NET Core ingestion endpoints with cloud audit history.'
        ]
      }
    }
  };

  /* ========================================================================
     2. NOTAS TÉCNICAS & ADRs (ES + EN COMPLETOS · COMPLEMENTARIOS A PROYECTOS)
     ======================================================================== */
  const BLOG_POSTS = [
    {
      id: 'offline-first-sqlite',
      titleKey: 'post1_title',
      descKey: 'post1_desc',
      catKey: 'blog_filter_movil',
      readMinutes: 6,
      date: '2026',
      bodyEs: `
        <p>En operaciones de campo en Nicaragua y Centroamérica, asumir conectividad estable es uno de los fallos más costosos en ingeniería móvil. Cuando una app queda esperando respuesta HTTP sin cobertura, los operadores regresan al papel y se rompe la trazabilidad.</p>
        <h3>1. Escritura local primero en SQLite</h3>
        <p>Tanto en Android nativo con <strong>Kotlin</strong> (Room/SQLite) como en <strong>Flutter</strong>, toda captura se guarda primero en disco local con un <code>UUID</code> generado en el dispositivo, marca de tiempo UTC y máquina de estados (<code>PENDING</code>, <code>SYNCED</code>, <code>CONFLICT</code>).</p>
        <pre class="reader-code">-- Cola local de sincronización idempotente en SQLite
CREATE TABLE sync_queue (
  id TEXT PRIMARY KEY,
  idempotency_key TEXT NOT NULL UNIQUE,
  entity TEXT NOT NULL,
  payload_json TEXT NOT NULL,
  created_at_utc TEXT NOT NULL,
  status TEXT DEFAULT 'PENDING',
  retry_count INTEGER DEFAULT 0
);</pre>
        <h3>2. Idempotencia y manejo de conflictos HTTP 409</h3>
        <p>Al recuperar red, un proceso en segundo plano envía lotes pequeños a la <strong>API RESTful en ASP.NET Core (C#)</strong> enviando el encabezado <code>Idempotency-Key</code>. Si la red se corta antes de recibir el <code>200 OK</code>, el reintento encuentra la llave registrada en <strong>PostgreSQL / SQL Server</strong> y devuelve el resultado previo sin duplicar filas. Ante versiones desfasadas, el servidor responde <code>409 Conflict</code> para conciliación auditable.</p>
        <blockquote class="reader-quote">“Proteger la integridad de los datos comienza en el primer segundo en que se capturan en campo, no cuando llegan al servidor.”</blockquote>
        <h3>3. Checklist de producción</h3>
        <ul>
          <li><strong>Backoff exponencial</strong> en reintentos para no drenar batería en zonas de señal débil.</li>
          <li><strong>Índices locales</strong> sobre <code>status</code> y <code>created_at_utc</code> para lecturas instantáneas.</li>
          <li><strong>Auditoría completa</strong> conservando fecha de captura en dispositivo y fecha de recepción en nube.</li>
        </ul>
      `,
      bodyEn: `
        <p>In field operations across Nicaragua and Central America, assuming uninterrupted mobile connectivity is one of the costliest architectural mistakes. Whenever an app stalls waiting for an HTTP response, field teams fall back to paper notebooks and data traceability breaks.</p>
        <h3>1. Local-First Persistence on SQLite</h3>
        <p>Across both native Android with <strong>Kotlin</strong> (Room/SQLite) and cross-platform <strong>Flutter</strong>, every capture writes to local storage first with a client-generated <code>UUID</code>, UTC timestamp, and sync state (<code>PENDING</code>, <code>SYNCED</code>, <code>CONFLICT</code>).</p>
        <pre class="reader-code">-- Idempotent local sync queue in SQLite
CREATE TABLE sync_queue (
  id TEXT PRIMARY KEY,
  idempotency_key TEXT NOT NULL UNIQUE,
  entity TEXT NOT NULL,
  payload_json TEXT NOT NULL,
  created_at_utc TEXT NOT NULL,
  status TEXT DEFAULT 'PENDING',
  retry_count INTEGER DEFAULT 0
);</pre>
        <h3>2. Idempotency Keys &amp; HTTP 409 Conflict Handling</h3>
        <p>Once connectivity returns, a background worker flushes small batches to an <strong>ASP.NET Core (C#) REST API</strong> with an <code>Idempotency-Key</code> header. If the connection drops before the client receives <code>200 OK</code>, retrying safely returns the stored response in <strong>PostgreSQL / SQL Server</strong> with zero duplicate inserts. Stale updates trigger <code>409 Conflict</code> for auditable resolution.</p>
        <blockquote class="reader-quote">“Data integrity begins the exact second a record is captured in the field, not hours later when it reaches the server.”</blockquote>
        <h3>3. Production Checklist</h3>
        <ul>
          <li><strong>Exponential backoff</strong> on retries to preserve battery life under weak cellular signal.</li>
          <li><strong>Indexed local queries</strong> on <code>status</code> and <code>created_at_utc</code> for instant UI feedback.</li>
          <li><strong>Dual timestamps</strong> preserving both device capture time and server ingestion time.</li>
        </ul>
      `
    },
    {
      id: 'analitica-predictiva-ia',
      titleKey: 'post2_title',
      descKey: 'post2_desc',
      catKey: 'blog_filter_datos',
      readMinutes: 5,
      date: '2026',
      bodyEs: `
        <p>Antes de hablar de modelos complejos, la mayoría de las empresas pueden reducir drásticamente incidentes operativos estructurando correctamente sus registros históricos en SQL y calculando desviaciones estadísticas en tiempo real.</p>
        <h3>1. Datos limpios e índices temporales</h3>
        <p>Con <strong>SQL Server</strong>, <strong>PostgreSQL</strong> y clientes como <strong>DBeaver, pgAdmin y Navicat</strong>, se normalizan catálogos de activos/servicios y se estandarizan eventos con marcas de tiempo UTC e índices compuestos <code>(servicio, registrado_en DESC)</code>.</p>
        <h3>2. Líneas base móviles y umbral de alerta en SQL</h3>
        <p>Usando funciones ventana nativas calculamos la media móvil y la desviación estándar de las últimas 24 lecturas para disparar alertas cuando una métrica supera 2 desviaciones estándar respecto a su comportamiento normal:</p>
        <pre class="reader-code">-- Línea base móvil y detección de desviación en PostgreSQL
WITH stats AS (
  SELECT servicio, registrado_en, tiempo_ms,
         AVG(tiempo_ms) OVER w AS media_24h,
         STDDEV_SAMP(tiempo_ms) OVER w AS desv_24h
  FROM telemetria_operativa
  WINDOW w AS (PARTITION BY servicio ORDER BY registrado_en
               ROWS BETWEEN 24 PRECEDING AND 1 PRECEDING)
)
SELECT *, (tiempo_ms > media_24h + 2 * COALESCE(desv_24h, 0)) AS alerta_temprana
FROM stats
ORDER BY registrado_en DESC;</pre>
        <h3>3. De la alerta técnica a la acción operativa</h3>
        <ul>
          <li>El backend en <strong>.NET</strong> evalúa umbrales y agrupa alertas para evitar fatiga de notificaciones.</li>
          <li>Los reportes se exportan hacia <strong>Excel Avanzado</strong> o capas territoriales en <strong>QGIS</strong> cuando la operación requiere análisis geográfico.</li>
        </ul>
      `,
      bodyEn: `
        <p>Before reaching for heavy ML pipelines, most engineering teams can prevent operational incidents by structuring historical SQL logs cleanly and computing rolling statistical baselines directly in the database.</p>
        <h3>1. Clean Schemas &amp; Time-Series Indexing</h3>
        <p>Using <strong>SQL Server</strong>, <strong>PostgreSQL</strong>, and tools such as <strong>DBeaver, pgAdmin, and Navicat</strong>, asset catalogs are normalized and telemetry events are indexed by <code>(service_id, recorded_at DESC)</code> in UTC.</p>
        <h3>2. Rolling Baselines &amp; Statistical Thresholds in SQL</h3>
        <p>Native SQL window functions compute a rolling mean and standard deviation over the preceding 24 observations, flagging anomalies whenever a live reading exceeds 2 standard deviations above normal behavior:</p>
        <pre class="reader-code">-- Rolling baseline &amp; deviation detection in PostgreSQL
WITH stats AS (
  SELECT service_id, recorded_at, latency_ms,
         AVG(latency_ms) OVER w AS avg_24h,
         STDDEV_SAMP(latency_ms) OVER w AS std_24h
  FROM operational_telemetry
  WINDOW w AS (PARTITION BY service_id ORDER BY recorded_at
               ROWS BETWEEN 24 PRECEDING AND 1 PRECEDING)
)
SELECT *, (latency_ms > avg_24h + 2 * COALESCE(std_24h, 0)) AS early_alert
FROM stats
ORDER BY recorded_at DESC;</pre>
        <h3>3. Turning Signals into Proactive Maintenance</h3>
        <ul>
          <li>A <strong>.NET</strong> API layer deduplicates alerts and exposes live status dashboards to supervisors.</li>
          <li>Historical summaries integrate cleanly with <strong>Excel</strong> KPI workbooks and <strong>QGIS</strong> spatial layers when location matters.</li>
        </ul>
      `
    },
    {
      id: 'inventario-flutter-dotnet',
      titleKey: 'post3_title',
      descKey: 'post3_desc',
      catKey: 'blog_filter_devops',
      readMinutes: 5,
      date: '2026',
      bodyEs: `
        <p>Actualizar directamente una columna <code>stock_actual = stock_actual - qty</code> sin un registro inmutable es la causa principal de descuadres silenciosos cuando varias personas despachan desde la app móvil y la web al mismo tiempo.</p>
        <h3>1. Kardex inmutable (Append-Only) + Transacciones ACID</h3>
        <p>Cada entrada, salida, traslado o ajuste se inserta en una tabla de movimientos inmutable dentro de una transacción SQL con bloqueo de fila (<code>FOR UPDATE</code> / <code>UPDLOCK</code>) sobre el saldo del almacén.</p>
        <pre class="reader-code">-- Control de concurrencia al registrar salida de bodega
BEGIN;
SELECT cantidad FROM stock_almacen
 WHERE producto_id = $1 AND almacen_id = $2
 FOR UPDATE;
-- Validar saldo suficiente en C# / ASP.NET Core antes de insertar en kardex
INSERT INTO kardex_movimientos (producto_id, almacen_id, delta, usuario_id, ref_doc)
VALUES ($1, $2, -$3, $4, $5);
UPDATE stock_almacen SET cantidad = cantidad - $3
 WHERE producto_id = $1 AND almacen_id = $2;
COMMIT;</pre>
        <h3>2. Contrato REST único para Flutter y Web</h3>
        <p>Centralizar las reglas en <strong>ASP.NET Core (C#)</strong> evita lógica duplicada entre la app móvil <strong>Flutter</strong> y el portal web, garantizando trazabilidad completa ante auditorías.</p>
      `,
      bodyEn: `
        <p>Directly mutating a <code>current_stock</code> column without an audit ledger is the primary source of silent inventory drift when mobile warehouse operators and web staff issue concurrent dispatches.</p>
        <h3>1. Immutable Ledger (Append-Only) + ACID Transactions</h3>
        <p>Every inbound, outbound, transfer, or adjustment appends an immutable ledger row inside an ACID SQL transaction with row-level locking (<code>FOR UPDATE</code> / <code>UPDLOCK</code>) on the warehouse balance.</p>
        <pre class="reader-code">-- Row-level lock preventing concurrent negative stock
BEGIN;
SELECT quantity FROM warehouse_stock
 WHERE product_id = $1 AND warehouse_id = $2
 FOR UPDATE;
-- Validate available stock in C# / ASP.NET Core before writing ledger
INSERT INTO inventory_ledger (product_id, warehouse_id, delta, actor_id, doc_ref)
VALUES ($1, $2, -$3, $4, $5);
UPDATE warehouse_stock SET quantity = quantity - $3
 WHERE product_id = $1 AND warehouse_id = $2;
COMMIT;</pre>
        <h3>2. Single REST Contract for Flutter &amp; Web</h3>
        <p>Keeping all validation rules inside <strong>ASP.NET Core (C#)</strong> eliminates duplicated business logic between the <strong>Flutter</strong> mobile client and the web admin console.</p>
      `
    },
    {
      id: 'devops-docker-linux-ia',
      titleKey: 'post4_title',
      descKey: 'post4_desc',
      catKey: 'blog_filter_devops',
      readMinutes: 4,
      date: '2026',
      bodyEs: `
        <p>Los flujos asistidos por Inteligencia Artificial aceleran el prototipado y las pruebas, pero solo se traducen en software confiable cuando el empaquetado, las variables de entorno y las migraciones son 100% reproducibles.</p>
        <h3>1. Dockerfile Multi-Stage ligero para ASP.NET Core</h3>
        <p>Separar la imagen de compilación (SDK) de la imagen de ejecución (runtime Alpine/Debian) reduce drásticamente el tamaño final y la superficie de ataque en <strong>servidores Linux</strong> y <strong>Render</strong>:</p>
        <pre class="reader-code"># Build stage
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY *.csproj ./
RUN dotnet restore
COPY . ./
RUN dotnet publish -c Release -o /app/publish --no-restore

# Runtime stage (mínimo y sin usuario root)
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS runtime
WORKDIR /app
USER app
COPY --from=build /app/publish ./
EXPOSE 8080
ENTRYPOINT ["dotnet", "ApiService.dll"]</pre>
        <h3>2. PostgreSQL Serverless en Neon y disciplina de releases</h3>
        <ul>
          <li><strong>Ramas de BD en Neon:</strong> probar migraciones SQL en una rama aislada antes de tocar producción.</li>
          <li><strong>Secretos fuera de Git:</strong> cadenas de conexión y llaves JWT inyectadas solo por variables de entorno.</li>
          <li><strong>Revisión humana:</strong> toda sugerencia generada con IA pasa por revisión de seguridad, tipado y pruebas de integración.</li>
        </ul>
      `,
      bodyEn: `
        <p>AI-assisted workflows dramatically speed up scaffolding and test coverage, yet faster code generation only delivers reliable systems when container builds, secrets, and database migrations are fully reproducible.</p>
        <h3>1. Lean Multi-Stage Dockerfile for ASP.NET Core</h3>
        <p>Splitting the SDK build stage from the minimal runtime image keeps deployments small, fast, and non-root across <strong>Linux VPS hosts</strong> and <strong>Render</strong>:</p>
        <pre class="reader-code"># Build stage
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY *.csproj ./
RUN dotnet restore
COPY . ./
RUN dotnet publish -c Release -o /app/publish --no-restore

# Runtime stage (minimal &amp; non-root)
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS runtime
WORKDIR /app
USER app
COPY --from=build /app/publish ./
EXPOSE 8080
ENTRYPOINT ["dotnet", "ApiService.dll"]</pre>
        <h3>2. Serverless PostgreSQL (Neon) &amp; Release Discipline</h3>
        <ul>
          <li><strong>Database branching on Neon:</strong> validate schema migrations on an isolated branch prior to production rollout.</li>
          <li><strong>Zero secrets in Git:</strong> connection strings and JWT keys injected strictly via environment variables.</li>
          <li><strong>Human review gate:</strong> every AI-assisted patch is verified for SQL injection safety, typing, and edge cases.</li>
        </ul>
      `
    },
    {
      id: 'scrum-product-ux',
      titleKey: 'post5_title',
      descKey: 'post5_desc',
      catKey: 'blog_filter_producto',
      readMinutes: 4,
      date: '2026',
      bodyEs: `
        <p>Un sistema técnicamente limpio fracasa si el operador necesita demasiados pasos para completar una tarea cotidiana. Integrar <strong>Scrum Product Ownership</strong> y <strong>Diseño UX</strong> conecta los objetivos del negocio con la estructura real de la base de datos.</p>
        <h3>1. Del dolor operativo a historias verificables</h3>
        <p>Mi formación certificada en <strong>Scrum Product Owner (40h)</strong> y <strong>Experiencia de Usuario (40h)</strong>, sumada a experiencia directa en atención comercial, guía el levantamiento de requerimientos: antes de definir tablas o endpoints, se mapea el flujo real del usuario en campo o mostrador.</p>
        <h3>2. Impacto en el modelo de datos y la adopción</h3>
        <ul>
          <li><strong>Pantallas con menos fricción:</strong> formularios enfocados en los datos críticos reducen errores de captura desde origen.</li>
          <li><strong>Backlog priorizado por valor:</strong> entregas iterativas cortas que resuelven primero el mayor cuello de botella operativo.</li>
          <li><strong>Validación temprana:</strong> prototipos navegables revisados con usuarios finales antes de consolidar migraciones SQL costosas.</li>
        </ul>
      `,
      bodyEn: `
        <p>Even well-architected software fails if operators need too many clicks to complete everyday workflows. Combining <strong>Scrum Product Ownership</strong> and <strong>UX Design</strong> directly links business goals to cleaner relational data models.</p>
        <h3>1. From Operational Friction to Testable User Stories</h3>
        <p>Formal training in <strong>Scrum Product Ownership (40h)</strong> and <strong>UX Design (40h)</strong>, paired with frontline customer-facing experience, shapes discovery: before creating tables or endpoints, real field and counter workflows are mapped end-to-end.</p>
        <h3>2. Cleaner Data &amp; Higher Adoption</h3>
        <ul>
          <li><strong>Low-friction UI:</strong> focused capture forms prevent bad records before they enter the database.</li>
          <li><strong>Value-ordered backlog:</strong> short iterations tackling the highest-impact operational bottleneck first.</li>
          <li><strong>Early validation:</strong> interactive prototypes reviewed with end users before locking in expensive schema migrations.</li>
        </ul>
      `
    }
  ];

  /* ========================================================================
     3. TOAST, FOCUS TRAP COMPLETO Y GESTIÓN DE `inert` PARA MODALES
     ======================================================================== */
  const toastEl = document.getElementById('monoToast');
  const toastMsg = document.getElementById('monoToastMsg');
  const pageLandmarks = [
    document.getElementById('navbar'),
    document.getElementById('mainContent'),
    document.getElementById('siteFooter'),
    document.getElementById('backTopBtn')
  ].filter(Boolean);

  let toastTimer = null;
  let lastFocusedEl = null;

  function showToast(message) {
    if (!toastEl || !toastMsg) return;
    toastMsg.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  function rememberFocus() {
    const active = document.activeElement;
    if (active && active !== document.body && !active.closest('.reader-backdrop, .cmd-backdrop')) {
      lastFocusedEl = active;
    }
  }

  function setPageInert(isModalOpen) {
    pageLandmarks.forEach(el => {
      if (isModalOpen) el.setAttribute('inert', '');
      else el.removeAttribute('inert');
    });
    document.body.style.overflow = isModalOpen ? 'hidden' : '';
  }

  function anyModalOpen() {
    return Boolean(document.querySelector('.reader-backdrop.open, .cmd-backdrop.open'));
  }

  function restoreFocus() {
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      try { lastFocusedEl.focus(); } catch (e) {}
    }
    lastFocusedEl = null;
  }

  function openBackdrop(el) {
    if (!el) return;
    el.removeAttribute('inert');
    el.setAttribute('aria-hidden', 'false');
    el.classList.add('open');
    setPageInert(true);
  }

  function closeBackdrop(el, shouldRestoreFocus = true) {
    if (!el) return;
    if (el.contains(document.activeElement)) {
      try { document.activeElement.blur(); } catch (e) {}
    }
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    el.setAttribute('inert', '');
    if (!anyModalOpen()) {
      setPageInert(false);
      if (shouldRestoreFocus) restoreFocus();
    }
  }

  function getActiveModalDialog() {
    const openBackdropEl = document.querySelector('.reader-backdrop.open, .cmd-backdrop.open');
    return openBackdropEl ? openBackdropEl.querySelector('[role="dialog"]') : null;
  }

  /* ========================================================================
     4. MOTOR MULTILINGÜE (6 IDIOMAS + ?lang= + ATRIBUTOS ARIA/META)
     ======================================================================== */
  const I18N = window.PORTFOLIO_I18N || {};
  const langSelector = document.getElementById('langSelector');
  const langCodeMobile = document.getElementById('langCodeMobile');
  const heroWaLink = document.getElementById('heroWaLink');

  const urlParams = new URLSearchParams(window.location.search);
  const urlLang = (urlParams.get('lang') || '').toLowerCase();
  let currentLang = I18N[urlLang] ? urlLang : (safeGetStorage('luisBlogLang') || 'es');
  if (!I18N[currentLang]) currentLang = 'es';

  function t(key) {
    const dict = I18N[currentLang] || I18N.es || {};
    return dict[key] !== undefined ? dict[key] : ((I18N.es && I18N.es[key]) || key);
  }

  function getToolDisplayName(card) {
    if (!card) return '';
    const nameKey = card.getAttribute('data-tool-name-key');
    if (nameKey) return t(nameKey);
    return card.getAttribute('data-tool-name') || '';
  }

  function applyLanguage(lang, notify = false, persist = true) {
    if (!I18N[lang]) lang = 'es';
    currentLang = lang;
    if (persist) safeSetStorage('luisBlogLang', lang);
    const dict = I18N[lang];

    if (dict._meta) {
      document.documentElement.lang = dict._meta.htmlLang || lang;
      if (dict._meta.pageTitle) document.title = dict._meta.pageTitle;
      if (dict._meta.pageDesc) {
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.setAttribute('content', dict._meta.pageDesc);
        const ogDesc = document.querySelector('meta[property="og:description"]');
        if (ogDesc) ogDesc.setAttribute('content', dict._meta.pageDesc);
      }
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle && dict._meta.pageTitle) ogTitle.setAttribute('content', dict._meta.pageTitle);
      if (langCodeMobile && dict._meta.code) langCodeMobile.textContent = dict._meta.code;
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

    document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
      const k = el.getAttribute('data-i18n-aria-label');
      if (k && dict[k] !== undefined) el.setAttribute('aria-label', dict[k]);
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const k = el.getAttribute('data-i18n-title');
      if (k && dict[k] !== undefined) el.setAttribute('title', dict[k]);
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      const k = el.getAttribute('data-i18n-alt');
      if (k && dict[k] !== undefined) el.setAttribute('alt', dict[k]);
    });

    if (heroWaLink) {
      heroWaLink.href = `https://wa.me/50577821952?text=${encodeURIComponent(t('wa_quick_hero'))}`;
    }

    updateThemeButton();
    if (typeof refreshOpenModalsOnLangChange === 'function') {
      refreshOpenModalsOnLangChange();
    }
    if (notify && dict.toast_lang) {
      showToast(dict.toast_lang);
    }
  }

  if (langSelector) {
    langSelector.addEventListener('change', () => {
      applyLanguage(langSelector.value, true, true);
    });
  }

  /* ========================================================================
     5. MODO CLARO ⇄ MODO OSCURO (SIN SOBRESCRIBIR POR ?theme= DE URL)
     ======================================================================== */
  const btnToggleTheme = document.getElementById('btnToggleTheme');
  const themeToggleIcon = document.getElementById('themeToggleIcon');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  function updateThemeButton() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const nextLabel = isDark ? t('util_light') : t('util_dark');
    if (themeToggleIcon) {
      themeToggleIcon.className = isDark ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
    }
    if (btnToggleTheme) {
      btnToggleTheme.setAttribute('aria-label', nextLabel);
      btnToggleTheme.setAttribute('title', nextLabel);
    }
  }

  function applyTheme(theme, persist = true) {
    const isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    if (themeColorMeta) themeColorMeta.setAttribute('content', isDark ? '#0A0D10' : '#0F4C5C');
    if (persist) safeSetStorage('luisBlogTheme', isDark ? 'dark' : 'light');
    updateThemeButton();
  }

  const forcedTheme = urlParams.get('theme');
  if (forcedTheme === 'dark' || forcedTheme === 'light') {
    applyTheme(forcedTheme, false);
  } else {
    applyTheme(safeGetStorage('luisBlogTheme') || 'light', false);
  }

  if (btnToggleTheme) {
    btnToggleTheme.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
      showToast(next === 'dark' ? t('util_dark') : t('util_light'));
    });
  }

  /* ========================================================================
     6. NAVBAR, MENÚ MÓVIL ACCESIBLE Y SCROLL-SPY PRECISO
     ======================================================================== */
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const backTopBtn = document.getElementById('backTopBtn');
  const navLinks = Array.from(document.querySelectorAll('.nav-menu .nav-link'));
  const trackedSections = ['proyectos', 'herramientas', 'experiencia', 'blog', 'contacto']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  function setActiveNav(targetId) {
    navLinks.forEach(link => {
      const isMatch = Boolean(targetId) && link.getAttribute('href') === `#${targetId}`;
      link.classList.toggle('active', isMatch);
      if (isMatch) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function closeMobileNav() {
    if (!navMenu || !menuToggle) return;
    navMenu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', t('aria_menu_open'));
    menuToggle.innerHTML = '<i class="bi bi-list" aria-hidden="true"></i>';
  }

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = navMenu.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuToggle.setAttribute('aria-label', open ? t('aria_menu_close') : t('aria_menu_open'));
      menuToggle.innerHTML = open
        ? '<i class="bi bi-x-lg" aria-hidden="true"></i>'
        : '<i class="bi bi-list" aria-hidden="true"></i>';
    });

    navLinks.forEach(link => link.addEventListener('click', closeMobileNav));

    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        closeMobileNav();
      }
    });

    const desktopMq = window.matchMedia('(min-width: 961px)');
    if (desktopMq.addEventListener) {
      desktopMq.addEventListener('change', (ev) => { if (ev.matches) closeMobileNav(); });
    }
  }

  let scrollTicking = false;
  function syncScrollChrome() {
    const y = window.scrollY || 0;
    if (navbar) navbar.classList.toggle('scrolled', y > 16);
    if (backTopBtn) backTopBtn.classList.toggle('visible', y > 420);

    if (y < 220) {
      setActiveNav(null);
    } else {
      const atBottom = (window.innerHeight + y) >= (document.documentElement.scrollHeight - 48);
      if (atBottom) {
        setActiveNav('contacto');
      } else {
        const probeY = y + 180;
        let currentId = null;
        for (const sec of trackedSections) {
          if (sec.offsetTop <= probeY) currentId = sec.id;
        }
        setActiveNav(currentId);
      }
    }
    scrollTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(syncScrollChrome);
    }
  }, { passive: true });
  syncScrollChrome();

  if (backTopBtn) {
    backTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ========================================================================
     7. COPIAR RESUMEN EJECUTIVO PARA RECLUTADORES (1 CLIC)
     ======================================================================== */
  const btnCopyRecruiterBrief = document.getElementById('btnCopyRecruiterBrief');
  if (btnCopyRecruiterBrief) {
    btnCopyRecruiterBrief.addEventListener('click', async () => {
      const isEs = currentLang === 'es';
      const summary = isEs
        ? [
            'Luis Enrique Albares Soriano — Ingeniero de Software Full Stack (.NET, Flutter/Kotlin & SQL)',
            'Formación: Ingeniería en Sistemas de Información — UNAN-León | Experiencia: 1 año Full Stack + Datos',
            'Stack Core: C#, .NET / ASP.NET Core, Flutter, Kotlin, SQL Server, PostgreSQL, SQLite, Docker, Linux, Git, Neon, Render, QGIS',
            'Certificados Verificables (6): Scrum Product Owner (INATEC), Git & GitHub (INATEC), Diseño UX (INATEC), Cybersecurity, Redes & IoT (Cisco NetAcad)',
            'Idiomas y Modalidad: Español Nativo · Inglés B2 · Remoto (UTC-6 / CST) / Híbrido / Nicaragua',
            'Portafolio: https://guardabarrancostudio-hub.github.io/pages/PROTAFOLIO/',
            'LinkedIn: https://www.linkedin.com/in/luis-enrrique-albares-soriano-55396628b',
            'GitHub: https://github.com/luisenrriquealvaressori-cmyk',
            'Contacto: luisenrriquealvaressori@gmail.com | +505 7782-1952'
          ].join('\n')
        : [
            'Luis Enrique Albares Soriano — Full Stack Software Engineer (.NET, Flutter/Kotlin & SQL)',
            'Education: B.S. Information Systems Engineering — UNAN-León | Experience: 1 yr Full Stack & Data',
            'Core Stack: C#, .NET / ASP.NET Core, Flutter, Kotlin, SQL Server, PostgreSQL, SQLite, Docker, Linux, Git, Neon, Render, QGIS',
            'Verified Certificates (6): Scrum Product Owner (INATEC), Git & GitHub (INATEC), UX Design (INATEC), Cybersecurity, Networking & IoT (Cisco NetAcad)',
            'Languages & Mode: Native Spanish · English B2 · Remote (UTC-6 / CST) / Hybrid / Nicaragua',
            'Portfolio: https://guardabarrancostudio-hub.github.io/pages/PROTAFOLIO/?lang=en',
            'LinkedIn: https://www.linkedin.com/in/luis-enrrique-albares-soriano-55396628b',
            'GitHub: https://github.com/luisenrriquealvaressori-cmyk',
            'Contact: luisenrriquealvaressori@gmail.com | +505 7782-1952'
          ].join('\n');

      try {
        await navigator.clipboard.writeText(summary);
        showToast(t('rec_copy_done'));
      } catch (err) {
        showToast(t('lbl_email') + ': luisenrriquealvaressori@gmail.com');
      }
    });
  }

  /* ========================================================================
     8. MODAL FICHA DE INGENIERÍA DE PROYECTOS (SEPARADO DEL BLOG)
     ======================================================================== */
  const projectModalBackdrop = document.getElementById('projectModalBackdrop');
  const projectModalCode = document.getElementById('projectModalCode');
  const projectModalTitle = document.getElementById('projectModalTitle');
  const projectModalRole = document.getElementById('projectModalRole');
  const projectModalScope = document.getElementById('projectModalScope');
  const projectModalChips = document.getElementById('projectModalChips');
  const projectModalProblem = document.getElementById('projectModalProblem');
  const projectModalDecisions = document.getElementById('projectModalDecisions');
  const projectModalDeliverables = document.getElementById('projectModalDeliverables');
  const projectModalDeepDiveBox = document.getElementById('projectModalDeepDiveBox');
  const projectModalDeepDiveTitle = document.getElementById('projectModalDeepDiveTitle');
  const projectModalDeepDiveBtn = document.getElementById('projectModalDeepDiveBtn');
  const btnCloseProjectModal = document.getElementById('btnCloseProjectModal');
  const btnProjectContact = document.getElementById('btnProjectContact');

  let activeProjectId = null;

  function renderBulletList(ulEl, items) {
    if (!ulEl) return;
    ulEl.innerHTML = '';
    items.forEach(txt => {
      const li = document.createElement('li');
      const icon = document.createElement('i');
      icon.className = 'bi bi-check-circle-fill';
      icon.setAttribute('aria-hidden', 'true');
      const span = document.createElement('span');
      span.textContent = txt;
      li.appendChild(icon);
      li.appendChild(span);
      ulEl.appendChild(li);
    });
  }

  function openProjectModal(projectId, isSwitch = false) {
    const proj = PROJECTS_DATA[projectId];
    if (!proj || !projectModalBackdrop) return;
    if (!isSwitch && !projectModalBackdrop.classList.contains('open')) rememberFocus();
    activeProjectId = projectId;

    const langBlock = currentLang === 'es' ? proj.es : proj.en;
    if (projectModalCode) projectModalCode.textContent = t(proj.codeKey);
    if (projectModalTitle) projectModalTitle.textContent = t(proj.titleKey);
    if (projectModalRole) projectModalRole.textContent = langBlock.role;
    if (projectModalScope) projectModalScope.textContent = langBlock.scope;
    if (projectModalProblem) projectModalProblem.textContent = langBlock.problem;

    if (projectModalChips) {
      projectModalChips.innerHTML = '';
      proj.chips.forEach(c => {
        const span = document.createElement('span');
        span.className = 'tech-chip';
        span.textContent = c;
        projectModalChips.appendChild(span);
      });
    }

    renderBulletList(projectModalDecisions, langBlock.decisions);
    renderBulletList(projectModalDeliverables, langBlock.deliverables);

    if (projectModalDeepDiveBox) {
      const post = BLOG_POSTS.find(p => p.id === proj.deepDivePostId);
      if (post) {
        if (projectModalDeepDiveTitle) projectModalDeepDiveTitle.textContent = t(post.titleKey);
        projectModalDeepDiveBox.hidden = false;
      } else {
        projectModalDeepDiveBox.hidden = true;
      }
    }

    const dialog = projectModalBackdrop.querySelector('.reader-dialog');
    if (dialog) dialog.scrollTop = 0;

    openBackdrop(projectModalBackdrop);
    if (!isSwitch && btnCloseProjectModal) setTimeout(() => btnCloseProjectModal.focus(), 30);
  }

  function closeProjectModal(shouldRestoreFocus = true) {
    closeBackdrop(projectModalBackdrop, shouldRestoreFocus);
  }

  document.querySelectorAll('[data-open-project]').forEach(btn => {
    btn.addEventListener('click', () => openProjectModal(btn.getAttribute('data-open-project')));
  });

  if (btnCloseProjectModal) btnCloseProjectModal.addEventListener('click', () => closeProjectModal(true));
  if (btnProjectContact) btnProjectContact.addEventListener('click', () => closeProjectModal(false));
  if (projectModalBackdrop) {
    projectModalBackdrop.addEventListener('click', (e) => {
      if (e.target === projectModalBackdrop) closeProjectModal(true);
    });
  }
  if (projectModalDeepDiveBtn) {
    projectModalDeepDiveBtn.addEventListener('click', () => {
      const proj = activeProjectId ? PROJECTS_DATA[activeProjectId] : null;
      if (!proj || !proj.deepDivePostId) return;
      closeProjectModal(false);
      openPost(proj.deepDivePostId, true);
    });
  }

  /* ========================================================================
     9. MATRIZ DE STACK & HERRAMIENTAS (24 VISIBLES POR DEFECTO + FILTROS)
     ======================================================================== */
  let activeToolCat = 'all';
  const toolsMatrixWrap = document.getElementById('toolsMatrixWrap');
  const toolFilterBtns = Array.from(document.querySelectorAll('#toolsFilterPills .filter-pill'));
  const toolLayerCols = Array.from(document.querySelectorAll('#toolsMatrixWrap .tools-layer-col'));
  const toolCards = Array.from(document.querySelectorAll('#toolsMatrixWrap .tool-card'));

  function getVisibleToolCards() {
    const visible = toolCards.filter(c => !c.classList.contains('is-hidden'));
    return visible.length ? visible : toolCards;
  }

  function applyToolsFilters() {
    const isMatrixAll = activeToolCat === 'all';
    if (toolsMatrixWrap) toolsMatrixWrap.classList.toggle('is-filtered', !isMatrixAll);

    let visibleCount = 0;
    toolCards.forEach(card => {
      const cat = card.getAttribute('data-tool-cat') || '';
      const isCore = card.getAttribute('data-tool-core') === 'true';
      const match = isMatrixAll || (activeToolCat === 'core' ? isCore : cat === activeToolCat);
      card.classList.toggle('is-hidden', !match);
      if (match) visibleCount++;
    });

    toolLayerCols.forEach(col => {
      const hasVisible = Boolean(col.querySelector('.tool-card:not(.is-hidden)'));
      col.classList.toggle('is-hidden', !hasVisible);
    });

    announce(`${visibleCount} ${t('cmd_results_announce')}`);
  }

  toolFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeToolCat = btn.getAttribute('data-tool-cat') || 'all';
      toolFilterBtns.forEach(b => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
      applyToolsFilters();
    });
  });

  applyToolsFilters();

  /* ========================================================================
     9.5 MODAL FICHA TÉCNICA DETALLADA (24 TECNOLOGÍAS × 6 IDIOMAS)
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

  function openToolModal(idxOrId, isSwitch = false) {
    const idx = typeof idxOrId === 'number'
      ? idxOrId
      : (toolIdToIdx[idxOrId] !== undefined ? toolIdToIdx[idxOrId] : -1);
    const card = toolCards[idx];
    if (!card || !toolModalBackdrop) return;
    if (!isSwitch && !toolModalBackdrop.classList.contains('open')) rememberFocus();
    activeToolIdx = idx;

    const visibleList = getVisibleToolCards();
    const posInVisible = visibleList.indexOf(card);
    const totalCount = posInVisible >= 0 ? visibleList.length : toolCards.length;
    const displayPos = posInVisible >= 0 ? posInVisible + 1 : idx + 1;
    const counterText = `${String(displayPos).padStart(2, '0')} / ${String(totalCount).padStart(2, '0')}`;

    const toolId = card.getAttribute('data-tool-id') || '';
    const meta = TOOLS_META[toolId] || null;
    if (toolModalCounter) toolModalCounter.textContent = counterText;
    if (toolModalFooterCount) toolModalFooterCount.textContent = counterText;

    const logoBox = card.querySelector('.tool-logo-box');
    if (toolModalLogo && logoBox) toolModalLogo.innerHTML = logoBox.innerHTML;
    if (toolModalTitle) toolModalTitle.textContent = getToolDisplayName(card);
    if (toolModalCat) toolModalCat.textContent = t(card.getAttribute('data-tool-cat-key') || 'cat_lang');
    if (toolModalRel) toolModalRel.textContent = t(card.getAttribute('data-tool-rel-key') || '');
    if (toolModalDesc) toolModalDesc.textContent = t(card.getAttribute('data-tool-desc-key') || '');

    if (toolModalLayer) {
      toolModalLayer.textContent = meta && meta.layerKey ? t(meta.layerKey) : t(card.getAttribute('data-tool-cat-key') || 'cat_lang');
    }
    if (toolModalCadence) {
      toolModalCadence.textContent = meta && meta.cadenceKey ? t(meta.cadenceKey) : t('cadence_core');
    }

    const usesList = (meta && meta.uses && (meta.uses[currentLang] || meta.uses.en || meta.uses.es)) || [];
    renderBulletList(toolModalUses, usesList);

    if (toolModalRelated && toolModalRelatedSec) {
      toolModalRelated.innerHTML = '';
      const relatedIds = (meta && Array.isArray(meta.related)) ? meta.related.filter(id => toolIdToIdx[id] !== undefined) : [];
      toolModalRelatedSec.hidden = relatedIds.length === 0;
      relatedIds.forEach(relId => {
        const relCard = toolCards[toolIdToIdx[relId]];
        const shortLabel = getToolDisplayName(relCard) || relId;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tool-related-btn';
        btn.setAttribute('data-jump-tool', relId);
        const span = document.createElement('span');
        span.textContent = shortLabel;
        const icon = document.createElement('i');
        icon.className = 'bi bi-arrow-up-right';
        icon.setAttribute('aria-hidden', 'true');
        btn.appendChild(span);
        btn.appendChild(icon);
        btn.addEventListener('click', () => openToolModal(relId, true));
        toolModalRelated.appendChild(btn);
      });
    }

    activeToolCasePostId = null;
    if (toolModalCaseBox) {
      const matchedPost = meta && meta.postId ? BLOG_POSTS.find(p => p.id === meta.postId) : null;
      if (matchedPost) {
        activeToolCasePostId = matchedPost.id;
        if (toolModalCaseTitle) toolModalCaseTitle.textContent = t(matchedPost.titleKey);
        toolModalCaseBox.hidden = false;
      } else {
        toolModalCaseBox.hidden = true;
      }
    }

    const dialog = toolModalBackdrop.querySelector('.reader-dialog');
    if (dialog) dialog.scrollTop = 0;

    openBackdrop(toolModalBackdrop);
    if (!isSwitch && btnCloseToolModal) setTimeout(() => btnCloseToolModal.focus(), 30);
  }

  function stepToolModal(delta) {
    const visibleList = getVisibleToolCards();
    const curCard = toolCards[activeToolIdx];
    const curPos = visibleList.indexOf(curCard);
    if (curPos >= 0) {
      const nextCard = visibleList[(curPos + delta + visibleList.length) % visibleList.length];
      const nextGlobalIdx = toolCards.indexOf(nextCard);
      if (nextGlobalIdx >= 0) { openToolModal(nextGlobalIdx, true); return; }
    }
    openToolModal((activeToolIdx + delta + toolCards.length) % toolCards.length, true);
  }

  function closeToolModal(shouldRestoreFocus = true) {
    closeBackdrop(toolModalBackdrop, shouldRestoreFocus);
  }

  if (toolModalCaseBtn) {
    toolModalCaseBtn.addEventListener('click', () => {
      const targetPostId = activeToolCasePostId;
      if (!targetPostId) return;
      closeToolModal(false);
      openPost(targetPostId, true);
    });
  }

  toolCards.forEach((card, idx) => {
    card.addEventListener('click', () => openToolModal(idx));
  });

  if (btnCloseToolModal) btnCloseToolModal.addEventListener('click', () => closeToolModal(true));
  if (toolModalBackdrop) {
    toolModalBackdrop.addEventListener('click', (e) => {
      if (e.target === toolModalBackdrop) closeToolModal(true);
    });
  }
  if (btnPrevTool) btnPrevTool.addEventListener('click', () => stepToolModal(-1));
  if (btnNextTool) btnNextTool.addEventListener('click', () => stepToolModal(1));

  /* ========================================================================
     10. CERTIFICADOS OFICIALES (6 VISIBLES POR DEFECTO + LIGHTBOX HD LOCALIZADO)
     ======================================================================== */
  const CERTIFICATES = [
    {
      id: 'scrum',
      org: 'inatec',
      titleKey: 'cert_inatec_scrum',
      issuer: 'Centro Nacional de Innovación y Tecnología Francisco "El Chele" Moreno (INATEC)',
      hours: 40,
      courseDates: '20 Abr – 27 May 2026',
      issuedDateKey: 'cert_date_jun26',
      regNo: '001487',
      folio: '052',
      preview: 'certificados/Scrum-preview.jpg',
      original: 'certificados/Scrum.pdf',
      isPdf: true
    },
    {
      id: 'git',
      org: 'inatec',
      titleKey: 'cert_inatec_git',
      issuer: 'Centro Nacional de Innovación y Tecnología Francisco "El Chele" Moreno (INATEC)',
      hours: 60,
      courseDates: '21 Abr – 28 May 2026',
      issuedDateKey: 'cert_date_jun26',
      regNo: '001314',
      folio: '046',
      preview: 'certificados/Git-preview.jpg',
      original: 'certificados/Git.pdf',
      isPdf: true
    },
    {
      id: 'ux',
      org: 'inatec',
      titleKey: 'cert_inatec_ux',
      issuer: 'Centro Nacional de Innovación y Tecnología Francisco "El Chele" Moreno (INATEC)',
      hours: 40,
      courseDates: '21 Abr – 28 May 2026',
      issuedDateKey: 'cert_date_jun26',
      regNo: '001400',
      folio: '049',
      preview: 'certificados/Experiencia-preview.jpg',
      original: 'certificados/Experiencia.pdf',
      isPdf: true
    },
    {
      id: 'cyber',
      org: 'cisco',
      titleKey: 'cert_cisco_cyber',
      issuer: 'Cisco Networking Academy',
      issuedDateKey: 'cert_date_14sep26',
      certId: 'd0dd7ca7-9f02-470c-ab59-d9dd363f55f5',
      preview: 'certificados/1790222639283.jpg',
      original: 'certificados/1790222639283.jpg',
      isPdf: false
    },
    {
      id: 'net',
      org: 'cisco',
      titleKey: 'cert_cisco_net',
      issuer: 'Cisco Networking Academy',
      issuedDateKey: 'cert_date_13sep26',
      certId: '76ce9126-0152-4d4e-ada7-22958f180d63',
      preview: 'certificados/1790223081693.jpg',
      original: 'certificados/1790223081693.jpg',
      isPdf: false
    },
    {
      id: 'iot',
      org: 'cisco',
      titleKey: 'cert_cisco_iot',
      issuer: 'Cisco Networking Academy',
      issuedDateKey: 'cert_date_13sep26',
      certId: '5fdacf26-b5c3-4ff9-b0db-b5b693a24252',
      preview: 'certificados/1790223216169.jpg',
      original: 'certificados/1790223216169.jpg',
      isPdf: false
    }
  ];

  function formatCertMeta(cert) {
    if (cert.org === 'inatec') {
      return `${cert.issuer} · ${t('cert_modality_pres')} · ${cert.hours} ${t('cert_hours_unit')} · ${t('cert_course_lbl')}: ${cert.courseDates} · ${t('cert_issued_lbl')}: ${t(cert.issuedDateKey)} · ${t('cert_reg_lbl')} ${cert.regNo} · ${t('cert_folio_lbl')} ${cert.folio}`;
    }
    return `${cert.issuer} · ${t(cert.issuedDateKey)} · ${t('cert_id_lbl')}: ${cert.certId}`;
  }

  let activeCertOrg = 'all';
  const certFilterBtns = Array.from(document.querySelectorAll('#certFilterPills .filter-pill'));
  const certCards = Array.from(document.querySelectorAll('#certsGrid .cert-thumb-card'));

  function getVisibleCerts() {
    return activeCertOrg === 'all' ? CERTIFICATES : CERTIFICATES.filter(c => c.org === activeCertOrg);
  }

  function applyCertFilters() {
    let count = 0;
    certCards.forEach(card => {
      const org = card.getAttribute('data-cert-org') || '';
      const match = activeCertOrg === 'all' || org === activeCertOrg;
      card.classList.toggle('is-hidden', !match);
      if (match) count++;
    });
    announce(`${count} ${t('cmd_results_announce')}`);
  }

  certFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeCertOrg = btn.getAttribute('data-cert-org') || 'all';
      certFilterBtns.forEach(b => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
      applyCertFilters();
    });
  });

  applyCertFilters();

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

  function openCertModal(certIdOrIdx, isSwitch = false) {
    const idx = typeof certIdOrIdx === 'number'
      ? certIdOrIdx
      : CERTIFICATES.findIndex(c => c.id === certIdOrIdx);
    if (idx < 0 || !CERTIFICATES[idx] || !certModalBackdrop) return;
    if (!isSwitch && !certModalBackdrop.classList.contains('open')) rememberFocus();
    activeCertIdx = idx;
    const cert = CERTIFICATES[idx];

    const visibleList = getVisibleCerts();
    const posInVisible = visibleList.findIndex(c => c.id === cert.id);
    const total = posInVisible >= 0 ? visibleList.length : CERTIFICATES.length;
    const pos = posInVisible >= 0 ? posInVisible + 1 : idx + 1;

    if (certModalCounter) {
      certModalCounter.textContent = `${String(pos).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    }
    if (certModalImg) {
      certModalImg.src = cert.preview;
      certModalImg.alt = t(cert.titleKey);
      certModalImg.hidden = false;
    }
    if (certModalTitle) certModalTitle.textContent = t(cert.titleKey);
    if (certModalMeta) certModalMeta.textContent = formatCertMeta(cert);
    if (certModalOpenOrig) certModalOpenOrig.href = cert.original;
    if (certModalOrigLabel) certModalOrigLabel.textContent = cert.isPdf ? t('cert_download_pdf') : t('cert_open_img');

    openBackdrop(certModalBackdrop);
    if (!isSwitch && btnCloseCertModal) setTimeout(() => btnCloseCertModal.focus(), 30);
  }

  function stepCertModal(delta) {
    const visibleList = getVisibleCerts();
    const curCert = CERTIFICATES[activeCertIdx];
    const curPos = visibleList.findIndex(c => c.id === curCert.id);
    if (curPos >= 0) {
      const nextCert = visibleList[(curPos + delta + visibleList.length) % visibleList.length];
      openCertModal(nextCert.id, true);
      return;
    }
    openCertModal((activeCertIdx + delta + CERTIFICATES.length) % CERTIFICATES.length, true);
  }

  function closeCertModal() {
    closeBackdrop(certModalBackdrop, true);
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
  if (btnPrevCert) btnPrevCert.addEventListener('click', () => stepCertModal(-1));
  if (btnNextCert) btnNextCert.addEventListener('click', () => stepCertModal(1));

  /* ========================================================================
     11. NOTAS TÉCNICAS & LECTOR EDITORIAL (ES + EN COMPLETOS)
     ======================================================================== */
  let activeBlogCat = 'all';
  const blogFilterBtns = Array.from(document.querySelectorAll('#blogFilterPills .filter-pill'));
  const blogArticles = Array.from(document.querySelectorAll('[data-post-id]'));

  function applyBlogFilters() {
    let count = 0;
    blogArticles.forEach(el => {
      const cat = el.getAttribute('data-blog-cat') || '';
      const match = activeBlogCat === 'all' || cat === activeBlogCat;
      el.classList.toggle('is-hidden', !match);
      if (match) count++;
    });
    announce(`${count} ${t('cmd_results_announce')}`);
  }

  blogFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeBlogCat = btn.getAttribute('data-blog-cat') || 'all';
      blogFilterBtns.forEach(b => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
      applyBlogFilters();
    });
  });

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

  function openPost(postId, isSwitch = false) {
    const idx = BLOG_POSTS.findIndex(p => p.id === postId);
    if (idx === -1 || !readerBackdrop) return;
    if (!isSwitch && !readerBackdrop.classList.contains('open')) rememberFocus();
    activePostIdx = idx;
    const post = BLOG_POSTS[idx];

    const localizedTitle = t(post.titleKey);
    const localizedDesc = t(post.descKey);
    const localizedCat = t(post.catKey);
    const minStr = `${post.readMinutes} ${t('blog_read_min')}`;

    if (readerMetaTop) readerMetaTop.textContent = `${String(idx + 1).padStart(2, '0')} // ${minStr.toUpperCase()}`;
    if (readerCategory) readerCategory.textContent = localizedCat;
    if (readerTitle) readerTitle.textContent = localizedTitle;
    if (readerBylineSub) readerBylineSub.textContent = `UNAN-León · ${post.date} · ${minStr}`;

    if (readerContent) {
      if (currentLang === 'es') {
        readerContent.innerHTML = post.bodyEs;
      } else if (currentLang === 'en') {
        readerContent.innerHTML = post.bodyEn;
      } else {
        const noteBanner = `<div class="reader-lang-note"><i class="bi bi-translate" aria-hidden="true"></i><span>${t('reader_en_note')}</span></div><blockquote class="reader-quote">${localizedDesc}</blockquote>`;
        readerContent.innerHTML = noteBanner + post.bodyEn;
      }
    }

    const dialog = readerBackdrop.querySelector('.reader-dialog');
    if (dialog) dialog.scrollTop = 0;

    openBackdrop(readerBackdrop);
    if (!isSwitch && btnCloseReader) setTimeout(() => btnCloseReader.focus(), 30);
  }

  function closeReader(shouldRestoreFocus = true) {
    closeBackdrop(readerBackdrop, shouldRestoreFocus);
  }

  document.querySelectorAll('[data-open-post]').forEach(btn => {
    btn.addEventListener('click', () => openPost(btn.getAttribute('data-open-post')));
  });

  if (btnCloseReader) btnCloseReader.addEventListener('click', () => closeReader(true));
  if (btnReaderContact) btnReaderContact.addEventListener('click', () => closeReader(false));
  if (readerBackdrop) {
    readerBackdrop.addEventListener('click', (e) => {
      if (e.target === readerBackdrop) closeReader(true);
    });
  }

  if (btnNextPost) {
    btnNextPost.addEventListener('click', () => {
      const next = (activePostIdx + 1) % BLOG_POSTS.length;
      openPost(BLOG_POSTS[next].id, true);
    });
  }

  if (btnCopyPostLink) {
    btnCopyPostLink.addEventListener('click', async () => {
      const post = BLOG_POSTS[activePostIdx];
      const url = new URL(`#post=${post.id}`, window.location.href).href;
      try {
        await navigator.clipboard.writeText(url);
        showToast(t('toast_link_copied'));
      } catch (err) {
        showToast(url);
      }
    });
  }

  /* ========================================================================
     12. COPIAR AL PORTAPAPELES & DESCARGAR .VCF LOCALIZADO
     ======================================================================== */
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const val = btn.getAttribute('data-copy') || '';
      try {
        await navigator.clipboard.writeText(val);
        showToast(`${t('toast_copied')}: ${val}`);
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
      `TITLE:${t('hero_subtitle')}`,
      'TEL;TYPE=CELL,VOICE:+50577821952',
      'EMAIL;TYPE=INTERNET:luisenrriquealvaressori@gmail.com',
      'ADR;TYPE=WORK:;;El Viejo;Chinandega;;;Nicaragua',
      'URL:https://guardabarrancostudio-hub.github.io/pages/PROTAFOLIO/',
      'NOTE:C#, .NET, ASP.NET Core, Flutter, Dart, Kotlin, Java, JavaScript, PHP, SQL Server, PostgreSQL, SQLite, Docker, Linux, Git, Render, Neon, pgAdmin, DBeaver, Navicat, QGIS, Excel.',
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
    showToast(t('toast_vcf_downloaded'));
  }

  ['btnFooterSaveVcf', 'btnSideSaveVcf'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', downloadVCard);
  });

  /* ========================================================================
     13. FORMULARIO DE CONTACTO DIRECTO (LOCALIZADO + VALIDACIÓN NATIVA)
     ======================================================================== */
  const contactForm = document.getElementById('contactDirectForm');
  const btnSendEmailForm = document.getElementById('btnSendEmailForm');

  function getContactPayload() {
    const name = (document.getElementById('cfName')?.value || '').trim();
    const selectEl = document.getElementById('cfTopic');
    const topic = selectEl && selectEl.selectedIndex >= 0
      ? selectEl.options[selectEl.selectedIndex].textContent.trim()
      : '';
    const msg = (document.getElementById('cfMessage')?.value || '').trim();
    return { name, topic, msg };
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const { name, topic, msg } = getContactPayload();
      const text = `${t('wa_greeting')} ${name}.\n${t('wa_topic_lbl')}: ${topic}\n\n${msg}`;
      window.open(`https://wa.me/50577821952?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      showToast(t('toast_wa_open'));
    });
  }

  if (btnSendEmailForm) {
    btnSendEmailForm.addEventListener('click', () => {
      if (contactForm && !contactForm.reportValidity()) {
        showToast(t('form_validation_err'));
        return;
      }
      const { name, topic, msg } = getContactPayload();
      const subject = `[Portfolio] ${topic} — ${name}`;
      const body = `${t('wa_greeting')} ${name}.\n${t('wa_topic_lbl')}: ${topic}\n\n${msg}`;
      window.location.href = `mailto:luisenrriquealvaressori@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      showToast(t('toast_mail_open'));
    });
  }

  /* ========================================================================
     14. COMMAND PALETTE (CTRL+K) — ARIA COMBOBOX/LISTBOX SEGURO (SIN INNERHTML)
     ======================================================================== */
  const cmdBackdrop = document.getElementById('cmdBackdrop');
  const cmdInput = document.getElementById('cmdInput');
  const cmdList = document.getElementById('cmdList');
  const btnOpenCmd = document.getElementById('btnOpenCmd');
  const btnCloseCmd = document.getElementById('btnCloseCmd');

  function getCmdItems() {
    return [
      { title: t('proj_title'), sub: t('cmd_proj_sub'), tag: t('nav_projects'), action: () => { window.location.hash = '#proyectos'; } },
      { title: t('tools_title'), sub: t('cmd_tools_sub'), tag: t('nav_tools'), action: () => { window.location.hash = '#herramientas'; } },
      { title: t('exp_title'), sub: t('cmd_exp_sub'), tag: t('nav_experience'), action: () => { window.location.hash = '#experiencia'; } },
      { title: t('blog_title'), sub: t('blog_filter_all'), tag: t('nav_blog'), action: () => { window.location.hash = '#blog'; } },
      { title: t('util_cv'), sub: t('cmd_cv_sub'), tag: 'PDF / ATS', action: () => { window.location.href = `cv.html?lang=${currentLang}`; } },
      { title: t('btn_dl_vcf'), sub: '+505 7782-1952 · luisenrriquealvaressori@gmail.com', tag: '.VCF', action: downloadVCard },
      ...Object.keys(PROJECTS_DATA).map(pid => ({
        title: t(PROJECTS_DATA[pid].titleKey),
        sub: PROJECTS_DATA[pid].chips.join(' · '),
        tag: t('nav_projects'),
        action: () => openProjectModal(pid, true)
      })),
      ...CERTIFICATES.map(c => ({
        title: t(c.titleKey),
        sub: c.issuer,
        tag: t('cmd_cert_tag'),
        action: () => openCertModal(c.id, true)
      })),
      ...toolCards.map((card, idx) => ({
        title: getToolDisplayName(card),
        sub: t(card.getAttribute('data-tool-rel-key') || ''),
        tag: t(card.getAttribute('data-tool-cat-key') || 'cat_lang'),
        action: () => openToolModal(idx, true)
      })),
      ...BLOG_POSTS.map(p => ({
        title: t(p.titleKey),
        sub: `${t(p.catKey)} · ${p.readMinutes} ${t('blog_read_min')}`,
        tag: t('nav_blog'),
        action: () => openPost(p.id, true)
      }))
    ];
  }

  let cmdFiltered = [];
  let cmdActiveIdx = 0;

  function syncCmdActiveOption(nodes) {
    nodes.forEach((n, i) => {
      const isAct = i === cmdActiveIdx;
      n.classList.toggle('active', isAct);
      n.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
    if (cmdInput && nodes[cmdActiveIdx]) {
      cmdInput.setAttribute('aria-activedescendant', nodes[cmdActiveIdx].id);
      nodes[cmdActiveIdx].scrollIntoView({ block: 'nearest' });
    }
  }

  function renderCmd(query = '') {
    if (!cmdList) return;
    const allItems = getCmdItems();
    const q = query.trim().toLowerCase();
    cmdFiltered = q
      ? allItems.filter(item => `${item.title} ${item.sub} ${item.tag}`.toLowerCase().includes(q))
      : allItems;
    cmdActiveIdx = 0;
    cmdList.innerHTML = '';

    if (!cmdFiltered.length) {
      const emptyDiv = document.createElement('div');
      emptyDiv.className = 'cmd-empty';
      emptyDiv.textContent = t('cmd_empty');
      cmdList.appendChild(emptyDiv);
      if (cmdInput) cmdInput.removeAttribute('aria-activedescendant');
      announce(t('cmd_empty'));
      return;
    }

    const frag = document.createDocumentFragment();
    cmdFiltered.forEach((it, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = `cmdOpt-${idx}`;
      btn.className = idx === 0 ? 'cmd-item active' : 'cmd-item';
      btn.setAttribute('role', 'option');
      btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');

      const left = document.createElement('span');
      const titleSpan = document.createElement('span');
      titleSpan.className = 'cmd-item-title';
      titleSpan.textContent = it.title;
      const subSpan = document.createElement('span');
      subSpan.className = 'cmd-item-sub';
      subSpan.textContent = it.sub;
      left.appendChild(titleSpan);
      left.appendChild(subSpan);

      const tagSpan = document.createElement('span');
      tagSpan.className = 'cmd-tag';
      tagSpan.textContent = it.tag;

      btn.appendChild(left);
      btn.appendChild(tagSpan);

      btn.addEventListener('click', () => {
        closeCmd(false);
        it.action();
      });
      frag.appendChild(btn);
    });
    cmdList.appendChild(frag);
    if (cmdInput) cmdInput.setAttribute('aria-activedescendant', 'cmdOpt-0');
    announce(`${cmdFiltered.length} ${t('cmd_results_announce')}`);
  }

  function openCmd() {
    if (!cmdBackdrop) return;
    rememberFocus();
    openBackdrop(cmdBackdrop);
    renderCmd('');
    if (cmdInput) {
      cmdInput.value = '';
      setTimeout(() => cmdInput.focus(), 30);
    }
  }

  function closeCmd(shouldRestoreFocus = true) {
    closeBackdrop(cmdBackdrop, shouldRestoreFocus);
  }

  if (btnOpenCmd) btnOpenCmd.addEventListener('click', openCmd);
  if (btnCloseCmd) btnCloseCmd.addEventListener('click', () => closeCmd(true));
  if (cmdBackdrop) {
    cmdBackdrop.addEventListener('click', (e) => {
      if (e.target === cmdBackdrop) closeCmd(true);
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
        syncCmdActiveOption(nodes);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        cmdActiveIdx = (cmdActiveIdx - 1 + nodes.length) % nodes.length;
        syncCmdActiveOption(nodes);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const chosen = cmdFiltered[cmdActiveIdx];
        closeCmd(false);
        if (chosen) chosen.action();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdBackdrop && cmdBackdrop.classList.contains('open')) closeCmd(true);
      else openCmd();
      return;
    }

    if (e.key === 'Tab') {
      const dialog = getActiveModalDialog();
      if (dialog) {
        const focusables = Array.from(dialog.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
          .filter(el => el.offsetParent !== null);
        if (focusables.length) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (!dialog.contains(document.activeElement)) {
            e.preventDefault();
            first.focus();
          } else if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
      return;
    }

    if (e.key === 'Escape') {
      if (cmdBackdrop && cmdBackdrop.classList.contains('open')) closeCmd(true);
      else if (projectModalBackdrop && projectModalBackdrop.classList.contains('open')) closeProjectModal(true);
      else if (readerBackdrop && readerBackdrop.classList.contains('open')) closeReader(true);
      else if (toolModalBackdrop && toolModalBackdrop.classList.contains('open')) closeToolModal(true);
      else if (certModalBackdrop && certModalBackdrop.classList.contains('open')) closeCertModal();
      else closeMobileNav();
    } else if (certModalBackdrop && certModalBackdrop.classList.contains('open')) {
      if (e.key === 'ArrowRight') stepCertModal(1);
      if (e.key === 'ArrowLeft') stepCertModal(-1);
    } else if (toolModalBackdrop && toolModalBackdrop.classList.contains('open')) {
      if (e.key === 'ArrowRight') stepToolModal(1);
      if (e.key === 'ArrowLeft') stepToolModal(-1);
    }
  });

  /* ========================================================================
     15. SCROLL REVEAL CALMO + INIT IDIOMA + DEEP LINKS (#post= / #tool= / #project=)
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
    }, { threshold: 0.05, rootMargin: '60px 0px' });
    revealNodes.forEach(el => obs.observe(el));

    window.addEventListener('beforeprint', () => {
      revealNodes.forEach(el => el.classList.add('is-visible'));
    });
  } else {
    revealNodes.forEach(el => el.classList.add('is-visible'));
  }

  function refreshOpenModalsOnLangChange() {
    if (projectModalBackdrop && projectModalBackdrop.classList.contains('open') && activeProjectId) {
      openProjectModal(activeProjectId, true);
    }
    if (toolModalBackdrop && toolModalBackdrop.classList.contains('open')) {
      openToolModal(activeToolIdx, true);
    }
    if (certModalBackdrop && certModalBackdrop.classList.contains('open')) {
      openCertModal(activeCertIdx, true);
    }
    if (readerBackdrop && readerBackdrop.classList.contains('open') && BLOG_POSTS[activePostIdx]) {
      openPost(BLOG_POSTS[activePostIdx].id, true);
    }
    if (cmdBackdrop && cmdBackdrop.classList.contains('open')) {
      renderCmd(cmdInput ? cmdInput.value : '');
    }
  }

  function handleDeepLinks() {
    const h = window.location.hash || '';
    if (h.startsWith('#post=')) {
      const targetPost = h.replace('#post=', '').trim();
      if (targetPost) openPost(targetPost);
    } else if (h.startsWith('#tool=')) {
      const targetTool = h.replace('#tool=', '').trim();
      if (targetTool && toolIdToIdx[targetTool] !== undefined) openToolModal(targetTool);
    } else if (h.startsWith('#project=')) {
      const targetProj = h.replace('#project=', '').trim();
      if (targetProj && PROJECTS_DATA[targetProj]) openProjectModal(targetProj);
    }
  }

  applyLanguage(currentLang, false, Boolean(urlLang && I18N[urlLang]));
  handleDeepLinks();
  window.addEventListener('hashchange', handleDeepLinks);
});

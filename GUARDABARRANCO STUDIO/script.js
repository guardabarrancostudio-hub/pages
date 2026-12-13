/**
 * GUARDABARRANCO STUDIO - JAVASCRIPT PRINCIPAL
 * Interactividad, Cotizador Dinámico, Filtros de Portafolio y Modales
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');

  if (menuToggle && navMenu) {
    if (!navMenu.querySelector('.nav-mobile-cta-item')) {
      const mobileCtaLi = document.createElement('li');
      mobileCtaLi.className = 'nav-mobile-cta-item';
      mobileCtaLi.innerHTML = `<a href="#cotizador" class="btn btn-primary"><i class="bi bi-calculator me-1"></i> Cotizar Proyecto</a>`;
      navMenu.appendChild(mobileCtaLi);
    }

    const closeNav = () => {
      navMenu.classList.remove('show');
      menuToggle.setAttribute('aria-expanded', 'false');
      const icon = menuToggle.querySelector('i');
      if (icon) {
        icon.classList.remove('bi-x-lg');
        icon.classList.add('bi-list');
      }
    };

    menuToggle.addEventListener('click', () => {
      const open = navMenu.classList.toggle('show');
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      const icon = menuToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('bi-list', !open);
        icon.classList.toggle('bi-x-lg', open);
      }
    });

    navMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNav));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeNav();
    });
  }

  // 2. Navbar Scroll-Spy con IntersectionObserver (sin layout thrashing)
  const navbar = document.getElementById('navbar');
  const navLinks = Array.from(document.querySelectorAll('.nav-menu .nav-link'));
  const navSections = Array.from(document.querySelectorAll('section[id]'));
  if ('IntersectionObserver' in window && navSections.length) {
    const navSpy = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { rootMargin: '-32% 0px -56% 0px', threshold: 0 });
    navSections.forEach(sec => navSpy.observe(sec));
  }

  // 3. Cobertura Tabs (Local, Nacional, Centroamérica)
  const coverageTabs = document.querySelectorAll('.coverage-tab-btn');
  const coveragePanels = document.querySelectorAll('.coverage-panel');

  coverageTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      coverageTabs.forEach(t => t.classList.remove('active'));
      coveragePanels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const targetId = `panel-${tab.dataset.target}`;
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });

  // 4. Portafolio - Filtros Dinámicos
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.dataset.filter;

      portfolioCards.forEach(card => {
        const categories = card.dataset.category || '';
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });

  // 5. Portafolio - Modal con conceptos de campaña (ilustrativos, no son clientes reales)
  const projectModal = document.getElementById('projectModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalProjectTitle = document.getElementById('modalProjectTitle');
  const modalProjectContent = document.getElementById('modalProjectContent');

  const caseStudiesData = {
    'concepto-cafe': {
      title: 'Concepto &bull; Café de altura con marca propia',
      category: 'Branding, Empaque y Pauta',
      client: 'Concepto ilustrativo: no corresponde a un cliente real',
      challenge: 'Un café de calidad que se vende a granel compite solo por precio y deja el margen en manos de los intermediarios.',
      solution: 'Una identidad visual que cuente el origen del café, un empaque con válvula desgasificadora y una campaña en redes que lleve los pedidos directo a WhatsApp.',
      results: [
        'Conversaciones y pedidos cerrados por WhatsApp.',
        'Costo por conversación y valor promedio por pedido.',
        'Tiendas o puntos de venta nuevos que se sumen al catálogo.'
      ]
    },
    'concepto-restaurante': {
      title: 'Concepto &bull; Restaurante con más mesas y más pedidos',
      category: 'Pauta Local y Reels',
      client: 'Concepto ilustrativo: no corresponde a un cliente real',
      challenge: 'Poca afluencia entre semana y un servicio a domicilio que casi nadie conoce.',
      solution: 'Videos cortos en formato Reels con la preparación de platos típicos, y pauta geolocalizada en pocos kilómetros a la redonda con botón directo a WhatsApp para pedir.',
      results: [
        'Mensajes y pedidos recibidos por WhatsApp cada semana.',
        'Costo por mensaje y retorno sobre la inversión en pauta.',
        'Crecimiento de la comunidad local en redes.'
      ]
    },
    'concepto-clinica': {
      title: 'Concepto &bull; Clínica con agenda de citas',
      category: 'Captación por WhatsApp',
      client: 'Concepto ilustrativo: no corresponde a un cliente real',
      challenge: 'Consultorios con horarios disponibles y pacientes que no saben que existen.',
      solution: 'Anuncios educativos sobre prevención que, al tocar el botón, abren un chat de WhatsApp con un mensaje prellenado para agendar con el especialista disponible.',
      results: [
        'Citas agendadas a partir de los anuncios.',
        'Costo por paciente interesado.',
        'Porcentaje de ocupación de la agenda.'
      ]
    }
  };

  portfolioCards.forEach(card => {
    // Las tarjetas de proyectos reales son enlaces; solo los conceptos abren el modal
    if (!card.dataset.project) return;

    const openProject = () => {
      const data = caseStudiesData[card.dataset.project];
      if (!data) return;
      modalProjectTitle.innerHTML = data.title;
      modalProjectContent.innerHTML = `
          <div style="margin-bottom: 18px;">
            <span class="badge-tag badge-orange" style="margin-bottom: 8px;">${data.category}</span>
            <p style="font-size: 0.95rem; color: #475569; margin-top: 6px;"><strong>Tipo:</strong> ${data.client}</p>
          </div>
          <div style="margin-bottom: 18px;">
            <h5 style="color: var(--c-azul-profundo); font-size: 1.1rem; margin-bottom: 6px;">El Reto:</h5>
            <p style="color: #64748B; font-size: 0.95rem; line-height: 1.6;">${data.challenge}</p>
          </div>
          <div style="margin-bottom: 18px;">
            <h5 style="color: var(--c-azul-profundo); font-size: 1.1rem; margin-bottom: 6px;">Cómo lo plantearíamos:</h5>
            <p style="color: #64748B; font-size: 0.95rem; line-height: 1.6;">${data.solution}</p>
          </div>
          <div style="background: var(--c-fondo-crema); padding: 20px; border-radius: var(--radius-md); border: 1px solid var(--c-gris-200); margin-bottom: 24px;">
            <h5 style="color: var(--c-turquesa-guarda); font-size: 1.1rem; margin-bottom: 10px;"><i class="bi bi-graph-up"></i> Qué mediríamos en tu reporte mensual:</h5>
            <ul style="list-style: none; padding: 0;">
              ${data.results.map(r => `<li style="margin-bottom: 8px; display: flex; align-items: flex-start; gap: 8px; color: var(--c-azul-profundo); font-size: 0.95rem; font-weight: 500;"><i class="bi bi-check-circle-fill text-success"></i> ${r}</li>`).join('')}
            </ul>
          </div>
          <div style="text-align: center;">
            <a href="https://wa.me/50585574484?text=Hola%20Guardabarranco%20Studio,%20quiero%20un%20plan%20similar%20a%20${encodeURIComponent(data.title.replace('&bull;', '-'))}" target="_blank" rel="noopener" class="btn btn-whatsapp w-100">
              <i class="bi bi-whatsapp"></i> Quiero un Plan Así para mi Negocio
            </a>
          </div>
        `;
      projectModal.classList.add('show');
    };

    card.addEventListener('click', openProject);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProject();
      }
    });
  });

  if (modalCloseBtn && projectModal) {
    modalCloseBtn.addEventListener('click', () => {
      projectModal.classList.remove('show');
    });

    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        projectModal.classList.remove('show');
      }
    });
  }

  // 6. Cotizador Interactivo de Campañas Publicitarias
  const calcServiceRadios = document.querySelectorAll('input[name="calcService"]');
  const calcReachRadios = document.querySelectorAll('input[name="calcReach"]');
  const calcDurationRadios = document.querySelectorAll('input[name="calcDuration"]');
  const calcExtraCheckboxes = document.querySelectorAll('input[name="calcExtra"]');

  const summaryServiceName = document.getElementById('summaryServiceName');
  const summaryReach = document.getElementById('summaryReach');
  const summaryDuration = document.getElementById('summaryDuration');
  const summaryExtrasRow = document.getElementById('summaryExtrasRow');
  const summaryExtrasText = document.getElementById('summaryExtrasText');
  const calcTotalUSD = document.getElementById('calcTotalUSD');
  const calcTotalNIO = document.getElementById('calcTotalNIO');
  const btnSendQuoteWhatsapp = document.getElementById('btnSendQuoteWhatsapp');

  const EXCHANGE_RATE_NIO = 36.62; // Tasa oficial referencial en Nicaragua
  const calcDurationStep = document.getElementById('calcDurationStep');
  const calcMilestonesNote = document.getElementById('calcMilestonesNote');
  const btnSendQuoteEmail = document.getElementById('btnSendQuoteEmail');

  function calculateQuote() {
    let serviceVal = 'pyme';
    let basePrice = 220;
    let serviceName = 'Plan Impulso Pyme Local';
    let billingType = 'monthly';

    calcServiceRadios.forEach(radio => {
      if (radio.checked) {
        serviceVal = radio.value;
        basePrice = parseFloat(radio.dataset.price);
        serviceName = radio.dataset.name;
        billingType = radio.dataset.billing || 'monthly';
      }
    });

    let reachVal = 'local';
    let reachMultiplier = 1.0;
    let reachName = 'Local';
    calcReachRadios.forEach(radio => {
      if (radio.checked) {
        reachVal = radio.value;
        reachMultiplier = parseFloat(radio.dataset.multiplier);
        reachName = radio.dataset.name;
      }
    });

    // Evitar doble multiplicador o sobrecargo ilógico en paquetes de precio fijo o escala ya incluida
    let isOneOff = billingType === 'oneoff';
    let effectiveReachMult = 1.0;
    let hintMessages = [];

    if (!isOneOff) {
      if (serviceVal === 'expansion') {
        effectiveReachMult = 1.0;
      } else if (serviceVal === 'campana360') {
        effectiveReachMult = reachVal === 'regional' ? 1.35 : 1.0;
      } else if (serviceVal === 'pyme') {
        if (reachVal === 'regional') {
          effectiveReachMult = 1.35;
          hintMessages.push('Para pauta multipaís en Centroamérica recomendamos el Plan Expansión CA ($1,250/mes).');
        } else {
          effectiveReachMult = reachMultiplier;
        }
      }
    }

    // Desactivar adicionales redundantes o incompatibles según paquete elegido
    calcExtraCheckboxes.forEach(checkbox => {
      const labelEl = checkbox.closest('.option-pill-label');
      let disableExtra = false;
      if (checkbox.value === 'web' && (serviceVal === 'campana360' || serviceVal === 'expansion' || serviceVal === 'web')) {
        disableExtra = true;
      }
      if (checkbox.value === 'dron' && isOneOff) {
        disableExtra = true;
      }
      checkbox.disabled = disableExtra;
      if (disableExtra && checkbox.checked) {
        checkbox.checked = false;
      }
      if (labelEl) {
        labelEl.classList.toggle('is-disabled', disableExtra);
      }
    });

    let durationVal = 'mes';
    let durationMultiplier = 1.0;
    let durationName = '1 Mes';
    calcDurationRadios.forEach(radio => {
      if (radio.checked) {
        durationVal = radio.value;
        durationMultiplier = parseFloat(radio.dataset.multiplier);
        durationName = radio.dataset.name;
      }
    });

    const isQuarterly = !isOneOff && durationVal === 'trimestre';
    const effectiveDurationMult = isOneOff ? 1.0 : (isQuarterly ? 2.55 : durationMultiplier);
    const durationDisplay = serviceVal === 'sprint'
      ? 'Pago Único (14 Días)'
      : (isOneOff ? 'Pago Único (50% / 50%)' : durationName);
    if (calcDurationStep) {
      calcDurationStep.classList.toggle('is-disabled-step', isOneOff);
    }

    let extrasTotal = 0;
    let extrasList = [];
    calcExtraCheckboxes.forEach(checkbox => {
      if (!checkbox.disabled && checkbox.checked) {
        extrasTotal += parseFloat(checkbox.dataset.price);
        extrasList.push(checkbox.dataset.name);
      }
    });

    // Fórmula de estimación comercial
    const planSubtotalUSD = basePrice * effectiveReachMult;
    const totalUSD = Math.round((planSubtotalUSD * effectiveDurationMult) + extrasTotal);
    const totalNIO = Math.round(totalUSD * EXCHANGE_RATE_NIO);
    const activeCurr = localStorage.getItem('gbStudioCurrency') || 'USD';

    if (isQuarterly) {
      const monthlyEquivUSD = Math.round(totalUSD / 3);
      const savingsUSD = Math.round((planSubtotalUSD * 3) - (planSubtotalUSD * 2.55));
      hintMessages.push(`Equivale a $${monthlyEquivUSD.toLocaleString()} USD/mes • Ahorro de $${savingsUSD.toLocaleString()} USD (15% OFF).`);
    } else if (serviceVal === 'sprint') {
      hintMessages.push('$50 USD acreditables si escalas a un plan mensual al día 15.');
    }

    // Actualizar UI
    if (summaryServiceName) summaryServiceName.textContent = serviceName;
    if (summaryReach) summaryReach.textContent = isOneOff ? `${reachName} (tarifa fija)` : reachName;
    if (summaryDuration) summaryDuration.textContent = durationDisplay;

    if (summaryExtrasRow && summaryExtrasText) {
      if (extrasList.length > 0) {
        summaryExtrasRow.style.display = 'flex';
        summaryExtrasText.textContent = extrasList.join(', ');
      } else {
        summaryExtrasRow.style.display = 'none';
      }
    }

    if (calcTotalUSD && calcTotalNIO) {
      if (activeCurr === 'NIO') {
        calcTotalUSD.textContent = `C$ ${totalNIO.toLocaleString()} NIO`;
        calcTotalNIO.textContent = `Equivale a ~$${totalUSD.toLocaleString()} USD`;
      } else {
        calcTotalUSD.textContent = `$${totalUSD.toLocaleString()} USD`;
        calcTotalNIO.textContent = `Aprox. C$ ${totalNIO.toLocaleString()} Córdobas`;
      }
    }

    const calcUpgradeHint = document.getElementById('calcUpgradeHint');
    if (calcUpgradeHint) {
      if (hintMessages.length > 0) {
        calcUpgradeHint.textContent = hintMessages.join(' ');
        calcUpgradeHint.hidden = false;
      } else {
        calcUpgradeHint.hidden = true;
      }
    }

    if (calcMilestonesNote) {
      if (serviceVal === 'sprint') {
        calcMilestonesNote.textContent = 'Pago único $145 USD • Pauta sugerida $25–$40 USD directo a Meta (0% recargo).';
      } else if (isOneOff) {
        const anticipoUsd = Math.round(totalUSD * 0.5);
        const anticipoNio = Math.round(totalNIO * 0.5);
        calcMilestonesNote.textContent = activeCurr === 'NIO'
          ? `Esquema 50 / 50: Inicias con C$ ${anticipoNio.toLocaleString()} NIO (~$${anticipoUsd.toLocaleString()} USD) y 50% contra entrega (+15% IVA si aplica DGI).`
          : `Esquema 50 / 50: Inicias con $${anticipoUsd.toLocaleString()} USD (~C$ ${anticipoNio.toLocaleString()} NIO) y 50% contra entrega (+15% IVA si aplica DGI).`;
      } else if (isQuarterly) {
        calcMilestonesNote.textContent = 'Plan trimestral (3 meses) con 15% de ahorro • Facturación acordada al inicio + pauta directa en tu cuenta (0% recargo).';
      } else {
        calcMilestonesNote.textContent = 'Facturación mensual sin amarres (preaviso 15 días; 3 meses si incluye Landing/Dron subsidiados) • Pauta directa (0% recargo).';
      }
    }

    const mobileCalcVal = document.getElementById('gbMobileCalcValue');
    if (mobileCalcVal) {
      mobileCalcVal.textContent = activeCurr === 'NIO'
        ? `C$ ${totalNIO.toLocaleString()} NIO`
        : `$${totalUSD.toLocaleString()} USD`;
    }

    // WhatsApp y Correo Corporativo dinámicos
    const message = `¡Hola Guardabarranco Studio! 👋 He cotizado un plan en su sitio web:\n\n` +
      `📌 *Servicio:* ${serviceName}\n` +
      `📍 *Alcance:* ${reachName}\n` +
      `⏱ *Modalidad:* ${durationDisplay}\n` +
      (extrasList.length > 0 ? `➕ *Adicionales:* ${extrasList.join(', ')}\n` : '') +
      `💰 *Inversión Estimada:* $${totalUSD.toLocaleString()} USD (~C$ ${totalNIO.toLocaleString()} NIO)\n\n` +
      `Quisiera coordinar una llamada para evaluar mi negocio.`;

    if (btnSendQuoteWhatsapp) {
      btnSendQuoteWhatsapp.onclick = () => {
        window.open(`https://wa.me/50585574484?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
      };
    }

    if (btnSendQuoteEmail) {
      const emailSubject = `Cotización Web Guardabarranco — ${serviceName}`;
      const emailBody = message.replace(/\*/g, '');
      btnSendQuoteEmail.href = `mailto:contacto@guardabarrancostudio.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
    }
  }

  // Bind change listeners to all calculator inputs
  [...calcServiceRadios, ...calcReachRadios, ...calcDurationRadios, ...calcExtraCheckboxes].forEach(input => {
    input.addEventListener('change', calculateQuote);
  });

  // Botones "Simular en Cotizador" desde tarjetas del catálogo
  document.querySelectorAll('[data-preload-quote]').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-preload-quote');
      const radio = document.querySelector(`input[name="calcService"][value="${val}"]`);
      if (radio) {
        radio.checked = true;
        calculateQuote();
        const calcSec = document.getElementById('cotizador');
        if (calcSec) calcSec.scrollIntoView({ behavior: 'smooth' });
        if (typeof showGbToast === 'function') {
          showGbToast(`Paquete "${radio.dataset.name}" cargado en el Cotizador`);
        }
      }
    });
  });

  // Calculate initially on load
  calculateQuote();

  // 7. Los testimonios de ejemplo se eliminaron: ahora la sección "Compromisos" no requiere JavaScript.

  // 8. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    const answerDiv = item.querySelector('.faq-answer');

    if (questionBtn && answerDiv) {
      questionBtn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close other items
        faqItems.forEach(otherItem => {
          otherItem.classList.remove('active');
          const otherAnswer = otherItem.querySelector('.faq-answer');
          if (otherAnswer) otherAnswer.style.maxHeight = null;
        });

        // Toggle clicked
        if (!isActive) {
          item.classList.add('active');
          answerDiv.style.maxHeight = answerDiv.scrollHeight + 'px';
        } else {
          item.classList.remove('active');
          answerDiv.style.maxHeight = null;
        }
      });
    }
  });

  // 9. Formulario de contacto: validación en línea y envío directo a WhatsApp
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  const formError = document.getElementById('formError');
  const formWspFallback = document.getElementById('formWspFallback');

  if (contactForm) {
    const showFormError = (msg, field) => {
      if (formFeedback) formFeedback.classList.remove('success');
      if (formError) {
        formError.textContent = msg;
        formError.hidden = false;
      }
      if (field) {
        field.setAttribute('aria-invalid', 'true');
        field.focus();
      }
    };

    contactForm.addEventListener('input', (e) => {
      if (e.target && e.target.removeAttribute) e.target.removeAttribute('aria-invalid');
      if (formError) formError.hidden = true;
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nombreInput = document.getElementById('contactNombre');
      const telInput = document.getElementById('contactTel');
      const emailInput = document.getElementById('contactEmail');
      const interesSelect = document.getElementById('contactInteres');
      const socialUrlInput = document.getElementById('contactSocialUrl');
      const budgetSelect = document.getElementById('contactBudget');
      const nombre = nombreInput.value.trim();
      const tel = telInput.value.trim();
      const email = emailInput.value.trim();
      const interesText = interesSelect.options[interesSelect.selectedIndex].text;
      const socialUrl = socialUrlInput ? socialUrlInput.value.trim() : '';
      const budgetText = budgetSelect ? budgetSelect.options[budgetSelect.selectedIndex].text : 'No especificado';
      const mensaje = document.getElementById('contactMensaje').value.trim();

      if (!nombre) {
        showFormError('Escribe tu nombre o el de tu empresa.', nombreInput);
        return;
      }
      if (tel.replace(/\D/g, '').length < 8) {
        showFormError('Escribe un teléfono o WhatsApp válido (mínimo 8 dígitos).', telInput);
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFormError('Revisa tu correo: parece incompleto.', emailInput);
        return;
      }

      const whatsappMsg = [
        '*Nuevo diagnóstico comercial - Guardabarranco Studio*',
        '',
        `*Nombre:* ${nombre}`,
        `*Teléfono:* ${tel}`,
        `*Correo:* ${email || 'No proporcionado'}`,
        `*Servicio de interés:* ${interesText}`,
        `*Web / Redes:* ${socialUrl || 'No proporcionado'}`,
        `*Presupuesto estimado:* ${budgetText}`,
        `*Mensaje:* ${mensaje || 'Deseo coordinar mi diagnóstico comercial'}`
      ].join('\n');
      const wspUrl = `https://wa.me/50585574484?text=${encodeURIComponent(whatsappMsg)}`;
      const formEmailFallback = document.getElementById('formEmailFallback');
      const emailSubject = `Diagnóstico Comercial Guardabarranco — ${nombre} (${interesText})`;
      const emailBody = whatsappMsg.replace(/\*/g, '');

      if (formError) formError.hidden = true;
      if (formWspFallback) formWspFallback.href = wspUrl;
      if (formEmailFallback) {
        formEmailFallback.href = `mailto:contacto@guardabarrancostudio.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      }
      if (formFeedback) {
        formFeedback.classList.add('success');
        formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      // Se abre WhatsApp de inmediato (sin borrar los datos capturados del usuario)
      window.open(wspUrl, '_blank', 'noopener');
    });
  }

  // 12. Diagnóstico interactivo en 60 segundos (recomienda un paquete del catálogo)
  const quizCard = document.getElementById('quizCard');
  if (quizCard) {
    const quizStage = document.getElementById('quizStage');
    const quizBar = document.getElementById('quizBar');
    const quizStepLabel = document.getElementById('quizStepLabel');
    const quizQuestion = document.getElementById('quizQuestion');
    const quizOptions = document.getElementById('quizOptions');
    const quizBack = document.getElementById('quizBack');
    const quizResult = document.getElementById('quizResult');

    // Paquetes oficiales del catálogo (mismos precios que las fichas)
    const quizPlans = {
      'sprint-14': { name: 'Sprint Comercial WhatsApp (14 Días)', price: 145, priceText: '$145 USD (Pago único)', nioText: '~C$ 5,310 NIO (único)' },
      'pyme-local': { name: 'Plan Impulso Pyme Local', price: 220, priceText: '$220 USD / mes', nioText: '~C$ 8,056 NIO / mes' },
      'marca-nacional': { name: 'Plan Marca Líder Nacional', price: 580, priceText: '$580 USD / mes', nioText: '~C$ 21,240 NIO / mes' },
      'expansion-ca': { name: 'Plan Expansión Centroamérica B2B', price: 1250, priceText: '$1,250 USD / mes', nioText: '~C$ 45,775 NIO / mes' },
      'spot-dron': { name: 'Spot Publicitario y Producción Dron 4K', price: 350, priceText: '$350 USD / proyecto', nioText: '~C$ 12,817 NIO / proyecto' },
      'branding-pack': { name: 'Branding y Empaque Comercial', price: 450, priceText: '$450 USD / proyecto', nioText: '~C$ 16,479 NIO / proyecto' },
      'web-corp': { name: 'Sitio Web Corporativo y Catálogo Digital', price: 490, priceText: '$490 USD / proyecto', nioText: '~C$ 17,944 NIO / proyecto' },
      'dev-studio': { name: 'Ingeniería de Software a Medida (Dev Studio)', price: 0, priceText: 'Cotización a medida (Entrevista NDA sin costo)', nioText: 'Alcance definido tras diagnóstico arquitectónico' }
    };

    const quizQuestions = [
      {
        key: 'rubro',
        title: '¿A qué se dedica tu negocio?',
        options: [
          { v: 'comercio', label: 'Comercio o tienda', icon: 'bi-shop' },
          { v: 'comida', label: 'Restaurante o comida', icon: 'bi-cup-hot' },
          { v: 'salud', label: 'Salud, clínica o veterinaria', icon: 'bi-heart-pulse' },
          { v: 'agro', label: 'Agro, industria o distribución', icon: 'bi-truck' },
          { v: 'servicios', label: 'Construcción o servicios', icon: 'bi-tools' },
          { v: 'otro', label: 'Otro rubro', icon: 'bi-grid' }
        ]
      },
      {
        key: 'alcance',
        title: '¿Dónde están tus clientes?',
        options: [
          { v: 'local', label: 'En mi ciudad o zona (Chinandega, El Viejo, León)', icon: 'bi-geo-alt' },
          { v: 'nacional', label: 'En toda Nicaragua', icon: 'bi-flag' },
          { v: 'regional', label: 'En Centroamérica', icon: 'bi-globe-americas' }
        ]
      },
      {
        key: 'necesidad',
        title: '¿Qué necesitas más ahora mismo?',
        options: [
          { v: 'clientes', label: 'Más clientes escribiéndome por WhatsApp', icon: 'bi-whatsapp' },
          { v: 'marca', label: 'Una marca, logo o empaque nuevo', icon: 'bi-palette' },
          { v: 'video', label: 'Video o fotografía con dron profesional', icon: 'bi-camera-reels' },
          { v: 'web', label: 'Un sitio web o catálogo en línea', icon: 'bi-laptop' },
          { v: 'software', label: 'Un sistema ERP, inventario o App móvil a medida', icon: 'bi-cpu' }
        ]
      },
      {
        key: 'presupuesto',
        title: '¿Cuánto puedes invertir?',
        options: [
          { v: '250', max: 250, label: 'Hasta $250', icon: 'bi-cash' },
          { v: '600', max: 600, label: '$250 a $600', icon: 'bi-cash-stack' },
          { v: '1300', max: 1300, label: '$600 a $1,300', icon: 'bi-bank' },
          { v: '2000', max: Infinity, label: 'Más de $1,300', icon: 'bi-gem' },
          { v: 'flex', max: null, label: 'Prefiero que me asesoren', icon: 'bi-chat-dots' }
        ]
      }
    ];

    let quizStep = 0;
    let quizAnswers = {};

    const renderQuizStep = () => {
      const q = quizQuestions[quizStep];
      quizResult.hidden = true;
      quizStage.hidden = false;
      quizStepLabel.textContent = `Pregunta ${quizStep + 1} de ${quizQuestions.length}`;
      quizQuestion.textContent = q.title;
      quizBar.style.width = `${(quizStep / quizQuestions.length) * 100}%`;
      quizBack.hidden = quizStep === 0;

      quizOptions.innerHTML = '';
      q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-option' + (quizAnswers[q.key] && quizAnswers[q.key].v === opt.v ? ' selected' : '');
        btn.innerHTML = `<i class="bi ${opt.icon}"></i><span>${opt.label}</span>`;
        btn.addEventListener('click', () => {
          quizAnswers[q.key] = opt;
          if (quizStep < quizQuestions.length - 1) {
            quizStep += 1;
            renderQuizStep();
          } else {
            showQuizResult();
          }
        });
        quizOptions.appendChild(btn);
      });

      // Reinicia la animación de entrada
      quizStage.classList.remove('quiz-fade');
      void quizStage.offsetWidth;
      quizStage.classList.add('quiz-fade');
    };

    const recommendPlan = () => {
      const { necesidad, alcance, presupuesto } = quizAnswers;
      if (necesidad.v === 'software') return 'dev-studio';

      let ideal = 'expansion-ca';
      if (necesidad.v === 'marca') ideal = 'branding-pack';
      else if (necesidad.v === 'video') ideal = 'spot-dron';
      else if (necesidad.v === 'web') ideal = 'web-corp';
      else if (alcance.v === 'local') ideal = 'pyme-local';
      else if (alcance.v === 'nacional') ideal = 'marca-nacional';

      if (presupuesto && presupuesto.max !== null) {
        if (presupuesto.max <= 250) {
          return (ideal === 'pyme-local') ? 'pyme-local' : 'sprint-14';
        }
        if (quizPlans[ideal].price > presupuesto.max) {
          if (ideal === 'expansion-ca' && presupuesto.max >= 580) return 'marca-nacional';
          if (necesidad.v === 'clientes') return 'pyme-local';
        }
      }
      return ideal;
    };

    const showQuizResult = () => {
      const key = recommendPlan();
      const plan = quizPlans[key];
      const { rubro, alcance, necesidad, presupuesto } = quizAnswers;
      const activeCurr = localStorage.getItem('gbStudioCurrency') || 'USD';
      const displayPrice = activeCurr === 'NIO' ? `${plan.nioText} (${plan.priceText})` : `${plan.priceText} (${plan.nioText})`;

      const reasons = [
        `Pensado para negocios como el tuyo: ${rubro.label.toLowerCase()}.`,
        `Responde a lo que más necesitas: ${necesidad.label.toLowerCase()}.`
      ];
      if (necesidad.v === 'clientes') {
        reasons[1] = `Responde a tu meta de ${necesidad.label.toLowerCase()}, con cobertura ${alcance.v === 'local' ? 'local' : alcance.v === 'nacional' ? 'nacional' : 'regional'}.`;
      }

      let budgetNote;
      if (key === 'dev-studio') {
        budgetNote = 'Incluye Entrevista de Diagnóstico Arquitectónico sin costo (30 min · NDA) en Dev Studio para definir alcance y cotización a medida.';
      } else if (key === 'sprint-14') {
        budgetNote = 'Punto de entrada validado para tu presupuesto: $145 USD pago único con $50 USD acreditables si escalas a un plan mensual al día 15.';
      } else if (presupuesto.max === null) {
        budgetNote = 'Te ayudamos a ajustar el alcance al presupuesto que tengas o arrancar con el Sprint de 14 días ($145 USD).';
      } else if (plan.price > presupuesto.max) {
        budgetNote = `Para validar retorno antes de este paquete (${plan.priceText}), te recomendamos iniciar con nuestro Sprint Comercial WhatsApp 14 Días ($145 USD — $50 acreditables) o el Plan Impulso Pyme ($220/mes).`;
      } else {
        budgetNote = 'Tu presupuesto encaja con este paquete.';
      }

      const msg = [
        '*Diagnóstico web - Guardabarranco Studio*',
        '',
        `*Rubro:* ${rubro.label}`,
        `*Clientes:* ${alcance.label}`,
        `*Necesidad:* ${necesidad.label}`,
        `*Inversión:* ${presupuesto.label}`,
        `*Plan recomendado:* ${plan.name} (${plan.priceText})`,
        '',
        'Quiero conversar sobre este plan.'
      ].join('\n');
      const wspUrl = `https://wa.me/50585574484?text=${encodeURIComponent(msg)}`;
      const detailBtnText = key === 'dev-studio' ? 'Ir a Dev Studio y Cotizador' : 'Ver detalles del paquete';

      quizBar.style.width = '100%';
      quizStage.hidden = true;
      quizResult.innerHTML = `
        <div class="quiz-result-badge"><i class="bi bi-stars"></i> Tu plan recomendado</div>
        <h3>${plan.name}</h3>
        <div class="quiz-result-price">${displayPrice}</div>
        <ul class="quiz-reasons">
          ${reasons.map(r => `<li><i class="bi bi-check-circle-fill"></i><span>${r}</span></li>`).join('')}
          <li><i class="bi bi-info-circle-fill"></i><span>${budgetNote}</span></li>
        </ul>
        <div class="quiz-result-actions">
          <a href="${wspUrl}" target="_blank" rel="noopener" class="btn btn-whatsapp" id="quizSendWsp">
            <i class="bi bi-whatsapp"></i><span>Enviar mi diagnóstico por WhatsApp</span>
          </a>
          <button type="button" class="btn btn-secondary" id="quizViewPlan"><i class="bi bi-card-checklist"></i><span>${detailBtnText}</span></button>
        </div>
        <button type="button" class="quiz-back" id="quizRestart"><i class="bi bi-arrow-counterclockwise"></i> Repetir diagnóstico</button>
      `;
      quizResult.hidden = false;
      quizResult.classList.remove('quiz-fade');
      void quizResult.offsetWidth;
      quizResult.classList.add('quiz-fade');
      quizCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      document.getElementById('quizViewPlan').addEventListener('click', () => {
        if (key === 'dev-studio') {
          window.location.href = '../DEV%20STUDIO/index.html#estimador';
          return;
        }
        if (key === 'sprint-14') {
          const sprintRadio = document.querySelector('input[name="calcService"][value="sprint"]');
          if (sprintRadio) {
            sprintRadio.checked = true;
            calculateQuote();
          }
          const calcSec = document.getElementById('cotizador');
          if (calcSec) calcSec.scrollIntoView({ behavior: 'smooth' });
          return;
        }
        const fichaBtn = document.querySelector(`.btn-ver-ficha[data-ficha="${key}"]`);
        if (fichaBtn) {
          fichaBtn.click();
        } else {
          window.location.hash = '#catalogo';
        }
      });
      document.getElementById('quizRestart').addEventListener('click', () => {
        quizStep = 0;
        quizAnswers = {};
        renderQuizStep();
      });
    };

    quizBack.addEventListener('click', () => {
      if (quizStep > 0) {
        quizStep -= 1;
        renderQuizStep();
      }
    });

    renderQuizStep();
  }

  // 10. WhatsApp Speed-Dial Widget Trigger
  const whatsappFabTrigger = document.getElementById('whatsappFabTrigger');
  const wspWidgetBox = document.getElementById('wspWidgetBox');
  const closeWspWidget = document.getElementById('closeWspWidget');

  if (whatsappFabTrigger && wspWidgetBox) {
    whatsappFabTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      wspWidgetBox.classList.toggle('active');
    });

    if (closeWspWidget) {
      closeWspWidget.addEventListener('click', (e) => {
        e.stopPropagation();
        wspWidgetBox.classList.remove('active');
      });
    }

    document.addEventListener('click', (e) => {
      if (!wspWidgetBox.contains(e.target) && e.target !== whatsappFabTrigger) {
        wspWidgetBox.classList.remove('active');
      }
    });
  }

  // ==========================================================================
  // 11. CATÁLOGO COMERCIAL 2026 - FILTROS Y FICHAS TÉCNICAS INTERACTIVAS
  // ==========================================================================
  const catalogTabBtns = document.querySelectorAll('.catalog-tab-btn');
  const catalogCards = document.querySelectorAll('.catalog-card');
  const catalogModal = document.getElementById('catalogModal');
  const modalTierBadge = document.getElementById('modalTierBadge');
  const modalTitle = document.getElementById('modalTitle');
  const modalContent = document.getElementById('modalContent');
  const closeCatalogModal = document.getElementById('closeCatalogModal');
  const btnDescargarPdfCatalogo = document.getElementById('btnDescargarPdfCatalogo');

  // Base de datos detallada de fichas técnicas del catálogo
  const catalogData = {
    'pyme-local': {
      tier: 'Popular en Occidente',
      badgeClass: 'tier-green',
      title: 'Plan Impulso Pyme Local',
      image: 'assets/catalogo/pyme-local.jpg',
      priceUsd: '$220 USD / mes',
      priceNio: 'C$ 8,056 NIO / mes (Tasa oficial)',
      timeline: 'Activación en 5 días hábiles tras briefing',
      target: 'Comercios de Chinandega, El Viejo, León y Chichigalpa',
      format: '12 Gráficas + Pauta Meta Ads + Fotografía in situ',
      resumen: 'El plan ideal para pequeños y medianos comercios de Occidente (restaurantes, talleres, clínicas veterinarias, ferreterías, farmacias y tiendas de ropa) que buscan generar prospectos diarios directos a su WhatsApp Business sin desperdiciar dinero en publicidad tradicional.',
      entregables: [
        '12 Diseños Publicitarios de Alta Conversión adaptados para Feed y Stories de Facebook e Instagram.',
        '1 Sesión Fotográfica profesional en tu local comercial (hasta 20 fotografías editadas en alta definición).',
        'Configuración y optimización de Campaña en Meta Ads enfocada en mensajes directos a WhatsApp Business.',
        'Segmentación hiperlocal en un radio de 5 a 15 km de tu establecimiento (Chinandega, El Viejo, León).',
        'Optimización y configuración de respuestas automáticas y catálogo de WhatsApp Business.',
        'Reporte Ejecutivo Mensual en PDF con métricas de alcance, conversaciones generadas y costo por prospecto.'
      ],
      requisitos: [
        'Acceso de administrador o anunciante a la página de Facebook e Instagram comercial.',
        'Número activo con WhatsApp Business en el teléfono del encargado de ventas.',
        'Presupuesto de pauta publicitaria adicional ($50 a $120 USD al mes sugeridos pagados directo a Meta, 0% recargo).'
      ],
      garantia: 'Hasta 2 rondas de ajuste en calendario mensual y soporte en horario hábil (Lun–Vie 8am–6pm, Sáb 8am–1pm). Preaviso de 15 días.',
      wspText: 'Hola Guardabarranco Studio, quiero contratar el Plan Impulso Pyme Local ($220/mes) para mi negocio.'
    },
    'marca-nacional': {
      tier: 'Más Elegido en Nicaragua',
      badgeClass: 'tier-gold',
      title: 'Plan Marca Líder Nacional',
      image: 'assets/catalogo/marca-nacional.jpg',
      priceUsd: '$580 USD / mes',
      priceNio: 'C$ 21,240 NIO / mes (Tasa oficial)',
      timeline: 'Activación en 5 a 7 días hábiles',
      target: 'Empresas consolidadas, distribuidoras y marcas a nivel nacional',
      format: '24 Piezas + 6 Reels + Dron 4K bimestral + Landing Web + Gestión Redes',
      resumen: 'Estrategia integral 360° para empresas nicaragüenses que compiten a nivel nacional en Managua, León, Chinandega, Matagalpa, Estelí y Masaya. Permanencia mínima de 3 meses si incluye Landing Page o rodaje con Dron subsidiados.',
      entregables: [
        '24 Piezas de contenido mensual: 18 artes estáticos/carruseles de alta gama + 6 videos cortos (Reels / TikToks) grabados y editados con subtítulos dinámicos.',
        '1 Jornada bimestral de producción audiovisual con Dron 4K y cámara profesional en instalaciones del cliente o campo.',
        'Pauta publicitaria multicanal gestionada profesionalmente en Meta Ads, Google Search y TikTok Ads (directo en tus cuentas, 0% recargo).',
        'Creación y mantenimiento de Landing Page de aterrizaje optimizada para captura de prospectos calificados.',
        'Gestión de comunidad y filtro de prospectos en horario hábil (Lun–Vie 8am–6pm, Sáb 8am–1pm) con SLA de respuesta.',
        'Dashboard interactivo en tiempo real (Google Looker Studio) con leads generados y costo por prospecto.'
      ],
      requisitos: [
        'Briefing inicial de 45 minutos con Dirección de Cuenta de Guardabarranco Studio.',
        'Catálogo de productos o lista de servicios con especificaciones y precios.',
        'Presupuesto de inversión en medios recomendado: $150 a $300 USD al mes directo en plataformas.'
      ],
      garantia: 'Entrega de calendario el día 25 de cada mes y hasta 2 rondas de ajuste por pieza. Exclusividad sectorial opcional bajo addéndum.',
      wspText: 'Hola Guardabarranco Studio, deseo coordinar una sesión estratégica para el Plan Marca Líder Nacional ($580/mes).'
    },
    'expansion-ca': {
      tier: 'Escala Centroamérica',
      badgeClass: 'tier-blue',
      title: 'Plan Expansión Centroamérica B2B',
      image: 'assets/catalogo/expansion-ca.jpg',
      priceUsd: '$1,250 USD / mes',
      priceNio: 'C$ 45,775 NIO / mes (Tasa oficial)',
      timeline: 'Sprints bisemanales y comité quincenal estratégico',
      target: 'Agroexportadoras, consorcios y cadenas comerciales en Centroamérica',
      format: '40+ Piezas + Pauta Multipaís + Audiovisual Mensual + Landing/CRM',
      resumen: 'Solución corporativa de alto impacto para marcas que exportan u operan entre Nicaragua, El Salvador, Honduras, Costa Rica y Guatemala. Enfoque riguroso en captación de distribuidores mayoristas y posicionamiento directivo.',
      entregables: [
        '40+ piezas multiformato mensuales y pauta transfronteriza B2B en Meta, Google Ads y LinkedIn enfocada en gerencias y compras.',
        'Producción audiovisual mensual con cobertura aérea/terrestre en plantas, bodegas o exportaciones (viáticos cotizados fuera de Occidente).',
        'Landing pages multi-país de captura conectadas a CRM (integraciones o desarrollos a medida complejos cotizados vía Dev Studio).',
        'Soporte para ferias sectoriales regionales (EXPICA, congresos agroindustriales) y comité quincenal de optimización de CAC.',
        'Dirección Creativa y gestión directa de cuenta con reportes de inversión conciliados directo en tus cuentas publicitarias.',
        'Cesión total de derechos patrimoniales al liquidar el período e incluye Acuerdo de Confidencialidad (NDA).'
      ],
      requisitos: [
        'Firma de Acuerdo de Confidencialidad bilateral (NDA).',
        'Enlace directo con la Gerencia Comercial o de Exportaciones.'
      ],
      garantia: 'Auditoría mensual de pauta con 0% recargo de agencia y exclusividad sectorial opcional bajo addéndum contractual.',
      wspText: 'Hola Guardabarranco Studio, deseo agendar una llamada ejecutiva sobre el Plan Expansión Centroamérica ($1,250/mes).'
    },
    'spot-dron': {
      tier: 'Cinematografía y Dron 4K',
      badgeClass: 'tier-orange',
      title: 'Spot Publicitario y Producción Dron 4K',
      image: 'assets/catalogo/spot-dron.jpg',
      priceUsd: '$350 USD / proyecto',
      priceNio: 'C$ 12,817 NIO / proyecto',
      timeline: 'Entrega final en 5 días hábiles',
      target: 'Constructoras, fincas agropecuarias, hoteles, naves industriales y eventos',
      format: '1 Spot Principal 4K (60 s) + 3 Reels 9:16 + Corrección de Color',
      resumen: 'Producción audiovisual cinematográfica en 4K aérea y terrestre operada bajo normativa aeronáutica vigente (sujeta a condiciones climáticas y viáticos de traslado fuera de Chinandega y León).',
      entregables: [
        'Jornada de filmación de hasta 4 horas en sitio con estabilización de cine y tomas aéreas con dron profesional 4K.',
        '1 spot comercial principal de 60 segundos en resolución 4K (16:9 horizontal) para web, TV y salas de conferencias.',
        '3 versiones cortas verticales (9:16) con subtítulos dinámicos diseñadas para TikTok, Instagram Reels y estados de WhatsApp.',
        'Corrección de color cinematográfica, diseño sonoro y pista musical con licencia comercial.',
        'Entrega digital en alta resolución con derechos comerciales de uso.'
      ],
      requisitos: [
        'Permiso de ingreso a las instalaciones o predio a filmar y persona de enlace durante la jornada.',
        'Coordinación de agenda sujeta a ventana climática despejada y viáticos fuera de Occidente.'
      ],
      garantia: 'Hasta 2 rondas de ajustes de edición incluidas sin costo adicional.',
      wspText: 'Hola Guardabarranco Studio, deseo cotizar una producción con Dron 4K y video cinemático ($350).'
    },
    'branding-pack': {
      tier: 'Identidad Corporativa',
      badgeClass: 'tier-green',
      title: 'Branding y Empaque Comercial',
      image: 'assets/catalogo/branding-pack.jpg',
      priceUsd: '$450 USD / proyecto',
      priceNio: 'C$ 16,479 NIO / proyecto',
      timeline: 'Entrega en 10 a 14 días hábiles',
      target: 'Nuevas marcas, productos de consumo masivo y rediseño de identidad',
      format: 'Manual 25–30 pág. + 1 Empaque/Etiqueta + Kit Canva/Figma + Fuentes',
      resumen: 'Construcción integral de identidad visual: no solo un logotipo, sino todo el sistema gráfico, empaque listo para percha de supermercado y documentación técnica para registro de marca.',
      entregables: [
        '3 Propuestas conceptuales de logotipo desarrolladas según análisis de mercado.',
        'Versiones finales aprobadas: horizontal, vertical, monograma, sello y versión monocromática.',
        'Manual de Identidad Visual Corporativa de 25 a 30 páginas con paletas CMYK, RGB, Pantone, tipografías y usos.',
        'Diseño técnico de 1 empaque o etiqueta con cotas y líneas de troquel listas para imprenta.',
        'Papelería institucional básica + kit de plantillas editables en Canva o Figma.',
        'Archivos maestros vectoriales en Adobe Illustrator (.AI), SVG, EPS, PDF para imprenta y PNG transparentes.'
      ],
      requisitos: [
        'Llenado de cuestionario inicial de branding (valores, audiencia, competidores).',
        'Medidas físicas y requerimientos técnicos de imprenta para el empaque.'
      ],
      garantia: 'Hasta 3 rondas de ajuste incluidas y cesión del 100% de archivos fuente al liquidar saldo.',
      wspText: 'Hola Guardabarranco Studio, deseo cotizar el desarrollo de Branding y Empaque Comercial ($450).'
    },
    'web-corp': {
      tier: 'Sinergia con Dev Studio',
      badgeClass: 'tier-blue',
      title: 'Sitio Web Corporativo y Catálogo Digital',
      image: 'assets/catalogo/web-corp.jpg',
      priceUsd: '$490 USD / proyecto',
      priceNio: 'C$ 17,944 NIO / proyecto',
      timeline: 'Entrega en 10 a 14 días hábiles',
      target: 'Empresas y profesionales que buscan proyectar máxima solvencia comercial',
      format: 'Hasta 5 secciones + Catálogo interactivo + WhatsApp + Dominio .com 1 año',
      resumen: 'Sitio web moderno de alta velocidad desarrollado junto a Dev Studio, con catálogo filtrable y conversión directa a WhatsApp. Para sistemas ERP, facturación DGI o apps offline, cotizamos proyecto de ingeniería aparte en Dev Studio.',
      entregables: [
        'Diseño 100% adaptable a teléfonos inteligentes, tabletas y computadoras.',
        'Hasta 5 secciones estructuradas (Inicio, Empresa, Catálogo de Productos/Servicios, Metodología y Contacto).',
        'Módulo de catálogo interactivo con filtros de categoría y botones directos a WhatsApp Business.',
        'Optimización técnica de SEO local (Google Search Console, Meta Pixel y Google Analytics 4).',
        'Dominio .com y hosting SSL ultrarrápido por 1 año incluido (renovación año 2 al costo con proveedor; .ni al costo).',
        'Sesión de capacitación virtual para actualización de contenidos.'
      ],
      requisitos: [
        'Logotipo en alta resolución, textos descriptivos del negocio y fotografías de productos o proyectos.',
        'Designación de una persona de contacto para aprobaciones intermedias.'
      ],
      garantia: 'Garantía técnica de 6 meses contra errores de código. Cambios estructurales o módulos software vía Dev Studio.',
      wspText: 'Hola Guardabarranco Studio, deseo contratar el Sitio Web Corporativo y Catálogo Digital ($490).'
    }
  };

  // Filtrado de pestañas del Catálogo
  if (catalogTabBtns.length > 0 && catalogCards.length > 0) {
    catalogTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        catalogTabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.catFilter;

        catalogCards.forEach(card => {
          const itemCat = card.dataset.catItem;
          if (filter === 'all' || itemCat === filter) {
            card.style.display = 'flex';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 50);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(10px)';
            setTimeout(() => {
              card.style.display = 'none';
            }, 200);
          }
        });
      });
    });
  }

  // Apertura de Modal Ficha Técnica
  const fichaBtns = document.querySelectorAll('.btn-ver-ficha');
  if (fichaBtns.length > 0 && catalogModal) {
    fichaBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const fichaKey = btn.dataset.ficha;
        const data = catalogData[fichaKey];

        if (!data) return;

        // Populate header
        if (modalTierBadge) {
          modalTierBadge.className = `catalog-tier-badge ${data.badgeClass || 'tier-blue'}`;
          modalTierBadge.innerHTML = `<i class="bi bi-patch-check-fill me-1"></i> ${data.tier}`;
        }
        if (modalTitle) {
          modalTitle.textContent = data.title;
        }

        // Render dynamic body honoring active currency
        const activeModalCurr = localStorage.getItem('gbStudioCurrency') || 'USD';
        const modalPrimaryPrice = activeModalCurr === 'NIO' ? data.priceNio : data.priceUsd;
        const modalSecondaryPrice = activeModalCurr === 'NIO' ? data.priceUsd : data.priceNio;
        if (modalContent) {
          modalContent.innerHTML = `
            ${data.image ? `<div class="ficha-hero-image"><img src="${data.image}" alt="${data.title}"></div>` : ''}

            <div class="ficha-meta-strip">
              <span class="ficha-meta-item"><i class="bi bi-clock-history text-primary"></i> ${data.timeline}</span>
              <span class="ficha-meta-item"><i class="bi bi-geo-alt-fill text-danger"></i> ${data.target}</span>
              <span class="ficha-meta-item"><i class="bi bi-box-seam text-info"></i> ${data.format}</span>
            </div>

            <div class="ficha-price-box">
              <div>
                <span style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--c-azul-marino); font-weight: 700; display: block;">Inversión Transparente</span>
                <span class="ficha-price-primary">${modalPrimaryPrice}</span>
              </div>
              <div class="text-end">
                <span class="ficha-price-secondary">${modalSecondaryPrice}</span>
                <span style="display: block; font-size: 0.78rem; color: var(--c-gris-500);">Factura fiscal DGI (+15% IVA si aplica)</span>
              </div>
            </div>

            <div style="margin-bottom: 20px;">
              <h5 class="ficha-section-title"><i class="bi bi-info-circle text-primary"></i> Resumen de la Solución</h5>
              <p style="font-size: 0.93rem; color: var(--c-gris-700); line-height: 1.6; margin: 0;">${data.resumen}</p>
            </div>

            <div style="margin-bottom: 20px;">
              <h5 class="ficha-section-title"><i class="bi bi-check2-all text-success"></i> Entregables Específicos y Alcance</h5>
              <ul class="ficha-list">
                ${data.entregables.map(item => `<li><i class="bi bi-check-circle-fill text-success"></i> <span>${item}</span></li>`).join('')}
              </ul>
            </div>

            <div style="margin-bottom: 20px;">
              <h5 class="ficha-section-title"><i class="bi bi-card-checklist text-warning"></i> Requisitos Iniciales del Cliente</h5>
              <ul class="ficha-list">
                ${data.requisitos.map(item => `<li><i class="bi bi-arrow-right-circle text-warning"></i> <span>${item}</span></li>`).join('')}
              </ul>
            </div>

            <div style="background: rgba(16, 185, 129, 0.08); border-left: 3px solid #10B981; padding: 12px 16px; border-radius: 4px; font-size: 0.88rem; color: var(--c-gris-800);">
              <strong><i class="bi bi-shield-check text-success me-1"></i> Compromiso Guardabarranco:</strong> ${data.garantia}
            </div>

            <div class="ficha-footer-actions">
              <a href="https://wa.me/50585574484?text=${encodeURIComponent(data.wspText)}" target="_blank" rel="noopener" class="btn btn-primary flex-grow-1" style="justify-content: center;">
                <i class="bi bi-whatsapp me-2"></i> Solicitar este Paquete por WhatsApp
              </a>
              <button type="button" class="btn btn-secondary" id="btnModalPersonalizarCotizador" data-quote-val="${({ 'pyme-local': 'pyme', 'marca-nacional': 'campana360', 'expansion-ca': 'expansion', 'spot-dron': 'audiovisual', 'branding-pack': 'branding', 'web-corp': 'web' })[fichaKey] || 'pyme'}">
                <i class="bi bi-calculator me-1"></i> Personalizar en Cotizador
              </button>
              <button type="button" class="btn btn-secondary" id="btnCerrarModalInterno">
                <i class="bi bi-x-lg me-1"></i> Cerrar
              </button>
            </div>
          `;

          const btnModalPersonalizarCotizador = document.getElementById('btnModalPersonalizarCotizador');
          if (btnModalPersonalizarCotizador) {
            btnModalPersonalizarCotizador.addEventListener('click', () => {
              const quoteVal = btnModalPersonalizarCotizador.getAttribute('data-quote-val');
              closeModalFn();
              const targetRadio = document.querySelector(`input[name="calcService"][value="${quoteVal}"]`);
              if (targetRadio) {
                targetRadio.checked = true;
                calculateQuote();
                const calcSec = document.getElementById('cotizador');
                if (calcSec) calcSec.scrollIntoView({ behavior: 'smooth' });
                if (typeof showGbToast === 'function') {
                  showGbToast(`Paquete "${data.title}" cargado en el Cotizador`);
                }
              }
            });
          }

          // Close button inside modal body
          const btnCerrarModalInterno = document.getElementById('btnCerrarModalInterno');
          if (btnCerrarModalInterno) {
            btnCerrarModalInterno.addEventListener('click', closeModalFn);
          }
        }

        // Show modal
        catalogModal.classList.add('show');
        document.body.style.overflow = 'hidden';
      });
    });

    const closeModalFn = () => {
      catalogModal.classList.remove('show');
      document.body.style.overflow = '';
    };

    if (closeCatalogModal) {
      closeCatalogModal.addEventListener('click', closeModalFn);
    }

    // Close on backdrop click
    catalogModal.addEventListener('click', (e) => {
      if (e.target === catalogModal) {
        closeModalFn();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && catalogModal.classList.contains('show')) {
        closeModalFn();
      }
    });
  }

  // ==========================================================================
  // 13. CONVERSOR MONEDA (USD ⇄ NIO), TABS COTIZADOR/QUIZ Y UX LIMPIA
  // ==========================================================================
  const gbToast = document.createElement('div');
  gbToast.className = 'gb-ux-toast no-print';
  document.body.appendChild(gbToast);
  let gbToastTimer = null;
  function showGbToast(msg) {
    gbToast.innerHTML = `<i class="bi bi-check-circle-fill text-warning"></i> <span>${msg}</span>`;
    gbToast.classList.add('show');
    if (gbToastTimer) clearTimeout(gbToastTimer);
    gbToastTimer = setTimeout(() => gbToast.classList.remove('show'), 2800);
  }

  // Selector de Modo en #cotizador: Armar Cotización vs Diagnóstico 60s
  const quoteModeBtns = Array.from(document.querySelectorAll('.quote-mode-btn'));
  const quotePanelCalc = document.getElementById('quotePanelCalc');
  const quizCardPanel = document.getElementById('quizCard');

  function setQuoteMode(mode) {
    const showQuiz = mode === 'quiz';
    quoteModeBtns.forEach(btn => {
      const active = btn.getAttribute('data-quote-mode') === mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (quotePanelCalc) quotePanelCalc.hidden = showQuiz;
    if (quizCardPanel) quizCardPanel.hidden = !showQuiz;
  }

  quoteModeBtns.forEach(btn => {
    btn.addEventListener('click', () => setQuoteMode(btn.getAttribute('data-quote-mode') || 'calc'));
  });

  // Cuando alguien hace clic en "Simular" desde cualquier paquete, asegurar modo Cotizador activo
  document.querySelectorAll('[data-preload-quote]').forEach(btn => {
    btn.addEventListener('click', () => setQuoteMode('calc'));
  });

  // Selector Global de Moneda (USD ⇄ NIO) basado en data-price-usd (cero fragilidad posicional)
  const topbarFlex = document.querySelector('.topbar-right-slot') || document.querySelector('.topbar-content .topbar-items:last-child');
  if (topbarFlex) {
    const RATE_NIO_GB = 36.62;
    const savedGbCurr = localStorage.getItem('gbStudioCurrency') || localStorage.getItem('gbDossierCurrency') || 'USD';
    const currSwitch = document.createElement('div');
    currSwitch.className = 'gb-currency-switch';
    currSwitch.id = 'gbCurrencySwitch';
    currSwitch.title = 'Alternar moneda principal entre Dólares (USD) y Córdobas (NIO)';
    currSwitch.innerHTML = `
      <span class="gb-curr-opt ${savedGbCurr === 'USD' ? 'active' : ''}" data-gb-curr="USD">USD $</span>
      <span class="gb-curr-opt ${savedGbCurr === 'NIO' ? 'active' : ''}" data-gb-curr="NIO">NIO C$</span>
    `;
    topbarFlex.appendChild(currSwitch);

    function applyGbCurrency(curr) {
      localStorage.setItem('gbStudioCurrency', curr);
      localStorage.setItem('gbDossierCurrency', curr);
      currSwitch.querySelectorAll('.gb-curr-opt').forEach(opt => {
        opt.classList.toggle('active', opt.getAttribute('data-gb-curr') === curr);
      });

      const sprintMain = document.getElementById('gbSprintPriceMain');
      if (sprintMain) {
        sprintMain.textContent = curr === 'NIO'
          ? `C$ ${Math.round(145 * RATE_NIO_GB).toLocaleString('en-US')} NIO`
          : '$145 USD';
      }

      document.querySelectorAll('#catalogGrid .catalog-card').forEach(card => {
        const usd = Number(card.getAttribute('data-price-usd'));
        const billing = card.getAttribute('data-billing') || 'proyecto';
        if (!usd) return;
        const nio = Math.round(usd * RATE_NIO_GB);
        const usdFmt = `$${usd.toLocaleString('en-US')}`;
        const nioFmt = `C$ ${nio.toLocaleString('en-US')}`;
        const mainEl = card.querySelector('.catalog-price-main');
        const subEl = card.querySelector('.catalog-price-sub');
        if (mainEl && subEl) {
          if (curr === 'NIO') {
            mainEl.innerHTML = `${nioFmt} <span class="catalog-price-period">NIO / ${billing}</span>`;
            subEl.textContent = `Equivalente: ${usdFmt} USD / ${billing}`;
          } else {
            mainEl.innerHTML = `${usdFmt} <span class="catalog-price-period">USD / ${billing}</span>`;
            subEl.textContent = `Aprox. ${nioFmt} NIO / ${billing}`;
          }
        }
      });
      calculateQuote();
    }

    currSwitch.addEventListener('click', (e) => {
      const opt = e.target.closest('.gb-curr-opt');
      const current = localStorage.getItem('gbStudioCurrency') || 'USD';
      const next = opt ? opt.getAttribute('data-gb-curr') : (current === 'USD' ? 'NIO' : 'USD');
      applyGbCurrency(next);
      showGbToast(next === 'NIO' ? 'Precios en Córdobas (C$ NIO)' : 'Precios en Dólares ($ USD)');
    });

    if (savedGbCurr === 'NIO') {
      applyGbCurrency('NIO');
    }
  }

  // Barra móvil contextual en #cotizador (con desplazamiento limpio del FAB para cero colisiones)
  const cotizadorSec = document.getElementById('cotizador');
  const calcSummaryBox = cotizadorSec ? cotizadorSec.querySelector('.calc-summary-panel') : null;
  if (cotizadorSec && calcSummaryBox && 'IntersectionObserver' in window) {
    const mobileBar = document.createElement('div');
    mobileBar.className = 'gb-mobile-calc-bar no-print';
    mobileBar.id = 'gbMobileCalcBar';
    mobileBar.innerHTML = `
      <div class="gb-mobile-calc-meta">
        <span class="gb-mobile-calc-kicker">Inversión estimada</span>
        <strong class="gb-mobile-calc-val" id="gbMobileCalcValue">$220 USD</strong>
      </div>
      <button type="button" class="btn btn-sm btn-accent" id="gbMobileCalcJumpBtn">
        Ver Resumen <i class="bi bi-arrow-down-short"></i>
      </button>
    `;
    document.body.appendChild(mobileBar);

    const jumpBtn = document.getElementById('gbMobileCalcJumpBtn');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', () => {
        calcSummaryBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    calculateQuote();

    let cotizadorVisible = false;
    let summaryVisible = false;
    const syncGbBar = () => {
      const isCalcActive = !quotePanelCalc || !quotePanelCalc.hidden;
      const show = isCalcActive && cotizadorVisible && !summaryVisible;
      mobileBar.classList.toggle('is-visible', show);
      document.body.classList.toggle('gb-calc-bar-open', show);
    };

    const cotizadorObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.target === cotizadorSec) cotizadorVisible = entry.isIntersecting;
          if (entry.target === calcSummaryBox) summaryVisible = entry.isIntersecting;
        });
        syncGbBar();
      },
      { threshold: 0.08 }
    );
    cotizadorObserver.observe(cotizadorSec);
    cotizadorObserver.observe(calcSummaryBox);
  }

  // Copiar teléfono en escritorio al hacer clic en tel:
  document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const isDesktopFine = window.innerWidth >= 992 && window.matchMedia('(pointer: fine)').matches;
      if (isDesktopFine && navigator.clipboard && navigator.clipboard.writeText) {
        e.preventDefault();
        const rawPhone = link.getAttribute('href').replace('tel:', '').trim();
        navigator.clipboard.writeText(rawPhone).then(() => {
          showGbToast(`Teléfono copiado (${rawPhone}).`);
        }).catch(() => {
          window.location.href = link.getAttribute('href');
        });
      }
    });
  });

  // Scroll Reveal calmado y único
  const revealItems = document.querySelectorAll(
    '.section-header, .service-card, .catalog-card, .process-card, .portfolio-card, .gb-governance-bar, .faq-item'
  );
  if ('IntersectionObserver' in window && revealItems.length > 0) {
    revealItems.forEach((el, idx) => {
      el.classList.add('reveal-on-scroll');
      el.style.transitionDelay = `${(idx % 3) * 45}ms`;
    });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -20px 0px' }
    );

    revealItems.forEach(el => revealObserver.observe(el));
  }

  // Única barra de progreso + único botón Volver Arriba (sin duplicados ni chapter rail intrusivo)
  const scrollProg = document.getElementById('gbScrollProgress');
  const backTopBtn = document.createElement('button');
  backTopBtn.type = 'button';
  backTopBtn.className = 'gb-back-to-top no-print';
  backTopBtn.id = 'gbBackToTop';
  backTopBtn.setAttribute('aria-label', 'Volver al inicio');
  backTopBtn.innerHTML = '<i class="bi bi-arrow-up"></i>';
  document.body.appendChild(backTopBtn);
  backTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  let scrollRaf = false;
  const updateScrollChrome = () => {
    const y = window.scrollY || 0;
    if (navbar) navbar.classList.toggle('scrolled', y > 32);
    const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (y / docH) * 100));
    if (scrollProg) scrollProg.style.width = `${pct.toFixed(1)}%`;
    backTopBtn.classList.toggle('is-visible', y > 480);
    scrollRaf = false;
  };
  window.addEventListener('scroll', () => {
    if (!scrollRaf) {
      scrollRaf = true;
      window.requestAnimationFrame(updateScrollChrome);
    }
  }, { passive: true });
  updateScrollChrome();

  // Spotlight sutil solo en escritorio con puntero fino (sin 3D tilt mareante)
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.service-card, .catalog-card, .portfolio-card, .process-card').forEach(card => {
      card.classList.add('gb-spotlight-card');
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  }
});

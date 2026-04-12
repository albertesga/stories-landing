(function () {
  const CTA_HREF = "https://appstories.thechildlens.com";
  const LEGAL_HREFS = {
    es: {
      privacy: "./privacy.html",
      terms: "./terms.html",
      cookies: "./cookies.html",
    },
    en: {
      privacy: "./privacy-en.html",
      terms: "./terms-en.html",
      cookies: "./cookies-en.html",
    },
  };

  const COPY = {
    es: {
      meta: {
        lang: "es",
        title: "Child Lens Stories | Del contexto al cuento",
        description:
          "Child Lens Stories te ayuda a explicar tratamientos, informes clínicos o enfermedades detectadas con lenguaje claro para tu hijo. Tú nos cuentas el contexto con tus palabras y Stories organiza lo importante, traduce palabras difíciles y crea un cuento adaptado.",
        ogTitle: "Child Lens Stories",
        ogDescription:
          "Cuéntanos el contexto con tus palabras: Stories organiza lo importante, traduce palabras difíciles y crea un cuento adaptado para tu familia.",
      },
      brand: {
        logoAriaLabel: "Child Lens Stories",
        logoAlt: "Child Lens Stories",
        subLogoAriaLabel: "The Child Lens",
        subLogoAlt: "The Child Lens",
      },
      localeSwitch: {
        label: "EN",
        ariaLabel: "Switch to English",
        target: "en",
      },
      nav: {
        ariaLabel: "Navegación principal",
        cta: "Entrar",
      },
      hero: {
        pill: "Para familias y conversaciones médicas",
        titleHtml: 'Convierte <span class="accent-word">miedos</span> en cuentos.',
        intro:
          "Cuéntanos el contexto con tus palabras. Stories organiza lo importante, traduce el lenguaje difícil y crea un cuento adaptado para ayudarte a explicar un tratamiento, un informe clínico o una enfermedad detectada.",
        storeButtons: [
          { iconHtml: "&#63743;", eyebrow: "App Store", title: "SOON" },
          { iconHtml: "&#9654;", eyebrow: "Google Play", title: "SOON" },
        ],
        cards: [
          {
            avatar: "🌿",
            recipient: "Para Inti",
            title: "Inti y el Guardián de las Sonrisas",
            cta: "Abrir cuento →",
          },
          {
            avatar: "🪐",
            recipient: "Para Llívia",
            title: "Llívia y la brújula del tratamiento",
            cta: "Escuchar cuento →",
          },
          {
            avatar: "⭐",
            recipient: "Para Noa",
            title: "Noa y el mapa de las palabras difíciles",
            cta: "Ver guía familiar →",
          },
        ],
        phonePills: [
          "App Store · SOON",
          "Google Play · SOON",
          "Entrar en la app web",
        ],
      },
      statement: {
        sentenceHtml:
          '<span class="statement-emphasis statement-emphasis--mission" data-tooltip="Misión difícil" tabindex="0">Dar una noticia difícil</span> a tus hijos es de las <span class="statement-emphasis statement-emphasis--adventure" data-tooltip="Aventura" tabindex="0">situaciones</span> más duras que debemos <span class="statement-emphasis statement-emphasis--cross" data-tooltip="Travesar" tabindex="0">afrontar</span> como padres.',
        calloutAriaLabel: "Traducciones al lenguaje del cuento",
        intro:
          "En Stories, las palabras difíciles se organizan, se traducen y se vuelven más cercanas para que un niño pueda imaginar lo que está pasando.",
        items: [
          {
            tone: "mission",
            term: "Dar una noticia difícil",
            arrow: "se convierte en",
            meaning: "Misión difícil",
          },
          {
            tone: "adventure",
            term: "Situación",
            arrow: "se convierte en",
            meaning: "Aventura",
          },
          {
            tone: "cross",
            term: "Afrontar",
            arrow: "se convierte en",
            meaning: "Travesar",
          },
        ],
      },
      situations: {
        label: "Casos reales que ya puedes explicar con Stories",
        items: [
          { code: "VX", color: "var(--neo-yellow)", label: "Vacuna" },
          { code: "DT", color: "var(--neo-cyan)", label: "Dentista" },
          { code: "RX", color: "var(--neo-purple)", label: "Radiografía" },
          { code: "AS", color: "#ffe1c5", label: "Análisis de sangre" },
          { code: "RM", color: "#f0ecff", label: "Resonancia magnética" },
          { code: "UR", color: "#ddfff1", label: "Urgencias" },
          { code: "IN", color: "#ffe7d4", label: "Ingreso al hospital" },
          { code: "RV", color: "#e9f5ff", label: "Revisión general" },
          { code: "QX", color: "#ffe5b7", label: "Cirugía" },
          { code: "TN", color: "#dff4ff", label: "Tratamiento nuevo" },
          { code: "DG", color: "#fbe6ff", label: "Diagnóstico reciente" },
          { code: "IC", color: "#eef6ff", label: "Informe clínico" },
          { code: "FR", color: "#fff3cd", label: "Hueso roto" },
          { code: "AL", color: "#e4ffe9", label: "Reacción alérgica" },
          { code: "MD", color: "#efe7ff", label: "Tomar medicamento" },
          { code: "OD", color: "#ffe9dc", label: "Infección de oído" },
        ],
        moreLabel: "Y muchas más...",
      },
      flow: {
        steps: [
          {
            label: "Empieza por el contexto",
            title: "Cuéntanos el caso con tus palabras",
            alt: "qué ha pasado, qué os han dicho y qué te preocupa",
          },
          {
            label: "Adáptalo a tu hij@",
            title: "Crea el perfil de tu hijo",
            alt: "con su edad y sus gustos",
          },
          {
            label: "Interactúa con el cuento",
            title: "Un cuento para ti y para tu hij@",
            alt: "palabras tocables y diccionario",
          },
        ],
        report: {
          eyebrow: "Paso 1 · Cuéntanos el contexto",
          meta: ["Tus palabras", "Sin tecnicismos"],
          title: "Cuéntanos el contexto",
          prompts: [
            {
              label: "Qué ha pasado",
              value: "",
            },
            {
              label: "Qué os han dicho",
              value: "",
            },
            {
              label: "Qué te preocupa ahora",
              value: "",
            },
          ],
          summaryLabel: "",
          summaryBody: "",
          tags: [],
        },
        profile: {
          eyebrow: "Paso 2 de 3 · Perfil del niño",
          profiles: [
            {
              name: "Inti",
              age: "7-9 años",
              sectionLabel: "Intereses",
              chips: ["🌿 Naturaleza", "🐾 Animales", "🚀 Astronautas"],
              button: "Editar perfil",
            },
            {
              badge: "Otro perfil",
              name: "Llívia",
              age: "5-6 años",
              sectionLabel: "Intereses",
              chips: ["🪐 Planetas", "🐚 Mar", "✨ Cuentos"],
              button: "Editar perfil",
            },
          ],
        },
        story: {
          eyebrow: "Paso 3 de 3 · Historia lista",
          pageLabel: "Página",
          ofLabel: "de",
          termsHint: "Toca las palabras subrayadas",
          pagerHint: "Usa las flechas para pasar",
          prevAria: "Página anterior",
          nextAria: "Página siguiente",
          pages: [
            {
              number: "1",
              html:
                'Aquella tarde, Noa guardó en el bolsillo una estrella de papel para las conversaciones importantes. Mamá le explicó que iban a empezar un <button class="story-term story-term--mint" type="button" data-story-tooltip="Tratamiento: el plan que ayuda al cuerpo durante un tiempo para encontrarse mejor.">plan de ayuda</button> para que su cuerpo tuviera más apoyo y pudiera sentirse mejor paso a paso.',
            },
            {
              number: "2",
              html:
                'Primero hablaron de la <button class="story-term story-term--purple" type="button" data-story-tooltip="Medicina: una parte del tratamiento que acompaña al cuerpo mientras se recupera.">compañera del cuerpo</button> que le acompañaría cada día. Noa quiso saber si sería para siempre. Mamá le dijo que no: era una ayuda pensada para este momento, con horarios claros y personas pendientes de cómo iba todo.',
            },
            {
              number: "3",
              html:
                'Después hicieron un mapa sencillo de lo importante: cuándo empezar, qué iba a notar y qué preguntas podían hacer. "Si alguna palabra suena difícil, la traducimos juntos", dijo mamá. Así, el <button class="story-term story-term--yellow" type="button" data-story-tooltip="Efecto secundario: una molestia que a veces aparece mientras el cuerpo se adapta al tratamiento.">ruido pasajero</button> dejó de sonar a misterio y empezó a tener sentido.',
            },
            {
              number: "4",
              html:
                "Cuando terminaron, Noa ya no sentía que le estuvieran soltando palabras enormes. Sabía que primero vendría la medicina, después observarían cómo se sentía y, si algo cambiaba, volverían a hablarlo. La estrella de papel seguía en su mano, pero ahora parecía otra cosa: la señal de que había un plan claro y una familia lista para recorrerlo junta.",
            },
          ],
        },
      },
      pricing: {
        pill: "Planes",
        title:
          "Empieza y prueba gratis. Pasa a Premium si lo necesitas.",
        free: {
          eyebrow: "Para empezar",
          title: "Gratis",
          points: [
            {
              title: "3 cuentos a la semana",
              body: "",
            },
            {
              title: "Cuento corto",
              body: "",
            },
            {
              title: "Diccionario y qué decir ahora",
              body: "",
            },
          ],
          cta: "Entrar",
        },
        premium: {
          badge: "Más completo",
          eyebrow: "Para casos con más contexto",
          title: "Premium",
          price: "3,99€",
          period: "/mes",
          note: "Sin permanencia",
          points: [
            {
              title: "Cuentos ilimitados",
              body: "",
            },
            {
              title: "Corto, medio o largo",
              body: "",
            },
            {
              title: "Lectura del cuento con IA y diferentes voces",
              body: "",
            },
            {
              title: "Contexto guiado y lenguaje claro",
              body: "",
            },
          ],
          ctaNote: "",
          cta: "Entrar",
        },
      },
      ctaBand: {
        pill: "Child Lens Stories",
        title: "Entra en Stories antes de la próxima conversación.",
        body:
          "Accede a la app y tenla lista para explicar un tratamiento, un diagnóstico o un informe clínico con palabras más claras y un cuento adaptado.",
        cta: "Entrar",
      },
      compliance: {
        title: "No sustituye el consejo de tu médico.",
        body:
          "Stories te ayuda a ordenar el contexto y explicarlo mejor en casa.",
      },
      footer: {
        left: "Stories by The Child Lens",
        right: "Historias claras para tratamientos, diagnósticos y conversaciones médicas en familia",
        disclaimer:
          "La familia aporta el contexto con sus palabras. Stories ayuda a explicarlo mejor en casa; no sustituye el consejo de tu médico.",
        navAriaLabel: "Enlaces legales",
        links: {
          privacy: "Privacidad",
          terms: "Términos",
          cookies: "Cookies",
        },
      },
      floating: {
        title: "Entrar en Stories",
        body: "Abre la app para la próxima conversación difícil.",
        cta: "Entrar",
      },
    },
    en: {
      meta: {
        lang: "en",
        title: "Child Lens Stories | From context to story",
        description:
          "Child Lens Stories helps you explain treatments, clinical reports, or detected conditions in clear language for your child. You tell us the context in your own words and Stories organizes what matters, translates difficult terms, and creates an adapted story.",
        ogTitle: "Child Lens Stories",
        ogDescription:
          "Tell us the context in your own words: Stories organizes what matters, translates difficult terms, and creates an adapted story for your family.",
      },
      brand: {
        logoAriaLabel: "Child Lens Stories",
        logoAlt: "Child Lens Stories",
        subLogoAriaLabel: "The Child Lens",
        subLogoAlt: "The Child Lens",
      },
      localeSwitch: {
        label: "ES",
        ariaLabel: "Cambiar a español",
        target: "es",
      },
      nav: {
        ariaLabel: "Main navigation",
        cta: "Enter",
      },
      hero: {
        pill: "For families and medical conversations",
        titleHtml: 'Turn <span class="accent-word">fears</span> into stories.',
        intro:
          "Tell us the context in your own words. Stories organizes what matters, translates difficult language, and creates an adapted story to help you explain a treatment, a clinical report, or a detected condition.",
        storeButtons: [
          { iconHtml: "&#63743;", eyebrow: "App Store", title: "SOON" },
          { iconHtml: "&#9654;", eyebrow: "Google Play", title: "SOON" },
        ],
        cards: [
          {
            avatar: "🌿",
            recipient: "For Inti",
            title: "Inti and the Keeper of Smiles",
            cta: "Open story →",
          },
          {
            avatar: "🪐",
            recipient: "For Llívia",
            title: "Llívia and the Treatment Compass",
            cta: "Play story →",
          },
          {
            avatar: "⭐",
            recipient: "For Noa",
            title: "Noa and the Map of Tricky Words",
            cta: "See family guide →",
          },
        ],
        phonePills: [
          "App Store · SOON",
          "Google Play · SOON",
          "Enter the web app",
        ],
      },
      statement: {
        sentenceHtml:
          '<span class="statement-emphasis statement-emphasis--mission" data-tooltip="Hard mission" tabindex="0">Sharing difficult news</span> with your children is one of the hardest <span class="statement-emphasis statement-emphasis--adventure" data-tooltip="Adventure" tabindex="0">situations</span> we may have to <span class="statement-emphasis statement-emphasis--cross" data-tooltip="Walk through" tabindex="0">face</span> as parents.',
        calloutAriaLabel: "Story-language translations",
        intro:
          "In Stories, difficult words get organized, translated, and turned into something a child can picture more easily.",
        items: [
          {
            tone: "mission",
            term: "Sharing difficult news",
            arrow: "becomes",
            meaning: "Hard mission",
          },
          {
            tone: "adventure",
            term: "Situation",
            arrow: "becomes",
            meaning: "Adventure",
          },
          {
            tone: "cross",
            term: "Face",
            arrow: "becomes",
            meaning: "Walk through",
          },
        ],
      },
      situations: {
        label: "Real cases you can already explain with Stories",
        items: [
          { code: "VX", color: "var(--neo-yellow)", label: "Vaccine" },
          { code: "DT", color: "var(--neo-cyan)", label: "Dentist" },
          { code: "XR", color: "var(--neo-purple)", label: "X-ray" },
          { code: "BT", color: "#ffe1c5", label: "Blood test" },
          { code: "MRI", color: "#f0ecff", label: "MRI scan" },
          { code: "ER", color: "#ddfff1", label: "Emergency room" },
          { code: "HA", color: "#ffe7d4", label: "Hospital admission" },
          { code: "CU", color: "#e9f5ff", label: "Check-up" },
          { code: "SX", color: "#ffe5b7", label: "Surgery" },
          { code: "NT", color: "#dff4ff", label: "New treatment" },
          { code: "DX", color: "#fbe6ff", label: "Recent diagnosis" },
          { code: "CR", color: "#eef6ff", label: "Clinical report" },
          { code: "BB", color: "#fff3cd", label: "Broken bone" },
          { code: "AR", color: "#e4ffe9", label: "Allergic reaction" },
          { code: "TM", color: "#efe7ff", label: "Taking medicine" },
          { code: "EI", color: "#ffe9dc", label: "Ear infection" },
        ],
        moreLabel: "And many more...",
      },
      flow: {
        steps: [
          {
            label: "Start with context",
            title: "Tell us the case in your own words",
            alt: "what happened, what they told you, and what worries you",
          },
          {
            label: "Adapt it to your child",
            title: "Create your child's profile",
            alt: "with their age and interests",
          },
          {
            label: "Interact with the story",
            title: "Read, tap, and turn pages",
            alt: "tappable words and glossary",
          },
        ],
        report: {
          eyebrow: "Step 1 · Tell us the context",
          meta: ["Your words", "No jargon"],
          title: "Tell us the context",
          prompts: [
            {
              label: "What happened",
              value: "",
            },
            {
              label: "What they told you",
              value: "",
            },
            {
              label: "What worries you now",
              value: "",
            },
          ],
          summaryLabel: "",
          summaryBody: "",
          tags: [],
        },
        profile: {
          eyebrow: "Step 2 of 3 · Child profile",
          profiles: [
            {
              name: "Inti",
              age: "Ages 7-9",
              sectionLabel: "Interests",
              chips: ["🌿 Nature", "🐾 Animals", "🚀 Astronauts"],
              button: "Edit profile",
            },
            {
              badge: "Another profile",
              name: "Llívia",
              age: "Ages 5-6",
              sectionLabel: "Interests",
              chips: ["🪐 Planets", "🐚 Sea", "✨ Stories"],
              button: "Edit profile",
            },
          ],
        },
        story: {
          eyebrow: "Step 3 of 3 · Story ready to use",
          pageLabel: "Page",
          ofLabel: "of",
          termsHint: "Tap the underlined words",
          pagerHint: "Use the arrows to turn pages",
          prevAria: "Previous page",
          nextAria: "Next page",
          pages: [
            {
              number: "1",
              html:
                'That afternoon, Noa kept a paper star in her pocket for important conversations. Mom explained that they were about to begin a <button class="story-term story-term--mint" type="button" data-story-tooltip="Treatment: the plan that helps the body for a while so it can feel better.">helper plan</button> so her body would have more support and could feel better step by step.',
            },
            {
              number: "2",
              html:
                'First they talked about the <button class="story-term story-term--purple" type="button" data-story-tooltip="Medicine: one part of the treatment that stays with the body while it recovers.">body companion</button> that would stay with her each day. Noa wanted to know if it would be forever. Mom told her no: it was help meant for this moment, with clear times and people watching closely how everything went.',
            },
            {
              number: "3",
              html:
                'Then they made a simple map of what mattered: when to start, what she might notice, and which questions they could ask. "If a word sounds difficult, we translate it together," Mom said. That is how the <button class="story-term story-term--yellow" type="button" data-story-tooltip="Side effect: a feeling that sometimes appears while the body adjusts to treatment.">passing noise</button> stopped sounding mysterious and started making sense.',
            },
            {
              number: "4",
              html:
                "When they finished, Noa no longer felt as if giant words were being dropped on top of her. She knew the medicine would come first, then they would watch how she felt, and if something changed, they would talk again. The paper star was still in her hand, but now it felt like something else: a sign that there was a clear plan and a family ready to walk through it together.",
            },
          ],
        },
      },
      pricing: {
        pill: "Plans",
        title: "Start free and try it. Move to Premium if you need it.",
        free: {
          eyebrow: "To get started",
          title: "Free",
          points: [
            {
              title: "3 stories each week",
              body: "",
            },
            {
              title: "Short story",
              body: "",
            },
            {
              title: "Dictionary and what to say next",
              body: "",
            },
          ],
          cta: "Enter",
        },
        premium: {
          badge: "Most complete",
          eyebrow: "For cases with more context",
          title: "Premium",
          price: "€3.99",
          period: "/month",
          note: "Cancel anytime",
          points: [
            {
              title: "Unlimited stories",
              body: "",
            },
            {
              title: "Short, medium, or long",
              body: "",
            },
            {
              title: "AI narration with different voices",
              body: "",
            },
            {
              title: "Guided context and clear language",
              body: "",
            },
          ],
          ctaNote: "",
          cta: "Enter",
        },
      },
      ctaBand: {
        pill: "Child Lens Stories",
        title: "Enter Stories before the next conversation.",
        body:
          "Open the app and have it ready to explain a treatment, a diagnosis, or a clinical report with clearer words and an adapted story.",
        cta: "Enter",
      },
      compliance: {
        title: "It does not replace your doctor's advice.",
        body:
          "Stories helps you organize the context and explain it better at home.",
      },
      footer: {
        left: "Stories by The Child Lens",
        right: "Clear stories for treatments, diagnoses, and medical conversations at home",
        disclaimer:
          "Your family provides the context in your own words. Stories helps explain it better at home; it does not replace your doctor's advice.",
        navAriaLabel: "Legal links",
        links: {
          privacy: "Privacy",
          terms: "Terms",
          cookies: "Cookies",
        },
      },
      floating: {
        title: "Enter Stories",
        body: "Open the app before the next difficult conversation.",
        cta: "Enter",
      },
    },
  };

  const select = (selector, parent) => (parent || document).querySelector(selector);
  const selectAll = (selector, parent) => Array.from((parent || document).querySelectorAll(selector));

  const escapeHtml = (value) =>
    String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");

  const setText = (selector, value, parent) => {
    const node = select(selector, parent);
    if (node && typeof value === "string") node.textContent = value;
  };

  const setHtml = (selector, value, parent) => {
    const node = select(selector, parent);
    if (node && typeof value === "string") node.innerHTML = value;
  };

  const setAttr = (selector, name, value, parent) => {
    const node = select(selector, parent);
    if (node && typeof value === "string") node.setAttribute(name, value);
  };

  const buildLocaleHref = (locale) => {
    const pageName = window.location.pathname.split("/").pop() || "index.html";
    const searchParams = new URLSearchParams(window.location.search);
    if (locale === "es") {
      searchParams.delete("lang");
    } else {
      searchParams.set("lang", locale);
    }
    const query = searchParams.toString();
    return `./${pageName}${query ? `?${query}` : ""}${window.location.hash}`;
  };

  const renderStoreButtons = (buttons) =>
    buttons
      .map(
        (button) => `
          <span class="store-btn store-btn--soon" aria-disabled="true">
            <span class="store-btn__icon">${button.iconHtml}</span>
            <span class="store-btn__copy">
              <span class="store-btn__eyebrow">${escapeHtml(button.eyebrow)}</span>
              <span class="store-btn__title">${escapeHtml(button.title)}</span>
            </span>
          </span>
        `
      )
      .join("");

  const renderPhonePills = (items) =>
    items
      .map((item, index) => {
        const background =
          index === 1 ? ' style="background: var(--neo-mint)"' : index === 2 ? ' style="background: var(--neo-purple)"' : "";
        return `<div class="phone-pill"${background}>${escapeHtml(item)}</div>`;
      })
      .join("");

  const renderStatementItems = (items) =>
    items
      .map(
        (item) => `
          <article class="statement-callout__item statement-callout__item--${escapeHtml(item.tone)}">
            <span class="statement-callout__term statement-callout__term--${escapeHtml(item.tone)}">${escapeHtml(item.term)}</span>
            <span class="statement-callout__arrow">${escapeHtml(item.arrow)}</span>
            <strong class="statement-callout__meaning statement-callout__meaning--${escapeHtml(item.tone)}">${escapeHtml(item.meaning)}</strong>
          </article>
        `
      )
      .join("");

  const renderSituationGroup = (items, moreLabel) =>
    items
      .map(
        (item) => `
          <div class="situation-band__item">
            <span class="situation-band__icon" style="background: ${escapeHtml(item.color)}">${escapeHtml(item.code)}</span>
            <span>${escapeHtml(item.label)}</span>
          </div>
        `
      )
      .concat(
        `<div class="situation-band__item situation-band__item--more"><span>${escapeHtml(moreLabel)}</span></div>`
      )
      .join("");

  const renderProfileChips = (chips) =>
    chips.map((chip) => `<span class="app-profile-preview__chip">${escapeHtml(chip)}</span>`).join("");

  const renderStoryPages = (pages) =>
    pages
      .map(
        (page, index) => `
          <article class="story-reader__page${index === 0 ? " is-active" : ""}" data-page="${escapeHtml(page.number)}">
            <span class="story-page__num">${escapeHtml(page.number)}</span>
            <p>${page.html}</p>
          </article>
        `
      )
      .join("");

  const renderReportPrompts = (report) =>
    report.prompts
      .map(
        (prompt) => `
          <article class="report-card__prompt">
            <span class="report-card__prompt-label">${escapeHtml(prompt.label)}</span>
            ${prompt.value ? `<p class="report-card__prompt-value">${escapeHtml(prompt.value)}</p>` : ""}
          </article>
        `
      )
      .concat(
        report.summaryLabel || report.summaryBody
          ? `
          <div class="report-card__summary">
            ${report.summaryLabel ? `<strong>${escapeHtml(report.summaryLabel)}</strong>` : ""}
            ${report.summaryBody ? `<span>${escapeHtml(report.summaryBody)}</span>` : ""}
          </div>
        `
          : ""
      )
      .join("");

  const renderPlanPoints = (points, tone) =>
    points
      .map(
        (point) => `
          <li>
            <span class="plan-point__mark plan-point__mark--${escapeHtml(tone)}" aria-hidden="true"></span>
            <div>
              <strong>${escapeHtml(point.title)}</strong>
              ${point.body ? `<span>${escapeHtml(point.body)}</span>` : ""}
            </div>
          </li>
        `
      )
      .join("");

  const applyMeta = (copy) => {
    document.documentElement.lang = copy.meta.lang;
    document.title = copy.meta.title;
    document.body.dataset.locale = copy.meta.lang;

    const description = select('meta[name="description"]');
    const ogTitle = select('meta[property="og:title"]');
    const ogDescription = select('meta[property="og:description"]');

    if (description) description.setAttribute("content", copy.meta.description);
    if (ogTitle) ogTitle.setAttribute("content", copy.meta.ogTitle);
    if (ogDescription) ogDescription.setAttribute("content", copy.meta.ogDescription);
  };

  const applyBrand = (copy) => {
    setAttr(".site-logo", "aria-label", copy.brand.logoAriaLabel);
    setAttr(".site-logo__main img", "alt", copy.brand.logoAlt);
    setAttr(".site-logo__sub", "aria-label", copy.brand.subLogoAriaLabel);
    setAttr(".site-logo__sub img", "alt", copy.brand.subLogoAlt);
  };

  const applyLocaleSwitch = (copy) => {
    const nav = select(".site-nav");
    if (!nav) return;

    let switchLink = select(".site-nav__lang-switch", nav);
    if (!switchLink) {
      switchLink = document.createElement("a");
      switchLink.className = "btn btn-secondary site-nav__lang-switch";
      nav.insertBefore(switchLink, nav.firstChild);
    }

    switchLink.href = buildLocaleHref(copy.localeSwitch.target);
    switchLink.textContent = copy.localeSwitch.label;
    switchLink.setAttribute("lang", copy.localeSwitch.target);
    switchLink.setAttribute("hreflang", copy.localeSwitch.target);
    switchLink.setAttribute("aria-label", copy.localeSwitch.ariaLabel);
  };

  const applyHero = (copy) => {
    setText(".hero-pill", copy.hero.pill);
    setHtml(".hero-copy h1", copy.hero.titleHtml);
    setText(".hero-copy > p", copy.hero.intro);

    const downloadStrip = select(".hero .download-strip");
    if (downloadStrip) downloadStrip.innerHTML = renderStoreButtons(copy.hero.storeButtons);

    selectAll(".stack-card").forEach((card, index) => {
      const item = copy.hero.cards[index];
      if (!item) return;
      const avatarChip = select(".avatar-chip", card);
      if (avatarChip) {
        avatarChip.innerHTML = `<span class="avatar-box">${item.avatar}</span>${escapeHtml(item.recipient)}`;
      }
      setText("h3", item.title, card);
      setText(".mini-cta", item.cta, card);
    });

    const phoneStoreList = select(".phone-store-list");
    if (phoneStoreList) phoneStoreList.innerHTML = renderPhonePills(copy.hero.phonePills);
  };

  const applyStatement = (copy) => {
    setHtml(".statement-section", copy.statement.sentenceHtml);
    setAttr(".statement-callout", "aria-label", copy.statement.calloutAriaLabel);
    setText(".statement-callout__intro", copy.statement.intro);

    const rail = select(".statement-callout__rail");
    if (rail) rail.innerHTML = renderStatementItems(copy.statement.items);
  };

  const applySituations = (copy) => {
    setText(".situation-band__label", copy.situations.label);

    const groups = selectAll(".situation-band__group");
    const markup = renderSituationGroup(copy.situations.items, copy.situations.moreLabel);
    groups.forEach((group) => {
      group.innerHTML = markup;
    });
  };

  const applyFlow = (copy) => {
    selectAll(".story-flow__step").forEach((step, index) => {
      const item = copy.flow.steps[index];
      if (!item) return;
      setText(".story-flow__step-label", item.label, step);
      setText("h3", item.title, step);
      setText(".story-flow__step-alt", item.alt, step);
    });

    setText(".story-scene--report .story-scene__eyebrow", copy.flow.report.eyebrow);
    const reportMeta = selectAll(".story-scene--report .report-card__meta span");
    reportMeta.forEach((node, index) => {
      if (copy.flow.report.meta[index]) node.textContent = copy.flow.report.meta[index];
    });
    setText(".story-scene--report .report-card__title", copy.flow.report.title);
    const reportRows = select(".story-scene--report .report-card__rows");
    if (reportRows) reportRows.innerHTML = renderReportPrompts(copy.flow.report);
    const reportTags = select(".story-scene--report .report-card__tags");
    if (reportTags) {
      reportTags.innerHTML = copy.flow.report.tags
        .map((tag) => `<span>${escapeHtml(tag)}</span>`)
        .join("");
      reportTags.hidden = !copy.flow.report.tags.length;
    }

    setText(".story-scene--profile .story-scene__eyebrow", copy.flow.profile.eyebrow);
    selectAll(".story-scene--profile .app-profile-preview").forEach((card, index) => {
      const profile = copy.flow.profile.profiles[index];
      if (!profile) return;
      const badge = select(".app-profile-preview__badge", card);
      if (badge && profile.badge) badge.textContent = profile.badge;
      setText(".app-profile-preview__name", profile.name, card);
      setText(".app-profile-preview__age", profile.age, card);
      setText(".app-profile-preview__section-label", profile.sectionLabel, card);
      const chips = select(".app-profile-preview__chips", card);
      if (chips) chips.innerHTML = renderProfileChips(profile.chips);
      setText(".app-profile-preview__button", profile.button, card);
    });

    setText(".story-scene--story .story-scene__eyebrow", copy.flow.story.eyebrow);
    const reader = select(".story-reader");
    if (reader) {
      reader.dataset.currentPage = "1";
      reader.dataset.totalPages = String(copy.flow.story.pages.length);
      delete reader.dataset.hinted;
      delete reader.dataset.initialized;
    }
    const storySurface = select(".story-reader__surface");
    if (storySurface) storySurface.innerHTML = renderStoryPages(copy.flow.story.pages);

    const countBits = selectAll(".story-reader__count span");
    if (countBits[0]) countBits[0].textContent = copy.flow.story.pageLabel;
    if (countBits[1]) countBits[1].textContent = "1";
    if (countBits[2]) countBits[2].textContent = `${copy.flow.story.ofLabel} ${copy.flow.story.pages.length}`;
    setText(".story-reader__hint--terms", copy.flow.story.termsHint);
    setText(".story-reader__hint--pager", copy.flow.story.pagerHint);
    setAttr('[data-story-nav="prev"]', "aria-label", copy.flow.story.prevAria);
    setAttr('[data-story-nav="next"]', "aria-label", copy.flow.story.nextAria);
  };

  const applyPricing = (copy) => {
    setText(".pricing-header .pill", copy.pricing.pill);
    setText(".pricing-header h2", copy.pricing.title);

    setText(".pricing-card--free .pricing-eyebrow", copy.pricing.free.eyebrow);
    setText(".pricing-card--free h3", copy.pricing.free.title);
    const freePoints = select(".pricing-card--free .plan-points");
    if (freePoints) freePoints.innerHTML = renderPlanPoints(copy.pricing.free.points, "free");
    setText(".pricing-card--free .btn", copy.pricing.free.cta);

    setText(".pricing-card--premium .pricing-badge", copy.pricing.premium.badge);
    setText(".pricing-card--premium .pricing-eyebrow", copy.pricing.premium.eyebrow);
    setText(".pricing-card--premium h3", copy.pricing.premium.title);
    setText(".pricing-card--premium .pricing-price strong", copy.pricing.premium.price);
    setText(".pricing-card--premium .pricing-price span", copy.pricing.premium.period);
    setText(".pricing-card--premium .pricing-note", copy.pricing.premium.note);
    const premiumPoints = select(".pricing-card--premium .plan-points");
    if (premiumPoints) premiumPoints.innerHTML = renderPlanPoints(copy.pricing.premium.points, "premium");
    const premiumNote = select(".pricing-card--premium .plan-cta-note");
    if (premiumNote) {
      premiumNote.textContent = copy.pricing.premium.ctaNote || "";
      premiumNote.hidden = !copy.pricing.premium.ctaNote;
    }
    setText(".pricing-card--premium .btn", copy.pricing.premium.cta);
  };

  const applyCtaBand = (copy) => {
    const ctaSection = select("#download-panel .cta-band");
    if (!ctaSection) return;
    setText(".pill", copy.ctaBand.pill, ctaSection);
    setText("h2", copy.ctaBand.title, ctaSection);
    setText("p", copy.ctaBand.body, ctaSection);
    setText(".btn", copy.ctaBand.cta, ctaSection);
  };

  const applyCompliance = (copy) => {
    const panel = select(".site-legal-panel");
    if (!panel) return;
    setText(".site-legal-panel__title", copy.compliance.title, panel);
    setText(".site-legal-panel__body", copy.compliance.body, panel);
  };

  const applyFooter = (copy, locale) => {
    setText(".footer__brand-line", copy.footer.left);
    setText(".footer__tagline", copy.footer.right);
    setText(".footer__microcopy", copy.footer.disclaimer);
    setAttr(".footer__legal", "aria-label", copy.footer.navAriaLabel);
    const links = copy.footer.links || {};
    const legalHrefs = LEGAL_HREFS[locale];
    const privacyLink = select('[data-legal-link="privacy"]');
    const termsLink = select('[data-legal-link="terms"]');
    const cookiesLink = select('[data-legal-link="cookies"]');

    if (privacyLink) {
      privacyLink.textContent = links.privacy;
      privacyLink.href = legalHrefs.privacy;
    }
    if (termsLink) {
      termsLink.textContent = links.terms;
      termsLink.href = legalHrefs.terms;
    }
    if (cookiesLink) {
      cookiesLink.textContent = links.cookies;
      cookiesLink.href = legalHrefs.cookies;
    }
  };

  const applyFloating = (copy) => {
    setText(".floating-download__copy strong", copy.floating.title);
    setText(".floating-download__copy span", copy.floating.body);
    setText(".floating-download .btn", copy.floating.cta);
  };

  const applySharedLinks = () => {
    selectAll('a[href="#download-panel"]').forEach((link) => {
      link.setAttribute("href", CTA_HREF);
    });
  };

  const applyCopy = () => {
    const localeParam = new URLSearchParams(window.location.search).get("lang");
    const locale = localeParam === "en" ? "en" : "es";
    const copy = COPY[locale];

    applyMeta(copy);
    applyBrand(copy);
    setAttr(".site-nav", "aria-label", copy.nav.ariaLabel);
    setText(".site-nav .btn-primary", copy.nav.cta);
    applyLocaleSwitch(copy);
    applyHero(copy);
    applyStatement(copy);
    applySituations(copy);
    applyFlow(copy);
    applyPricing(copy);
    applyCtaBand(copy);
    applyCompliance(copy);
    applyFooter(copy, locale);
    applyFloating(copy);
    applySharedLinks();
  };

  window.STORIES_LANDING_COPY = COPY;
  applyCopy();
})();

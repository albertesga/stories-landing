(function () {
  const pageName = window.location.pathname.split("/").pop() || "";
  const pageKey = pageName.includes("research") ? "research" : pageName.includes("process") ? "process" : null;
  if (!pageKey) return;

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

  const SHARED = {
    es: {
      meta: {
        process: {
          title: "Child Lens Stories | Cómo funciona",
          description:
            "Cómo funciona Stories: la familia describe el contexto con sus palabras, Stories traduce lenguaje difícil y crea un cuento adaptado para acompañar mejor la conversación.",
          ogDescription:
            "Así funciona Stories: contexto guiado, lenguaje claro, cuento adaptado y apoyo para seguir la conversación en casa.",
        },
        research: {
          title: "Child Lens Stories | Research",
          description:
            "Por qué Stories ayuda a preparar conversaciones médicas con niños: traduce lenguaje difícil, adapta el cuento a su edad y parte del contexto que describe la familia.",
          ogDescription:
            "Stories convierte contexto complejo en palabras claras, cuento adaptado y guía para seguir hablando en familia.",
        },
      },
      localeSwitch: {
        label: "EN",
        ariaLabel: "Switch to English",
      },
      nav: {
        ariaLabel: "Navegación principal",
      },
      hero: {
        pill: "Para familias y conversaciones médicas",
        titleHtml: 'Convierte <span class="accent-word">miedos</span> en cuentos.',
        intro:
          "Cuéntanos el contexto con tus palabras. Stories organiza lo importante, traduce el lenguaje difícil y crea un cuento adaptado para ayudarte a explicar un tratamiento, un informe clínico o una enfermedad detectada.",
        storeButtons: [
          { eyebrow: "App Store", title: "SOON" },
          { eyebrow: "Google Play", title: "SOON" },
        ],
        cards: [
          { recipient: "Para Inti", title: "Inti y el Guardián de las Sonrisas", cta: "Abrir cuento →" },
          { recipient: "Para Llívia", title: "Llívia y la brújula del tratamiento", cta: "Escuchar cuento →" },
          { recipient: "Para Noa", title: "Noa y el mapa de las palabras difíciles", cta: "Ver guía familiar →" },
        ],
        phonePills: [
          "App Store · SOON",
          "Google Play · SOON",
          "Entrar en la app web",
        ],
      },
      compliance: {
        title: "No sustituye el consejo de tu médico.",
        body:
          "Stories te ayuda a ordenar el contexto y explicarlo mejor en casa.",
      },
      footer: {
        brand: "Stories by The Child Lens",
        tagline: "Historias claras para tratamientos, diagnósticos y conversaciones médicas en familia",
        microcopy:
          "La familia aporta el contexto con sus palabras. Stories ayuda a explicarlo mejor en casa; no sustituye el consejo de tu médico.",
        legalAriaLabel: "Enlaces legales",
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
      ctaBand: {
        pill: "Child Lens Stories",
        title: "Entra en Stories antes de la próxima conversación.",
        body:
          "Accede a la app y tenla lista para explicar un tratamiento, un diagnóstico o un informe clínico con palabras más claras y un cuento adaptado.",
        cta: "Entrar",
      },
    },
    en: {
      meta: {
        process: {
          title: "Child Lens Stories | How it works",
          description:
            "How Stories works: your family describes the context in your own words, Stories translates difficult language, and creates an adapted story to support the conversation.",
          ogDescription:
            "How Stories works: guided context, clear language, an adapted story, and support for what to say next at home.",
        },
        research: {
          title: "Child Lens Stories | Why it helps",
          description:
            "Why Stories helps families prepare medical conversations with children: it translates difficult language, adapts the story to their age, and starts from the context described by the family.",
          ogDescription:
            "Stories turns complex context into clear words, an adapted story, and a guide to continue the conversation at home.",
        },
      },
      localeSwitch: {
        label: "ES",
        ariaLabel: "Cambiar a español",
      },
      nav: {
        ariaLabel: "Main navigation",
      },
      hero: {
        pill: "For families and medical conversations",
        titleHtml: 'Turn <span class="accent-word">fears</span> into stories.',
        intro:
          "Tell us the context in your own words. Stories organizes what matters, translates difficult language, and creates an adapted story to help you explain a treatment, a clinical report, or a detected condition.",
        storeButtons: [
          { eyebrow: "App Store", title: "SOON" },
          { eyebrow: "Google Play", title: "SOON" },
        ],
        cards: [
          { recipient: "For Inti", title: "Inti and the Keeper of Smiles", cta: "Open story →" },
          { recipient: "For Llívia", title: "Llívia and the Treatment Compass", cta: "Play story →" },
          { recipient: "For Noa", title: "Noa and the Map of Tricky Words", cta: "See family guide →" },
        ],
        phonePills: [
          "App Store · SOON",
          "Google Play · SOON",
          "Enter the web app",
        ],
      },
      compliance: {
        title: "It does not replace your doctor's advice.",
        body:
          "Stories helps you organize the context and explain it better at home.",
      },
      footer: {
        brand: "Stories by The Child Lens",
        tagline: "Clear stories for treatments, diagnoses, and medical conversations at home",
        microcopy:
          "Your family provides the context in your own words. Stories helps explain it better at home; it does not replace your doctor's advice.",
        legalAriaLabel: "Legal links",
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
      ctaBand: {
        pill: "Child Lens Stories",
        title: "Enter Stories before the next conversation.",
        body:
          "Open the app and have it ready to explain a treatment, a diagnosis, or a clinical report with clearer words and an adapted story.",
        cta: "Enter",
      },
    },
  };

  const PAGE_COPY = {
    process: {
      es: {
        navLinks: ["Cómo funciona", "Planes", "Entrar"],
        intro: {
          eyebrow: "Cómo sería",
          title: "Un proceso para acompañar mejor, no para improvisar.",
          body:
            "La app empieza por el contexto que tú explicas, organiza lo importante, traduce el lenguaje médico y te deja una forma más clara de acompañar.",
        },
        steps: [
          {
            title: "Crea un perfil por cada hij@",
            paragraphs: [
              "Añade apodo, edad y gustos para que la historia conecte con lo que le interesa y con el vocabulario que sí puede entender ahora.",
            ],
            pills: ["🪐 Llívia · 5 años · cohetes", "🌿 Inti · 7 años · animales", "⭐ Noa · 9 años · mapas"],
          },
          {
            title: "Cuéntanos el caso con tus palabras",
            paragraphs: [
              "Describe qué ha pasado, qué os han dicho, qué tratamiento empieza o qué parte de un informe clínico quieres explicar mejor.",
              "Sirve tanto para una vacuna como para empezar un tratamiento, explicar una enfermedad detectada o aterrizar una conversación al volver de consulta.",
            ],
          },
          {
            title: "Accede al diccionario del cuento",
            paragraphs: [
              "Las palabras médicas se traducen a conceptos del propio cuento, para que familia y niñ@ puedan seguir usando ese lenguaje después sin volver al tono del hospital.",
            ],
            pills: ["Tratamiento → Plan de ayuda", "Efecto secundario → Ruido pasajero"],
          },
          {
            title: "Recibe orientación para acompañar la situación",
            paragraphs: [
              "No solo lees el cuento. También te ayudamos con qué decir ahora, cuándo tiene más sentido explicarlo y cómo seguir la conversación si vuelve a preguntar más tarde.",
            ],
          },
        ],
        transform: {
          leftPill: "Del contexto al cuento",
          leftTitle: "Lo que sabes del caso, explicado para casa.",
          leftRows: [
            {
              sourceTitle: "Tú nos cuentas",
              sourceBody: "Mañana empezamos un tratamiento y no sabemos cómo explicárselo sin asustarle.",
              storyTitle: "Stories lo traduce",
              storyBody: "Un plan de ayuda que acompaña al cuerpo paso a paso, con palabras más claras y una historia adaptada.",
            },
            {
              sourceTitle: "Tú nos cuentas",
              sourceBody: "En el informe clínico aparecen palabras difíciles y queremos explicarlas bien.",
              storyTitle: "Stories lo traduce",
              storyBody: "Un diccionario del cuento y una forma concreta de contarlo en familia sin volver al lenguaje del hospital.",
            },
          ],
          leftNote:
            "Lo diferencial es organizar lo importante, traducir palabras difíciles y darte una historia lista para esa conversación.",
          rightPill: "Contexto guiado",
          rightTitle: "Empieza desde lo que sabes del caso.",
          rightBody:
            "Puedes empezar desde lo que te ha dicho el médico, desde un tratamiento que va a empezar o desde un caso frecuente que quieras preparar con calma.",
          rightTags: ["Vacuna", "Dentista", "Radiografía", "Urgencias", "Resonancia", "Ingreso", "Tratamiento nuevo", "Informe clínico"],
          rightNote:
            "Puedes empezar rápido y pasar a Premium cuando necesites más contexto, un cuento más largo o una guía más afinada al caso.",
        },
        trust: {
          leftPill: "Qué recibe la familia",
          leftTitle: "Más que un cuento bonito.",
          leftRows: [
            {
              title: "Historia adaptada a su edad y gustos",
              body: "Para que no suene genérica ni demasiado grande para el momento.",
            },
            {
              title: "Diccionario del propio cuento",
              body: "Para seguir nombrando esa situación con palabras más cercanas y menos duras.",
            },
            {
              title: "Qué decir y cómo seguir después",
              body: "Una idea clave, frases concretas y un siguiente paso para no cortar la conversación al cerrar la historia.",
            },
          ],
          rightPill: "Cómo acompaña",
          rightTitle: "Consejos pensados para el momento real.",
          rightRows: [
            {
              title: "Cuándo tiene más sentido contarlo",
              body: "Antes de la cita, al volver a casa o en un momento de calma, no solo cuando ya no queda tiempo.",
            },
            {
              title: "Cómo empezar la conversación",
              body: "Con una idea simple y unas primeras palabras que no suenen a discurso médico.",
            },
            {
              title: "Qué hacer si vuelve a preguntar",
              body: "Retomar el cuento, usar el diccionario común y seguir desde un siguiente paso pequeño.",
            },
          ],
        },
        pricing: {
          pill: "Planes",
          title: "Empieza y prueba gratis. Pasa a Premium si lo necesitas.",
          intro:
            "Gratis cubre conversaciones puntuales. Premium entra cuando necesitas explicar un tratamiento, un informe clínico o una enfermedad detectada con más contexto y menos improvisación.",
          free: {
            title: "Gratis",
            subtitle:
              "Perfecto para empezar con situaciones frecuentes y tener una historia clara antes de una conversación puntual.",
            rows: [
              { title: "3 cuentos a la semana", body: "" },
              { title: "Cuento corto", body: "" },
              { title: "Glosario y siguiente paso", body: "" },
            ],
            cta: "Entrar",
          },
          premium: {
            badge: "Más completo",
            title: "Premium",
            subtitle:
              "Para familias que necesitan explicar bien un tratamiento, un informe clínico o una enfermedad detectada sin improvisar.",
            price: "3,99€",
            period: "/mes",
            note: "Sin permanencia",
            rows: [
              { title: "Cuentos ilimitados", body: "" },
              { title: "Corto, medio o largo", body: "" },
              { title: "Lectura del cuento con IA y diferentes voces", body: "" },
              { title: "Contexto guiado y lenguaje claro", body: "" },
            ],
            cta: "Entrar",
          },
        },
        downloadGrid: {
          leftPill: "Entrar en Stories",
          leftTitle: "Ábrela cuando llegue la conversación.",
          leftBody: "Accede a la app web y tenla lista.",
          rightPill: "Así se usaría de verdad",
          rightTitle: "Tres momentos en los que ya encaja.",
          rightRows: [
            {
              title: "Antes de empezar un tratamiento",
              body: "Un cuento claro y una primera forma de explicarlo antes de la primera toma o la primera sesión.",
            },
            {
              title: "Después de una enfermedad detectada",
              body: "Para ordenar lo que os han dicho y traducirlo a palabras que sí se pueden conversar en casa.",
            },
            {
              title: "Al explicar un informe clínico en familia",
              body: "Stories organiza lo importante, traduce palabras difíciles y te deja una guía para seguir hablando.",
            },
          ],
        },
      },
      en: {
        navLinks: ["How it works", "Plans", "Enter"],
        intro: {
          eyebrow: "How it would work",
          title: "A process built to support, not improvise.",
          body:
            "The app starts from the context you explain, organizes what matters, translates medical language, and gives you a clearer way to support the conversation.",
        },
        steps: [
          {
            title: "Create one profile for each child",
            paragraphs: [
              "Add a nickname, age, and interests so the story connects with what matters to them and with words they can understand right now.",
            ],
            pills: ["🪐 Llívia · age 5 · rockets", "🌿 Inti · age 7 · animals", "⭐ Noa · age 9 · maps"],
          },
          {
            title: "Tell us the case in your own words",
            paragraphs: [
              "Describe what happened, what you have been told, which treatment is starting, or which part of a clinical report you want to explain more clearly.",
              "It works for a vaccine, the start of a treatment, a detected condition, or a conversation you need to land calmly after an appointment.",
            ],
          },
          {
            title: "Use the story glossary",
            paragraphs: [
              "Medical words get translated into concepts from the story itself, so the family and child can keep using that language later without going back to hospital tone.",
            ],
            pills: ["Treatment → Helper plan", "Side effect → Passing noise"],
          },
          {
            title: "Get guidance for what to say next",
            paragraphs: [
              "You do not just read the story. We also help with what to say now, when it makes more sense to explain it, and how to continue if they ask again later.",
            ],
          },
        ],
        transform: {
          leftPill: "From context to story",
          leftTitle: "What you know about the case, explained for home.",
          leftRows: [
            {
              sourceTitle: "You tell us",
              sourceBody: "Tomorrow we start a treatment and we do not know how to explain it without making it scarier.",
              storyTitle: "Stories translates it",
              storyBody: "A helper plan that supports the body step by step, with clearer words and an adapted story.",
            },
            {
              sourceTitle: "You tell us",
              sourceBody: "The clinical report includes difficult words and we want to explain them clearly.",
              storyTitle: "Stories translates it",
              storyBody: "A story glossary and a concrete way to explain it at home without falling back into hospital language.",
            },
          ],
          leftNote:
            "What makes it different is organizing what matters, translating difficult words, and giving you a story ready for that conversation.",
          rightPill: "Guided context",
          rightTitle: "Start from what you already know.",
          rightBody:
            "You can begin from what the doctor told you, from a treatment that is about to start, or from a frequent case you want to prepare calmly.",
          rightTags: ["Vaccine", "Dentist", "X-ray", "Emergency room", "MRI scan", "Hospital stay", "New treatment", "Clinical report"],
          rightNote:
            "You can start fast and move to Premium when you need more context, a longer story, or guidance more tailored to the case.",
        },
        trust: {
          leftPill: "What the family receives",
          leftTitle: "More than a pretty story.",
          leftRows: [
            {
              title: "A story adapted to their age and interests",
              body: "So it does not sound generic or too big for the moment.",
            },
            {
              title: "A glossary from the story itself",
              body: "So the situation can keep being named with closer, gentler words.",
            },
            {
              title: "What to say and how to continue",
              body: "One key idea, concrete phrases, and a next step so the conversation does not stop when the story ends.",
            },
          ],
          rightPill: "How it supports you",
          rightTitle: "Guidance built for the real moment.",
          rightRows: [
            {
              title: "When it makes more sense to explain it",
              body: "Before the appointment, back at home, or in a calm moment, not only when there is no time left.",
            },
            {
              title: "How to start the conversation",
              body: "With one simple idea and opening words that do not sound like a medical speech.",
            },
            {
              title: "What to do if they ask again",
              body: "Return to the story, use the shared glossary, and continue from one small next step.",
            },
          ],
        },
        pricing: {
          pill: "Plans",
          title: "Start free and try it. Move to Premium if you need it.",
          intro:
            "Free covers punctual conversations. Premium becomes useful when you need to explain a treatment, a clinical report, or a detected condition with more context and less improvisation.",
          free: {
            title: "Free",
            subtitle:
              "Perfect for starting with frequent situations and having a clear story before a one-off conversation.",
            rows: [
              { title: "3 stories per week", body: "" },
              { title: "Short story", body: "" },
              { title: "Glossary and next step", body: "" },
            ],
            cta: "Enter",
          },
          premium: {
            badge: "More complete",
            title: "Premium",
            subtitle:
              "For families who need to explain a treatment, a clinical report, or a detected condition clearly without improvising.",
            price: "€3.99",
            period: "/month",
            note: "Cancel anytime",
            rows: [
              { title: "Unlimited stories", body: "" },
              { title: "Short, medium, or long", body: "" },
              { title: "AI narration with different voices", body: "" },
              { title: "Guided context and clear language", body: "" },
            ],
            cta: "Enter",
          },
        },
        downloadGrid: {
          leftPill: "Enter Stories",
          leftTitle: "Open it when the conversation starts.",
          leftBody: "Access the web app and have it ready.",
          rightPill: "How it fits in real life",
          rightTitle: "Three moments when it already fits.",
          rightRows: [
            {
              title: "Before a treatment starts",
              body: "A clear story and a first way to explain it before the first dose or first session.",
            },
            {
              title: "After a detected condition",
              body: "To organize what you have been told and translate it into words that can actually be discussed at home.",
            },
            {
              title: "When explaining a clinical report as a family",
              body: "Stories organizes what matters, translates difficult words, and leaves you with a guide for what to say next.",
            },
          ],
        },
      },
    },
    research: {
      es: {
        navLinks: ["Cómo funciona", "Planes", "Entrar"],
        problem: {
          kicker: "El problema real",
          title: "No sabes cómo empezar a contarlo en casa.",
          body:
            "Después de una consulta o una prueba, no necesitas más información técnica. Necesitas una forma clara y humana de explicárselo a tu hij@.",
          cardPill: "Lo que resuelve Stories",
          rows: [
            {
              title: "Entiende el contexto",
              body: "Desde el contexto que tú explicas con tus palabras o desde un caso frecuente ya guiado.",
            },
            {
              title: "Lo convierte en un cuento usable",
              body: "Adaptado a edad, gustos y momento emocional, no a lenguaje de hospital.",
            },
            {
              title: "Te deja palabras para seguir",
              body: "Con diccionario, idea clave y orientación para continuar la conversación después.",
            },
          ],
        },
        stepsIntro: {
          eyebrow: "Cómo funciona",
          title: "Tres pasos y ya tienes una forma mejor de explicarlo.",
          body:
            "No necesitas aprender a usar una app compleja. Necesitas llegar rápido a una historia clara, un lenguaje más cercano y una forma concreta de seguir la conversación.",
        },
        steps: [
          {
            title: "Crea un perfil por cada hij@",
            body:
              "Añade edad, apodo y gustos para que la historia use referencias cercanas y un vocabulario que sí le encaje ahora.",
            pills: ["🪐 Llívia · 5 años · cohetes", "🌿 Inti · 7 años · animales"],
          },
          {
            title: "Cuéntanos el caso con tus palabras",
            body:
              "Qué ha pasado, qué tratamiento empieza, qué parte del informe clínico quieres explicar o qué enfermedad os acaban de detectar.",
          },
          {
            title: "Recibe cuento, diccionario y guía",
            body:
              "No entregamos solo un texto. Entregamos una historia, palabras del propio cuento para nombrar lo difícil y una forma concreta de seguir después.",
          },
        ],
        proof: {
          leftPill: "La prueba real",
          leftTitle: "Del contexto a palabras que sí podéis volver a usar.",
          leftRows: [
            {
              sourceTitle: "Tú nos cuentas",
              sourceBody: "Mañana empezamos un tratamiento y no sabemos cómo explicárselo sin asustarle.",
              storyTitle: "Stories lo traduce",
              storyBody: "Un plan de ayuda que acompaña al cuerpo paso a paso, con palabras más claras y una historia adaptada.",
            },
            {
              sourceTitle: "Tú nos cuentas",
              sourceBody: "En el informe clínico aparecen palabras difíciles y queremos explicarlas bien.",
              storyTitle: "Stories lo traduce",
              storyBody: "Un diccionario del cuento y una forma concreta de contarlo en familia sin volver al lenguaje del hospital.",
            },
          ],
          note:
            "Eso es lo diferencial: organiza lo importante, traduce palabras difíciles y crea un lenguaje del cuento que la familia puede seguir usando en casa.",
          rightPill: "Qué recibe la familia",
          rightRows: [
            {
              title: "Un cuento adaptado",
              body: "Con tono, longitud y referencias que sí encajan con ese niñ@ y con ese momento.",
            },
            {
              title: "Un diccionario del propio cuento",
              body: "Para que no todo vuelva a sonar a TAC, analgésico o catéter cuando la conversación sigue en casa.",
            },
            {
              title: "Qué decir ahora y cómo seguir",
              body: "Una idea clave, unas primeras frases y un siguiente paso sencillo para hoy.",
            },
          ],
        },
        support: {
          leftPill: "También sirve desde el contexto",
          leftTitle: "No depende de que tengas todo por escrito.",
          leftBody:
            "Aunque solo recuerdes lo que os han explicado, puedes empezar igualmente y seguir teniendo una historia clara con la que empezar.",
          leftTags: ["Vacuna", "Dentista", "Radiografía", "Urgencias", "Resonancia", "Ingreso"],
          rightPill: "Cómo te ayuda a acompañar",
          rightRows: [
            {
              title: "Cuándo explicarlo",
              body: "Te ayuda a preparar la conversación antes de salir de casa, no cuando ya estáis en la sala de espera.",
            },
            {
              title: "Cómo empezar",
              body: "Te deja una idea clave y primeras frases para no improvisar ni sonar a lenguaje de hospital.",
            },
            {
              title: "Cómo seguir después",
              body: "Si vuelve a preguntar mañana, el cuento y el diccionario siguen ahí para retomar la conversación con las mismas palabras.",
            },
          ],
        },
        pricing: {
          pill: "Planes",
          title: "Empieza y prueba gratis. Pasa a Premium si lo necesitas.",
          intro:
            "Gratis cubre conversaciones puntuales. Premium entra cuando necesitas explicar un tratamiento, un informe clínico o una enfermedad detectada con más contexto y menos improvisación.",
          free: {
            title: "Gratis",
            subtitle:
              "Perfecto para empezar con situaciones frecuentes y tener una historia clara antes de una conversación puntual.",
            rows: [
              { title: "3 cuentos a la semana", body: "" },
              { title: "Cuento corto", body: "" },
              { title: "Diccionario y qué decir ahora", body: "" },
            ],
            cta: "Entrar",
          },
          premium: {
            badge: "Más completo",
            title: "Premium",
            subtitle:
              "Para familias que necesitan explicar bien un tratamiento, un informe clínico o una enfermedad detectada sin improvisar.",
            price: "3,99€",
            period: "/mes",
            note: "Sin permanencia",
            rows: [
              { title: "Cuentos ilimitados", body: "" },
              { title: "Corto, medio o largo", body: "" },
              { title: "Lectura del cuento con IA y diferentes voces", body: "" },
              { title: "Contexto guiado y lenguaje claro", body: "" },
            ],
            cta: "Entrar",
          },
        },
        downloadGrid: {
          leftPill: "Entrar en Stories",
          leftTitle: "Ábrela cuando llegue la conversación.",
          leftBody: "Accede a la app web y tenla lista.",
          rightPill: "No se usa una sola vez",
          rightTitle: "Se queda contigo para la siguiente conversación.",
          rightRows: [
            {
              title: "Releer antes de una cita",
              body: "Vuelves al cuento cuando se acerca el momento y necesitas recordar cómo contarlo.",
            },
            {
              title: "Escucharlo juntos",
              body: "La lectura con IA permite repetir la historia con calma cuando tu hij@ quiere oírla otra vez.",
            },
            {
              title: "Volver al diccionario",
              body: "Cuando reaparece una palabra difícil, no hace falta empezar de cero: ya tenéis un lenguaje compartido.",
            },
          ],
        },
      },
      en: {
        navLinks: ["How it works", "Plans", "Enter"],
        problem: {
          kicker: "The real problem",
          title: "You do not know how to start explaining it at home.",
          body:
            "After an appointment or a test, you do not need more technical information. You need a clear, human way to explain it to your child.",
          cardPill: "What Stories solves",
          rows: [
            {
              title: "It understands the context",
              body: "From the context you explain in your own words or from an already guided common case.",
            },
            {
              title: "It turns it into a usable story",
              body: "Adapted to age, interests, and emotional moment, not hospital language.",
            },
            {
              title: "It leaves you with words to continue",
              body: "With a glossary, one key idea, and guidance for what to say next afterward.",
            },
          ],
        },
        stepsIntro: {
          eyebrow: "How it works",
          title: "Three steps and you already have a better way to explain it.",
          body:
            "You do not need to learn a complex app. You need to get quickly to a clear story, closer language, and a concrete way to continue the conversation.",
        },
        steps: [
          {
            title: "Create one profile for each child",
            body:
              "Add age, nickname, and interests so the story uses references that feel close and vocabulary that fits them right now.",
            pills: ["🪐 Llívia · age 5 · rockets", "🌿 Inti · age 7 · animals"],
          },
          {
            title: "Tell us the case in your own words",
            body:
              "What happened, which treatment is starting, which part of a clinical report you want to explain, or which condition has just been detected.",
          },
          {
            title: "Receive story, glossary, and guide",
            body:
              "We do not deliver just one text. We deliver a story, words from the story itself to name what is difficult, and a concrete way to continue afterward.",
          },
        ],
        proof: {
          leftPill: "The real test",
          leftTitle: "From context to words you can keep using.",
          leftRows: [
            {
              sourceTitle: "You tell us",
              sourceBody: "Tomorrow we start a treatment and we do not know how to explain it without making it scarier.",
              storyTitle: "Stories translates it",
              storyBody: "A helper plan that supports the body step by step, with clearer words and an adapted story.",
            },
            {
              sourceTitle: "You tell us",
              sourceBody: "The clinical report includes difficult words and we want to explain them clearly.",
              storyTitle: "Stories translates it",
              storyBody: "A story glossary and a concrete way to explain it at home without falling back into hospital language.",
            },
          ],
          note:
            "That is the difference: it organizes what matters, translates difficult words, and creates story language the family can keep using at home.",
          rightPill: "What the family receives",
          rightRows: [
            {
              title: "An adapted story",
              body: "With tone, length, and references that actually fit that child and that moment.",
            },
            {
              title: "A glossary from the story itself",
              body: "So everything does not go back to sounding like scan, analgesic, or catheter once the conversation continues at home.",
            },
            {
              title: "What to say now and how to continue",
              body: "One key idea, a few opening phrases, and one simple next step for today.",
            },
          ],
        },
        support: {
          leftPill: "It also works from context alone",
          leftTitle: "It does not depend on having everything in writing.",
          leftBody:
            "Even if you only remember what you were told, you can still begin and get a clear story to start from.",
          leftTags: ["Vaccine", "Dentist", "X-ray", "Emergency room", "MRI scan", "Hospital stay"],
          rightPill: "How it helps you support the moment",
          rightRows: [
            {
              title: "When to explain it",
              body: "It helps you prepare the conversation before leaving home, not when you are already in the waiting room.",
            },
            {
              title: "How to begin",
              body: "It gives you one key idea and first phrases so you do not need to improvise or sound like hospital language.",
            },
            {
              title: "How to continue later",
              body: "If they ask again tomorrow, the story and glossary are still there so you can pick up the conversation with the same words.",
            },
          ],
        },
        pricing: {
          pill: "Plans",
          title: "Start free and try it. Move to Premium if you need it.",
          intro:
            "Free covers punctual conversations. Premium becomes useful when you need to explain a treatment, a clinical report, or a detected condition with more context and less improvisation.",
          free: {
            title: "Free",
            subtitle:
              "Perfect for starting with frequent situations and having a clear story before a one-off conversation.",
            rows: [
              { title: "3 stories per week", body: "" },
              { title: "Short story", body: "" },
              { title: "Glossary and what to say now", body: "" },
            ],
            cta: "Enter",
          },
          premium: {
            badge: "More complete",
            title: "Premium",
            subtitle:
              "For families who need to explain a treatment, a clinical report, or a detected condition clearly without improvising.",
            price: "€3.99",
            period: "/month",
            note: "Cancel anytime",
            rows: [
              { title: "Unlimited stories", body: "" },
              { title: "Short, medium, or long", body: "" },
              { title: "AI narration with different voices", body: "" },
              { title: "Guided context and clear language", body: "" },
            ],
            cta: "Enter",
          },
        },
        downloadGrid: {
          leftPill: "Enter Stories",
          leftTitle: "Open it when the conversation starts.",
          leftBody: "Access the web app and have it ready.",
          rightPill: "It is not used only once",
          rightTitle: "It stays with you for the next conversation.",
          rightRows: [
            {
              title: "Reread before an appointment",
              body: "You return to the story when the moment gets closer and you need to remember how to explain it.",
            },
            {
              title: "Listen together",
              body: "AI narration lets you repeat the story calmly when your child wants to hear it again.",
            },
            {
              title: "Return to the glossary",
              body: "When a difficult word comes back, there is no need to start from zero: you already have shared language.",
            },
          ],
        },
      },
    },
  };

  const select = (selector, parent) => (parent || document).querySelector(selector);
  const selectAll = (selector, parent) => Array.from((parent || document).querySelectorAll(selector));

  const setText = (selector, value, parent) => {
    const node = select(selector, parent);
    if (node && typeof value === "string") node.textContent = value;
  };

  const setHtml = (selector, value, parent) => {
    const node = select(selector, parent);
    if (node && typeof value === "string") node.innerHTML = value;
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

  const applyLocaleSwitch = (copy, locale) => {
    const nav = select(".site-nav");
    if (!nav) return;

    let switchLink = select(".site-nav__lang-switch", nav);
    if (!switchLink) {
      switchLink = document.createElement("a");
      switchLink.className = "btn btn-secondary site-nav__lang-switch";
      nav.insertBefore(switchLink, nav.firstChild);
    }

    const target = locale === "en" ? "es" : "en";
    switchLink.href = buildLocaleHref(target);
    switchLink.textContent = copy.localeSwitch.label;
    switchLink.setAttribute("lang", target);
    switchLink.setAttribute("hreflang", target);
    switchLink.setAttribute("aria-label", copy.localeSwitch.ariaLabel);
  };

  const applyMeta = (sharedCopy, locale) => {
    const metaCopy = sharedCopy.meta[pageKey];
    document.documentElement.lang = locale;
    document.title = metaCopy.title;
    const description = select('meta[name="description"]');
    const ogTitle = select('meta[property="og:title"]');
    const ogDescription = select('meta[property="og:description"]');
    if (description) description.setAttribute("content", metaCopy.description);
    if (ogTitle) ogTitle.setAttribute("content", metaCopy.title);
    if (ogDescription) ogDescription.setAttribute("content", metaCopy.ogDescription);
  };

  const applyHero = (sharedCopy) => {
    setText(".hero-copy .pill", sharedCopy.hero.pill);
    setHtml(".hero-copy h1", sharedCopy.hero.titleHtml);
    setText(".hero-copy p", sharedCopy.hero.intro);

    const storeButtons = selectAll(".download-strip .store-btn");
    storeButtons.forEach((button, index) => {
      const item = sharedCopy.hero.storeButtons[index];
      if (!item) return;
      setText(".store-btn__eyebrow", item.eyebrow, button);
      setText(".store-btn__title", item.title, button);
    });

    selectAll(".stack-card").forEach((card, index) => {
      const item = sharedCopy.hero.cards[index];
      if (!item) return;
      const recipient = select(".avatar-chip", card);
      if (recipient) {
        const avatarBox = select(".avatar-box", recipient);
        recipient.innerHTML = avatarBox ? `${avatarBox.outerHTML}${item.recipient}` : item.recipient;
      }
      setText("h3", item.title, card);
      setText(".mini-cta", item.cta, card);
    });

    selectAll(".phone-pill").forEach((pill, index) => {
      if (sharedCopy.hero.phonePills[index]) pill.textContent = sharedCopy.hero.phonePills[index];
    });
  };

  const applyFooterAndLegal = (sharedCopy, locale) => {
    setText(".footer__brand-line", sharedCopy.footer.brand);
    setText(".footer__tagline", sharedCopy.footer.tagline);
    setText(".footer__microcopy", sharedCopy.footer.microcopy);

    const footerNav = select(".footer__legal");
    if (footerNav) footerNav.setAttribute("aria-label", sharedCopy.footer.legalAriaLabel);

    const legalLinks = LEGAL_HREFS[locale];
    const footerLinks = {
      privacy: select('.footer__legal a[href*="privacy"]'),
      terms: select('.footer__legal a[href*="terms"]'),
      cookies: select('.footer__legal a[href*="cookies"]'),
    };

    if (footerLinks.privacy) {
      footerLinks.privacy.textContent = sharedCopy.footer.links.privacy;
      footerLinks.privacy.href = legalLinks.privacy;
    }
    if (footerLinks.terms) {
      footerLinks.terms.textContent = sharedCopy.footer.links.terms;
      footerLinks.terms.href = legalLinks.terms;
    }
    if (footerLinks.cookies) {
      footerLinks.cookies.textContent = sharedCopy.footer.links.cookies;
      footerLinks.cookies.href = legalLinks.cookies;
    }

    setText(".site-legal-panel__title", sharedCopy.compliance.title);
    setText(".site-legal-panel__body", sharedCopy.compliance.body);

    setText(".floating-download__copy strong", sharedCopy.floating.title);
    setText(".floating-download__copy span", sharedCopy.floating.body);
    setText(".floating-download .btn", sharedCopy.floating.cta);
  };

  const applyProcess = (copy) => {
    const navButtons = selectAll(".site-nav .btn:not(.site-nav__lang-switch)");
    navButtons.forEach((button, index) => {
      if (copy.navLinks[index]) button.textContent = copy.navLinks[index];
    });

    setText(".eyebrow-copy .eyebrow", copy.intro.eyebrow);
    setText(".eyebrow-copy h2", copy.intro.title);
    setText(".eyebrow-copy p", copy.intro.body);

    selectAll(".step-item").forEach((item, index) => {
      const step = copy.steps[index];
      if (!step) return;
      setText("h3", step.title, item);
      const paragraphs = selectAll("p", item);
      paragraphs.forEach((paragraph, pIndex) => {
        if (step.paragraphs[pIndex]) paragraph.textContent = step.paragraphs[pIndex];
      });
      const pills = selectAll(".profile-pill", item);
      pills.forEach((pill, pillIndex) => {
        if (step.pills && step.pills[pillIndex]) pill.textContent = step.pills[pillIndex];
      });
    });

    const transformCards = selectAll(".grid-2 .info-card");
    const leftCard = transformCards[0];
    const rightCard = transformCards[1];
    if (leftCard) {
      setText(".pill", copy.transform.leftPill, leftCard);
      setText("h3", copy.transform.leftTitle, leftCard);
      selectAll(".report-transform__row", leftCard).forEach((row, index) => {
        const rowCopy = copy.transform.leftRows[index];
        if (!rowCopy) return;
        const boxes = selectAll(".report-transform__box", row);
        if (boxes[0]) {
          setText("strong", rowCopy.sourceTitle, boxes[0]);
          setText("span", rowCopy.sourceBody, boxes[0]);
        }
        if (boxes[1]) {
          setText("strong", rowCopy.storyTitle, boxes[1]);
          setText("span", rowCopy.storyBody, boxes[1]);
        }
      });
      setText(".report-note", copy.transform.leftNote, leftCard);
    }
    if (rightCard) {
      setText(".pill", copy.transform.rightPill, rightCard);
      setText("h3", copy.transform.rightTitle, rightCard);
      const introParagraphs = selectAll("p", rightCard);
      if (introParagraphs[0]) introParagraphs[0].textContent = copy.transform.rightBody;
      selectAll(".situation-tag", rightCard).forEach((tag, index) => {
        const label = selectAll("span", tag)[1];
        if (label && copy.transform.rightTags[index]) label.textContent = copy.transform.rightTags[index];
      });
      if (introParagraphs[1]) introParagraphs[1].textContent = copy.transform.rightNote;
    }

    const trustCards = selectAll(".trust-grid .info-card");
    const familyCard = trustCards[0];
    const supportCard = trustCards[1];
    if (familyCard) {
      setText(".pill", copy.trust.leftPill, familyCard);
      setText("h3", copy.trust.leftTitle, familyCard);
      selectAll(".pricing-row", familyCard).forEach((row, index) => {
        const rowCopy = copy.trust.leftRows[index];
        if (!rowCopy) return;
        setText("strong", rowCopy.title, row);
        setText("span", rowCopy.body, row);
      });
    }
    if (supportCard) {
      setText(".pill", copy.trust.rightPill, supportCard);
      setText("h3", copy.trust.rightTitle, supportCard);
      selectAll(".pricing-row", supportCard).forEach((row, index) => {
        const rowCopy = copy.trust.rightRows[index];
        if (!rowCopy) return;
        setText("strong", rowCopy.title, row);
        setText("span", rowCopy.body, row);
      });
    }

    const pricingHeader = select(".pricing-header");
    if (pricingHeader) {
      setText(".pill", copy.pricing.pill, pricingHeader);
      setText("h2", copy.pricing.title, pricingHeader);
      setText(".section-intro", copy.pricing.intro, pricingHeader);
    }

    const pricingCards = selectAll(".pricing-grid .pricing-card");
    const freeCard = pricingCards[0];
    const premiumCard = pricingCards[1];
    if (freeCard) {
      setText("h3", copy.pricing.free.title, freeCard);
      setText(".pricing-subtitle", copy.pricing.free.subtitle, freeCard);
      selectAll(".pricing-row", freeCard).forEach((row, index) => {
        const rowCopy = copy.pricing.free.rows[index];
        if (!rowCopy) return;
        setText("strong", rowCopy.title, row);
        const body = select("div span", row);
        if (body) {
          body.textContent = rowCopy.body || "";
          body.hidden = !rowCopy.body;
        }
      });
      setText(".btn", copy.pricing.free.cta, freeCard);
    }
    if (premiumCard) {
      setText(".pricing-badge", copy.pricing.premium.badge, premiumCard);
      setText("h3", copy.pricing.premium.title, premiumCard);
      setText(".pricing-subtitle", copy.pricing.premium.subtitle, premiumCard);
      setText(".pricing-price strong", copy.pricing.premium.price, premiumCard);
      setText(".pricing-price span", copy.pricing.premium.period, premiumCard);
      setText(".pricing-note", copy.pricing.premium.note, premiumCard);
      selectAll(".pricing-row", premiumCard).forEach((row, index) => {
        const rowCopy = copy.pricing.premium.rows[index];
        if (!rowCopy) return;
        setText("strong", rowCopy.title, row);
        const body = select("div span", row);
        if (body) {
          body.textContent = rowCopy.body || "";
          body.hidden = !rowCopy.body;
        }
      });
      setText(".btn", copy.pricing.premium.cta, premiumCard);
    }

    const downloadCards = selectAll(".download-grid .info-card");
    const leftDownload = downloadCards[0];
    const rightDownload = downloadCards[1];
    if (leftDownload) {
      setText(".pill", copy.downloadGrid.leftPill, leftDownload);
      setText("h3", copy.downloadGrid.leftTitle, leftDownload);
      setText("p", copy.downloadGrid.leftBody, leftDownload);
      const storeButtons = selectAll(".store-btn", leftDownload);
      storeButtons.forEach((button, index) => {
        const item = SHARED[currentLocale].hero.storeButtons[index];
        if (!item) return;
        setText(".store-btn__eyebrow", item.eyebrow, button);
        setText(".store-btn__title", item.title, button);
      });
    }
    if (rightDownload) {
      setText(".pill", copy.downloadGrid.rightPill, rightDownload);
      setText("h3", copy.downloadGrid.rightTitle, rightDownload);
      selectAll(".pricing-row", rightDownload).forEach((row, index) => {
        const rowCopy = copy.downloadGrid.rightRows[index];
        if (!rowCopy) return;
        setText("strong", rowCopy.title, row);
        setText("span", rowCopy.body, row);
      });
    }
  };

  const applyResearch = (copy) => {
    const navButtons = selectAll(".site-nav .btn:not(.site-nav__lang-switch)");
    navButtons.forEach((button, index) => {
      if (copy.navLinks[index]) button.textContent = copy.navLinks[index];
    });

    const firstGrid = selectAll(".grid-2")[0];
    if (firstGrid) {
      const quoteCard = select(".quote-card", firstGrid);
      const infoCard = selectAll(".info-card", firstGrid)[0];
      if (quoteCard) {
        setText(".quote-card__kicker", copy.problem.kicker, quoteCard);
        setText("h3", copy.problem.title, quoteCard);
        setText("p", copy.problem.body, quoteCard);
      }
      if (infoCard) {
        setText(".pill", copy.problem.cardPill, infoCard);
        selectAll(".pricing-row", infoCard).forEach((row, index) => {
          const rowCopy = copy.problem.rows[index];
          if (!rowCopy) return;
          setText("strong", rowCopy.title, row);
          setText("span", rowCopy.body, row);
        });
      }
    }

    setText(".eyebrow-copy .eyebrow", copy.stepsIntro.eyebrow);
    setText(".eyebrow-copy h2", copy.stepsIntro.title);
    setText(".eyebrow-copy p", copy.stepsIntro.body);

    selectAll(".step-item").forEach((item, index) => {
      const step = copy.steps[index];
      if (!step) return;
      setText("h3", step.title, item);
      setText("p", step.body, item);
      const pills = selectAll(".profile-pill", item);
      pills.forEach((pill, pillIndex) => {
        if (step.pills && step.pills[pillIndex]) pill.textContent = step.pills[pillIndex];
      });
    });

    const secondGrid = selectAll(".grid-2")[1];
    if (secondGrid) {
      const leftCard = selectAll(".info-card", secondGrid)[0];
      const rightCard = selectAll(".info-card", secondGrid)[1];
      if (leftCard) {
        setText(".pill", copy.proof.leftPill, leftCard);
        setText("h3", copy.proof.leftTitle, leftCard);
        selectAll(".report-transform__row", leftCard).forEach((row, index) => {
          const rowCopy = copy.proof.leftRows[index];
          if (!rowCopy) return;
          const boxes = selectAll(".report-transform__box", row);
          if (boxes[0]) {
            setText("strong", rowCopy.sourceTitle, boxes[0]);
            setText("span", rowCopy.sourceBody, boxes[0]);
          }
          if (boxes[1]) {
            setText("strong", rowCopy.storyTitle, boxes[1]);
            setText("span", rowCopy.storyBody, boxes[1]);
          }
        });
        setText(".report-note", copy.proof.note, leftCard);
      }
      if (rightCard) {
        setText(".pill", copy.proof.rightPill, rightCard);
        selectAll(".pricing-row", rightCard).forEach((row, index) => {
          const rowCopy = copy.proof.rightRows[index];
          if (!rowCopy) return;
          setText("strong", rowCopy.title, row);
          setText("span", rowCopy.body, row);
        });
      }
    }

    const trustCards = selectAll(".trust-grid .info-card");
    const leftCard = trustCards[0];
    const rightCard = trustCards[1];
    if (leftCard) {
      setText(".pill", copy.support.leftPill, leftCard);
      setText("h3", copy.support.leftTitle, leftCard);
      const paragraphs = selectAll("p", leftCard);
      if (paragraphs[0]) paragraphs[0].textContent = copy.support.leftBody;
      selectAll(".situation-tag", leftCard).forEach((tag, index) => {
        const label = selectAll("span", tag)[1];
        if (label && copy.support.leftTags[index]) label.textContent = copy.support.leftTags[index];
      });
    }
    if (rightCard) {
      setText(".pill", copy.support.rightPill, rightCard);
      selectAll(".pricing-row", rightCard).forEach((row, index) => {
        const rowCopy = copy.support.rightRows[index];
        if (!rowCopy) return;
        setText("strong", rowCopy.title, row);
        setText("span", rowCopy.body, row);
      });
    }

    const pricingHeader = select(".pricing-header");
    if (pricingHeader) {
      setText(".pill", copy.pricing.pill, pricingHeader);
      setText("h2", copy.pricing.title, pricingHeader);
      setText(".section-intro", copy.pricing.intro, pricingHeader);
    }

    const pricingCards = selectAll(".pricing-grid .pricing-card");
    const freeCard = pricingCards[0];
    const premiumCard = pricingCards[1];
    if (freeCard) {
      setText("h3", copy.pricing.free.title, freeCard);
      setText(".pricing-subtitle", copy.pricing.free.subtitle, freeCard);
      selectAll(".pricing-row", freeCard).forEach((row, index) => {
        const rowCopy = copy.pricing.free.rows[index];
        if (!rowCopy) return;
        setText("strong", rowCopy.title, row);
        const body = select("div span", row);
        if (body) {
          body.textContent = rowCopy.body || "";
          body.hidden = !rowCopy.body;
        }
      });
      setText(".btn", copy.pricing.free.cta, freeCard);
    }
    if (premiumCard) {
      setText(".pricing-badge", copy.pricing.premium.badge, premiumCard);
      setText("h3", copy.pricing.premium.title, premiumCard);
      setText(".pricing-subtitle", copy.pricing.premium.subtitle, premiumCard);
      setText(".pricing-price strong", copy.pricing.premium.price, premiumCard);
      setText(".pricing-price span", copy.pricing.premium.period, premiumCard);
      setText(".pricing-note", copy.pricing.premium.note, premiumCard);
      selectAll(".pricing-row", premiumCard).forEach((row, index) => {
        const rowCopy = copy.pricing.premium.rows[index];
        if (!rowCopy) return;
        setText("strong", rowCopy.title, row);
        const body = select("div span", row);
        if (body) {
          body.textContent = rowCopy.body || "";
          body.hidden = !rowCopy.body;
        }
      });
      setText(".btn", copy.pricing.premium.cta, premiumCard);
    }

    const downloadCards = selectAll(".download-grid .info-card");
    const leftDownload = downloadCards[0];
    const rightDownload = downloadCards[1];
    if (leftDownload) {
      setText(".pill", copy.downloadGrid.leftPill, leftDownload);
      setText("h3", copy.downloadGrid.leftTitle, leftDownload);
      setText("p", copy.downloadGrid.leftBody, leftDownload);
      const storeButtons = selectAll(".store-btn", leftDownload);
      storeButtons.forEach((button, index) => {
        const item = SHARED[currentLocale].hero.storeButtons[index];
        if (!item) return;
        setText(".store-btn__eyebrow", item.eyebrow, button);
        setText(".store-btn__title", item.title, button);
      });
    }
    if (rightDownload) {
      setText(".pill", copy.downloadGrid.rightPill, rightDownload);
      setText("h3", copy.downloadGrid.rightTitle, rightDownload);
      selectAll(".pricing-row", rightDownload).forEach((row, index) => {
        const rowCopy = copy.downloadGrid.rightRows[index];
        if (!rowCopy) return;
        setText("strong", rowCopy.title, row);
        setText("span", rowCopy.body, row);
      });
    }
  };

  const currentLocale = new URLSearchParams(window.location.search).get("lang") === "en" ? "en" : "es";
  const sharedCopy = SHARED[currentLocale];
  const pageCopy = PAGE_COPY[pageKey][currentLocale];

  applyMeta(sharedCopy, currentLocale);
  applyLocaleSwitch(sharedCopy, currentLocale);
  const nav = select(".site-nav");
  if (nav) nav.setAttribute("aria-label", sharedCopy.nav.ariaLabel);
  applyHero(sharedCopy);
  if (pageKey === "process") {
    applyProcess(pageCopy);
  } else {
    applyResearch(pageCopy);
  }

  const ctaBand = select(".cta-band");
  if (ctaBand) {
    setText(".pill", sharedCopy.ctaBand.pill, ctaBand);
    setText("h2", sharedCopy.ctaBand.title, ctaBand);
    setText("p", sharedCopy.ctaBand.body, ctaBand);
    setText(".btn", sharedCopy.ctaBand.cta, ctaBand);
  }

  applyFooterAndLegal(sharedCopy, currentLocale);

  selectAll('a[href="#download-panel"]').forEach((link) => {
    link.href = CTA_HREF;
  });
})();

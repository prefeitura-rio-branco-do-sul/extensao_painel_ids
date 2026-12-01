// =============================================================
// Extensão Painel IDS Saúde - Rio Branco do Sul
// Bundle standalone gerado automaticamente a partir de core/ e src/
// =============================================================
(() => {

// --- Inlined templates/panel.html ---
window.__RBS_PANEL_TEMPLATE__ = "<!-- ============================================================= -->\n<!-- Template Estrutural do Painel RBS (Prefeitura de Rio Branco do Sul) -->\n<!-- ============================================================= -->\n\n<!-- Cabeçalho Superior -->\n<header class=\"top-bar\">\n    <div class=\"logo-prefeitura\">\n        <img id=\"rbs-logo-pref\" src=\"{{LOGO_PREFEITURA}}\" alt=\"Prefeitura de Rio Branco do Sul\">\n    </div>\n    \n    <h1 class=\"unit-title\" id=\"rbs-unit-title\"></h1>\n    \n    <div class=\"header-right\">\n        <div class=\"date-time\">\n            <div class=\"date-info\">\n                <span class=\"day-of-week\" id=\"rbs-day-of-week\"></span>\n                <span class=\"full-date\" id=\"rbs-full-date\"></span>\n            </div>\n            <div class=\"clock\" id=\"rbs-clock\" aria-label=\"Hora local\"></div>\n        </div>\n        <div class=\"logo-ids logo-sistema\" id=\"rbs-logo-sistema-container\">\n            <img id=\"rbs-logo-ids\" class=\"rbs-logo-sistema-img\" src=\"{{LOGO_SISTEMA}}\" alt=\"{{NOME_SISTEMA}}\">\n        </div>\n    </div>\n</header>\n\n<!-- Conteúdo Principal -->\n<main class=\"main-container\" id=\"rbs-main-container\">\n    <!-- Apresentação de Chamada (Destaque quando chamado) -->\n    <section class=\"call-presentation\" id=\"rbs-call-presentation\" aria-live=\"assertive\" aria-atomic=\"true\">\n        <div class=\"calling-status\">CHAMANDO AGORA</div>\n        <h2 class=\"calling-name\" id=\"rbs-calling-name\"></h2>\n        <div class=\"calling-destination\">\n            <span class=\"destination-label\">DESTINO</span>\n            <span class=\"calling-location\" id=\"rbs-calling-location\"></span>\n            <span class=\"destination-arrow\" aria-hidden=\"true\">→</span>\n        </div>\n        <div class=\"calling-ticket\" id=\"rbs-calling-ticket\"></div>\n    </section>\n\n    <!-- Card de Notícias (Esquerda) -->\n    <section class=\"news-card\">\n        <div class=\"news-image-container\">\n            <img id=\"news-image\" class=\"news-bg-image\" src=\"\" alt=\"Notícia da Prefeitura\">\n            <div class=\"tag-noticias\">NOTÍCIAS DA PREFEITURA</div>\n            <div class=\"carousel-dots\" id=\"carousel-dots\" aria-label=\"Navegação de notícias\"></div>\n        </div>\n        <div class=\"news-content\">\n            <h2 id=\"news-title\">Carregando notícias da prefeitura...</h2>\n            <p id=\"news-subtitle\"></p>\n            <a class=\"news-link\">Saiba mais em riobrancodosul.pr.gov.br</a>\n        </div>\n        <div class=\"news-progress\">\n            <span class=\"news-progress-indicator\" id=\"rbs-progress-indicator\"></span>\n        </div>\n    </section>\n\n    <!-- Lista de Chamadas (Direita) -->\n    <section class=\"calls-card\">\n        <h2 class=\"calls-title\">ÚLTIMAS CHAMADAS</h2>\n        <ul class=\"calls-list\" id=\"rbs-calls-list\"></ul>\n    </section>\n</main>\n\n<footer class=\"bottom-bar\"></footer>\n";

// --- core/src/config/constants.js ---
// =============================================================
// Configurações e Constantes Globais - Core do Painel Institucional
// =============================================================

const getExtUrl = (file) =>
    typeof chrome !== "undefined" && chrome.runtime?.getURL
        ? chrome.runtime.getURL(file)
        : file;

// Helper para caminhos do core (que residem sob a pasta core/ quando utilizado como submódulo)
const getCoreExtUrl = (file) => {
    const clean = file.startsWith("/") ? file.slice(1) : file;
    const corePath = clean.startsWith("core/") ? clean : `core/${clean}`;
    return getExtUrl(corePath);
};

// Recursos Visuais Padrão (Institucionais)
const LOGO_PREFEITURA = getCoreExtUrl("assets/images/brasao-rio-branco.png");
const LOGO_PREFEITURA_FALLBACK = getCoreExtUrl("assets/images/brasao-rio-branco.png");
const DEFAULT_IMG_FACHADA = getCoreExtUrl("assets/images/fallback-1.jpeg");
const DEFAULT_IMG_BEZERROS = getCoreExtUrl("assets/images/fallback-2.jpeg");
const CSS_URL = getCoreExtUrl("assets/css/painel.css");
const TEMPLATE_URL = getCoreExtUrl("templates/panel.html");

// Notícias Oficiais (Feed RSS da Prefeitura)
const RSS_URL = "https://api.rss2json.com/v1/api.json?rss_url=https://riobrancodosul.atende.net/cidadao/rss/noticias";

// Temporizadores Padrão (ms)
const CALL_PRESENTATION_DURATION = 15000;
const SLIDE_ROTATION_INTERVAL = 8000;
const RSS_REFRESH_INTERVAL = 10 * 60 * 1000;
const CALL_AGE_UPDATE_INTERVAL = 15000;
const MAX_CALL_HISTORY = 10;

// Áudio e Voz Padrão
const DEFAULT_CHIME_URL = "https://pmrbs.eossuite.com.br/resolverLink/01M4X51CD25XTQTRZXXVRWEANB";
const DEFAULT_AUDIO_RATE = 0.9;
const DEFAULT_AUDIO_LANG = "pt-BR";

// Slides Iniciais de Contingência
const INITIAL_SLIDES = [
    {
        image: DEFAULT_IMG_FACHADA,
        alt: "Fachada da Prefeitura de Rio Branco do Sul",
        title: "Aprovados no Concurso Público 001/2026: apresentação de documentos",
        subtitle: "Candidatos convocados devem comparecer com a documentação para posse conforme cronograma oficial."
    },
    {
        image: DEFAULT_IMG_BEZERROS,
        alt: "Bezerras em propriedade rural",
        title: "VACINAÇÃO CONTRA BRUCELOSE: AGENDAMENTO PRÉVIO",
        subtitle: "Imunização é obrigatória para bezerras bovinas e bubalinas de 3 a 8 meses de idade."
    }
];

const FALLBACK_IMAGES = [DEFAULT_IMG_FACHADA, DEFAULT_IMG_BEZERROS];

// --- core/src/utils/formatters.js ---
// =============================================================
// Formatadores e Manipulação de Texto
// =============================================================

const cleanHtmlText = (raw) => {
    if (!raw || typeof raw !== "string") return "";
    let text = raw.replace(/<[^>]*>/g, " ");
    text = text.replace(/&nbsp;/g, " ")
               .replace(/&amp;/g, "&")
               .replace(/&quot;/g, '"')
               .replace(/&#39;/g, "'")
               .replace(/&lt;/g, "<")
               .replace(/&gt;/g, ">");
    text = text.replace(/\s+/g, " ").trim();
    text = text.replace(/\s*([,;:.!?])\s*/g, "$1 ");
    return text.trim();
};

const formatCallAge = (calledAt, fallbackTime = "") => {
    if (!calledAt || Number.isNaN(calledAt)) return fallbackTime;
    const elapsedMinutes = Math.max(0, Math.floor((Date.now() - calledAt) / 60000));
    if (elapsedMinutes < 1) return "agora";
    if (elapsedMinutes < 60) return `há ${elapsedMinutes} min`;
    if (fallbackTime) return fallbackTime;
    const elapsedHours = Math.floor(elapsedMinutes / 60);
    return `há ${elapsedHours} h`;
};

const parseDestination = (raw) => {
    if (!raw) return { location: "ATENDIMENTO", timeStr: "" };
    let clean = raw.replace(/^comparecer\s+[àa]\s*:\s*/i, "").trim();
    const match = clean.match(/^(.*?)\s*-\s*(\d{1,2}:\d{2})$/);
    if (match) {
        return { location: match[1].trim(), timeStr: match[2].trim() };
    }
    return { location: clean, timeStr: "" };
};

// --- core/src/utils/validation.js ---
// =============================================================
// Validações de Pacientes, Locais e Senhas
// =============================================================

const isValidPatientName = (name) => {
    if (!name || typeof name !== "string") return false;
    const clean = name.trim();
    if (clean.length < 2) return false;

    const lower = clean.toLowerCase();

    // Palavras e padrões que identificam inicialização ou placeholders do UniGUI/Delphi
    if (lower.includes("inicializ")) return false; // "Inicializando", "Inicializando..", etc.
    if (lower.includes("carreg")) return false;   // "Carregando", "Carregando..."
    if (lower.includes("aguard")) return false;   // "Aguardando", "Aguarde..."
    if (lower.includes("usuário") || lower.includes("usuario")) return false; // "Nome Usuário", "Usuário", etc.
    if (lower.includes("paciên") || lower.includes("pacien")) return false; // "Nome Paciente", "Paciente", etc.
    if (lower.includes("local atend") || lower.includes("local de atend")) return false;
    if (lower === "consultório" || lower === "consultorio" || lower === "atendimento") return false;
    if (lower === "painel" || lower === "sistema" || lower === "undefined" || lower === "null" || lower === "teste") return false;

    // Padrões de pontuação pura, traços ou símbolos (ex: "-", "--", "...", ".")
    if (/^[\s\-._+*#?!/\\()]+$/.test(clean)) return false;

    return true;
};

const isValidLocation = (loc) => {
    if (!loc || typeof loc !== "string") return false;
    const clean = loc.trim();
    if (clean.length < 1) return false;
    if (/^[\s\-._+*#?!/\\()]+$/.test(clean)) return false;
    const lower = clean.toLowerCase();
    if (lower.includes("inicializ") || lower.includes("carreg") || lower.includes("aguard")) return false;
    if (lower.includes("local atend") || lower.includes("local de atend")) return false;
    if (lower === "undefined" || lower === "null" || lower === "-") return false;
    return true;
};

const isValidTicket = (ticket) => {
    if (!ticket || typeof ticket !== "string") return false;
    const clean = ticket.trim().toLowerCase();
    if (!clean || clean === "atendimento" || clean === "senha" || clean === "0" || clean === "-" || clean === "null" || clean === "undefined") return false;
    return true;
};

// --- core/src/utils/dom.js ---
// =============================================================
// Construtores de DOM e Injeção de Estilos
// =============================================================


const DEFAULT_PANEL_TEMPLATE = `<!-- ============================================================= -->
<!-- Template Estrutural do Painel RBS (Prefeitura de Rio Branco do Sul) -->
<!-- ============================================================= -->

<!-- Cabeçalho Superior -->
<header class="top-bar">
    <div class="logo-prefeitura">
        <img id="rbs-logo-pref" src="{{LOGO_PREFEITURA}}" alt="Prefeitura de Rio Branco do Sul">
    </div>
    
    <h1 class="unit-title" id="rbs-unit-title"></h1>
    
    <div class="header-right">
        <div class="date-time">
            <div class="date-info">
                <span class="day-of-week" id="rbs-day-of-week"></span>
                <span class="full-date" id="rbs-full-date"></span>
            </div>
            <div class="clock" id="rbs-clock" aria-label="Hora local"></div>
        </div>
        <div class="logo-ids logo-sistema" id="rbs-logo-sistema-container">
            <img id="rbs-logo-ids" class="rbs-logo-sistema-img" src="{{LOGO_SISTEMA}}" alt="{{NOME_SISTEMA}}">
        </div>
    </div>
</header>

<!-- Conteúdo Principal -->
<main class="main-container" id="rbs-main-container">
    <!-- Apresentação de Chamada (Destaque quando chamado) -->
    <section class="call-presentation" id="rbs-call-presentation" aria-live="assertive" aria-atomic="true">
        <div class="calling-status">CHAMANDO AGORA</div>
        <h2 class="calling-name" id="rbs-calling-name"></h2>
        <div class="calling-destination">
            <span class="destination-label">DESTINO</span>
            <span class="calling-location" id="rbs-calling-location"></span>
            <span class="destination-arrow" aria-hidden="true">→</span>
        </div>
        <div class="calling-ticket" id="rbs-calling-ticket"></div>
    </section>

    <!-- Card de Notícias (Esquerda) -->
    <section class="news-card">
        <div class="news-image-container">
            <img id="news-image" class="news-bg-image" src="" alt="Notícia da Prefeitura">
            <div class="tag-noticias">NOTÍCIAS DA PREFEITURA</div>
            <div class="carousel-dots" id="carousel-dots" aria-label="Navegação de notícias"></div>
        </div>
        <div class="news-content">
            <h2 id="news-title">Carregando notícias da prefeitura...</h2>
            <p id="news-subtitle"></p>
            <a class="news-link">Saiba mais em riobrancodosul.pr.gov.br</a>
        </div>
        <div class="news-progress">
            <span class="news-progress-indicator" id="rbs-progress-indicator"></span>
        </div>
    </section>

    <!-- Lista de Chamadas (Direita) -->
    <section class="calls-card">
        <h2 class="calls-title">ÚLTIMAS CHAMADAS</h2>
        <ul class="calls-list" id="rbs-calls-list"></ul>
    </section>
</main>

<footer class="bottom-bar"></footer>`;

let panelTemplateCache = typeof window !== "undefined" && window.__RBS_PANEL_TEMPLATE__ ? window.__RBS_PANEL_TEMPLATE__ : DEFAULT_PANEL_TEMPLATE;

const setPanelTemplate = (html) => {
    panelTemplateCache = html;
};

const fetchPanelTemplate = async (templateUrl) => {
    // 1. Se já houver template em cache (e for customizado), retorna
    if (panelTemplateCache && panelTemplateCache !== DEFAULT_PANEL_TEMPLATE) {
        return panelTemplateCache;
    }

    // 2. Tenta fazer fetch da URL indicada (ex: core/templates/panel.html)
    if (templateUrl) {
        try {
            const res = await fetch(templateUrl);
            if (res.ok) {
                panelTemplateCache = await res.text();
                return panelTemplateCache;
            }
        } catch (e) {
            console.warn("[Painel Core] Fetch do template via URL principal falhou:", e);
        }
    }

    // 3. Fallback de URLs alternativas conhecidas (suporta tanto core/templates quanto templates/)
    if (typeof chrome !== "undefined" && chrome.runtime?.getURL) {
        const fallbackUrls = [
            chrome.runtime.getURL("core/templates/panel.html"),
            chrome.runtime.getURL("templates/panel.html")
        ];
        for (const fbUrl of fallbackUrls) {
            if (fbUrl !== templateUrl) {
                try {
                    const res = await fetch(fbUrl);
                    if (res.ok) {
                        panelTemplateCache = await res.text();
                        return panelTemplateCache;
                    }
                } catch (_) {}
            }
        }
    }

    // 4. Fallback final garantido: retorna o template padrão embutido
    return panelTemplateCache || DEFAULT_PANEL_TEMPLATE;
};

const injectStyles = (cssUrl) => {
    if (document.getElementById("rbs-painel-estilo-oficial")) return;
    const link = document.createElement("link");
    link.id = "rbs-painel-estilo-oficial";
    link.rel = "stylesheet";
    link.href = cssUrl;
    (document.head || document.documentElement).appendChild(link);
};

const createPanelDOM = async (param1, param2, param3) => {
    let root = document.getElementById("rbs-painel-app");
    if (root) return root;

    root = document.createElement("div");
    root.id = "rbs-painel-app";

    let logoPrefeitura = "";
    let logoSistema = "";
    let nomeSistema = "Sistema";
    let templateUrl = "";

    if (typeof param1 === "object" && param1 !== null) {
        logoPrefeitura = param1.logoPrefeitura || "";
        logoSistema = param1.logoSistema || param1.logoIds || "";
        nomeSistema = param1.nomeSistema || param1.systemName || "Sistema";
        templateUrl = param1.templateUrl || param2 || "";
    } else {
        logoPrefeitura = param1 || "";
        logoSistema = param2 || "";
        templateUrl = param3 || "";
    }

    let template = await fetchPanelTemplate(templateUrl);
    if (!template && typeof window !== "undefined" && window.__RBS_PANEL_TEMPLATE__) {
        template = window.__RBS_PANEL_TEMPLATE__;
    }

    if (template) {
        root.innerHTML = template
            .replace(/\{\{LOGO_PREFEITURA\}\}/g, logoPrefeitura)
            .replace(/\{\{LOGO_SISTEMA\}\}/g, logoSistema)
            .replace(/\{\{LOGO_IDS\}\}/g, logoSistema)
            .replace(/\{\{NOME_SISTEMA\}\}/g, nomeSistema);

        if (!logoSistema) {
            const logoContainer = root.querySelector("#rbs-logo-sistema-container");
            if (logoContainer) logoContainer.style.display = "none";
        }
    } else {
        console.error("[Painel Core] Nenhum template HTML encontrado para inicializar o painel.");
    }

    return root;
};

const createHistoryItem = (name, location, calledAt, timeStr = "", active = false) => {
    const item = document.createElement("li");
    item.className = `call-item${active ? " active" : ""}`;
    if (calledAt !== null && calledAt !== undefined && !Number.isNaN(Number(calledAt))) {
        item.dataset.calledAt = String(calledAt);
    }
    item.dataset.location = location;
    item.dataset.timeStr = timeStr || "";

    const patient = document.createElement("span");
    patient.className = "patient-name";
    patient.textContent = name;

    const destination = document.createElement("span");
    destination.className = "call-location";
    const ageLabel = timeStr || (calledAt ? formatCallAge(calledAt, timeStr) : "");
    destination.textContent = ageLabel ? `${location} • ${ageLabel}` : location;

    item.append(patient, destination);
    return item;
};

// --- core/src/services/rssService.js ---
// =============================================================
// Serviço de Notícias RSS
// =============================================================


const fetchRssNews = async (rssUrl, fallbackImages) => {
    try {
        console.log("[Painel RBS] Buscando notícias atualizadas via RSS...");
        const response = await fetch(rssUrl);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();

        if (data.status === "ok" && Array.isArray(data.items) && data.items.length > 0) {
            return data.items.map((item, idx) => {
                let img = "";
                if (item.enclosure && item.enclosure.link) {
                    const url = decodeURIComponent(item.enclosure.link);
                    const match = url.match(/"codigo":"([A-Z0-9]+)"/);
                    if (match) {
                        img = `https://riobrancodosul.atende.net/cidadao/load-image/id/${match[1]}`;
                    }
                } else if (item.thumbnail) {
                    img = item.thumbnail.replace(/&amp;/g, "&");
                }
                if (!img) {
                    img = fallbackImages[idx % fallbackImages.length];
                }

                const desc = cleanHtmlText(item.description || item.content || "");
                const title = cleanHtmlText(item.title || "Notícia da Prefeitura");

                return {
                    image: img,
                    alt: title,
                    title: title,
                    subtitle: desc
                };
            });
        }
        return null;
    } catch (err) {
        console.warn("[Painel RBS] Não foi possível carregar notícias do RSS:", err);
        return null;
    }
};

// --- core/src/components/clock.js ---
// =============================================================
// Componente de Relógio e Data em Tempo Real
// =============================================================

const initClock = (clockEl, dayOfWeekEl, fullDateEl) => {
    const updateClock = () => {
        if (!clockEl || !dayOfWeekEl || !fullDateEl) return;
        const now = new Date();

        clockEl.textContent = new Intl.DateTimeFormat("pt-BR", {
            hour: "2-digit",
            minute: "2-digit",
            hourCycle: "h23"
        }).format(now);

        const weekday = new Intl.DateTimeFormat("pt-BR", { weekday: "long" }).format(now);
        dayOfWeekEl.textContent = weekday.charAt(0).toUpperCase() + weekday.slice(1);

        fullDateEl.textContent = new Intl.DateTimeFormat("pt-BR", {
            day: "numeric",
            month: "long",
            year: "numeric"
        }).format(now);
    };

    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return { updateClock, timer };
};

// --- core/src/components/carousel.js ---
// =============================================================
// Componente de Carrossel de Notícias
// =============================================================


const adjustNewsLines = (newsTitle, newsSubtitle, mainContainer) => {
    if (!newsTitle || !newsSubtitle) return;

    // Se estiver em modo de chamada ativo, o subtítulo já fica oculto
    if (mainContainer && mainContainer.classList.contains("is-calling")) return;

    const subtitleText = (newsSubtitle.textContent || "").trim();

    // 1. Remove temporariamente o clamp do título para medir a altura natural real
    newsTitle.style.webkitLineClamp = "unset";
    newsTitle.style.display = "block";
    newsTitle.style.overflow = "visible";

    // 2. Obtém a altura da linha (line-height) renderizada
    const titleComputed = window.getComputedStyle(newsTitle);
    let titleLineHeight = parseFloat(titleComputed.lineHeight);
    if (!titleLineHeight || isNaN(titleLineHeight)) {
        titleLineHeight = parseFloat(titleComputed.fontSize) * 1.2;
    }

    const titleHeight = newsTitle.offsetHeight || newsTitle.getBoundingClientRect().height;
    const titleLines = Math.max(1, Math.round(titleHeight / titleLineHeight));

    // 3. Cálculo para que Título + Descrição somem no máximo 5 linhas:
    let titleClamp;
    let descClamp;

    if (!subtitleText) {
        titleClamp = Math.min(titleLines, 5);
        descClamp = 0;
    } else {
        // Título usa até 4 linhas; descrição recebe o restante para totalizar no máximo 5 linhas
        titleClamp = Math.min(titleLines, 4);
        descClamp = Math.max(1, 5 - titleClamp);
    }

    // 4. Aplica clamp e reticências (ellipsis) no título
    newsTitle.style.display = "-webkit-box";
    newsTitle.style.webkitBoxOrient = "vertical";
    newsTitle.style.webkitLineClamp = String(titleClamp);
    newsTitle.style.overflow = "hidden";
    newsTitle.style.textOverflow = "ellipsis";

    // 5. Aplica clamp e reticências (ellipsis) na descrição
    if (descClamp > 0 && subtitleText) {
        newsSubtitle.style.display = "-webkit-box";
        newsSubtitle.style.webkitBoxOrient = "vertical";
        newsSubtitle.style.webkitLineClamp = String(descClamp);
        newsSubtitle.style.overflow = "hidden";
        newsSubtitle.style.textOverflow = "ellipsis";
    } else {
        newsSubtitle.style.display = "none";
    }
};

const initCarousel = (elements, initialSlides = []) => {
    const { newsImage, newsTitle, newsSubtitle, progressIndicator, dotsContainer, mainContainer } = elements;

    let slides = [...initialSlides];
    let currentSlide = 0;
    let slideTimer = null;

    const showSlide = (index) => {
        if (!slides || slides.length === 0) return;
        currentSlide = (index + slides.length) % slides.length;
        const slide = slides[currentSlide];

        if (newsImage) {
            newsImage.src = slide.image;
            newsImage.alt = slide.alt || slide.title || "Notícia da Prefeitura";
        }
        if (newsTitle) newsTitle.textContent = slide.title;
        if (newsSubtitle) newsSubtitle.textContent = slide.subtitle;

        adjustNewsLines(newsTitle, newsSubtitle, mainContainer);

        if (progressIndicator) {
            progressIndicator.style.width = `${100 / slides.length}%`;
            progressIndicator.style.left = `${(currentSlide * 100) / slides.length}%`;
        }

        if (dotsContainer) {
            const buttons = dotsContainer.querySelectorAll(".dot");
            buttons.forEach((btn, idx) => {
                const isActive = idx === currentSlide;
                btn.classList.toggle("active", isActive);
                btn.setAttribute("aria-pressed", String(isActive));
            });
        }
    };

    const renderDots = () => {
        if (!dotsContainer) return;
        dotsContainer.innerHTML = "";
        slides.forEach((_, idx) => {
            const btn = document.createElement("button");
            btn.className = `dot${idx === currentSlide ? " active" : ""}`;
            btn.type = "button";
            btn.setAttribute("aria-label", `Mostrar notícia ${idx + 1}`);
            btn.setAttribute("aria-pressed", String(idx === currentSlide));
            btn.addEventListener("click", () => {
                showSlide(idx);
                restartSlideTimer();
            });
            dotsContainer.appendChild(btn);
        });
    };

    const restartSlideTimer = () => {
        window.clearInterval(slideTimer);
        slideTimer = window.setInterval(() => {
            showSlide(currentSlide + 1);
        }, SLIDE_ROTATION_INTERVAL);
    };

    const setSlides = (newSlides) => {
        if (!Array.isArray(newSlides) || newSlides.length === 0) return;
        slides = newSlides;
        renderDots();
        showSlide(0);
        restartSlideTimer();
    };

    renderDots();
    showSlide(0);
    restartSlideTimer();

    window.addEventListener("resize", () => {
        adjustNewsLines(newsTitle, newsSubtitle, mainContainer);
    });

    return {
        showSlide,
        renderDots,
        restartSlideTimer,
        setSlides,
        adjustLines: () => adjustNewsLines(newsTitle, newsSubtitle, mainContainer),
        getSlides: () => slides
    };
};

// --- core/src/components/calls.js ---
// =============================================================
// Componente de Chamadas - Apresentação e Histórico (Genérico)
// =============================================================


const initCalls = (elements, options = {}) => {
    const {
        mainContainer,
        callPresentation,
        callingName,
        callingTicket,
        callingLocation,
        callsList
    } = elements;

    const {
        presentationDuration = CALL_PRESENTATION_DURATION,
        maxHistory = MAX_CALL_HISTORY,
        onCallEnd,
        onCallAnnounced
    } = options;

    let callTimeout = null;

    const updateCallAges = () => {
        if (!callsList) return;
        callsList.querySelectorAll("[data-called-at]").forEach((item) => {
            const calledAt = Number(item.dataset.calledAt);
            const location = item.dataset.location;
            const timeStr = item.dataset.timeStr;
            const locEl = item.querySelector(".call-location");
            if (locEl) {
                const ageLabel = formatCallAge(calledAt, timeStr);
                locEl.textContent = ageLabel ? `${location} • ${ageLabel}` : location;
            }
        });
    };

    const announceCall = (call) => {
        if (!call || typeof call !== "object") return;
        const name = (call.name || "").trim();
        const rawLoc = (call.location || "").trim();
        const rawTicket = (call.ticket || "").trim();

        if (!isValidPatientName(name)) {
            console.log(`[Painel Core] Chamada ignorada (placeholder/inválido): "${name}"`);
            return;
        }

        const parsed = parseDestination(rawLoc);
        const location = isValidLocation(parsed.location) ? parsed.location : (isValidLocation(rawLoc) ? rawLoc : "ATENDIMENTO");
        const cleanTicket = isValidTicket(rawTicket) ? rawTicket.replace(/^senha\s*:?\s*/i, "").trim() : "";

        console.log(`[Painel Core] Chamando: ${name} -> ${location} ${cleanTicket ? `(${cleanTicket})` : ""}`);

        if (callingName) callingName.textContent = name;
        if (callingLocation) callingLocation.textContent = location;
        if (callingTicket) {
            callingTicket.textContent = cleanTicket ? `Senha ${cleanTicket}` : "";
            callingTicket.hidden = !cleanTicket;
        }

        if (callPresentation) {
            callPresentation.setAttribute(
                "aria-label",
                `Chamando agora: ${name}. Dirija-se a ${location}.`
            );
        }

        if (mainContainer) {
            mainContainer.classList.add("is-calling");
        }

        if (callsList) {
            callsList.querySelectorAll(".current-call").forEach((el) => el.classList.remove("current-call"));
            callsList.querySelectorAll(".call-item.active").forEach((el) => el.classList.remove("active"));

            const historyItem = createHistoryItem(
                name,
                location,
                call.timestamp || Date.now(),
                call.timeStr || parsed.timeStr || "",
                true
            );
            historyItem.classList.add("current-call");
            callsList.prepend(historyItem);

            while (callsList.children.length > maxHistory) {
                callsList.lastElementChild.remove();
            }
        }

        if (typeof onCallAnnounced === "function") {
            try {
                onCallAnnounced({ name, location, ticket: cleanTicket, timestamp: call.timestamp || Date.now() });
            } catch (err) {
                console.error("[Painel Core] Erro no callback onCallAnnounced:", err);
            }
        }

        window.clearTimeout(callTimeout);
        callTimeout = window.setTimeout(() => {
            if (mainContainer) mainContainer.classList.remove("is-calling");
            if (callsList) {
                const cur = callsList.querySelector(".current-call");
                if (cur) cur.classList.remove("current-call");
            }
            if (typeof onCallEnd === "function") {
                onCallEnd();
            }
        }, presentationDuration);
    };

    const setInitialCalls = (callsArray) => {
        if (!callsList || !Array.isArray(callsArray) || callsArray.length === 0) return;

        callsList.innerHTML = "";
        callsArray.forEach((c, idx) => {
            if (!c || !isValidPatientName(c.name)) return;
            const parsed = parseDestination(c.location || "");
            const location = isValidLocation(parsed.location) ? parsed.location : (isValidLocation(c.location) ? c.location : "ATENDIMENTO");
            const calledAt = c.calledAt !== undefined ? c.calledAt : (c.timestamp !== undefined ? c.timestamp : null);
            const timeStr = c.timeStr || parsed.timeStr || "";

            const item = createHistoryItem(c.name, location, calledAt, timeStr, idx === 0);
            callsList.appendChild(item);
        });
    };

    const ageTimer = window.setInterval(updateCallAges, CALL_AGE_UPDATE_INTERVAL);

    // Expõe announceCall globalmente para integrações externas
    window.announceCall = announceCall;
    window.addEventListener("patient-called", (event) => {
        if (event.detail) announceCall(event.detail);
    });

    const destroy = () => {
        window.clearInterval(ageTimer);
        window.clearTimeout(callTimeout);
    };

    return {
        announceCall,
        setInitialCalls,
        updateCallAges,
        destroy,
        timers: [ageTimer]
    };
};

// --- core/src/components/audio.js ---
// =============================================================
// Serviço de Áudio e Voz Sintética (TTS + Chime)
// =============================================================


const initAudioService = (options = {}) => {
    const {
        enabled = true,
        chimeUrl = DEFAULT_CHIME_URL,
        rate = DEFAULT_AUDIO_RATE,
        lang = DEFAULT_AUDIO_LANG,
        phraseTemplate = "{name}, comparecer a {location}"
    } = options;

    if (!enabled) {
        return {
            playCallAudio: () => {},
            speak: () => {},
            stop: () => {},
            isEnabled: () => false
        };
    }

    let activeChime = null;

    const speak = (text) => {
        if (!("speechSynthesis" in window)) {
            console.warn("[Painel Audio] SpeechSynthesis não suportado neste navegador.");
            return;
        }

        try {
            window.speechSynthesis.cancel(); // Cancela chamadas pendentes anteriores
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = lang;
            utterance.rate = rate;
            window.speechSynthesis.speak(utterance);
        } catch (err) {
            console.error("[Painel Audio] Erro ao reproduzir fala:", err);
        }
    };

    const stop = () => {
        if (activeChime) {
            try {
                activeChime.onended = null;
                activeChime.onerror = null;
                activeChime.pause();
                activeChime.currentTime = 0;
            } catch (_) {}
            activeChime = null;
        }
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }
    };

    const playCallAudio = (name, location) => {
        if (!enabled || !name) return;

        const cleanLoc = location || "Atendimento";
        const textToSpeak = phraseTemplate
            .replace("{name}", name)
            .replace("{location}", cleanLoc);

        stop();

        if (!chimeUrl) {
            speak(textToSpeak);
            return;
        }

        let spoken = false;
        const speakOnce = () => {
            if (spoken) return;
            spoken = true;
            speak(textToSpeak);
        };

        try {
            const chime = new Audio(chimeUrl);
            activeChime = chime;

            chime.onended = () => {
                if (activeChime === chime) activeChime = null;
                speakOnce();
            };

            chime.onerror = () => {
                if (activeChime === chime) activeChime = null;
                console.warn("[Painel Audio] Erro ao carregar arquivo de alerta sonoro. Falando diretamente...");
                speakOnce();
            };

            chime.play().catch((err) => {
                if (activeChime === chime) activeChime = null;
                console.warn("[Painel Audio] Alerta sonoro bloqueado ou offline. Falando diretamente...", err);
                speakOnce();
            });
        } catch (e) {
            speakOnce();
        }
    };

    return {
        playCallAudio,
        speak,
        stop,
        isEnabled: () => true
    };
};

// --- core/src/core/panelEngine.js ---
// =============================================================
// Núcleo do Painel Institucional - Orquestrador Genérico
// =============================================================



class PanelEngine {
    constructor() {
        this.initialized = false;
        this.rootElement = null;
        this.config = {};
        this.calls = null;
        this.carousel = null;
        this.audio = null;
        this.elements = {};
    }

    async init(config = {}) {
        if (this.initialized) return this;
        this.initialized = true;

        this.config = {
            logoPrefeitura: config.logoPrefeitura || LOGO_PREFEITURA,
            logoPrefeituraFallback: config.logoPrefeituraFallback || LOGO_PREFEITURA_FALLBACK,
            logoSistema: config.logoSistema || "",
            systemName: config.systemName || "Painel Institucional",
            cssUrl: config.cssUrl || CSS_URL,
            templateUrl: config.templateUrl || TEMPLATE_URL,
            rssUrl: config.rssUrl || RSS_URL,
            defaultUnitTitle: config.defaultUnitTitle || "UNIDADE DE ATENDIMENTO",
            callDuration: config.callDuration || CALL_PRESENTATION_DURATION,
            enableAudio: Boolean(config.enableAudio),
            audioWhenHidden: Boolean(config.audioWhenHidden),
            startVisible: config.startVisible !== false,
            audioChimeUrl: config.audioChimeUrl || DEFAULT_CHIME_URL,
            audioRate: config.audioRate || DEFAULT_AUDIO_RATE,
            audioLang: config.audioLang || DEFAULT_AUDIO_LANG,
            phraseTemplate: config.phraseTemplate || "{name}, comparecer a {location}",
            ...config
        };

        console.log(`[Painel Core] Inicializando interface para: ${this.config.systemName}...`);

        // 1. Injeta CSS institucional
        injectStyles(this.config.cssUrl);

        // 2. Monta a interface do Painel a partir do template desacoplado
        const rbsApp = await createPanelDOM({
            logoPrefeitura: this.config.logoPrefeitura,
            logoSistema: this.config.logoSistema,
            systemName: this.config.systemName,
            templateUrl: this.config.templateUrl
        });

        this.rootElement = rbsApp;
        this.syncMountContainer();

        // Garante visibilidade no Top Layer caso o sistema utilize Element.requestFullscreen()
        document.addEventListener("fullscreenchange", () => this.syncMountContainer());
        document.addEventListener("webkitfullscreenchange", () => this.syncMountContainer());

        // 3. Define visibilidade inicial
        if (this.config.startVisible) {
            document.body.classList.add("rbs-active");
        } else {
            document.body.classList.remove("rbs-active");
        }

        // 4. Mapeamento de Elementos da Interface
        this.elements = {
            clockEl: document.getElementById("rbs-clock"),
            dayOfWeekEl: document.getElementById("rbs-day-of-week"),
            fullDateEl: document.getElementById("rbs-full-date"),
            titleEl: document.getElementById("rbs-unit-title"),
            mainContainer: document.getElementById("rbs-main-container"),
            callPresentation: document.getElementById("rbs-call-presentation"),
            callingName: document.getElementById("rbs-calling-name"),
            callingTicket: document.getElementById("rbs-calling-ticket"),
            callingLocation: document.getElementById("rbs-calling-location"),
            callsList: document.getElementById("rbs-calls-list"),
            newsImage: document.getElementById("news-image"),
            newsTitle: document.getElementById("news-title"),
            newsSubtitle: document.getElementById("news-subtitle"),
            progressIndicator: document.getElementById("rbs-progress-indicator"),
            dotsContainer: document.getElementById("rbs-carousel-dots") || document.getElementById("carousel-dots"),
            logoPrefImg: document.getElementById("rbs-logo-pref")
        };

        // Fallback do Brasão
        if (this.elements.logoPrefImg) {
            this.elements.logoPrefImg.onerror = () => {
                this.elements.logoPrefImg.src = this.config.logoPrefeituraFallback;
            };
        }

        // Define o Título Padrão
        if (this.elements.titleEl) {
            this.elements.titleEl.textContent = this.config.defaultUnitTitle;
        }

        // 5. Inicializa o Relógio
        initClock(this.elements.clockEl, this.elements.dayOfWeekEl, this.elements.fullDateEl);

        // 6. Inicializa o Serviço de Áudio
        this.audio = initAudioService({
            enabled: this.config.enableAudio,
            chimeUrl: this.config.audioChimeUrl,
            rate: this.config.audioRate,
            lang: this.config.audioLang,
            phraseTemplate: this.config.phraseTemplate
        });

        // 7. Inicializa o Carrossel de Notícias
        this.carousel = initCarousel(
            {
                newsImage: this.elements.newsImage,
                newsTitle: this.elements.newsTitle,
                newsSubtitle: this.elements.newsSubtitle,
                progressIndicator: this.elements.progressIndicator,
                dotsContainer: this.elements.dotsContainer,
                mainContainer: this.elements.mainContainer
            },
            INITIAL_SLIDES
        );

        // 8. Inicializa Gerenciador de Chamadas
        this.calls = initCalls(
            {
                mainContainer: this.elements.mainContainer,
                callPresentation: this.elements.callPresentation,
                callingName: this.elements.callingName,
                callingTicket: this.elements.callingTicket,
                callingLocation: this.elements.callingLocation,
                callsList: this.elements.callsList
            },
            {
                presentationDuration: this.config.callDuration,
                onCallEnd: () => this.carousel && this.carousel.adjustLines(),
                onCallAnnounced: (call) => {
                    if (this.config.enableAudio && this.audio && (this.isVisible() || this.config.audioWhenHidden)) {
                        this.audio.playCallAudio(call.name, call.location);
                    }
                }
            }
        );

        // 9. Carga do Feed RSS
        const loadRss = async () => {
            const items = await fetchRssNews(this.config.rssUrl, FALLBACK_IMAGES);
            if (items && items.length > 0) {
                this.carousel.setSlides(items);
            }
        };

        loadRss();
        window.setInterval(loadRss, RSS_REFRESH_INTERVAL);

        // 10. Conecta o Adaptador Específico do Sistema
        if (this.config.adapter && typeof this.config.adapter.init === "function") {
            try {
                this.config.adapter.init(this);
            } catch (err) {
                console.error("[Painel Core] Erro ao inicializar adapter:", err);
            }
        }

        return this;
    }

    syncMountContainer() {
        if (!this.rootElement) return;
        const fsEl = document.fullscreenElement || document.webkitFullscreenElement || null;
        let targetContainer = document.body;

        // Se um elemento filho do body estiver em Fullscreen (Top Layer), monta o painel dentro dele
        if (fsEl && fsEl !== document.documentElement && fsEl !== document.body && fsEl !== this.rootElement) {
            targetContainer = fsEl;
        }

        if (targetContainer && this.rootElement.parentElement !== targetContainer) {
            targetContainer.appendChild(this.rootElement);
        }
    }

    show() {
        this.syncMountContainer();
        if (!document.body.classList.contains("rbs-active")) {
            document.body.classList.add("rbs-active");
            if (this.carousel && typeof this.carousel.adjustLines === "function") {
                window.requestAnimationFrame(() => this.carousel.adjustLines());
            }
        }
    }

    hide() {
        if (document.body.classList.contains("rbs-active")) {
            document.body.classList.remove("rbs-active");
        }
        this.syncMountContainer();
    }

    isVisible() {
        return document.body.classList.contains("rbs-active");
    }

    setUnitTitle(title) {
        if (this.elements.titleEl && title) {
            this.elements.titleEl.textContent = title.toUpperCase();
        }
    }

    announceCall(callData) {
        if (this.calls) {
            this.calls.announceCall(callData);
        }
    }

    setInitialCalls(callsArray) {
        if (this.calls) {
            this.calls.setInitialCalls(callsArray);
        }
    }

    playAudio(name, location) {
        if (this.audio) {
            this.audio.playCallAudio(name, location);
        }
    }
}

// Instância singleton padrão exportada
const panelEngine = new PanelEngine();

// --- src/adapters/idsAdapter.js ---
// =============================================================
// Adaptador do Sistema IDS Saúde (UniGUI / ExtJS)
// =============================================================


const RECENT_CALL_PAIRS = [
    { nameId: "O249_id", locId: "O251_id", minutesAgo: 2 },
    { nameId: "O265_id", locId: "O269_id", minutesAgo: 5 },
    { nameId: "O281_id", locId: "O285_id", minutesAgo: 8 }
];

const idsAdapter = {
    name: "IDS Saúde Adapter",

    initLoginCapture() {
        const recordUnit = (val) => {
            if (!val || typeof val !== "string") return;
            const clean = val.trim();
            if (clean && !clean.toLowerCase().includes("filtro")) {
                try {
                    sessionStorage.setItem("rbs_selected_unit", clean);
                    console.log(`[Painel IDS] Unidade capturada no login: "${clean}"`);
                } catch (e) {}
            }
        };

        // Escuta passiva de alteração no campo de pesquisa/unidade
        document.addEventListener("change", (e) => {
            if (e.target && e.target.id && e.target.id.includes("O3F") && e.target.value) {
                recordUnit(e.target.value);
            }
        }, true);

        // Escuta passiva de seleção no dropdown ExtJS
        document.addEventListener("click", (e) => {
            const item = e.target.closest && e.target.closest(".x-boundlist-item");
            if (item && item.textContent) {
                recordUnit(item.textContent);
            }
        }, true);
    },

    waitForPanel(onPanelReady) {
        let ready = false;
        const checkState = () => {
            if (ready) return;
            // Se #O95_id existir, o login já ocorreu e o painel principal foi montado pelo UniGUI
            if (document.getElementById("O95_id") !== null) {
                ready = true;
                if (safetyTimer) window.clearInterval(safetyTimer);
                onPanelReady();
            }
        };

        checkState();

        const targetNode = document.body || document.documentElement;
        if (targetNode) {
            const observer = new MutationObserver(() => checkState());
            observer.observe(targetNode, { childList: true, subtree: true });
        }

        const safetyTimer = window.setInterval(checkState, 500);
    },

    init(engine) {
        console.log("[Painel IDS] Inicializando observador e sincronizador de chamadas UniGUI...");

        // 1. Remove máscaras pendentes do UniGUI
        try {
            document.querySelectorAll(".x-mask, .x-mask-msg").forEach((mask) => {
                mask.style.display = "none";
            });
        } catch (e) {}

        // 2. Define o Título da Unidade
        const savedUnit = sessionStorage.getItem("rbs_selected_unit");
        const urlUnit = new URLSearchParams(window.location.search).get("unidade");
        const activeUnit = savedUnit || urlUnit;

        if (activeUnit) {
            const formatted = activeUnit.toUpperCase().split(" - ")[1] || activeUnit.toUpperCase();
            engine.setUnitTitle(formatted);
        } else {
            engine.setUnitTitle("UNIDADE BÁSICA DE SAÚDE");
        }

        // 3. Extrai chamadas iniciais do rodapé do IDS
        let lastCalledName = "";
        let lastCall1Text = "";

        const initialCallingEl = document.getElementById("O113_id");
        if (initialCallingEl) {
            lastCalledName = initialCallingEl.textContent.trim();
        }

        const initialCall1El = document.getElementById("O249_id");
        if (initialCall1El) {
            const initialCall1Name = initialCall1El.textContent.trim();
            if (isValidPatientName(initialCall1Name)) {
                lastCall1Text = initialCall1Name;
            }
        }

        const populateInitialCalls = () => {
            const calls = [];
            RECENT_CALL_PAIRS.forEach((pair) => {
                const nameEl = document.getElementById(pair.nameId);
                const locEl = document.getElementById(pair.locId);
                const name = nameEl ? nameEl.textContent.trim() : "";
                const rawLoc = locEl ? locEl.textContent.trim() : "";

                if (isValidPatientName(name)) {
                    const parsed = parseDestination(rawLoc);
                    const location = isValidLocation(parsed.location) ? parsed.location : "CONSULTÓRIO";
                    const calledAt = Date.now() - pair.minutesAgo * 60000;
                    calls.push({
                        name,
                        location,
                        calledAt,
                        timeStr: parsed.timeStr
                    });
                }
            });

            if (calls.length > 0) {
                engine.setInitialCalls(calls);
            }
        };

        populateInitialCalls();

        // 4. Sincronização e detecção contínua com o DOM do IDS UniGUI
        const syncWithIdsDom = () => {
            // A. Aba de chamada em destaque (#OF3_id)
            const callingTab = document.getElementById("OF3_id");
            const callingNameEl = document.getElementById("O113_id");
            const callingLocEl = document.getElementById("O137_id");
            const callingTicketEl = document.getElementById("O117_id");

            const isCallingTabVisible =
                callingTab &&
                !callingTab.classList.contains("x-hidden-offsets") &&
                callingTab.getAttribute("aria-hidden") !== "true" &&
                callingTab.style.display !== "none" &&
                callingTab.style.visibility !== "hidden";

            const currentName = callingNameEl ? callingNameEl.textContent.trim() : "";

            if (isValidPatientName(currentName)) {
                if ((isCallingTabVisible || currentName !== lastCalledName) && currentName !== lastCalledName) {
                    lastCalledName = currentName;
                    const rawLoc = callingLocEl ? callingLocEl.textContent.trim() : "";
                    const parsed = parseDestination(rawLoc);
                    const loc = isValidLocation(parsed.location) ? parsed.location : "CONSULTÓRIO";
                    const ticket = callingTicketEl ? callingTicketEl.textContent.trim() : "";
                    engine.announceCall({ name: currentName, location: loc, ticket });
                }
            } else if (currentName) {
                lastCalledName = currentName;
            }

            // B. Sincroniza lista de últimas chamadas do rodapé
            const call1NameEl = document.getElementById("O249_id");
            const call1Name = call1NameEl ? call1NameEl.textContent.trim() : "";

            if (isValidPatientName(call1Name) && call1Name !== lastCall1Text) {
                lastCall1Text = call1Name;
                populateInitialCalls();
            }
        };

        // Observa mutações no documento
        const panelObserver = new MutationObserver(() => syncWithIdsDom());
        panelObserver.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true,
            attributes: true,
            attributeFilter: ["class", "style", "aria-hidden", "aria-expanded"]
        });

        window.setInterval(syncWithIdsDom, 1000);
    }
};

// --- src/main.js ---
// =============================================================
// Main - Orquestrador Principal da Extensão (IDS Saúde)
// =============================================================


console.log("[Painel IDS Saúde] Módulos da extensão carregados com sucesso.");

// 1. Inicia a captura passiva da unidade selecionada na tela de login
idsAdapter.initLoginCapture();

// 2. Aguarda a montagem do painel após o login e inicializa o core
idsAdapter.waitForPanel(async () => {
    const logoSistema = typeof chrome !== "undefined" && chrome.runtime?.getURL
        ? chrome.runtime.getURL("assets/images/logo-ids.png")
        : "assets/images/logo-ids.png";

    await panelEngine.init({
        systemName: "IDS Saúde",
        logoSistema: logoSistema,
        defaultUnitTitle: "UNIDADE BÁSICA DE SAÚDE",
        enableAudio: false,
        adapter: idsAdapter
    });
});

})();

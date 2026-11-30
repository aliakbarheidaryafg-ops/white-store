/* =====================================
   01. API CONFIGURATION
===================================== */

const API_BASE_URL =
    "https://none-store-api.morteza-morteza-afg88.workers.dev";


/* =====================================
   02. TRANSLATIONS
===================================== */

const translations = {

    fa: {
        nav_home: "خانه",
        nav_apps: "اپلیکیشن‌ها",
        nav_categories: "دسته‌بندی‌ها",
        nav_about: "درباره ما",

        hero_badge: "دنیای دیجیتال، یک قدم نزدیک‌تر",
        hero_title: "اپلیکیشن‌های مورد علاقه‌ات",
        hero_highlight: "اینجا هستند.",
        hero_description: "مجموعه‌ای از اپلیکیشن‌ها، ابزارها و تجربه‌های دیجیتال؛ همه در یک مکان.",
        search_placeholder: "جستجوی اپلیکیشن...",
        hero_meta: "ساده، سریع و همیشه در دسترس",

        stat_apps: "اپلیکیشن",
        stat_languages: "زبان",
        stat_possibilities: "امکانات",

        category_eyebrow: "EXPLORE",
        categories_title: "دسته‌بندی‌ها",

        cat_all: "همه",
        cat_tools: "ابزارها",
        cat_games: "بازی‌ها",
        cat_social: "اجتماعی",
        cat_productivity: "بهره‌وری",

        apps_eyebrow: "COLLECTION",
        apps_title: "اپلیکیشن‌ها",

        empty_title: "چیزی پیدا نشد!",
        empty_description: "عبارت دیگری را جستجو کنید.",

        about_eyebrow: "ABOUT NONE",
        about_title: "فراتر از یک فروشگاه اپلیکیشن.",
        about_description: "None Store فضایی برای معرفی و انتشار اپلیکیشن‌ها و ابزارهای دیجیتال است.",

        footer_description: "دنیای اپلیکیشن‌ها در یک مکان.",
        footer_rights: "تمامی حقوق محفوظ است.",

        download: "دانلود",
        loading: "در حال دریافت اطلاعات...",
        error: "خطا در دریافت اطلاعات",
        no_apps: "هنوز اپلیکیشنی منتشر نشده است.",
        app_count: "اپلیکیشن"
    },

    en: {
        nav_home: "Home",
        nav_apps: "Applications",
        nav_categories: "Categories",
        nav_about: "About",

        hero_badge: "The digital world, one step closer",
        hero_title: "Your favorite applications",
        hero_highlight: "are here.",
        hero_description: "A collection of applications, tools and digital experiences, all in one place.",
        search_placeholder: "Search applications...",
        hero_meta: "Simple, fast and always accessible",

        stat_apps: "Applications",
        stat_languages: "Languages",
        stat_possibilities: "Possibilities",

        category_eyebrow: "EXPLORE",
        categories_title: "Categories",

        cat_all: "All",
        cat_tools: "Tools",
        cat_games: "Games",
        cat_social: "Social",
        cat_productivity: "Productivity",

        apps_eyebrow: "COLLECTION",
        apps_title: "Applications",

        empty_title: "Nothing found!",
        empty_description: "Try searching for something else.",

        about_eyebrow: "ABOUT NONE",
        about_title: "More than an app store.",
        about_description: "None Store is a platform for discovering and publishing applications and digital tools.",

        footer_description: "The world of applications in one place.",
        footer_rights: "All rights reserved.",

        download: "Download",
        loading: "Loading...",
        error: "Failed to load data",
        no_apps: "No applications published yet.",
        app_count: "Apps"
    },

    ar: {
        nav_home: "الرئيسية",
        nav_apps: "التطبيقات",
        nav_categories: "التصنيفات",
        nav_about: "معلومات عنا",

        hero_badge: "العالم الرقمي أقرب إليك",
        hero_title: "تطبيقاتك المفضلة",
        hero_highlight: "هنا.",
        hero_description: "مجموعة من التطبيقات والأدوات والتجارب الرقمية في مكان واحد.",
        search_placeholder: "ابحث عن التطبيقات...",
        hero_meta: "بسيط وسريع ومتاح دائماً",

        stat_apps: "التطبيقات",
        stat_languages: "اللغات",
        stat_possibilities: "الإمكانيات",

        category_eyebrow: "استكشف",
        categories_title: "التصنيفات",

        cat_all: "الكل",
        cat_tools: "الأدوات",
        cat_games: "الألعاب",
        cat_social: "اجتماعي",
        cat_productivity: "الإنتاجية",

        apps_eyebrow: "المجموعة",
        apps_title: "التطبيقات",

        empty_title: "لم يتم العثور على شيء!",
        empty_description: "حاول البحث عن شيء آخر.",

        about_eyebrow: "عن NONE",
        about_title: "أكثر من متجر تطبيقات.",
        about_description: "None Store منصة لاكتشاف ونشر التطبيقات والأدوات الرقمية.",

        footer_description: "عالم التطبيقات في مكان واحد.",
        footer_rights: "جميع الحقوق محفوظة.",

        download: "تحميل",
        loading: "جار التحميل...",
        error: "فشل تحميل البيانات",
        no_apps: "لا توجد تطبيقات منشورة حالياً.",
        app_count: "تطبيق"
    },

    de: {
        nav_home: "Startseite",
        nav_apps: "Apps",
        nav_categories: "Kategorien",
        nav_about: "Über uns",

        hero_badge: "Die digitale Welt, einen Schritt näher",
        hero_title: "Deine Lieblings-Apps",
        hero_highlight: "sind hier.",
        hero_description: "Eine Sammlung von Apps, Tools und digitalen Erlebnissen an einem Ort.",
        search_placeholder: "Apps suchen...",
        hero_meta: "Einfach, schnell und immer verfügbar",

        stat_apps: "Apps",
        stat_languages: "Sprachen",
        stat_possibilities: "Möglichkeiten",

        category_eyebrow: "ENTDECKEN",
        categories_title: "Kategorien",

        cat_all: "Alle",
        cat_tools: "Werkzeuge",
        cat_games: "Spiele",
        cat_social: "Soziales",
        cat_productivity: "Produktivität",

        apps_eyebrow: "SAMMLUNG",
        apps_title: "Apps",

        empty_title: "Nichts gefunden!",
        empty_description: "Versuche einen anderen Suchbegriff.",

        about_eyebrow: "ÜBER NONE",
        about_title: "Mehr als ein App-Store.",
        about_description: "None Store ist eine Plattform zum Entdecken und Veröffentlichen digitaler Apps und Tools.",

        footer_description: "Die Welt der Apps an einem Ort.",
        footer_rights: "Alle Rechte vorbehalten.",

        download: "Herunterladen",
        loading: "Wird geladen...",
        error: "Fehler beim Laden",
        no_apps: "Noch keine Apps veröffentlicht.",
        app_count: "Apps"
    }

};


/* =====================================
   03. APPLICATION STATE
===================================== */

let currentLanguage =
    localStorage.getItem("none_language") || "fa";

let currentTheme =
    localStorage.getItem("none_theme") || "light";

let currentCategory = "all";

let applications = [];

let isLoading = false;


/* =====================================
   04. ELEMENTS
===================================== */

const appGrid = document.getElementById("appGrid");

const appCount = document.getElementById("appCount");

const resultCount = document.getElementById("resultCount");

const emptyState = document.getElementById("emptyState");

const searchInput = document.getElementById("searchInput");

const themeBtn = document.getElementById("themeBtn");

const languageBtn = document.getElementById("languageBtn");

const languageMenu = document.getElementById("languageMenu");

const currentLanguageElement =
    document.getElementById("currentLanguage");

const menuBtn = document.getElementById("menuBtn");

const mobileMenu = document.getElementById("mobileMenu");


/* =====================================
   05. TRANSLATION FUNCTION
===================================== */

function translate(key) {

    return translations[currentLanguage]?.[key]
        || translations.en[key]
        || key;

}


function updateTranslations() {

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        element.textContent = translate(key);

    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {

        const key = element.dataset.i18nPlaceholder;

        element.placeholder = translate(key);

    });

    document.documentElement.lang = currentLanguage;

    document.documentElement.dir =
        currentLanguage === "en" || currentLanguage === "de"
            ? "ltr"
            : "rtl";

    currentLanguageElement.textContent =
        currentLanguage.toUpperCase();

    document.title = "None Store | App Store";

    renderApps();

}


/* =====================================
   06. LANGUAGE MENU
===================================== */

languageBtn.addEventListener("click", () => {

    languageMenu.classList.toggle("show");

});


document.querySelectorAll("[data-lang]").forEach(button => {

    button.addEventListener("click", () => {

        const language = button.dataset.lang;

        if (!translations[language]) return;

        currentLanguage = language;

        localStorage.setItem("none_language", language);

        languageMenu.classList.remove("show");

        updateTranslations();

    });

});


document.addEventListener("click", event => {

    if (!event.target.closest(".language-box")) {

        languageMenu.classList.remove("show");

    }

});


/* =====================================
   07. THEME
===================================== */

function applyTheme() {

    if (currentTheme === "dark") {

        document.documentElement.setAttribute(
            "data-theme",
            "dark"
        );

    } else {

        document.documentElement.removeAttribute(
            "data-theme"
        );

    }

}


themeBtn.addEventListener("click", () => {

    currentTheme =
        currentTheme === "light" ? "dark" : "light";

    localStorage.setItem("none_theme", currentTheme);

    applyTheme();

});


/* =====================================
   08. MOBILE MENU
===================================== */

menuBtn.addEventListener("click", () => {

    menuBtn.classList.toggle("active");

    mobileMenu.classList.toggle("show");

});


mobileMenu.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        menuBtn.classList.remove("active");

        mobileMenu.classList.remove("show");

    });

});


/* =====================================
   09. API REQUEST
===================================== */

async function apiRequest(endpoint) {

    try {

        const response = await fetch(
            API_BASE_URL + endpoint,
            {
                method: "GET",
                headers: {
                    "Accept": "application/json"
                }
            }
        );

        if (!response.ok) {

            throw new Error(
                "API Request Failed: " + response.status
            );

        }

        const result = await response.json();

        if (!result.success) {

            throw new Error(
                result.message || "API Error"
            );

        }

        return result.data ?? result;

    } catch (error) {

        console.error("API Error:", error);

        throw error;

    }

}


/* =====================================
   10. NORMALIZE APPLICATION DATA
===================================== */

function normalizeApplication(app) {

    return {

        id: app.id,

        name: app.name || app.title || "Unknown",

        slug: app.slug || "",

        description:
            app.description || "",

        category:
            String(
                app.category_slug ||
                app.category ||
                app.category_name ||
                ""
            ).toLowerCase(),

        version:
            app.version || app.latest_version || "1.0",

        size:
            app.size || "",

        icon:
            app.icon_url ||
            app.icon ||
            app.image ||
            "",

        download:
            app.download_url ||
            app.download_link ||
            app.download ||
            "#",

        color:
            app.color || "#635bff"

    };

}


/* =====================================
   11. LOAD APPLICATIONS
===================================== */

async function loadApplications() {

    if (isLoading) return;

    isLoading = true;

    appGrid.innerHTML = "";

    emptyState.classList.remove("show");

    appGrid.innerHTML = `
        <div style="
            grid-column:1/-1;
            text-align:center;
            padding:40px;
            color:var(--muted);
        ">
            ${translate("loading")}
        </div>
    `;

    try {

        const result = await apiRequest("/api/apps");

        if (!Array.isArray(result)) {

            throw new Error("Invalid applications data");

        }

        applications = result.map(normalizeApplication);

        appCount.textContent =
            String(applications.length).padStart(2, "0");

        renderApps();

    } catch (error) {

        console.error("Loading applications failed:", error);

        appGrid.innerHTML = "";

        emptyState.classList.add("show");

        emptyState.querySelector("h3").textContent =
            translate("error");

        emptyState.querySelector("p").textContent =
            error.message;

    } finally {

        isLoading = false;

    }

}


/* =====================================
   12. HTML ESCAPE
===================================== */

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, char => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[char];

    });

}


/* =====================================
   13. RENDER APPLICATIONS
===================================== */

function renderApps() {

    if (!appGrid) return;

    const searchTerm =
        searchInput.value.trim().toLowerCase();

    let filteredApps = applications.filter(app => {

        const matchesSearch = [

            app.name,
            app.description,
            app.category

        ].join(" ").toLowerCase().includes(searchTerm);

        const matchesCategory =
            currentCategory === "all" ||
            app.category === currentCategory;

        return matchesSearch && matchesCategory;

    });


    appGrid.innerHTML = "";

    resultCount.textContent =
        filteredApps.length + " " + translate("app_count");


    if (filteredApps.length === 0) {

        emptyState.classList.add("show");

        emptyState.querySelector("h3").textContent =
            translate("empty_title");

        emptyState.querySelector("p").textContent =
            applications.length === 0
                ? translate("no_apps")
                : translate("empty_description");

        return;

    }

    emptyState.classList.remove("show");


    filteredApps.forEach(app => {

        const card = document.createElement("article");

        card.className = "app-card";

        const iconHTML = app.icon
            ? `
                <img
                    src="${escapeHTML(app.icon)}"
                    alt="${escapeHTML(app.name)}"
                    class="app-icon"
                    style="object-fit:cover"
                    onerror="this.style.display='none'"
                >
              `
            : `
                <div
                    class="app-icon"
                    style="background:${escapeHTML(app.color)}"
                >
                    ${escapeHTML(app.name.charAt(0).toUpperCase())}
                </div>
              `;


        card.innerHTML = `

            <div class="app-top">

                ${iconHTML}

                <div class="app-info">

                    <h3>${escapeHTML(app.name)}</h3>

                    <span>
                        ${escapeHTML(app.category)}
                    </span>

                </div>

            </div>

            <p class="app-description">
                ${escapeHTML(app.description)}
            </p>

            <div class="app-footer">

                <div class="app-meta">

                    <span>
                        ${escapeHTML(app.version)}
                    </span>

                    <span>
                        ${escapeHTML(app.size)}
                    </span>

                </div>

                <a
                    class="download-btn"
                    href="${escapeHTML(app.download)}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    ${translate("download")}
                </a>

            </div>

        `;

        appGrid.appendChild(card);

    });

}


/* =====================================
   14. SEARCH
===================================== */

searchInput.addEventListener("input", () => {

    renderApps();

});


/* =====================================
   15. CATEGORY FILTER
===================================== */

document.querySelectorAll(".category-card").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".category-card").forEach(item => {

            item.classList.remove("active");

        });

        button.classList.add("active");

        currentCategory = button.dataset.category;

        renderApps();

    });

});


/* =====================================
   16. INITIALIZATION
===================================== */

function initializeApp() {

    applyTheme();

    updateTranslations();

    loadApplications();

}


initializeApp();

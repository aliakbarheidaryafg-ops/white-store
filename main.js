/* =========================
   CONFIGURATION
========================= */

const API_BASE_URL =
    "https://none-store-api.morteza-morteza-afg88.workers.dev";


/* =========================
   TRANSLATIONS
========================= */

const translations = {

    fa: {

        nav_home: "خانه",
        nav_apps: "اپلیکیشن‌ها",
        nav_categories: "دسته‌بندی‌ها",
        nav_about: "درباره ما",

        hero_badge: "دنیای دیجیتال در یک مکان",
        hero_title: "دنیای دیجیتال را کشف کن",
        hero_description: "مجموعه‌ای از اپلیکیشن‌ها، ابزارها و خدمات دیجیتال در یک فضای ساده و کاربردی.",
        hero_button: "مشاهده اپلیکیشن‌ها",
        hero_categories: "دسته‌بندی‌ها",

        search_title: "دنبال چی می‌گردی؟",
        search_placeholder: "جست‌وجوی اپلیکیشن...",

        categories_title: "دسته‌بندی‌ها",
        categories_description: "محتوا را بر اساس دسته‌بندی پیدا کنید.",

        popular_apps: "اپلیکیشن‌ها",
        apps_title: "اپلیکیشن‌ها",
        apps_description: "اپلیکیشن‌های موردنیاز خود را پیدا کنید.",

        view_all: "مشاهده همه",

        about_description: "None Store یک پلتفرم برای معرفی اپلیکیشن‌ها، ابزارهای دیجیتال، فایل‌ها و خدمات آنلاین است.",

        about_feature1: "دسترسی آسان",
        about_feature2: "طراحی ساده",
        about_feature3: "دنیای دیجیتال",

        footer_text: "دنیای دیجیتال در یک مکان.",

        no_results: "موردی پیدا نشد.",

        download: "دانلود",

        categories: [
            "همه",
            "بازی‌ها",
            "ابزارها",
            "شبکه اجتماعی",
            "آموزشی",
            "سرگرمی"
        ]

    },

    en: {

        nav_home: "Home",
        nav_apps: "Applications",
        nav_categories: "Categories",
        nav_about: "About",

        hero_badge: "Digital World In One Place",
        hero_title: "Discover The Digital World",
        hero_description: "A collection of applications, digital tools and online services in one simple place.",
        hero_button: "Explore Applications",
        hero_categories: "Categories",

        search_title: "What Are You Looking For?",
        search_placeholder: "Search applications...",

        categories_title: "Categories",
        categories_description: "Explore content by category.",

        popular_apps: "Applications",
        apps_title: "Applications",
        apps_description: "Find the applications you need.",

        view_all: "View All",

        about_description: "None Store is a platform for discovering applications, digital tools, files and online services.",

        about_feature1: "Easy Access",
        about_feature2: "Simple Design",
        about_feature3: "Digital World",

        footer_text: "Digital World In One Place.",

        no_results: "No results found.",

        download: "Download",

        categories: [
            "All",
            "Games",
            "Tools",
            "Social",
            "Education",
            "Entertainment"
        ]

    },

    ar: {

        nav_home: "الرئيسية",
        nav_apps: "التطبيقات",
        nav_categories: "التصنيفات",
        nav_about: "من نحن",

        hero_badge: "العالم الرقمي في مكان واحد",
        hero_title: "اكتشف العالم الرقمي",
        hero_description: "مجموعة من التطبيقات والأدوات والخدمات الرقمية في مكان واحد.",
        hero_button: "استكشف التطبيقات",
        hero_categories: "التصنيفات",

        search_title: "عن ماذا تبحث؟",
        search_placeholder: "ابحث عن التطبيقات...",

        categories_title: "التصنيفات",
        categories_description: "اكتشف المحتوى حسب التصنيف.",

        popular_apps: "التطبيقات",
        apps_title: "التطبيقات",
        apps_description: "اعثر على التطبيقات التي تحتاجها.",

        view_all: "عرض الكل",

        about_description: "None Store منصة لاكتشاف التطبيقات والأدوات الرقمية والملفات والخدمات عبر الإنترنت.",

        about_feature1: "سهولة الوصول",
        about_feature2: "تصميم بسيط",
        about_feature3: "العالم الرقمي",

        footer_text: "العالم الرقمي في مكان واحد.",

        no_results: "لم يتم العثور على نتائج.",

        download: "تحميل",

        categories: [
            "الكل",
            "الألعاب",
            "الأدوات",
            "التواصل",
            "التعليم",
            "الترفيه"
        ]

    },

    de: {

        nav_home: "Startseite",
        nav_apps: "Anwendungen",
        nav_categories: "Kategorien",
        nav_about: "Über uns",

        hero_badge: "Die digitale Welt an einem Ort",
        hero_title: "Entdecke die digitale Welt",
        hero_description: "Eine Sammlung von Apps, digitalen Tools und Online-Diensten.",
        hero_button: "Apps entdecken",
        hero_categories: "Kategorien",

        search_title: "Wonach suchst du?",
        search_placeholder: "Apps suchen...",

        categories_title: "Kategorien",
        categories_description: "Entdecke Inhalte nach Kategorien.",

        popular_apps: "Anwendungen",
        apps_title: "Anwendungen",
        apps_description: "Finde die Apps, die du brauchst.",

        view_all: "Alle anzeigen",

        about_description: "None Store ist eine Plattform zum Entdecken von Apps, digitalen Tools, Dateien und Online-Diensten.",

        about_feature1: "Einfacher Zugang",
        about_feature2: "Einfaches Design",
        about_feature3: "Digitale Welt",

        footer_text: "Die digitale Welt an einem Ort.",

        no_results: "Keine Ergebnisse gefunden.",

        download: "Herunterladen",

        categories: [
            "Alle",
            "Spiele",
            "Werkzeuge",
            "Soziales",
            "Bildung",
            "Unterhaltung"
        ]

    }

};


/* =========================
   CATEGORY DATA
========================= */

const categoryData = [

    { id: "games", icon: "🎮" },

    { id: "tools", icon: "🛠️" },

    { id: "social", icon: "💬" },

    { id: "education", icon: "📚" },

    { id: "entertainment", icon: "🎬" }

];


/* =========================
   APP DATA
========================= */

let applications = [

    {
        id: 1,
        name: "None App",
        category: "tools",
        icon: "N",
        description: "Digital application.",
        download_url: "#"
    },

    {
        id: 2,
        name: "Example Game",
        category: "games",
        icon: "🎮",
        description: "An example game.",
        download_url: "#"
    },

    {
        id: 3,
        name: "Social App",
        category: "social",
        icon: "💬",
        description: "Social communication.",
        download_url: "#"
    }

];


/* =========================
   STATE
========================= */

let currentLanguage = "fa";

let currentPage = "home";

let currentCategory = "all";


/* =========================
   ELEMENTS
========================= */

const $ = id => document.getElementById(id);


/* =========================
   LANGUAGE
========================= */

function setLanguage(lang) {

    if (!translations[lang]) return;

    currentLanguage = lang;

    const rtl = ["fa", "ar"].includes(lang);

    document.documentElement.lang = lang;

    document.documentElement.dir = rtl ? "rtl" : "ltr";

    $("langBtn").textContent = lang.toUpperCase();

    document.querySelectorAll("[data-i18n]").forEach(el => {

        const key = el.dataset.i18n;

        if (translations[lang][key]) {

            el.textContent = translations[lang][key];

        }

    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {

        const key = el.dataset.i18nPlaceholder;

        if (translations[lang][key]) {

            el.placeholder = translations[lang][key];

        }

    });

    renderCategories();

    renderApps();

    localStorage.setItem("none_language", lang);

}


/* =========================
   LANGUAGE SWITCH
========================= */

$("langBtn").addEventListener("click", () => {

    const languages = ["fa", "en", "ar", "de"];

    let index = languages.indexOf(currentLanguage);

    index = (index + 1) % languages.length;

    setLanguage(languages[index]);

});


/* =========================
   THEME
========================= */

function setTheme(theme) {

    document.body.classList.toggle(
        "light",
        theme === "light"
    );

    $("themeBtn").textContent =
        theme === "light" ? "☾" : "☀";

    localStorage.setItem("none_theme", theme);

}

$("themeBtn").addEventListener("click", () => {

    const light =
        document.body.classList.contains("light");

    setTheme(light ? "dark" : "light");

});


/* =========================
   MOBILE MENU
========================= */

$("menuBtn").addEventListener("click", () => {

    $("mobileMenu").classList.toggle("show");

});


/* =========================
   PAGE NAVIGATION
========================= */

function navigate(page) {

    const target = $(page);

    if (!target) return;

    document.querySelectorAll(".page-section").forEach(section => {

        section.classList.remove("active");

    });

    target.classList.add("active");

    currentPage = page;

    $("mobileMenu").classList.remove("show");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================
   NAVIGATION EVENTS
========================= */

document.addEventListener("click", e => {

    const button = e.target.closest("[data-page]");

    if (!button) return;

    navigate(button.dataset.page);

});


/* =========================
   CATEGORY RENDER
========================= */

function renderCategories() {

    const lang = translations[currentLanguage];

    const home = $("homeCategories");

    const page = $("categoriesGrid");

    home.innerHTML = "";

    page.innerHTML = "";

    categoryData.forEach((category, index) => {

        const name = lang.categories[index + 1];

        const html = `

            <div class="category-card"
                 data-category="${category.id}">

                <div class="category-icon">
                    ${category.icon}
                </div>

                <h3>${name}</h3>

            </div>

        `;

        home.insertAdjacentHTML("beforeend", html);

        page.insertAdjacentHTML("beforeend", html);

    });

}


/* =========================
   APP CARD
========================= */

function createAppCard(app) {

    const lang = translations[currentLanguage];

    const icon = app.image_url
        ? `<img src="${escapeHTML(app.image_url)}" alt="">`
        : escapeHTML(app.icon || "📱");

    return `

        <article class="app-card">

            <div class="app-top">

                <div class="app-icon">
                    ${icon}
                </div>

                <div class="app-info">

                    <h3>${escapeHTML(app.name)}</h3>

                    <span>${escapeHTML(app.category || "App")}</span>

                </div>

            </div>

            <p>
                ${escapeHTML(app.description || "")}
            </p>

            <button
                class="app-download"
                onclick="downloadApp('${encodeURIComponent(app.download_url || "#")}')">

                ${lang.download}

            </button>

        </article>

    `;

}


/* =========================
   HTML SECURITY
========================= */

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, char => {

        return {

            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"

        }[char];

    });

}


/* =========================
   APP RENDER
========================= */

function renderApps() {

    const home = $("homeApps");

    const page = $("appsGrid");

    home.innerHTML = "";

    page.innerHTML = "";

    let filtered = applications;

    if (currentCategory !== "all") {

        filtered = filtered.filter(app =>

            app.category === currentCategory

        );

    }

    filtered.forEach((app, index) => {

        const card = createAppCard(app);

        if (index < 6) {

            home.insertAdjacentHTML("beforeend", card);

        }

        page.insertAdjacentHTML("beforeend", card);

    });

    $("emptyApps").hidden = filtered.length !== 0;

}


/* =========================
   DOWNLOAD
========================= */

function downloadApp(url) {

    const decoded = decodeURIComponent(url);

    if (!decoded || decoded === "#") {

        alert("Download is not available.");

        return;

    }

    window.open(decoded, "_blank");

}


/* =========================
   CATEGORY CLICK
========================= */

document.addEventListener("click", e => {

    const card = e.target.closest("[data-category]");

    if (!card) return;

    currentCategory = card.dataset.category;

    navigate("apps");

    renderApps();

});


/* =========================
   SEARCH
========================= */

function searchApps(value) {

    const query = value.trim().toLowerCase();

    const filtered = applications.filter(app => {

        return (

            app.name.toLowerCase().includes(query) ||

            (app.description || "").toLowerCase().includes(query)

        );

    });

    $("appsGrid").innerHTML = "";

    filtered.forEach(app => {

        $("appsGrid").insertAdjacentHTML(
            "beforeend",
            createAppCard(app)
        );

    });

    $("emptyApps").hidden = filtered.length !== 0;

}


$("searchInput").addEventListener("input", e => {

    navigate("apps");

    $("appsSearch").value = e.target.value;

    searchApps(e.target.value);

});


$("appsSearch").addEventListener("input", e => {

    currentCategory = "all";

    searchApps(e.target.value);

});


/* =========================
   BACKEND API
========================= */

async function loadApplications() {

    try {

        const response = await fetch(
            `${API_BASE_URL}/api/apps`
        );

        if (!response.ok) {

            throw new Error("API Error");

        }

        const result = await response.json();

        applications = Array.isArray(result)
            ? result
            : result.data || [];

        renderApps();

    }

    catch (error) {

        console.warn(
            "Backend unavailable:",
            error
        );

        // Keep local demo data.

        renderApps();

    }

}


/* =========================
   INITIALIZATION
========================= */

function initialize() {

    const savedLanguage =
        localStorage.getItem("none_language") || "fa";

    const savedTheme =
        localStorage.getItem("none_theme") || "dark";

    setTheme(savedTheme);

    setLanguage(savedLanguage);

    renderCategories();

    renderApps();

    loadApplications();

}

initialize();

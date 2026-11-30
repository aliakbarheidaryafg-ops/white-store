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
        nav_home:"خانه",
        nav_apps:"اپلیکیشن‌ها",
        nav_categories:"دسته‌بندی‌ها",
        nav_about:"درباره ما",

        hero_badge:"دنیای دیجیتال، یک قدم نزدیک‌تر",
        hero_title:"اپلیکیشن‌های مورد علاقه‌ات",
        hero_highlight:"اینجا هستند.",
        hero_description:"مجموعه‌ای از اپلیکیشن‌ها، ابزارها و تجربه‌های دیجیتال؛ همه در یک مکان.",
        search_placeholder:"جستجوی اپلیکیشن...",
        hero_meta:"ساده، سریع و همیشه در دسترس",

        stat_apps:"اپلیکیشن",
        stat_languages:"زبان",
        stat_possibilities:"امکانات",

        categories_title:"دسته‌بندی‌ها",
        cat_all:"همه",
        cat_tools:"ابزارها",
        cat_games:"بازی‌ها",
        cat_social:"اجتماعی",
        cat_productivity:"بهره‌وری",

        apps_title:"اپلیکیشن‌ها",

        empty_title:"چیزی پیدا نشد!",
        empty_description:"عبارت دیگری را جستجو کنید.",

        about_title:"فراتر از یک فروشگاه اپلیکیشن.",
        about_description:"None Store فضایی برای معرفی و انتشار اپلیکیشن‌ها و ابزارهای دیجیتال است.",

        footer_description:"دنیای اپلیکیشن‌ها در یک مکان.",
        footer_rights:"تمامی حقوق محفوظ است.",

        connecting:"در حال اتصال...",
        online:"اتصال برقرار است",
        offline:"اتصال به سرور برقرار نشد",

        loading:"در حال دریافت اپلیکیشن‌ها...",
        load_error:"دریافت اطلاعات ناموفق بود.",
        retry:"تلاش دوباره",

        sort_newest:"جدیدترین",
        sort_name:"نام",
        sort_featured:"ویژه‌ها",

        refresh:"به‌روزرسانی",
        details:"جزئیات",
        download:"دانلود",

        featured:"ویژه",
        no_description:"برای این اپلیکیشن توضیحی ثبت نشده است.",

        category:"دسته‌بندی",
        version:"نسخه",
        size:"حجم",
        android:"اندروید",

        versions:"نسخه‌های منتشرشده",
        latest:"آخرین نسخه",
        no_versions:"هنوز نسخه‌ای برای این اپلیکیشن ثبت نشده است.",

        not_found:"اطلاعات این اپلیکیشن پیدا نشد.",
        download_unavailable:"لینک دانلود هنوز ثبت نشده است.",
        apps_count:"اپلیکیشن"
    },

    en: {
        nav_home:"Home",
        nav_apps:"Applications",
        nav_categories:"Categories",
        nav_about:"About",

        hero_badge:"The digital world, one step closer",
        hero_title:"Your favorite applications",
        hero_highlight:"are right here.",
        hero_description:"A collection of applications, tools and digital experiences — all in one place.",
        search_placeholder:"Search applications...",
        hero_meta:"Simple, fast and always accessible",

        stat_apps:"Applications",
        stat_languages:"Languages",
        stat_possibilities:"Possibilities",

        categories_title:"Categories",
        cat_all:"All",
        cat_tools:"Tools",
        cat_games:"Games",
        cat_social:"Social",
        cat_productivity:"Productivity",

        apps_title:"Applications",

        empty_title:"Nothing found!",
        empty_description:"Try another search term.",

        about_title:"More than an app store.",
        about_description:"None Store is a place to discover and publish applications and digital tools.",

        footer_description:"The world of apps in one place.",
        footer_rights:"All rights reserved.",

        connecting:"Connecting...",
        online:"Connected",
        offline:"Server connection failed",

        loading:"Loading applications...",
        load_error:"Could not load data.",
        retry:"Try again",

        sort_newest:"Newest",
        sort_name:"Name",
        sort_featured:"Featured",

        refresh:"Refresh",
        details:"Details",
        download:"Download",

        featured:"Featured",
        no_description:"No description available.",

        category:"Category",
        version:"Version",
        size:"Size",
        android:"Android",

        versions:"Available versions",
        latest:"Latest",
        no_versions:"No versions published yet.",

        not_found:"Application not found.",
        download_unavailable:"Download link is not available yet.",
        apps_count:"Apps"
    },

    ar: {
        nav_home:"الرئيسية",
        nav_apps:"التطبيقات",
        nav_categories:"الفئات",
        nav_about:"من نحن",

        hero_badge:"العالم الرقمي أقرب بخطوة",
        hero_title:"تطبيقاتك المفضلة",
        hero_highlight:"هنا.",
        hero_description:"مجموعة من التطبيقات والأدوات والتجارب الرقمية في مكان واحد.",
        search_placeholder:"ابحث عن التطبيقات...",
        hero_meta:"بسيط وسريع ومتاح دائمًا",

        stat_apps:"تطبيقات",
        stat_languages:"لغات",
        stat_possibilities:"إمكانيات",

        categories_title:"الفئات",
        cat_all:"الكل",
        cat_tools:"أدوات",
        cat_games:"ألعاب",
        cat_social:"اجتماعي",
        cat_productivity:"إنتاجية",

        apps_title:"التطبيقات",

        empty_title:"لم يتم العثور على شيء!",
        empty_description:"جرّب كلمة بحث أخرى.",

        about_title:"أكثر من متجر تطبيقات.",
        about_description:"None Store مساحة لاكتشاف ونشر التطبيقات والأدوات الرقمية.",

        footer_description:"عالم التطبيقات في مكان واحد.",
        footer_rights:"جميع الحقوق محفوظة.",

        connecting:"جارٍ الاتصال...",
        online:"متصل",
        offline:"تعذر الاتصال بالخادم",

        loading:"جارٍ تحميل التطبيقات...",
        load_error:"تعذر تحميل البيانات.",
        retry:"حاول مجددًا",

        sort_newest:"الأحدث",
        sort_name:"الاسم",
        sort_featured:"المميزة",

        refresh:"تحديث",
        details:"التفاصيل",
        download:"تنزيل",

        featured:"مميز",
        no_description:"لا يوجد وصف لهذا التطبيق.",

        category:"الفئة",
        version:"الإصدار",
        size:"الحجم",
        android:"أندرويد",

        versions:"الإصدارات المتاحة",
        latest:"الأحدث",
        no_versions:"لا توجد إصدارات منشورة بعد.",

        not_found:"لم يتم العثور على التطبيق.",
        download_unavailable:"رابط التنزيل غير متاح بعد.",
        apps_count:"تطبيق"
    },

    de: {
        nav_home:"Startseite",
        nav_apps:"Apps",
        nav_categories:"Kategorien",
        nav_about:"Über uns",

        hero_badge:"Die digitale Welt, einen Schritt näher",
        hero_title:"Deine Lieblings-Apps",
        hero_highlight:"sind hier.",
        hero_description:"Eine Sammlung von Apps, Tools und digitalen Erlebnissen an einem Ort.",
        search_placeholder:"Apps suchen...",
        hero_meta:"Einfach, schnell und immer verfügbar",

        stat_apps:"Apps",
        stat_languages:"Sprachen",
        stat_possibilities:"Möglichkeiten",

        categories_title:"Kategorien",
        cat_all:"Alle",
        cat_tools:"Werkzeuge",
        cat_games:"Spiele",
        cat_social:"Soziales",
        cat_productivity:"Produktivität",

        apps_title:"Apps",

        empty_title:"Nichts gefunden!",
        empty_description:"Versuche einen anderen Suchbegriff.",

        about_title:"Mehr als ein App-Store.",
        about_description:"None Store ist ein Ort zum Entdecken und Veröffentlichen digitaler Apps und Tools.",

        footer_description:"Die Welt der Apps an einem Ort.",
        footer_rights:"Alle Rechte vorbehalten.",

        connecting:"Verbindung wird hergestellt...",
        online:"Verbunden",
        offline:"Server nicht erreichbar",

        loading:"Apps werden geladen...",
        load_error:"Daten konnten nicht geladen werden.",
        retry:"Erneut versuchen",

        sort_newest:"Neueste",
        sort_name:"Name",
        sort_featured:"Empfohlen",

        refresh:"Aktualisieren",
        details:"Details",
        download:"Herunterladen",

        featured:"Empfohlen",
        no_description:"Keine Beschreibung verfügbar.",

        category:"Kategorie",
        version:"Version",
        size:"Größe",
        android:"Android",

        versions:"Verfügbare Versionen",
        latest:"Neueste",
        no_versions:"Noch keine Version veröffentlicht.",

        not_found:"App nicht gefunden.",
        download_unavailable:"Download-Link noch nicht verfügbar.",
        apps_count:"Apps"
    }

};


/* =========================
   STATE
========================= */

const state = {

    lang:localStorage.getItem("ns_lang") || "fa",

    theme:localStorage.getItem("ns_theme") || "light",

    apps:[],

    categories:[],

    category:"all",

    query:"",

    sort:"newest"

};


/* =========================
   HELPERS
========================= */

const $ = id => document.getElementById(id);

const t = key =>
    translations[state.lang]?.[key] ||
    translations.en[key] ||
    key;


function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, c => ({
        "&":"&amp;",
        "<":"&lt;",
        ">":"&gt;",
        '"':"&quot;",
        "'":"&#39;"
    })[c]);

}


function safeUrl(value) {

    try {

        const url = new URL(value,location.href);

        return ["https:","http:"].includes(url.protocol)
            ? url.href
            : "";

    } catch {

        return "";

    }

}


/* =========================
   LANGUAGE
========================= */

function applyLanguage(lang) {

    if(!translations[lang]) return;

    state.lang = lang;

    localStorage.setItem("ns_lang",lang);

    document.documentElement.lang = lang;

    document.documentElement.dir =
        ["fa","ar"].includes(lang) ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(el => {

        const key = el.dataset.i18n;

        if(translations[lang][key]) {
            el.textContent = translations[lang][key];
        }

    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {

        const key = el.dataset.i18nPlaceholder;

        if(translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }

    });

    $("currentLanguage").textContent = lang.toUpperCase();

    $("languageMenu").classList.remove("show");

    renderCategories();

    renderApps();

}


/* =========================
   THEME
========================= */

function applyTheme(theme) {

    state.theme = theme;

    document.documentElement.dataset.theme = theme;

    localStorage.setItem("ns_theme",theme);

    document.querySelector('meta[name="theme-color"]').content =
        theme === "dark" ? "#0c0e13" : "#f5f6f8";

}


/* =========================
   API STATUS
========================= */

function setApiStatus(status) {

    const el = $("apiStatus");

    el.className = "api-status " + status;

    el.querySelector("span").textContent =
        t(status === "online" ? "online" :
          status === "offline" ? "offline" : "connecting");

}


/* =========================
   API REQUEST
========================= */

async function api(path) {

    const response = await fetch(
        API_BASE_URL + path,
        {
            method:"GET",
            headers:{
                Accept:"application/json"
            },
            cache:"no-store"
        }
    );

    const payload = await response.json();

    if(!response.ok || payload.success === false) {

        throw new Error(
            payload.message || "API request failed"
        );

    }

    return payload;

}


/* =========================
   CATEGORY HELPERS
========================= */

function categorySlugFor(app) {

    const category = state.categories.find(
        c => String(c.id) === String(app.category_id)
    );

    return category?.slug || app.category_slug || "";

}


function categoryNameFor(app) {

    const category = state.categories.find(
        c => String(c.id) === String(app.category_id)
    );

    return app.category_name || category?.name || "";

}


/* =========================
   CATEGORY RENDER
========================= */

function renderCategories() {

    const grid = $("categoryGrid");

    const fixed = [

        {slug:"all",name:t("cat_all"),icon:"✦"},

        {slug:"tools",name:t("cat_tools"),icon:"⌘"},

        {slug:"games",name:t("cat_games"),icon:"◈"},

        {slug:"social",name:t("cat_social"),icon:"◎"},

        {slug:"productivity",name:t("cat_productivity"),icon:"▤"}

    ];

    const known = new Set(fixed.map(c => c.slug));

    const extra = state.categories

        .filter(c => c.slug && !known.has(c.slug))

        .map(c => ({
            slug:c.slug,
            name:c.name,
            icon:c.icon || "◇"
        }));

    grid.innerHTML = [...fixed,...extra].map(c => `

        <button
            class="category-card ${state.category === c.slug ? "active" : ""}"
            data-category="${escapeHTML(c.slug)}"
        >

            <span class="category-icon">
                ${escapeHTML(c.icon)}
            </span>

            <span>${escapeHTML(c.name)}</span>

        </button>

    `).join("");

}


/* =========================
   FILTER
========================= */

function filteredApps() {

    let list = [...state.apps];

    if(state.category !== "all") {

        list = list.filter(app =>

            categorySlugFor(app) === state.category ||

            String(app.category_id) === state.category

        );

    }

    if(state.query) {

        const query = state.query.toLowerCase();

        list = list.filter(app => {

            const values = [

                app.title,
                app.name,
                app.description,
                app.short_description,
                categoryNameFor(app),
                app.slug

            ];

            return values.some(value =>
                String(value || "").toLowerCase().includes(query)
            );

        });

    }

    if(state.sort === "name") {

        list.sort((a,b) =>
            String(a.title || a.name || "")
            .localeCompare(String(b.title || b.name || ""),state.lang)
        );

    }

    else if(state.sort === "featured") {

        list.sort((a,b) =>
            Number(b.featured) - Number(a.featured)
        );

    }

    else {

        list.sort((a,b) =>
            new Date(b.created_at || 0) -
            new Date(a.created_at || 0)
        );

    }

    return list;

}


/* =========================
   APP ICON
========================= */

function appIcon(app) {

    const url = safeUrl(app.icon_url || app.icon);

    if(url) {

        return `
            <img
                src="${escapeHTML(url)}"
                alt=""
                loading="lazy"
                onerror="this.remove()"
            >
        `;

    }

    return escapeHTML(
        (app.title || app.name || "N").trim().charAt(0).toUpperCase()
    );

}


/* =========================
   APP RENDER
========================= */

function renderApps() {

    const grid = $("appGrid");

    if(!grid) return;

    const list = filteredApps();

    $("appCount").textContent =
        String(state.apps.length).padStart(2,"0");

    $("resultCount").textContent =
        `${list.length} ${t("apps_count")}`;

    grid.innerHTML = list.map((app,index) => {

        const title = app.title || app.name || "Untitled";

        const description =
            app.short_description ||
            app.description ||
            t("no_description");

        const category = categoryNameFor(app);

        const featured = Number(app.featured) === 1;

        return `

            <article
                class="app-card"
                style="animation-delay:${Math.min(index*45,300)}ms"
            >

                <div class="app-top">

                    <div class="app-icon">
                        ${appIcon(app)}
                    </div>

                    <div class="app-info">

                        <h3>${escapeHTML(title)}</h3>

                        <span>${escapeHTML(category || "None Store")}</span>

                        ${featured ? `
                            <span class="featured-tag">
                                ${t("featured")}
                            </span>
                        ` : ""}

                    </div>

                </div>

                <p class="app-description">
                    ${escapeHTML(description)}
                </p>

                <div class="app-footer">

                    <div class="app-meta">
                        ${escapeHTML(app.slug || "")}
                    </div>

                    <div class="app-actions">

                        <button
                            class="details-btn"
                            data-details="${escapeHTML(app.slug)}"
                        >
                            ${t("details")}
                        </button>

                    </div>

                </div>

            </article>

        `;

    }).join("");

    $("emptyState").classList.toggle(
        "show",
        list.length === 0
    );

}


/* =========================
   LOAD DATA
========================= */

async function loadData() {

    $("loadingState").hidden = false;

    $("errorState").hidden = true;

    $("emptyState").classList.remove("show");

    $("appGrid").innerHTML = "";

    try {

        const [appsResult,catsResult] = await Promise.all([

            api("/api/apps"),

            api("/api/categories")

        ]);

        state.apps = Array.isArray(appsResult.data)
            ? appsResult.data : [];

        state.categories = Array.isArray(catsResult.data)
            ? catsResult.data : [];

        setApiStatus("online");

        renderCategories();

        renderApps();

    }

    catch(error) {

        console.error("None Store API:",error);

        state.apps = [];

        state.categories = [];

        setApiStatus("offline");

        $("errorState").hidden = false;

        renderCategories();

        renderApps();

    }

    finally {

        $("loadingState").hidden = true;

    }

}


/* =========================
   FORMAT SIZE
========================= */

function formatSize(bytes) {

    const number = Number(bytes);

    if(!Number.isFinite(number) || number <= 0) {
        return "—";
    }

    const units = ["B","KB","MB","GB"];

    const index = Math.min(
        Math.floor(Math.log(number)/Math.log(1024)),
        3
    );

    return (
        number / Math.pow(1024,index)
    ).toFixed(index === 0 ? 0 : 1) + " " + units[index];

}


/* =========================
   APP DETAILS
========================= */

async function showDetails(slug) {

    if(!slug) return;

    $("modalContent").innerHTML = `
        <div class="loading-state">
            <span class="loader"></span>
        </div>
    `;

    $("appModal").classList.add("show");

    document.body.style.overflow = "hidden";

    try {

        const result = await api(
            "/api/apps/" + encodeURIComponent(slug)
        );

        const app = result.data;

        if(!app) throw new Error(t("not_found"));

        const versions = Array.isArray(app.versions)
            ? app.versions : [];

        const title = app.title || app.name || "Untitled";

        const icon = safeUrl(app.icon_url || app.icon);

        const downloadUrl = safeUrl(
            app.download_url ||
            versions[0]?.download_url ||
            versions[0]?.file_url
        );

        const versionItems = versions.length

            ? versions.map(v => {

                const url = safeUrl(
                    v.download_url || v.file_url || v.url
                );

                return `

                    <div class="version-item">

                        <div>
                            <strong>
                                ${escapeHTML(v.version_name || v.version || v.version_code || "—")}
                            </strong>

                            <small>
                                ${escapeHTML(formatSize(v.file_size || v.size))}
                            </small>
                        </div>

                        ${url ? `
                            <a class="download-btn"
                               href="${escapeHTML(url)}"
                               target="_blank"
                               rel="noopener noreferrer">
                                ${t("download")}
                            </a>
                        ` : ""}

                    </div>

                `;

            }).join("")

            : `<p>${t("no_versions")}</p>`;

        $("modalContent").innerHTML = `

            <div class="modal-heading">

                <div class="app-icon">

                    ${icon
                        ? `<img src="${escapeHTML(icon)}" alt="">`
                        : escapeHTML(title.charAt(0))
                    }

                </div>

                <div>

                    <h2 id="modalTitle">
                        ${escapeHTML(title)}
                    </h2>

                    <p>
                        ${escapeHTML(categoryNameFor(app) || app.category_name || "None Store")}
                    </p>

                </div>

            </div>


            <p class="modal-description">
                ${escapeHTML(app.description || app.short_description || t("no_description"))}
            </p>


            <div class="modal-meta">

                <div>
                    <span>${t("version")}</span>
                    ${escapeHTML(app.version || versions[0]?.version_name || "—")}
                </div>

                <div>
                    <span>${t("category")}</span>
                    ${escapeHTML(categoryNameFor(app) || app.category_name || "—")}
                </div>

                <div>
                    <span>${t("size")}</span>
                    ${escapeHTML(formatSize(app.file_size || versions[0]?.file_size))}
                </div>

                <div>
                    <span>${t("android")}</span>
                    ${escapeHTML(app.min_android || "—")}
                </div>

            </div>


            <div class="version-list">

                <h3>${t("versions")}</h3>

                ${versionItems}

            </div>


            ${downloadUrl ? `

                <a
                    class="download-btn"
                    style="display:block;text-align:center;margin-top:20px"
                    href="${escapeHTML(downloadUrl)}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    ${t("download")}
                </a>

            ` : ""}

        `;

    }

    catch(error) {

        $("modalContent").innerHTML = `
            <p>${escapeHTML(error.message || t("not_found"))}</p>
        `;

    }

}


/* =========================
   TOAST
========================= */

let toastTimer;

function showToast(message) {

    const toast = $("toast");

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    },2500);

}


/* =========================
   EVENTS
========================= */

$("themeBtn").addEventListener("click",() => {

    applyTheme(
        state.theme === "light" ? "dark" : "light"
    );

});


$("languageBtn").addEventListener("click",() => {

    const menu = $("languageMenu");

    menu.classList.toggle("show");

});


$("languageMenu").addEventListener("click",event => {

    const button = event.target.closest("[data-lang]");

    if(!button) return;

    applyLanguage(button.dataset.lang);

});


$("menuBtn").addEventListener("click",() => {

    $("menuBtn").classList.toggle("active");

    $("mobileMenu").classList.toggle("show");

});


$("mobileMenu").addEventListener("click",event => {

    if(event.target.closest("a")) {

        $("menuBtn").classList.remove("active");

        $("mobileMenu").classList.remove("show");

    }

});


$("searchInput").addEventListener("input",event => {

    state.query = event.target.value.trim();

    $("clearSearch").classList.toggle(
        "show",
        state.query.length > 0
    );

    renderApps();

});


$("clearSearch").addEventListener("click",() => {

    $("searchInput").value = "";

    state.query = "";

    $("clearSearch").classList.remove("show");

    renderApps();

});


$("categoryGrid").addEventListener("click",event => {

    const button = event.target.closest("[data-category]");

    if(!button) return;

    state.category = button.dataset.category;

    renderCategories();

    renderApps();

});


$("sortSelect").addEventListener("change",event => {

    state.sort = event.target.value;

    renderApps();

});


$("refreshBtn").addEventListener("click",loadData);

$("retryBtn").addEventListener("click",loadData);


$("appGrid").addEventListener("click",event => {

    const button = event.target.closest("[data-details]");

    if(!button) return;

    showDetails(button.dataset.details);

});


$("modalClose").addEventListener("click",() => {

    $("appModal").classList.remove("show");

    document.body.style.overflow = "";

});


$("appModal").addEventListener("click",event => {

    if(event.target === $("appModal")) {

        $("appModal").classList.remove("show");

        document.body.style.overflow = "";

    }

});


document.addEventListener("keydown",event => {

    if(event.key === "Escape") {

        $("appModal").classList.remove("show");

        $("languageMenu").classList.remove("show");

        $("mobileMenu").classList.remove("show");

        $("menuBtn").classList.remove("active");

        document.body.style.overflow = "";

    }

});


document.addEventListener("click",event => {

    if(!event.target.closest(".language-box")) {

        $("languageMenu").classList.remove("show");

    }

});


/* =========================
   INITIALIZE
========================= */

document.addEventListener("DOMContentLoaded",() => {

    $("year")?.textContent = new Date().getFullYear();

    applyTheme(state.theme);

    applyLanguage(state.lang);

    loadData();

});

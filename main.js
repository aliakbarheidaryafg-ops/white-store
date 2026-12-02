/* =====================================
   WHITE STORE
   MAIN JAVASCRIPT
===================================== */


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

        nav_home:"خانه",
        nav_apps:"اپلیکیشن‌ها",
        nav_categories:"دسته‌بندی‌ها",
        nav_about:"درباره ما",

        hero_badge:"دنیای دیجیتال، یک قدم نزدیک‌تر",
        hero_title:"اپلیکیشن‌های مورد علاقه‌ات",
        hero_highlight:"اینجا هستند.",

        hero_description:
        "مجموعه‌ای از اپلیکیشن‌ها، ابزارها و تجربه‌های دیجیتال؛ همه در یک مکان.",

        hero_meta:"ساده، سریع و همیشه در دسترس",

        explore_apps:"مشاهده اپلیکیشن‌ها",
        learn_more:"بیشتر بدانید",

        connecting:"در حال اتصال...",
        online:"متصل به سرور",
        offline:"اتصال ناموفق",

        stat_apps:"اپلیکیشن",
        stat_languages:"زبان",
        stat_possibilities:"امکانات",

        categories_title:"دسته‌بندی‌ها",
        categories_description:"اپلیکیشن‌ها را بر اساس نیازت پیدا کن.",

        cat_all:"همه",
        cat_tools:"ابزارها",
        cat_games:"بازی‌ها",
        cat_social:"اجتماعی",
        cat_productivity:"بهره‌وری",

        apps_title:"اپلیکیشن‌ها",
        apps_description:"مجموعه‌ای از برنامه‌های کاربردی.",

        search_placeholder:"جستجوی اپلیکیشن...",

        sort_newest:"جدیدترین",
        sort_name:"نام",
        sort_featured:"ویژه‌ها",

        refresh:"به‌روزرسانی",

        empty_title:"چیزی پیدا نشد!",
        empty_description:"عبارت دیگری را جستجو کنید.",

        error_title:"ارتباط برقرار نشد",
        retry:"تلاش دوباره",

        loading:"در حال دریافت اطلاعات...",

        download:"دانلود",
        details:"جزئیات",
        featured:"ویژه",

        no_apps:"هنوز اپلیکیشنی منتشر نشده است.",

        error:"خطا در دریافت اطلاعات",

        about_title:"فراتر از یک فروشگاه اپلیکیشن.",

        about_description:
        "White Store فضایی برای معرفی، کشف و انتشار اپلیکیشن‌ها و ابزارهای دیجیتال است.",

        footer_description:"دنیای اپلیکیشن‌ها در یک مکان.",
        footer_rights:"تمامی حقوق محفوظ است.",

        version:"نسخه",
        category:"دسته‌بندی",
        size:"حجم",
        status:"وضعیت",
        published:"منتشر شده",

        app_count:"اپلیکیشن",

        invalid_download:"لینک دانلود در دسترس نیست."

    },


    en: {

        nav_home:"Home",
        nav_apps:"Applications",
        nav_categories:"Categories",
        nav_about:"About",

        hero_badge:"The digital world, one step closer",
        hero_title:"Your favorite applications",
        hero_highlight:"are here.",

        hero_description:
        "A collection of applications, tools and digital experiences, all in one place.",

        hero_meta:"Simple, fast and always accessible",

        explore_apps:"Explore applications",
        learn_more:"Learn more",

        connecting:"Connecting...",
        online:"Connected",
        offline:"Connection failed",

        stat_apps:"Applications",
        stat_languages:"Languages",
        stat_possibilities:"Possibilities",

        categories_title:"Categories",
        categories_description:"Find applications based on your needs.",

        cat_all:"All",
        cat_tools:"Tools",
        cat_games:"Games",
        cat_social:"Social",
        cat_productivity:"Productivity",

        apps_title:"Applications",
        apps_description:"A collection of useful applications.",

        search_placeholder:"Search applications...",

        sort_newest:"Newest",
        sort_name:"Name",
        sort_featured:"Featured",

        refresh:"Refresh",

        empty_title:"Nothing found!",
        empty_description:"Try another search term.",

        error_title:"Connection failed",
        retry:"Try again",

        loading:"Loading...",

        download:"Download",
        details:"Details",
        featured:"Featured",

        no_apps:"No applications published yet.",

        error:"Failed to load data",

        about_title:"More than an app store.",

        about_description:
        "White Store is a platform for discovering and publishing applications and digital tools.",

        footer_description:"The world of applications in one place.",
        footer_rights:"All rights reserved.",

        version:"Version",
        category:"Category",
        size:"Size",
        status:"Status",
        published:"Published",

        app_count:"Apps",

        invalid_download:"Download link is unavailable."

    },


    ar: {

        nav_home:"الرئيسية",
        nav_apps:"التطبيقات",
        nav_categories:"التصنيفات",
        nav_about:"معلومات عنا",

        hero_badge:"العالم الرقمي أقرب إليك",
        hero_title:"تطبيقاتك المفضلة",
        hero_highlight:"هنا.",

        hero_description:
        "مجموعة من التطبيقات والأدوات والتجارب الرقمية في مكان واحد.",

        hero_meta:"بسيط وسريع ومتاح دائماً",

        explore_apps:"استكشف التطبيقات",
        learn_more:"اعرف المزيد",

        connecting:"جار الاتصال...",
        online:"متصل بالخادم",
        offline:"فشل الاتصال",

        stat_apps:"التطبيقات",
        stat_languages:"اللغات",
        stat_possibilities:"الإمكانيات",

        categories_title:"التصنيفات",
        categories_description:"اعثر على التطبيقات حسب احتياجاتك.",

        cat_all:"الكل",
        cat_tools:"الأدوات",
        cat_games:"الألعاب",
        cat_social:"اجتماعي",
        cat_productivity:"الإنتاجية",

        apps_title:"التطبيقات",
        apps_description:"مجموعة من التطبيقات المفيدة.",

        search_placeholder:"ابحث عن التطبيقات...",

        sort_newest:"الأحدث",
        sort_name:"الاسم",
        sort_featured:"المميزة",

        refresh:"تحديث",

        empty_title:"لم يتم العثور على شيء!",
        empty_description:"حاول البحث عن شيء آخر.",

        error_title:"فشل الاتصال",
        retry:"إعادة المحاولة",

        loading:"جار التحميل...",

        download:"تحميل",
        details:"التفاصيل",
        featured:"مميز",

        no_apps:"لا توجد تطبيقات منشورة حالياً.",

        error:"فشل تحميل البيانات",

        about_title:"أكثر من متجر تطبيقات.",

        about_description:
        "White Store منصة لاكتشاف ونشر التطبيقات والأدوات الرقمية.",

        footer_description:"عالم التطبيقات في مكان واحد.",
        footer_rights:"جميع الحقوق محفوظة.",

        version:"الإصدار",
        category:"التصنيف",
        size:"الحجم",
        status:"الحالة",
        published:"منشور",

        app_count:"تطبيق",

        invalid_download:"رابط التحميل غير متوفر."

    },


    de: {

        nav_home:"Startseite",
        nav_apps:"Apps",
        nav_categories:"Kategorien",
        nav_about:"Über uns",

        hero_badge:"Die digitale Welt, einen Schritt näher",
        hero_title:"Deine Lieblings-Apps",
        hero_highlight:"sind hier.",

        hero_description:
        "Eine Sammlung von Apps, Tools und digitalen Erlebnissen an einem Ort.",

        hero_meta:"Einfach, schnell und immer verfügbar",

        explore_apps:"Apps entdecken",
        learn_more:"Mehr erfahren",

        connecting:"Verbindung wird hergestellt...",
        online:"Verbunden",
        offline:"Verbindung fehlgeschlagen",

        stat_apps:"Apps",
        stat_languages:"Sprachen",
        stat_possibilities:"Möglichkeiten",

        categories_title:"Kategorien",
        categories_description:"Finde Apps passend zu deinen Bedürfnissen.",

        cat_all:"Alle",
        cat_tools:"Werkzeuge",
        cat_games:"Spiele",
        cat_social:"Soziales",
        cat_productivity:"Produktivität",

        apps_title:"Anwendungen",
        apps_description:"Eine Sammlung nützlicher Anwendungen.",

        search_placeholder:"Apps suchen...",

        sort_newest:"Neueste",
        sort_name:"Name",
        sort_featured:"Empfohlen",

        refresh:"Aktualisieren",

        empty_title:"Nichts gefunden!",
        empty_description:"Versuche einen anderen Suchbegriff.",

        error_title:"Verbindung fehlgeschlagen",
        retry:"Erneut versuchen",

        loading:"Wird geladen...",

        download:"Herunterladen",
        details:"Details",
        featured:"Empfohlen",

        no_apps:"Noch keine Apps veröffentlicht.",

        error:"Fehler beim Laden",

        about_title:"Mehr als ein App-Store.",

        about_description:
        "White Store ist eine Plattform zum Entdecken und Veröffentlichen digitaler Apps und Tools.",

        footer_description:"Die Welt der Apps an einem Ort.",
        footer_rights:"Alle Rechte vorbehalten.",

        version:"Version",
        category:"Kategorie",
        size:"Größe",
        status:"Status",
        published:"Veröffentlicht",

        app_count:"Apps",

        invalid_download:"Download-Link nicht verfügbar."

    }

};


/* =====================================
   03. STATE
===================================== */

let currentLanguage =
    localStorage.getItem("none_language") || "fa";

if (!translations[currentLanguage]) {
    currentLanguage = "fa";
}


let currentTheme =
    localStorage.getItem("none_theme") || "light";

if (!["light","dark"].includes(currentTheme)) {
    currentTheme = "light";
}


let currentCategory = "all";

let applications = [];

let isLoading = false;

let toastTimer;


/* =====================================
   04. ELEMENTS
===================================== */

const $ = id => document.getElementById(id);


const elements = {

    splash:$("splashScreen"),

    appGrid:$("appGrid"),

    appCount:$("appCount"),

    resultCount:$("resultCount"),

    emptyState:$("emptyState"),

    loadingState:$("loadingState"),

    errorState:$("errorState"),

    errorMessage:$("errorMessage"),

    searchInput:$("searchInput"),

    clearSearch:$("clearSearch"),

    themeBtn:$("themeBtn"),

    languageBtn:$("languageBtn"),

    languageMenu:$("languageMenu"),

    currentLanguage:$("currentLanguage"),

    menuBtn:$("menuBtn"),

    mobileMenu:$("mobileMenu"),

    sortSelect:$("sortSelect"),

    refreshBtn:$("refreshBtn"),

    retryBtn:$("retryBtn"),

    apiStatus:$("apiStatus"),

    appModal:$("appModal"),

    modalClose:$("modalClose"),

    modalContent:$("modalContent"),

    toast:$("toast")

};


/* =====================================
   05. TRANSLATION
===================================== */

function translate(key) {

    return translations[currentLanguage][key]
        || translations.en[key]
        || key;

}


function updateTranslations() {

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        element.textContent = translate(key);

    });


    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {

        element.placeholder =
            translate(element.dataset.i18nPlaceholder);

    });


    document.documentElement.lang = currentLanguage;

    document.documentElement.dir =
        ["fa","ar"].includes(currentLanguage)
            ? "rtl"
            : "ltr";


    elements.currentLanguage.textContent =
        currentLanguage.toUpperCase();


    document.title = "White Store | Main Menu";


    renderApps();

}


/* =====================================
   06. LANGUAGE
===================================== */

elements.languageBtn.addEventListener("click", event => {

    event.stopPropagation();

    elements.languageMenu.classList.toggle("show");

});


document.querySelectorAll("[data-lang]").forEach(button => {

    button.addEventListener("click", () => {

        const language = button.dataset.lang;

        if (!translations[language]) return;

        currentLanguage = language;

        localStorage.setItem("none_language",language);

        elements.languageMenu.classList.remove("show");

        updateTranslations();

    });

});


document.addEventListener("click", event => {

    if (!event.target.closest(".language-box")) {

        elements.languageMenu.classList.remove("show");

    }

});


/* =====================================
   07. THEME
===================================== */

function applyTheme() {

    document.documentElement.setAttribute(
        "data-theme",
        currentTheme
    );

    const themeColor =
        currentTheme === "dark"
            ? "#0d0f15"
            : "#f5f6fa";

    document.querySelector('meta[name="theme-color"]')
        .setAttribute("content",themeColor);

}


elements.themeBtn.addEventListener("click", () => {

    currentTheme =
        currentTheme === "light"
            ? "dark"
            : "light";

    localStorage.setItem("none_theme",currentTheme);

    applyTheme();

});


/* =====================================
   08. MOBILE MENU
===================================== */

elements.menuBtn.addEventListener("click", () => {

    elements.menuBtn.classList.toggle("active");

    elements.mobileMenu.classList.toggle("show");

});


elements.mobileMenu.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", closeMobileMenu);

});


function closeMobileMenu() {

    elements.menuBtn.classList.remove("active");

    elements.mobileMenu.classList.remove("show");

}


/* =====================================
   09. API STATUS
===================================== */

function setAPIStatus(status) {

    const statusElement = elements.apiStatus;

    statusElement.classList.remove(
        "online",
        "offline"
    );

    if (status === "online") {

        statusElement.classList.add("online");

        statusElement.querySelector("span").textContent =
            translate("online");

    }

    else if (status === "offline") {

        statusElement.classList.add("offline");

        statusElement.querySelector("span").textContent =
            translate("offline");

    }

    else {

        statusElement.querySelector("span").textContent =
            translate("connecting");

    }

}


/* =====================================
   10. API REQUEST
===================================== */

async function apiRequest(endpoint) {

    const controller = new AbortController();

    const timeout = setTimeout(
        () => controller.abort(),
        15000
    );

    try {

        const response = await fetch(

            API_BASE_URL + endpoint,

            {
                method:"GET",

                headers:{
                    "Accept":"application/json"
                },

                signal:controller.signal

            }

        );


        if (!response.ok) {

            throw new Error(
                "HTTP " + response.status
            );

        }


        const result = await response.json();


        if (result.success === false) {

            throw new Error(
                result.message || "API Error"
            );

        }


        return result.data ?? result;


    } finally {

        clearTimeout(timeout);

    }

}


/* =====================================
   11. NORMALIZE DATA
===================================== */

function normalizeCategory(value) {

    const category = String(value || "")
        .trim()
        .toLowerCase();


    const aliases = {

        "tool":"tools",
        "tools":"tools",
        "ابزار":"tools",
        "ابزارها":"tools",

        "game":"games",
        "games":"games",
        "بازی":"games",
        "بازی‌ها":"games",

        "social":"social",
        "اجتماعی":"social",

        "productivity":"productivity",
        "بهره‌وری":"productivity"

    };


    return aliases[category] || category || "other";

}


function normalizeApplication(app) {

    return {

        id:app.id,

        name:
            app.name ||
            app.title ||
            "Unknown",

        slug:app.slug || "",

        description:
            app.description ||
            app.short_description ||
            "",

        shortDescription:
            app.short_description ||
            app.description ||
            "",

        category:normalizeCategory(

            app.category_slug ||
            app.category ||
            app.category_name ||
            ""

        ),

        version:
            app.version ||
            app.latest_version ||
            "1.0",

        size:
            app.size ||
            "",

        icon:
            app.icon_url ||
            app.icon ||
            app.image ||
            "",

        download:
            app.download_url ||
            app.download_link ||
            app.download ||
            "",

        color:
            app.color ||
            "#635bff",

        featured:
            app.featured === true ||
            app.is_featured === true,

        createdAt:
            app.created_at ||
            app.createdAt ||
            ""

    };

}


/* =====================================
   12. LOAD APPLICATIONS
===================================== */

async function loadApplications() {

    if (isLoading) return;

    isLoading = true;

    elements.refreshBtn.classList.add("loading");

    elements.loadingState.style.display = "block";

    elements.errorState.hidden = true;

    elements.emptyState.classList.remove("show");

    elements.appGrid.innerHTML = "";


    setAPIStatus("connecting");


    try {

        const result = await apiRequest("/api/apps");


        if (!Array.isArray(result)) {

            throw new Error("Invalid API response");

        }


        applications = result

            .filter(app => {

                return !app.status ||
                    app.status === "published";

            })

            .map(normalizeApplication);


        elements.appCount.textContent =
            String(applications.length).padStart(2,"0");


        setAPIStatus("online");


        renderApps();


    } catch(error) {

        console.error("API Error:",error);

        setAPIStatus("offline");


        elements.appGrid.innerHTML = "";

        elements.loadingState.style.display = "none";

        elements.emptyState.classList.remove("show");

        elements.errorState.hidden = false;


        elements.errorMessage.textContent =
            error.name === "AbortError"
                ? translate("error") + " (Timeout)"
                : error.message || translate("error");


    } finally {

        isLoading = false;

        elements.loadingState.style.display = "none";

        elements.refreshBtn.classList.remove("loading");

        hideSplash();

    }

}


/* =====================================
   13. ESCAPE HTML
===================================== */

function escapeHTML(value) {

    return String(value ?? "").replace(

        /[&<>"']/g,

        char => {

            const entities = {

                "&":"&amp;",

                "<":"&lt;",

                ">":"&gt;",

                '"':"&quot;",

                "'":"&#039;"

            };

            return entities[char];

        }

    );

}


/* =====================================
   14. SAFE URL
===================================== */

function safeURL(value) {

    if (!value) return "";

    try {

        const url = new URL(value,location.origin);

        if (
            url.protocol !== "https:" &&
            url.protocol !== "http:"
        ) {

            return "";

        }

        return url.href;

    } catch {

        return "";

    }

}


/* =====================================
   15. ICON
===================================== */

function getIconHTML(app) {

    const iconURL = safeURL(app.icon);

    if (iconURL) {

        return `

            <div class="app-icon">

                <img
                    src="${escapeHTML(iconURL)}"
                    alt="${escapeHTML(app.name)}"
                    loading="lazy"
                >

            </div>

        `;

    }


    return `

        <div class="app-icon"
             style="background:${escapeHTML(app.color)}">

            ${escapeHTML(app.name.charAt(0).toUpperCase())}

        </div>

    `;

}


/* =====================================
   16. FILTER APPLICATIONS
===================================== */

function getFilteredApps() {

    const searchTerm =
        elements.searchInput.value
            .trim()
            .toLowerCase();


    let filtered = applications.filter(app => {

        const searchContent = [

            app.name,

            app.description,

            app.shortDescription,

            app.category,

            app.slug

        ].join(" ").toLowerCase();


        const matchesSearch =
            searchContent.includes(searchTerm);


        const matchesCategory =
            currentCategory === "all" ||
            app.category === currentCategory;


        return matchesSearch && matchesCategory;

    });


    const sortType = elements.sortSelect.value;


    if (sortType === "name") {

        filtered.sort((a,b) => {

            return a.name.localeCompare(
                b.name,
                currentLanguage
            );

        });

    }


    else if (sortType === "featured") {

        filtered.sort((a,b) => {

            return Number(b.featured) -
                Number(a.featured);

        });

    }


    else {

        filtered.sort((a,b) => {

            const dateA =
                new Date(a.createdAt).getTime() || 0;

            const dateB =
                new Date(b.createdAt).getTime() || 0;

            return dateB - dateA;

        });

    }


    return filtered;

}


/* =====================================
   17. RENDER APPLICATIONS
===================================== */

function renderApps() {

    if (!elements.appGrid) return;


    const filteredApps = getFilteredApps();


    elements.appGrid.innerHTML = "";


    elements.resultCount.textContent =
        filteredApps.length + " " + translate("app_count");


    elements.clearSearch.classList.toggle(
        "show",
        elements.searchInput.value.length > 0
    );


    if (filteredApps.length === 0) {

        elements.emptyState.classList.add("show");

        elements.emptyState.querySelector("h3").textContent =
            applications.length === 0
                ? translate("no_apps")
                : translate("empty_title");


        elements.emptyState.querySelector("p").textContent =
            applications.length === 0
                ? translate("no_apps")
                : translate("empty_description");


        return;

    }


    elements.emptyState.classList.remove("show");


    filteredApps.forEach((app,index) => {

        const card = document.createElement("article");

        card.className = "app-card";

        card.style.animationDelay =
            Math.min(index * 0.06,0.3) + "s";


        const downloadURL = safeURL(app.download);


        card.innerHTML = `

            <div class="app-top">

                ${getIconHTML(app)}

                <div class="app-info">

                    <h3>${escapeHTML(app.name)}</h3>

                    <span>
                        ${escapeHTML(app.category)}
                    </span>

                    ${app.featured
                        ? `<span class="featured-tag">
                            ${translate("featured")}
                           </span>`
                        : ""
                    }

                </div>

            </div>


            <p class="app-description">

                ${escapeHTML(app.shortDescription)}

            </p>


            <div class="app-footer">

                <div class="app-meta">

                    <span>
                        ${translate("version")}:
                        ${escapeHTML(app.version)}
                    </span>

                    <span>
                        ${escapeHTML(app.size)}
                    </span>

                </div>


                <div class="app-actions">

                    <button
                        class="details-btn"
                        data-action="details"
                        data-id="${escapeHTML(app.id)}">

                        ${translate("details")}

                    </button>


                    ${
                        downloadURL
                        ? `
                            <a
                                class="download-btn"
                                href="${escapeHTML(downloadURL)}"
                                target="_blank"
                                rel="noopener noreferrer">

                                ${translate("download")}

                            </a>
                        `
                        : `
                            <button
                                class="download-btn"
                                data-action="no-download">

                                ${translate("download")}

                            </button>
                        `
                    }

                </div>

            </div>

        `;


        elements.appGrid.appendChild(card);

    });

}


/* =====================================
   18. APP ACTIONS
===================================== */

elements.appGrid.addEventListener("click",event => {

    const button = event.target.closest("[data-action]");

    if (!button) return;


    const action = button.dataset.action;


    if (action === "details") {

        const id = button.dataset.id;

        const app = applications.find(

            item => String(item.id) === String(id)

        );

        if (app) openModal(app);

    }


    if (action === "no-download") {

        showToast(translate("invalid_download"));

    }

});


/* =====================================
   19. APP MODAL
===================================== */

function openModal(app) {

    const icon = getIconHTML(app);

    const downloadURL = safeURL(app.download);


    elements.modalContent.innerHTML = `

        <div class="modal-heading">

            ${icon}

            <div>

                <h2>${escapeHTML(app.name)}</h2>

                <p>${escapeHTML(app.category)}</p>

            </div>

        </div>


        <p class="modal-description">

            ${escapeHTML(app.description)}

        </p>


        <div class="modal-meta">

            <div>

                <span>${translate("version")}</span>

                ${escapeHTML(app.version)}

            </div>


            <div>

                <span>${translate("category")}</span>

                ${escapeHTML(app.category)}

            </div>


            <div>

                <span>${translate("size")}</span>

                ${escapeHTML(app.size || "-")}

            </div>


            <div>

                <span>${translate("status")}</span>

                ${translate("published")}

            </div>

        </div>


        ${
            downloadURL
            ? `
                <a
                    class="modal-download"
                    href="${escapeHTML(downloadURL)}"
                    target="_blank"
                    rel="noopener noreferrer">

                    ${translate("download")}

                </a>
            `
            : ""
        }

    `;


    elements.appModal.classList.add("show");

    document.body.style.overflow = "hidden";

}


function closeModal() {

    elements.appModal.classList.remove("show");

    document.body.style.overflow = "";

}


elements.modalClose.addEventListener("click",closeModal);


elements.appModal.addEventListener("click",event => {

    if (event.target === elements.appModal) {

        closeModal();

    }

});


document.addEventListener("keydown",event => {

    if (event.key === "Escape") {

        closeModal();

        closeMobileMenu();

        elements.languageMenu.classList.remove("show");

    }

});


/* =====================================
   20. SEARCH
===================================== */

elements.searchInput.addEventListener("input",() => {

    renderApps();

});


elements.clearSearch.addEventListener("click",() => {

    elements.searchInput.value = "";

    renderApps();

    elements.searchInput.focus();

});


/* =====================================
   21. SORT
===================================== */

elements.sortSelect.addEventListener("change",() => {

    renderApps();

});


/* =====================================
   22. CATEGORY FILTER
===================================== */

document.querySelectorAll(".category-card").forEach(button => {

    button.addEventListener("click",() => {

        document.querySelectorAll(".category-card").forEach(item => {

            item.classList.remove("active");

        });


        button.classList.add("active");


        currentCategory = button.dataset.category;


        renderApps();

    });

});


/* =====================================
   23. REFRESH
===================================== */

elements.refreshBtn.addEventListener("click",() => {

    loadApplications();

});


elements.retryBtn.addEventListener("click",() => {

    loadApplications();

});


/* =====================================
   24. TOAST
===================================== */

function showToast(message) {

    elements.toast.textContent = message;

    elements.toast.classList.add("show");


    clearTimeout(toastTimer);


    toastTimer = setTimeout(() => {

        elements.toast.classList.remove("show");

    },2500);

}


/* =====================================
   25. SPLASH
===================================== */

function hideSplash() {

    elements.splash.classList.add("hide");

}


/* =====================================
   26. SCROLL REVEAL
===================================== */

function initializeReveal() {

    const items = document.querySelectorAll(".reveal");


    if (!("IntersectionObserver" in window)) {

        items.forEach(item => {

            item.classList.add("visible");

        });

        return;

    }


    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {

        threshold:0.12

    });


    items.forEach(item => {

        observer.observe(item);

    });

}


/* =====================================
   27. INITIALIZATION
===================================== */

async function initializeApp() {

    applyTheme();

    updateTranslations();

    initializeReveal();


    const startTime = Date.now();


    await loadApplications();


    const elapsed = Date.now() - startTime;

    const minimumSplashTime = 900;

    if (elapsed < minimumSplashTime) {

        await new Promise(resolve => {

            setTimeout(

                resolve,

                minimumSplashTime - elapsed

            );

        });

    }


    hideSplash();

}


initializeApp();

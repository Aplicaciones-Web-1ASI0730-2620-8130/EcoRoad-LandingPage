// ===============================
// EcoRoad Landing Page
// ===============================

// La landing y la aplicación Vue se publican como sitios separados.
const signInLink = document.getElementById("signInText");
const getStartedLink = document.getElementById("getStartedLink");
const planButtons = document.querySelectorAll(".plan-button");
// Accept either the app origin or a full login URL and keep only the base.
const appUrl = (window.ECOROAD_APP_URL || "")
    .replace(/\/+$/, "")
    .replace(/\/iam\/login$/, "");

if (appUrl) {
    const baseUrl = appUrl;
    if (getStartedLink) getStartedLink.href = `${baseUrl}/commercial/register`;
    // Each target segment lands on the registration view of the web application.
    document.querySelectorAll(".segment-cta").forEach((link) => {
        link.href = `${baseUrl}/commercial/register?segment=${encodeURIComponent(link.dataset.segment)}`;
    });
    const tryAppLink = document.getElementById("tryAppLink");
    if (tryAppLink) tryAppLink.href = `${baseUrl}/iam/login?redirect=%2Fprojects`;
    const playButton = document.querySelector(".play-button");
    if (playButton) {
        playButton.setAttribute("aria-label", "Open the EcoRoad web application");
        playButton.addEventListener("click", () => {
            window.location.href = `${baseUrl}/iam/login?redirect=%2Fprojects`;
        });
    }
    // Plan cards are ordered Base, Professional, Enterprise; preselect that plan in the app.
    const planIds = ["base", "professional", "enterprise"];
    planButtons.forEach((button, index) => {
        const plan = button.dataset.plan || planIds[index];
        button.addEventListener("click", () => {
            window.location.href = `${baseUrl}/commercial/register${plan ? `?plan=${plan}` : ""}`;
        });
    });
}

if (signInLink) {
    if (appUrl) {
        signInLink.href = `${appUrl}/iam/login?redirect=%2Fprojects`;
    } else {
        signInLink.href = "#";
        signInLink.addEventListener("click", (event) => {
            event.preventDefault();
            alert(currentLanguage === "es"
                ? "La aplicación EcoRoad aún no está desplegada."
                : "The EcoRoad application has not been deployed yet.");
        });
    }
}


// Feature accordions

const featureButtons = document.querySelectorAll(".feature-title");

featureButtons.forEach(button => {

    button.addEventListener("click", () => {

        const content = button.nextElementSibling;

        if (content.style.display === "none") {

            content.style.display = "block";

        } else {

            content.style.display = "none";

        }

    });

});


// ===============================
// Pricing buttons
// ===============================

const billingButtons = document.querySelectorAll(".billing");

billingButtons.forEach(button => {

    button.addEventListener("click", () => {

        billingButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

    });

});



/* =========================================================
   LANGUAGE SWITCHER
   ========================================================= */

const languageToggle = document.getElementById("languageToggle");

let currentLanguage = "en";

const translations = {

    en: {
        home: "Home",
        solutions: "Solutions",
        benefits: "Benefits",
        features: "Features",
        pricing: "SaaS Plans",
        cases: "Case Studies",

        signIn: "Sign In",
        requestDemo: "Request Demo",

        heroBadge: "Environmental Compliance SaaS for Highway & Road Projects",

        heroTitle: `
            Automated Environmental<br>
            Compliance & Mitigation for<br>
            Highway Construction
        `,

        heroDescription:
            "Centralize, analyze, and automate environmental monitoring in real time. Prevent regulatory penalties and stop-work orders through continuous IoT telemetry for air, noise, water, and geo-referenced incident management on site.",

        getStarted: "Get Started →",
        watchDemo: "▶ Try the Web App",

        solutionsTitle:
            "Specialized Solutions for the Highway Construction Sector",

        solutionsDescription:
            "Comprehensive ecosystem engineered for road builders, concessionaires, and environmental consultants committed to operational excellence.",

        benefitsTitle:
            "The EcoRoad Advantage: From Manual Logs to Real-Time Telemetry",

        benefitsDescription:
            "Ensure continuous project operations by minimizing administrative shutdown risks and maximizing field crew efficiency.",

        featuresTitle:
            "Advanced Management & Compliance Technology",

        featuresDescription:
            "Cloud-native IoT architecture purpose-built for the topographic and climatic rigor of major civil engineering projects.",

        testimonialsTitle:
            "What Infrastructure Leaders Say About Us",

        testimonialsDescription:
            "Proven success across highways, logistics corridors and complex civil works.",

        pricingTitle:
            "Flexible, Scalable Subscription Plans",

        pricingDescription:
            "Select the SaaS tier tailored to your highway consortium or environmental consultancy.",

        teamTitle: "Our Team",

        teamDescription:
            "Meet the multidisciplinary team behind EcoRoad's environmental telemetry platform.",

        ctaTitle:
            "Transform the Sustainability & Environmental Compliance of Your Road Infrastructure.",

        ctaDescription:
            "Choose your segment and create your company account in the EcoRoad web application to register projects, sensors, alerts and incidents.",

        guidedDemo: "I Build Roads: Create My Account",
        specialist: "I Maintain Roads: Create My Account"
    },


    es: {
        home: "Inicio",
        solutions: "Soluciones",
        benefits: "Beneficios",
        features: "Características",
        pricing: "Planes SaaS",
        cases: "Casos de Éxito",

        signIn: "Iniciar sesión",
        requestDemo: "Solicitar Demo",

        heroBadge: "SaaS de Cumplimiento Ambiental para Proyectos Viales",

        heroTitle: `
            Cumplimiento y Mitigación Ambiental<br>
            Automatizados para la<br>
            Construcción Vial
        `,

        heroDescription:
            "Centraliza, analiza y automatiza el monitoreo ambiental en tiempo real. Previene sanciones regulatorias y paralizaciones mediante telemetría IoT continua para aire, ruido, agua y gestión georreferenciada de incidencias en obra.",

        getStarted: "Comenzar →",
        watchDemo: "▶ Probar la Aplicación Web",

        solutionsTitle:
            "Soluciones Especializadas para el Sector de Construcción Vial",

        solutionsDescription:
            "Ecosistema integral diseñado para constructoras viales, concesionarias y consultoras ambientales comprometidas con la excelencia operativa.",

        benefitsTitle:
            "La Ventaja EcoRoad: De Registros Manuales a Telemetría en Tiempo Real",

        benefitsDescription:
            "Mantén la continuidad de los proyectos reduciendo riesgos de paralización administrativa y mejorando la eficiencia del personal de campo.",

        featuresTitle:
            "Tecnología Avanzada de Gestión y Cumplimiento",

        featuresDescription:
            "Arquitectura IoT en la nube diseñada para las exigencias topográficas y climáticas de grandes proyectos de ingeniería civil.",

        testimonialsTitle:
            "Lo que los Líderes de Infraestructura Dicen de Nosotros",

        testimonialsDescription:
            "Resultados comprobados en carreteras, corredores logísticos y proyectos de infraestructura complejos.",

        pricingTitle:
            "Planes de Suscripción Flexibles y Escalables",

        pricingDescription:
            "Selecciona el plan SaaS adecuado para tu empresa constructora, concesionaria o consultora ambiental.",

        teamTitle: "Nuestro Equipo",

        teamDescription:
            "Conoce al equipo multidisciplinario detrás de la plataforma de telemetría ambiental EcoRoad.",

        ctaTitle:
            "Transforma la Sostenibilidad y el Cumplimiento Ambiental de tu Infraestructura Vial.",

        ctaDescription:
            "Elige tu segmento y crea la cuenta de tu empresa en la aplicación web de EcoRoad para registrar proyectos, sensores, alertas e incidencias.",

        guidedDemo: "Construyo Vías: Crear mi Cuenta",
        specialist: "Mantengo Vías: Crear mi Cuenta"
    }

};


function changeLanguage(language) {

    const t = translations[language];

    /* NAVBAR */

    const navLinks = document.querySelectorAll(".nav-links a");

    if (navLinks.length >= 6) {
        navLinks[0].textContent = t.home;
        navLinks[1].textContent = t.solutions;
        navLinks[2].textContent = t.benefits;
        navLinks[3].textContent = t.features;
        navLinks[4].textContent = t.pricing;
        navLinks[5].textContent = t.cases;
    }


    const signIn = document.querySelector(".signin");

    if (signIn) {
        signIn.textContent = t.signIn;
    }


    const requestDemo = document.querySelector(".btn-dark");

    if (requestDemo) {
        requestDemo.textContent = t.requestDemo;
    }


    /* HERO */

    const heroBadge = document.querySelector(".hero-badge");

    if (heroBadge) {
        heroBadge.innerHTML =
            `<span></span>${t.heroBadge}`;
    }


    const heroTitle = document.querySelector(".hero h1");

    if (heroTitle) {
        heroTitle.innerHTML = t.heroTitle;
    }


    const heroDescription =
        document.querySelector(".hero-description");

    if (heroDescription) {
        heroDescription.textContent = t.heroDescription;
    }


    const heroButtons =
        document.querySelectorAll(".hero-buttons .btn");

    if (heroButtons.length >= 2) {

        heroButtons[0].textContent = t.getStarted;

        heroButtons[1].textContent = t.watchDemo;

    }


    /* SOLUTIONS */

    const solutionsTitle =
        document.querySelector("#solutions .section-header h2");

    const solutionsDescription =
        document.querySelector("#solutions .section-header p");

    if (solutionsTitle) {
        solutionsTitle.textContent = t.solutionsTitle;
    }

    if (solutionsDescription) {
        solutionsDescription.textContent =
            t.solutionsDescription;
    }


    /* BENEFITS */

    const benefitsTitle =
        document.querySelector("#benefits .section-header h2");

    const benefitsDescription =
        document.querySelector("#benefits .section-header p");

    if (benefitsTitle) {
        benefitsTitle.textContent = t.benefitsTitle;
    }

    if (benefitsDescription) {
        benefitsDescription.textContent =
            t.benefitsDescription;
    }


    /* FEATURES */

    const featuresTitle =
        document.querySelector("#features .section-header h2");

    const featuresDescription =
        document.querySelector("#features .section-header p");

    if (featuresTitle) {
        featuresTitle.textContent = t.featuresTitle;
    }

    if (featuresDescription) {
        featuresDescription.textContent =
            t.featuresDescription;
    }


    /* TESTIMONIALS */

    const testimonialsTitle =
        document.querySelector("#testimonials .section-header h2");

    const testimonialsDescription =
        document.querySelector("#testimonials .section-header p");

    if (testimonialsTitle) {
        testimonialsTitle.textContent =
            t.testimonialsTitle;
    }

    if (testimonialsDescription) {
        testimonialsDescription.textContent =
            t.testimonialsDescription;
    }


    /* PRICING */

    const pricingTitle =
        document.querySelector("#pricing .section-header h2");

    const pricingDescription =
        document.querySelector("#pricing .section-header p");

    if (pricingTitle) {
        pricingTitle.textContent = t.pricingTitle;
    }

    if (pricingDescription) {
        pricingDescription.textContent =
            t.pricingDescription;
    }


    /* TEAM */

    const teamTitle =
        document.querySelector("#team .section-header h2");

    const teamDescription =
        document.querySelector("#team .section-header p");

    if (teamTitle) {
        teamTitle.textContent = t.teamTitle;
    }

    if (teamDescription) {
        teamDescription.textContent =
            t.teamDescription;
    }


    /* CTA */

    const ctaTitle = document.querySelector(".cta h2");

    const ctaDescription =
        document.querySelector(".cta p");

    if (ctaTitle) {
        ctaTitle.textContent = t.ctaTitle;
    }

    if (ctaDescription) {
        ctaDescription.textContent =
            t.ctaDescription;
    }


    const ctaButtons =
        document.querySelectorAll(".cta-buttons .btn");

    if (ctaButtons.length >= 2) {

        ctaButtons[0].textContent =
            t.guidedDemo;

        ctaButtons[1].textContent =
            t.specialist;

    }


    /* HTML LANGUAGE */

    document.documentElement.lang = language;


    /* BUTTON */

    languageToggle.textContent =
        language === "en"
            ? "🌐 ES"
            : "🌐 EN";
}


/* CLICK */

/* FULL-PAGE TEXT (assets/i18n-es.js) */

const originalTexts = new Map();

function translateTextNodes(language) {

    if (language === "en") {
        originalTexts.forEach((text, node) => {
            if (node.isConnected) node.nodeValue = text;
        });
        originalTexts.clear();
        return;
    }

    const dictionary = window.ECOROAD_ES || {};
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);

    while (walker.nextNode()) {
        const node = walker.currentNode;
        const key = node.nodeValue.replace(/\s+/g, " ").trim();
        if (!key || !dictionary[key] || originalTexts.has(node)) continue;
        const [, lead, , trail] = node.nodeValue.match(/^(\s*)([\s\S]*?)(\s*)$/);
        originalTexts.set(node, node.nodeValue);
        node.nodeValue = `${lead}${dictionary[key]}${trail}`;
    }
}

function setLanguage(language) {

    currentLanguage = language;

    if (language === "en") translateTextNodes("en");

    changeLanguage(language);

    if (language === "es") translateTextNodes("es");

    try {
        localStorage.setItem("ecoroad-language", language);
    } catch {
        // Storage can be unavailable (private mode); the switch still works.
    }
}

if (languageToggle) {

    languageToggle.addEventListener("click", function () {

        setLanguage(currentLanguage === "en" ? "es" : "en");

    });

}

let savedLanguage = null;

try {
    savedLanguage = localStorage.getItem("ecoroad-language");
} catch {
    savedLanguage = null;
}

if (savedLanguage === "es") setLanguage("es");

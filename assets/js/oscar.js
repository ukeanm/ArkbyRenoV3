
document.addEventListener("DOMContentLoaded", () => {
  const btnEn = document.getElementById("lang-en");
  const btnFr = document.getElementById("lang-fr");
  const downloadsEn = document.getElementById("downloads-en");
  const downloadsFr = document.getElementById("downloads-fr");

  function toggleDownloads(lang) {
    if (lang === "en") {
      downloadsEn.style.display = "block";
      downloadsFr.style.display = "none";
    } else if (lang === "fr") {
      downloadsEn.style.display = "none";
      downloadsFr.style.display = "block";
    }
  }

  btnEn?.addEventListener("click", () => {
    toggleDownloads("en");
  });

  btnFr?.addEventListener("click", () => {
    toggleDownloads("fr");
  });

  // Initialize downloads visibility based on initial language, default to English
  toggleDownloads("en");
});



document.addEventListener("DOMContentLoaded", () => {
  const translations = {
    //... add other keys if needed
  };

  const elementsToTranslate = document.querySelectorAll("[data-key]");

  function updateLanguage(lang) {
    elementsToTranslate.forEach((el) => {
      const key = el.getAttribute("data-key");
      if (!key) return;
      const translation = translations[key];
      if (!translation) return;

      if (Array.isArray(translation[lang])) {
        if (el.tagName === "UL") {
          el.innerHTML = "";
          translation[lang].forEach((item) => {
            const li = document.createElement("li");
            li.textContent = item;
            el.appendChild(li);
          });
        } else {
          el.textContent = translation[lang].join(", ");
        }
      } else {
        el.textContent = translation[lang];
      }
    });

    document.documentElement.lang = lang;

    // Update language toggle buttons
    if (lang === 'en') {
      btnEn.style.display = 'none';
      btnEn.setAttribute('aria-pressed', 'false');
      btnFr.style.display = 'inline-block';
      btnFr.setAttribute('aria-pressed', 'true');
    } else {
      btnFr.style.display = 'none';
      btnFr.setAttribute('aria-pressed', 'false');
      btnEn.style.display = 'inline-block';
      btnEn.setAttribute('aria-pressed', 'true');
    }
  }

  const btnEn = document.getElementById("lang-en");
  const btnFr = document.getElementById("lang-fr");

  btnEn?.addEventListener("click", () => {
    updateLanguage('en');
  });

  btnFr?.addEventListener("click", () => {
    updateLanguage('fr');
  });

  // Default is English
  updateLanguage("en");
});




document.addEventListener("DOMContentLoaded", function () {
const mainEl = document.querySelector(".main.main-content-wrapper");
const videoSection = document.getElementById("other-models-section");
if (!mainEl || !videoSection) return;

const WHITE = [255, 255, 255];
const BLACK = [0, 0, 0];

function clamp(v, min, max) { return Math.min(Math.max(v, min), max); }
function mix(a, b, t) {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t),
  ];
}
function rgbString([r, g, b]) { return `rgb(${r},${g},${b})`; }
function luminance([r, g, b]) {
  const rn = r / 255, gn = g / 255, bn = b / 255;
  return 0.2126 * rn + 0.7152 * gn + 0.0722 * bn;
}

function updateBlend() {
  const rect = videoSection.getBoundingClientRect();
  const scrollY = window.scrollY || window.pageYOffset;
  const winH = window.innerHeight || document.documentElement.clientHeight;

  const top = rect.top + scrollY;
  const bottom = rect.bottom + scrollY;
  const mid = (top + bottom) / 2;

  // Distance over which we blend in/out (responsive)
  const blendDistance = clamp(winH * 0.45, 180, 700);

  // Use viewport center as reference (smooth, index-like feel)
  const ref = scrollY + winH / 2;

  let colorRGB = WHITE;

  if (ref < top - blendDistance) {
    // Far before the section: white
    colorRGB = WHITE;
  } else if (ref >= top - blendDistance && ref < top) {
    // Approach: white -> black
    const t = (ref - (top - blendDistance)) / blendDistance;
    colorRGB = mix(WHITE, BLACK, clamp(t, 0, 1));
  } else if (ref >= top && ref <= bottom) {
    // Inside section: black
    colorRGB = BLACK;
  } else if (ref > bottom && ref <= bottom + blendDistance) {
    // Exit: black -> white
    const t = (ref - bottom) / blendDistance;
    colorRGB = mix(BLACK, WHITE, clamp(t, 0, 1));
  } else {
    // After the section: white
    colorRGB = WHITE;
  }

  const bg = rgbString(colorRGB);
  mainEl.style.setProperty("--blend-page-bg", bg);

  // Adjust section text color for contrast against background
  const lum = luminance(colorRGB);
  const textColor = lum > 0.6 ? "#111111" : "#ffffff";
  videoSection.style.setProperty("--video-fg-color", textColor);
}

window.addEventListener("scroll", updateBlend, { passive: true });
window.addEventListener("resize", updateBlend, { passive: true });
updateBlend();
});



document.addEventListener("DOMContentLoaded", function () {
  const gallerySwiper = new Swiper(".gallery-swiper", {
    slidesPerView: 2,
    spaceBetween: 0,
    loop: true,
    speed: 1000,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
  });

  const galleryElement = document.querySelector(".gallery-swiper");
  galleryElement?.addEventListener("mouseenter", () => {
    gallerySwiper.autoplay.stop();
  });
  galleryElement?.addEventListener("mouseleave", () => {
    gallerySwiper.autoplay.start();
  });
});





document.addEventListener("DOMContentLoaded", function () {
  const container = document.querySelector(".product-image-swiper");
  if (window.Swiper && container && !container.classList.contains("swiper-initialized")) {
    new Swiper(container, {
      loop: true,
      speed: 500,
      navigation: {
        nextEl: ".product-image-swiper .swiper-button-next",
        prevEl: ".product-image-swiper .swiper-button-prev",
      },
      pagination: {
        el: ".product-image-swiper .product-swiper-pagination",
        clickable: true,
      },
    });
  }
});



document.addEventListener("DOMContentLoaded", function () {
  const modelSwipers = document.querySelectorAll(".other-models-section .model-image-swiper");
  if (!window.Swiper || !modelSwipers.length) return;

  modelSwipers.forEach((container) => {
    const slides = container.querySelectorAll(".swiper-slide");
    const hasLoop = slides.length > 1;

    new Swiper(container, {
      loop: hasLoop,
      speed: 500,
      navigation: {
        nextEl: container.querySelector(".swiper-button-next"),
        prevEl: container.querySelector(".swiper-button-prev"),
      },
      pagination: {
        el: container.querySelector(".product-swiper-pagination"),
        clickable: true,
      },
    });
  });
});


// Language toggle & translation logic
document.addEventListener("DOMContentLoaded", () => {
  const translations = {
    navHome: { en: "Home", fr: "Accueil" },
    navProducts: { en: "Products", fr: "Produits" },
    navCompany: { en: "Company", fr: "Entreprise" },
    navResources: { en: "Resources", fr: "Ressources" },
    navContact: { en: "Contact", fr: "Contactez-Nous" },
    navFindAgent: { en: "Find Your Rep", fr: "Trouvez votre représentant" },
    navCollection: { en: "Collection", fr: "Collection" },

    productName: { en: "Oscar", fr: "Oscar" },
    productSubheading: { en: "Slim Wall Sconce", fr: "Appliques Murales" },
    productDescriptionTitle: { en: "Product Description", fr: "Description du produit" },
    productDescription: {
      en:
        "Elevate your space with the Oscar series Vanity Wall Sconce. This minimalist fixture provides a warm, even glow with energy efficiency, blending seamlessly into hallways, living rooms, or bedrooms.",
      fr:
        "Rehaussez votre espace avec l'applique murale pour meuble-lavabo de la série Oscar. Ce luminaire minimaliste diffuse une lumière chaleureuse et uniforme, tout en étant écoénergétique, et s'intègre harmonieusement dans les corridors, les salons ou les chambres.",
    },

    downloadsTitle: { en: "Downloads", fr: "Téléchargements" },
    specSheet: { en: "Spec Sheet", fr: "Fiche technique" },
    installationGuide: { en: "Installation Guide", fr: "Guide d'installation" },
    sellSheet: { en: "Sell Sheet", fr: "Fiche de vente" },
    iesFile: { en: "IES File", fr: "Fichier IES" },
    productVideo: { en: "Product Video", fr: "Vidéo du produit" },

    productFeaturesTitle: { en: "Features", fr: "Caractéristiques" },
    bodyAndCompositionTitle: { en: "Body & Composition", fr: "Corps & composition" },
    bodyAndCompositionList: {
      en: [
        '14" Durable Aluminum Construction'
      ],
      fr: [
        "Construction robuste en aluminium de 35,5 cm"
      ],
    },

    availableFinishesTitle: { en: "Available Finishes", fr: "Finitions disponibles" },
    blackFinish: { en: "Black", fr: "Noire" },
    whiteFinish: { en: "White", fr: "Blanc" },
    bronzeFinish: { en: "Bronze", fr: "Bronze" },
    silverFinish: { en: "Silver", fr:  "Argent"},
    nickelFinish: { en: "Brushed Nickel", fr: "Brushed Nickel" },
    customFinish: { en: "Custom", fr: "Personnalisé" },

    operatingTempTitle: { en: "Environmental/Operating Temperature:", fr: "Température d'exploitation/environnementale:" },
    operatingTempList: { en: ["-20°C to 40°C | -4°F to 104°F"], fr: ["-20°C to 40°C | -4°F to 104°F"] },

    lifeHoursTitle: { en: "Rated Lifetime Hours", fr: "Durée de vie" },
    lifeHoursList: { en: ["L70(hrs): > 50,000 hrs"], fr: ["Durée de vie nominale L70 (heures): > 50 000 heures"] },

    certificationsAndComplianceTitle: { en: "Certifications & Compliance", fr: "Certifications & Conformités" },
    certificationsAndComplianceList: { en: ["Certifications: cETLus, JA 8, Damp Location Rated"], fr: ["Certifications: cETLus, JA 8, Damp Location Rated"] },

    construction: {en: "Construction", fr: "Construction"},
    model1W: {en: 'Width: 5" (127mm)', fr: "Largeur : 127 mm"},
    model1L: {en: 'Mounting Length: 5" (127mm)', fr: "Longueur de montage : 127 mm"},
    model1D: {en: 'Total Length: 14.0" (356mm)', fr: "Longueur totale : 356 mm"},

    warrantyTitle: { en: "Warranty", fr: "Garantie" },
    warrantyList: { en: ["10-Year Limited Warranty"], fr: ["Garantie limitée de 10 ans"] },

    specificationsTitle: { en: "Specifications", fr: "Spécifications" },
    voltage: { en: "Voltage", fr: "Tension" },
    wattageSelectable: { en: "Wattage Selectable", fr: "Puissance sélectionnable" },
    wattageDetails: { en: ["16W"], fr: ["16W"]},
    efficacy: { en: "Efficacy", fr: "Efficacité" },
    efficacyValue: { en: "125 lm/W", fr: "125 lm/W" },
    cctSelectable: { en: "CCT Selectable", fr: "Température de couleur sélectionnable" },
    cctValue: { en: "27/30/35/40/5000K", fr: "27/30/35/40/5000 K" },
    cri: { en: "CRI", fr: "IRC" },
    criValue: { en: ">90", fr: ">90" },
    lumens: { en: "Lumens", fr: "Lumens" },
    lumensValue: { en: "Up to 1,000 lm", fr: "Jusqu'à 1,000 lm" },
    beamAngle: { en: "Beam Angle", fr: "Angle du faisceau" },
    beamAngleValue: { en: "110°", fr: "110°" },
    ugr: { en: "ugr", fr: "ugr" },
    ugrValue: { en: "As low as 18.7", fr: "Aussi bas que 18,7" },
    dimming: { en: "Dimming", fr: "Gradation" },
    dimmingValue: { en: "120V TRIAC Dimming", fr: "Gradation TRIAC 120 V" },
    mounting: { en: "Mounting", fr: "Montage" },
    mountingValue: { en: "Wall Mount", fr: "Murale" },
    dimensions: {en: "Dimensions", fr: "Dimensions"},
    dimensionsValue1: {en: "14.2” W x 9.3” L x 6” H (360.8 x 235.5 x 153mm)", fr: "14,2 po (360,8 mm) L x 9,3 po (235,5 mm) x 6 po (153 mm) Profondeur"},

    zetaModelsTitle: { en: "Oscar Models", fr: "Modèles Oscar" },
    modelAName: { en: "Black", fr: "Noire" },
    modelBName: { en: "Brushed Nickel", fr: "Brushed Nickel" },

    relatedProduct1Desc: { en: "Vanity Bar Light", fr: "Luminaire Pour Meuble-Lavabo" },

    footerContactTitle: { en: "Contact", fr: "Contact" },
    footerNavigationTitle: { en: "Navigation", fr: "Navigation" },
  };

  const elementsToTranslate = document.querySelectorAll("[data-key]");
  const btnEn = document.getElementById("lang-en");
  const btnFr = document.getElementById("lang-fr");
  
  const LANGUAGE_STORAGE_KEY = "preferredLanguage";
  
  function getStoredLanguage() {
    try {
      return localStorage.getItem(LANGUAGE_STORAGE_KEY);
    } catch {
      return null;
    }
  }
  
  function persistLanguage(lang) {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // localStorage may be unavailable; ignore errors
    }
  }
  
  // Store current language
  let currentLang = getStoredLanguage() || "en";
  
  function updateLanguage(lang) {
    elementsToTranslate.forEach(el => {
      const key = el.getAttribute("data-key");
      if (!key) return;
      const translation = translations[key];
      if (!translation) return;
  
      let text = translation[lang];
      if (!text && lang === "fr-CA") text = translation["fr"];
      if (!text) text = translation["en"];
  
      el.textContent = text;
    });
    
  
    document.documentElement.lang = lang;
  
    if (btnEn && btnFr) {
      if (lang === "en") {
        btnEn.classList.add("active");
        btnEn.setAttribute("aria-pressed", "true");
        btnFr.classList.remove("active");
        btnFr.setAttribute("aria-pressed", "false");
      } else {
        btnFr.classList.add("active");
        btnFr.setAttribute("aria-pressed", "true");
        btnEn.classList.remove("active");
        btnEn.setAttribute("aria-pressed", "false");
      }
    }
  
    persistLanguage(lang);
    currentLang = lang;
  }
  
  btnEn?.addEventListener("click", () => updateLanguage("en"));
  btnFr?.addEventListener("click", () => updateLanguage("fr"));
  
  
  // Load footer dynamically and translate it after load
  fetch('/footer.html')
    .then(response => response.text())
    .then(data => {
      document.getElementById('footer-placeholder').innerHTML = data;
  
      // Update elementsToTranslate to include newly loaded footer elements with data-key
      const newElements = document.querySelectorAll("#footer-placeholder [data-key]");
      // Recreate combined array of elements to translate
      const combinedElements = [...elementsToTranslate, ...newElements];
      elementsToTranslate.forEach = combinedElements.forEach.bind(combinedElements);
      elementsToTranslate.length = combinedElements.length;
      for (let i = 0; i < combinedElements.length; i++) {
        elementsToTranslate[i] = combinedElements[i];
      }
  
      // Now update language on the newly loaded footer content
      updateLanguage(currentLang);
  
      // Initialize VANTA effect on footer after it is loaded
      setVanta();
    })
    .catch(err => console.error('Failed to load footer:', err));
  
  // Initial language set
  updateLanguage(currentLang);
  });


document.addEventListener("DOMContentLoaded", () => {
const scrollElements = document.querySelectorAll(".scroll-animate");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const el = entry.target;
    if (entry.isIntersecting) {
      // Add visible class when element enters viewport
      el.classList.add("visible");
    } else {
      // Remove visible class when element leaves viewport
      el.classList.remove("visible");
    }
  });
}, {
  threshold: 0.1
});

scrollElements.forEach((el) => {
  observer.observe(el);
});
});




document.addEventListener("DOMContentLoaded", () => {
const animateElements = document.querySelectorAll(".scroll-animate, .fade-animate");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const el = entry.target;
    if (entry.isIntersecting) {
      el.classList.add("visible");
    } else {
      el.classList.remove("visible");
    }
  });
}, {
  threshold: 0.1
});

animateElements.forEach((el) => observer.observe(el));
});


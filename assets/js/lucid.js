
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
const GREY = [96, 96, 96]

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
  const longBlend = blendDistance * 2; // customize this as needed

if (ref < top - blendDistance) {
colorRGB = WHITE;
} else if (ref >= top - blendDistance && ref < top) {
const t = (ref - (top - blendDistance)) / blendDistance;
colorRGB = mix(WHITE, BLACK, clamp(t, 0, 1));
} else if (ref >= top && ref <= bottom) {
colorRGB = BLACK;
} else if (ref > bottom && ref <= bottom + blendDistance) {
const t = (ref - bottom) / blendDistance;
colorRGB = mix(BLACK, GREY, clamp(t, 0, 1));
} else if (ref > bottom + blendDistance * 2 && ref <= bottom + blendDistance * 2 + longBlend) {
const t = (ref - (bottom + blendDistance * 2)) / longBlend;
colorRGB = mix(GREY, WHITE, clamp(t, 0, 1));
} else if (ref > bottom + blendDistance * 2 + longBlend) {
colorRGB = WHITE;
} else {
colorRGB = GREY;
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

    productName: { en: "Lucid", fr: "Lucid" },
    productSubheading: { en: "Bi-Directional Pendant", fr: "Luminaire Rectangulaire Bidirectionnel" },
    productDescriptionTitle: { en: "Product Description", fr: "Description du produit" },
    productDescription: {
      en:
        "Transform your space with the Rectangular Bi-Directional Pendant Luminaire, featuring a transparent lens for glare-free task lighting and a refined direct/indirect design. Its light guide plate distributes 50% downward and 50% upward, creating a soft ceiling glow with seamless, dot-free illumination that evokes the natural ambiance of a skylight.",
      fr:
        "Transformez votre espace avec la suspension rectangulaire bidirectionnelle. Dotée d'une lentille transparente pour un éclairage direct/indirect sans éblouissement, elle offre un design raffiné. Son guide lumineux diffuse la lumière à 50 % vers le bas et à 50 % vers le haut, créant une douce lumière au plafond, avec un éclairage continu et sans points lumineux, évoquant l'ambiance naturelle d'un puits de lumière.",
    },

    downloadsTitle: { en: "Downloads", fr: "Téléchargements" },
    specSheet: { en: "Spec Sheet", fr: "Fiche technique" },
    installationGuide: { en: "Installation Guide", fr: "Guide d'installation" },
    sellSheet: { en: "Sell Sheet", fr: "Fiche de vente" },
    iesFile: { en: "IES File", fr: "Fichier IES" },
    productVideo: { en: "Product Video", fr: "Vidéo du produit" },

    productFeaturesTitle: { en: "Product Features", fr: "Caractéristiques du produit" },
    bodyAndCompositionTitle: { en: "Body & Composition", fr: "Corps & composition" },
    bodyAndCompositionList: {
      en: [
        "A sleek white aluminum frame integrated with the clear light guide plate makes a sophisticated design statement, even when not illuminated",
      ],
      fr: [
        "Un élégant cadre en aluminium blanc, intégré à la plaque guide-lumière transparente, confère un design sophistiqué, même lorsqu'il est éteint",          ],
    },

    bodyAndCompositionList2: {
      en: [
        "Clear PMMA light guide plate distributes light evenly, with 50% directed downward and 50% upward, creating an elegant, glare-free up/down ceiling illumination",
      ],
      fr: [
       "La plaque guide-lumière transparente en PMMA diffuse la lumière uniformément, 50 % vers le bas et 50 % vers le haut, créant ainsi un éclairage de plafond élégant et sans éblouissement.",
      ],
    },


    availableFinishesTitle: { en: "Available Finishes", fr: "Finitions disponibles" },
    blackFinish: { en: "Black", fr: "Noire" },
    whiteFinish: { en: "White", fr: "Blanc" },
    bronzeFinish: { en: "Bronze", fr: "Bronze" },
    silverFinish: { en: "Silver", fr:  "Argent"},
    customFinish: { en: "Custom", fr: "Personnalisé" },

    operatingTempTitle: { en: "Environmental/Operating Temperature:", fr: "Température d'exploitation/environnementale:" },
    operatingTempList: { en: ["-20°C to +45°C | -4°F to +113°F"], fr: ["-20°C à +45°C | -4°F à +113°F"] },

    lifeHoursTitle: { en: "Life Hours", fr: "Durée de vie" },
    lifeHoursList: { en: ["Rated Lifetime L70(hrs): > 100,000 hrs"], fr: ["Durée de vie nominale L70 (heures): > 100 000 heures"] },

    certificationsAndComplianceTitle: { en: "Certifications & Compliance", fr: "Certifications & Conformités" },
    certificationsAndComplianceList: { en: ["Certifications: DLC Premium, cETLus, IP20"], fr: ["Certifications: DLC Premium, cETLus, IP20"] },

    warrantyTitle: { en: "Warranty", fr: "Garantie" },
    warrantyList: { en: ["10-Year Limited"], fr: ["Garantie limitée de 10 ans"] },

    construction: {en: "Construction", fr: "Construction"},
    model1Wi: {en: 'Width: 11.7" (297mm)', fr: "Largeur : 297 mm"},
    model1H: { en: "Height: 0.95\" (24mm)", fr: "Hauteur : 24 mm" },
    model1We: { en: "Weight: 3.5 lbs (1.58 kg)", fr: "Poids : 3,5 lbs" },
    model1L: {en: 'Length: 47.2" (1198mm)', fr: "Longueur : 1198 mm"},


    specificationsTitle: { en: "Specifications", fr: "Spécifications" },
    voltage: { en: "Voltage", fr: "Tension" },
    wattageSelectable: { en: "Wattage Selectable", fr: "Puissance sélectionnable" },
    wattageDetails: { en: ["40W"], fr: ["40W"]},
    efficacy: { en: "Efficacy", fr: "Efficacité" },
    efficacyValue: { en: "134 lm/W", fr: "134 lm/W" },
    cctSelectable: { en: "CCT Selectable", fr: "Température de couleur sélectionnable" },
    cctValue: { en: "35/40/5000K", fr: "35/40/5000 K" },
    cri: { en: "CRI", fr: "IRC" },
    criValue: { en: ">82", fr: ">82" },
    lumens: { en: "Lumens", fr: "Lumens" },
    lumensValue: { en: "Up to 5,368 lm", fr: "Jusqu'à 5,368 lm" },
    dimming: { en: "Dimming", fr: "Gradation" },
    dimmingValue: { en: "0-10V Dimming", fr: "Gradation 0-10 V" },
    mounting: { en: "Mounting", fr: "Montage" },
    mountingValue: { en: "Suspended, Continuous Run", fr: "Suspension, Fonctionnement continu" },
    dimensions: {en: "Dimensions", fr: "Dimensions"},
    dimensionsValue1: {en: "47.2” x 11.7” x 0.95” H (1198 x 297 x 24 mm)", fr: "47.2” x 11.7” x 0.95” H (1198 x 297 x 24 mm)"},

    zetaModelsTitle: { en: "Lucid Model", fr: "Modèle Lucid" },
    modelAName: { en: "Direct / Indirect Distribution", fr: "Distribution directe/indirecte" },
    modelAPartNumber: { en: "R33401", fr: "R33401"},
    modelBName: { en: "Continous Run", fr: "Fonctionnement continu" },
    modelBPartNumber: { en: "R33401", fr: "R33401"},
    modelCName: { en: "Indirect Distribution", fr: "Distribution indirecte" },
    modelCPartNumber: { en: "R33401", fr: "R33401"},

    availableCCT: {en: "Selectable Color Temperature", fr: "Température de couleur sélectionnable"},

    relatedProduct1Desc: { en: "X", fr: "X" },
    relatedProduct2Desc: { en: "Hexagon", fr: "Hexagone" },
    relatedProduct3Desc: { en: "Linear Strip", fr: "Bande linéaire" },
    relatedProduct4Desc: { en: "Ring Fixtures", fr: "Ring Fixtures" },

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


document.addEventListener("DOMContentLoaded", () => {
  const connectorBtns = Array.from(document.querySelectorAll(".connectors-section .connector-btn"));
  const swiperContainer = document.querySelector(".connectors-image-swiper");

  if (!swiperContainer) return;
  if (typeof Swiper === "undefined") {
    console.warn("Swiper is not loaded. Connectors slider will not initialize.");
    return;
  }

  // Initialize connectors swiper (one slide per image)
  const connectorsSwiper = new Swiper(swiperContainer, {
    speed: 600,
    effect: "fade",
    fadeEffect: { crossFade: true },
    loop: false,
    slidesPerView: 1,
    allowTouchMove: true,
    // Ensure keyboard access
    keyboard: { enabled: true, onlyInViewport: true },
  });

  // Map buttons by their numeric data-index
  const btnMap = new Map();
  connectorBtns.forEach((btn) => {
    const idx = parseInt(btn.getAttribute("data-index"), 10);
    if (!Number.isFinite(idx)) return;
    btnMap.set(idx, btn);
  });

  // Ensure slides exist for indices 0..maxIndex
  const slides = swiperContainer.querySelectorAll(".swiper-slide");
  const slideCount = slides.length;
  const maxBtnIndex = Math.max(...Array.from(btnMap.keys()));
  if (maxBtnIndex >= slideCount) {
    console.warn(`Connectors: highest button index (${maxBtnIndex}) exceeds slide count (${slideCount}). Add slides or adjust button indices.`);
  }

  // Helper: clear active state on all buttons and set on the matched one
  function setActiveButton(index) {
    connectorBtns.forEach((btn) => {
      const btnIndex = parseInt(btn.getAttribute("data-index"), 10);
      const isActive = btnIndex === index;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  }

  // Initialize: prefer starting at slide 0 if it exists
  const initialIndex = 0;
  connectorsSwiper.slideTo(initialIndex, 0);
  setActiveButton(initialIndex);

  // Click handlers for all buttons (both top and bottom)
  connectorBtns.forEach((btn) => {
    btn?.addEventListener("click", (e) => {
      e.preventDefault();
      const index = parseInt(btn.getAttribute("data-index"), 10);
      if (!Number.isFinite(index)) return;
      // If the index is within range, move the swiper to that slide
      if (index >= 0 && index < slideCount) {
        connectorsSwiper.slideTo(index);
        setActiveButton(index);
      } else {
        console.warn(`Connector button index ${index} is out of slide range (0..${slideCount - 1}).`);
      }
    });
  });

  // Keep buttons in sync with slide changes (keyboard / swipe)
  connectorsSwiper.on("slideChange", () => {
    setActiveButton(connectorsSwiper.activeIndex);
  });

  // Accessibility: allow left/right arrow to navigate and update buttons
  document.addEventListener("keydown", (e) => {
    if (document.activeElement && document.activeElement.matches(".connector-btn")) return;
    if (e.key === "ArrowLeft") {
      connectorsSwiper.slidePrev();
    } else if (e.key === "ArrowRight") {
      connectorsSwiper.slideNext();
    }
  });

  // If images or DOM change, update Swiper and re-sync
  const ro = new MutationObserver(() => {
    connectorsSwiper.update();
  });
  ro.observe(swiperContainer, { childList: true, subtree: true });
});


document.addEventListener("DOMContentLoaded", () => {
  const swatchButtons = document.querySelectorAll(".swatch-pill .swatch-btn");
  const selectedText = document.getElementById("selected-cct-text");

  const temperatureLabels = ["Off", "3000K", "4000K", "5000K"];

  // Initialize Swiper separately if it exists
  const swiperContainer = document.querySelector(".connectors-image-swiper");
  let connectorsSwiper = null;
  if (swiperContainer && typeof Swiper !== "undefined") {
    connectorsSwiper = new Swiper(swiperContainer, {
      speed: 600,
      effect: "fade",
      fadeEffect: { crossFade: true },
      loop: false,
      slidesPerView: 1,
      allowTouchMove: true,
      keyboard: { enabled: true, onlyInViewport: true },
    });

    // Sync active swatch when slide changes
    connectorsSwiper.on("slideChange", () => {
      const activeIndex = connectorsSwiper.activeIndex;
      updateActiveSwatch(activeIndex);
    });
  }

  function updateActiveSwatch(index) {
    swatchButtons.forEach((btn, idx) => {
      const isActive = idx === index;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-checked", isActive ? "true" : "false");
    });
    selectedText.textContent = temperatureLabels[index] || "";
  }

  swatchButtons.forEach((btn, idx) => {
    btn?.addEventListener("click", () => {
      if (connectorsSwiper) {
        connectorsSwiper.slideTo(idx);
      }
      updateActiveSwatch(idx);
    });
  });

  // Initialize active swatch and text
  updateActiveSwatch(0);
});

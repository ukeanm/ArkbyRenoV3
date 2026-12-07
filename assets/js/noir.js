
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
  document.querySelectorAll(".reno-value-title").forEach((title) => {
    if (title.dataset.animated === "1") return;
    const text = title.textContent;
    title.textContent = "";

    const inner = document.createElement("span");
    inner.className = "reno-value-inner";
    inner.textContent = text;

    const underline = document.createElement("span");
    underline.className = "reno-underline";

    title.appendChild(inner);
    title.appendChild(underline);

    title.dataset.animated = "1";
  });

  const options = { threshold: 0.45 };
  let lastY = window.scrollY;

  function setVisible(title) {
    title.classList.remove("hide");
    title.classList.add("visible");
  }
  function setHide(title) {
    title.classList.remove("visible");
    title.classList.add("hide");
  }

  const observer = new IntersectionObserver(function (entries, obs) {
    entries.forEach((entry) => {
      let currY = window.scrollY;
      let scrollDown = currY >= lastY;
      lastY = currY;

      if (entry.isIntersecting && entry.intersectionRatio > 0.3 && scrollDown) {
        setVisible(entry.target);
      } else if (!entry.isIntersecting && !scrollDown) {
        setHide(entry.target);
      }
    });
  }, options);

  document.querySelectorAll(".reno-value-title").forEach((title) => observer.observe(title));
  document.querySelectorAll(".reno-value-title").forEach(setHide);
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

    productName: { en: "Noir", fr: "Noir" },
    productSubheading: { en: "Decorative Dot Ceiling Fixture", fr: "Luminaires décoratifs à points pour plafond" },
    productDescriptionTitle: { en: "Product Description", fr: "Description du produit" },
    productDescription: {
      en:
        'The Noir Series Decorative Dot Ceiling Fixture delivers sleek architectural design with efficient performance. Its low-profile flush mount blends seamlessly into ceilings, offering long-lasting LED illumination and modern elegance for contemporary spaces.',
      fr:
        "Le plafonnier décoratif Dot de la série Noir allie design architectural épuré et performances performantes. Son montage encastré discret s'intègre parfaitement aux plafonds, offrant un éclairage DEL longue durée et une élégance moderne pour les espaces contemporains.",
    },

    downloadsTitle: { en: "Downloads", fr: "Téléchargements" },
    specSheet: { en: "Spec Sheet", fr: "Fiche technique" },
    installationGuide: { en: "Installation Guide", fr: "Guide d'installation" },
    sellSheet: { en: "Sell Sheet", fr: "Fiche de vente" },
    iesFile: { en: "IES File", fr: "Fichier IES" },


    productFeaturesTitle: { en: "Product Features", fr: "Caractéristiques du produit" },
    bodyAndCompositionTitle: { en: "Body & Composition", fr: "Corps & composition" },
    bodyAndCompositionList: {
      en: [
        "Injection-molded, UV-rated acrylic diffuser enhances brightness"
      ],
      fr: [
        "Boîtier Diffuseur en acrylique moulé par injection résistant aux UV pour une luminosité accrue."]
    },

    bodyAndCompositionList2: {
      en: [
        "Mounts on the ceiling or wall in all orientations, with a safety lock that prevents slippage."
      ],
      fr: [
        "Se fixe au plafond ou au mur dans toutes les orientations, avec un verrou de sécurité qui empêche tout glissement."]
    },


    availableFinishesTitle: { en: "Available Finishes", fr: "Finitions disponibles" },
    blackFinish: { en: "Black", fr: "Noire" },
    whiteFinish: { en: "White", fr: "Blanc" },
    bronzeFinish: { en: "Bronze", fr: "Bronze" },
    silverFinish: { en: "Silver", fr:  "Argent"},
    nickelFinish: { en: "Brushed Nickel", fr: "Brushed Nickel" },
    customFinish: { en: "Custom", fr: "Personnalisé" },

    
    operatingTempTitle: { en: "Environmental/Operating Temperature:", fr: "Température d'exploitation/environnementale:" },
    operatingTempList: { en: ["-20°C to +40°C | -4°F to +104°F"], fr: ["-20°C to +40°C | -4°F to +104°F"] },

    lifeHoursTitle: { en: "Rated Lifetime Hours", fr: "Durée de vie" },
    lifeHoursList: { en: ["L70(hrs): > 50,000 hrs"], fr: ["L70 (heures): > 50 000 heures"] },

    certificationsAndComplianceTitle: { en: "Certifications & Compliance", fr: "Certifications & Conformités" },
    certificationsAndComplianceList: { en: "Certifications: ceTLus, IP65", fr: "Certifications: ceTLus, IP65"},

    warrantyTitle: { en: "Warranty", fr: "Garantie" },
    warrantyList: { en: ["10-Year Limited"], fr: ["Garantie limitée de 10 ans"] },

    construction: {en: "Construction", fr: "Construction"},
    model1: {en: '5" Model', fr: "Modèle 5 po"},
    model1W: {en: 'Width: 5.5" (138mm)', fr: "Largeur : 138 mm"},
    model1L: {en: 'Length: 1.57" (40mm)', fr: "Longueur : 40 mm"},

    model2: {en: '7" Model', fr: "Modèle 7 po"},
    model2W: {en: 'Width: 7" (178mm)', fr: "Largeur : 178 mm"},
    model2L: {en: 'Length: 1.57" (40mm)', fr: "Longueur : 40 mm"},

    model3: {en: '12" Model', fr: "Modèle 12 po"},
    model3W: {en: 'Width: 12" (305mm)', fr: "Largeur : 305 mm"},
    model3L: {en: 'Length: 1.57" (40mm)', fr: "Longueur : 40 mm"},

    beamAngle: { en: "Beam Angle", fr: "Angle du faisceau" },
    beamAngleValue: { en: "110°", fr: "110°" },

    specificationsTitle: { en: "Specifications", fr: "Spécifications" },
    voltage: { en: "Voltage", fr: "Tension" },
    wattageSelectable: { en: "Wattage Selectable", fr: "Puissance sélectionnable" },
    wattageDetails: { en: ["5\": 10W"], fr: ["5\" : 10 W"]},
    wattageDetails2: { en: ["7\": 15W; 12\": 22W"], fr: ["7\" : 15 W; 12\" : 22 W"] },
    wattageDetails3: { en: ["12\": 24W"], fr: ["12\" : 24 W"]},
    efficacy: { en: "Efficacy", fr: "Efficacité" },
    efficacyValue: { en: "Up to 62 lm/W", fr: "Jusqu'à 62 lm/W" },
    cctSelectable: { en: "CCT Selectable", fr: "Température de couleur sélectionnable" },
    cctValue: { en: "27/30/35/40/5000K", fr: "27/30/35/40/5000 K" },
    cri: { en: "CRI", fr: "IRC" },
    criValue: { en: ">90", fr: ">90" },
    lumens: { en: "Lumens", fr: "Lumens" },
    lumensValue: { en: "5\": 600 lm", fr: "5\" : 600 lm" },
    lumensValue2: { en: "7\": 1000 lm; 12\": 1500 lm", fr: "7\" : 1000 lm; 12\" : 1500 lm" },
    lumensValue3: { en: "12\": 1500 lm", fr: "12\" : 1500 lm" },
    dimming: { en: "Dimming", fr: "Gradation" },
    dimmingValue: { en: "120V TRIAC Dimming", fr: "Variateur TRIAC 120 V" },
    mounting: { en: "Mounting", fr: "Montage" },
    mountingValue: { en: "Ceiling", fr: "Plafond" },
    mountingValue2: { en: "Wall", fr: "Mur" },
    dimensions: {en: "Dimensions", fr: "Dimensions"},
    

    multiCctTitle: { en: "Selectable Color Temperatures (CCT)", fr: "Températures de couleur sélectionnables (CCT)" },

    zetaModelsTitle: { en: "Noir Models", fr: "Modèles Noir" },
    modelAName: { en: '5"', fr: '5"' },
    modelAPartNumber: { en: "Available in Black & Brushed Nickel", fr: "Disponible en noir et nickel brossé" },
    modelBName: { en: '7"', fr: '7"' },
    modelBPartNumber: { en: "Available in Black & Brushed Nickel", fr: "Disponible en noir et nickel brossé" },
    modelCName: { en: '12"', fr: '12"' },
    modelCPartNumber: { en: "Available in Black & Brushed Nickel", fr: "Disponible en noir et nickel brossé" },
  
    availableCCT: { en: "Selectable Color Temperature", fr: "Température de couleur sélectionnable"},

    relatedProductsTitle: { en: "Related Products", fr: "Produits associés" },
    relatedProduct1Desc: { en: "Square Gimbal", fr: "Gimbal carré" },
    relatedProduct2Desc: { en: "Circle Gimbal", fr: "Gimbal rond" },
    relatedProduct3Desc: { en: "Architectural Downlight", fr: "Projecteur encastré architectural" },
    relatedProduct4Desc: { en: "Track Head", fr: "Projecteurs sur rail à DEL" },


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

  const temperatureLabels = ["2700K", "3000K", "3500K", "4000K", "5000K"];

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

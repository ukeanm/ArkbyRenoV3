
document.addEventListener("DOMContentLoaded", () => {
  const translations = {

    // add other keys if needed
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

    productName: { en: "Lumaflex", fr: "Lumaflex" },
    productSubheading: { en: "Neon Strip", fr: "Bandes Néon" },
    productDescriptionTitle: { en: "Product Description", fr: "Description du produit" },
    productDescription: {
      en:
        "The Lumaflex Series Top Bend LED Neon Strip is a unique vertical bending direction curves across the top of the flat light surface and is perfect for circles, contours and side-emitting light. The flexible, square shaped silicone encapsulated diffuser shines a vivid line of light with a 120° beam distribution. It is ideal for building outlines, facades, signage and exterior architectural accents.",
      fr:
        "La bande de néon Top Bend à DEL de série Lumaflex présente une courbure verticale unique sur le dessus de la surface lumineuse plate. C’est une solution parfaite pour les cercles, les contours et la lumière à émission latérale. Le diffuseur flexible, de forme carrée, encapsulé dans du silicone, diffuse une ligne lumineuse vive avec un faisceau de 120°. Cette bande est idéale pour les contours des bâtiments, les façades, la signalisation et les accents architecturaux extérieurs.",
    },

    downloadsTitle: { en: "Downloads", fr: "Téléchargements" },
    specSheet: { en: "Spec Sheet", fr: "Fiche technique" },
    installationGuide: { en: "Installation Guide", fr: "Guide d'installation" },
    sellSheet: { en: "Sell Sheet", fr: "Fiche de vente" },
    iesFile: { en: "IES Files", fr: "Fichiers IES" },

    productFeaturesTitle: { en: "Product Features", fr: "Caractéristiques du produit" },
    bodyAndCompositionTitle: { en: "Body & Composition", fr: "Corps & composition" },
    bodyAndCompositionList: {
      en: [
        "Versatile, field-cuttable (at any length) installation and endcaps sealed by gluing process",
      ],
      fr: [
        "Installation polyvalente, découpage sur place (à n’importe quelle longueur) et embouts scellés par collage",
      ],
    },

    bodyAndCompositionList2: {
      en: [
        "Dimmable with with PWM signal",
      ],
      fr: [
        "Intensité réglable avec signal MID"
      ],
    },

    bodyAndCompositionList3: {
      en: [
        "Three connector options: tail, side, and bottom",
      ],
      fr: [
        "Trois options de connexion : par l’extrémité, le côté ou le bas"
      ],
    },

    availableFinishesTitle: { en: "Available Finishes", fr: "Finitions disponibles" },
    blackFinish: { en: "Black ", fr: "Noire" },
    whiteFinish: { en: "White", fr: "Blanc" },
    bronzeFinish: { en: "Bronze", fr: "Bronze" },
    silverFinish: { en: "Silver", fr:  "Argent"},
    customFinish: { en: "Custom", fr: "Personnalisé" },

    controlsTitle: { en: "Controls", fr: "Commandes" },
    controlsList: {
      en: ["0-10V Dimming", "TRIAC Dimming"],
      fr: ["Gradation 0-10V", "Gradation TRIAC"],
    },

    ratingsAndEnvironmentalPerformanceTitle: {
      en: "Ratings & Environmental Performance",
      fr: "Performances et certifications environnementales",
    },
    operatingTempList: { en: ["Operating Temperature: -4°F to +113°F (-20°C to +45°C)"], fr: ["Température d'exploitation : -4°F to +113°F (-20°C to +45°C)"] },

    lifeHoursTitle: { en: "Life Hours", fr: "Durée de vie" },
    lifeHoursList: { en: ["Rated Lifetime L70(hrs): > 50,000 hrs"], fr: ["Durée de vie nominale L70 (heures): > 50 000 heures"] },

    certificationsAndComplianceTitle: { en: "Certificiations & Compliance", fr: "Certifications & Conformités" },
    certificationsAndComplianceList: { en: ["Certificiations: UL, RoHs Compliant, IK08, IP67"], fr: ["Certificiations: UL, RoHs Compliant, IK08, IP67"] },

    warrantyTitle: { en: "Warranty", fr: "Garantie" },
    warrantyList: { en: ["5-Year Limited Warranty"], fr: ["Garantie limitée de 5 ans"] },

    construction: {en: "Construction", fr: "Construction"},
    model1Wi: {en: 'Width: 0.51" (13mm)', fr: "Largeur : 13 mm"},
    model1L: {en: 'Length: 0.51" (13mm)', fr: "Longueur : 13 mm"},
    model1WL: {en: 'Wire Length: 11.8" (300mm)', fr: "Longueur du fil : 300 mm"},
    model1WL: {en: 'Roll Length: 16.4 Ft (5.0m)', fr: "Longueur du rouleau :  5,0 m"},



    specificationsTitle: { en: "Specifications", fr: "Spécifications" },
    voltage: { en: "Voltage", fr: "Tension" },
    wattageSelectable: { en: "Wattage", fr: "Puissance" },
    wattageDetails: { en: "4.27W/ft (fixed)", fr: "4,27 W/pi (fixe)" },
    efficacy: { en: "Efficacy", fr: "Efficacité" },
    efficacyValue: { en: "Up to 110 lm/W", fr: "Jusqu'à 110 lm/W" },
    cctSelectable: { en: "CCT Options", fr: "Options de température de couleur" },
    cctValue: { en: "R11001: 2700K; R11003: 3000K; R11005: 4000K (fixed per model)", fr: "R11001 : 2700 K; R11003 : 3000 K; R11005 : 4000 K (fixe selon le modèle)" },
    cri: { en: "CRI", fr: "IRC" },
    criValue: { en: "90", fr: "90" },
    lumens: { en: "Lumens", fr: "Lumens" },
    lumensValue: { en: "Up to 244 lm/ft", fr: "Jusqu'à 244 lm/pi" },
    beamAngle: { en: "Beam Angle", fr: "Angle du faisceau" },
    beamAngleValue: { en: "120°", fr: "120°" },
    dimming: { en: "Dimming", fr: "Gradation" },
    dimmingValue: { en: "PWM", fr: "PWM" },
    mounting: { en: "Mounting", fr: "Montage" },
    mountingValue: { en: "Via Brackets or Aluminum Channel", fr: "Supports ou profilés en aluminium" },
    dimensions: {en: "Dimensions", fr: "Dimensions"},
   

    availableCCT: { en: "Color Temperature Options (fixed per model)", fr: "Options de température de couleur (fixe selon le modèle)" },

    multiCctTitle: { en: "Color Temperature Options (fixed per model)", fr: "Options de température de couleur (fixe selon le modèle)" },

    zetaModelsTitle: { en: "Clessidra Models", fr: "Modèles Clessidra" },
    modelAName: { en: "Black", fr: "Noir" },
    modelAPartNumber: { en: "R31408", fr: "R31408" },
    modelBName: { en: "Silver", fr: "Argent" },
    modelBPartNumber: { en: "R31409", fr: "R31409" },
    
    availableCCT: { en: "Color Temperature Options (fixed per model)", fr: "Options de température de couleur (fixe selon le modèle)" },
    button1: {en: "2700K", fr: "2700 K"},
    button2: {en: "3000K", fr: "3000 K"},
    button3: {en: "4000K", fr: "4000 K"},
    button4: {en: "White", fr: "Blanc"},
    button5: {en: "Blue", fr: "Bleue"},
    button6: {en: "Green", fr: "Verte"},
    button7: {en: "Red", fr: "Rouge"},
    button8: {en: "RGB", fr: "RVB"},


    relatedProductsTitle: { en: "Related Products", fr: "Produits associés" },
    relatedProduct1Name: { en: "Fusion", fr: "Fusion" },
    relatedProduct1Desc: { 
      en: "Cylinder Wall Sconce",
      fr: "Applique Murale Cylindrique",
    },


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
  const swatchButtons = document.querySelectorAll(".swatch-pill .swatch-btn");
  const selectedText = document.getElementById("selected-cct-text");

  const temperatureLabels = ["2700K", "3000K", "4000K", "White", "Blue", "Green", "Red", "RGB"];

  // Initialize Swiper for connectors-image-swiper, only once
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

  // Initialize active swatch and text to first slide
  updateActiveSwatch(0);
});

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

  productName: { en: "Halo", fr: "Halo" },
  productSubheading: { en: "Double-Arm Post Top", fr: "Style À Deux Bras" },
  productDescriptionTitle: { en: "Product Description", fr: "Description du produit" },
  productDescription: {
    en:
      "The RENO Post Top Fixture delivers high-quality, energy-saving illumination with long life, combining security and architectural appeal for commercial spaces such as parking lots, walkways, and parks.",
    fr:
      "Le luminaire de poteau RENO offre un éclairage de haute qualité, économe en énergie et longue durée de vie, alliant sécurité et attrait architectural pour les espaces commerciaux tels que les stationnements, les allées et les parcs.",
  },

  downloadsTitle: { en: "Downloads", fr: "Téléchargements" },
  specSheet: { en: "Spec Sheet", fr: "Fiche technique" },
  installationGuide: { en: "Installation Guide", fr: "Guide d'installation" },
  sellSheet: { en: "Sell Sheet", fr: "Fiche de vente" },
  iesFile: { en: "IES File", fr: "Fichier IES" },

  productFeaturesTitle: { en: "Features", fr: "Caractéristiques" },
  bodyAndCompositionTitle: { en: "Body & Composition", fr: "Corps & composition" },
  bodyAndCompositionList: {
    en: [
      "Die-Cast Aluminum Housing with Polycarbonate lens",
    ],
    fr: [
      "Boîtier en aluminium moulé sous pression avec lentille en polycarbonate",
    ],
  },

  availableFinishesTitle: { en: "Available Finishes", fr: "Finitions disponibles" },
  blackFinish: { en: "Black", fr: "Noire" },
  whiteFinish: { en: "White", fr: "Blanc" },
  bronzeFinish: { en: "Bronze", fr: "Bronze" },
  silverFinish: { en: "Silver", fr:  "Argent"},
  customFinish: { en: "Custom", fr: "Personnalisé" },

  operatingTempTitle: { en: "Environmental/Operating Temperature:", fr: "Température d'exploitation/environnementale:" },
  operatingTempList: { en: ["-40°C to +40°C | -40°F to +113°F"], fr: ["-40°C to +40°C | -40°F to +113°F"] },

  lifeHoursTitle: { en: "Rated Lifetime Hours", fr: "Durée de vie nominale" },
  lifeHoursList: { en: ["L70(hrs): > 100,000 hrs"], fr: ["L70 (heures): > 100 000 heures"] },

  certificationsAndComplianceTitle: { en: "Certifications & Compliance", fr: "Certifications & Conformités" },
  certificationsAndComplianceList: { en: ["Certifications: DLC Premium, UL, IP66, Dark Sky Approved at (3000k)"], fr: ["Certifications: DLC Premium, UL, IP66, Dark Sky approuvé à (3000k)"] },


  construction: {en: "Construction", fr: "Construction"},
  model1: {en: 'R1 / R2 / R3 Model', fr: "Modèle R1 / R2 / R3"},
  model1Dia: {en: 'Diameter: 16.5" (419.1mm)', fr: "Diamètre : 419.1 mm"},
  model1L: {en: 'Length: 17" (431.8mm)', fr: "Longueur : 431.8 mm"},
  model1We: {en: 'Weight: 16 lbs (7.25 kg)', fr: "Poid : 16 lbs"},


  warrantyTitle: { en: "Warranty", fr: "Garantie" },
  warrantyList: { en: ["10-Year Limited Warranty"], fr: ["Garantie limitée de 10 ans"] },

  specificationsTitle: { en: "Specifications", fr: "Spécifications" },
  voltage: { en: "Voltage", fr: "Tension" },
  wattageSelectable: { en: "Wattage Selectable", fr: "Puissance sélectionnable" },
  wattageDetails: { en: ["R1: 40/50/60W", "R2: 60/80/100W", "R3: 120/135/150W"], fr: ["R1: 40/50/60W", "R2: 60/80/100W", "R3: 120/135/150W"]},
  efficacy: { en: "Efficacy", fr: "Efficacité" },
  efficacyValue: { en: "130 lm/W", fr: "130 lm/W" },
  cctSelectable: { en: "CCT Selectable", fr: "Température de couleur sélectionnable" },
  cctValue: { en: "30/40/5000K", fr: "30/40/5000 K" },
  cri: { en: "CRI", fr: "IRC" },
  criValue: { en: ">70", fr: ">70" },
  beamAngle: { en: "Beam Angle", fr: "Angle du faisceau" },
  beamAngleValue: { en: "90°", fr: "90°" },
  lumens: { en: "Lumens", fr: "Lumens" },
  lumensValue: { en: "Up to 19,500 lm", fr: "Jusqu'à 19,500 lm" },
  dimming: { en: "Dimming", fr: "Gradation" },
  dimmingValue: { en: "0-10V Dimming", fr: "Gradation 0-10 V" },
  mounting: { en: "Mounting", fr: "Montage" },
  mountingValue: { en: "Pole Mount", fr: "Montage sur poteau" },
  dimensions: {en: "Dimensions", fr: "Dimensions"},
  dimensionsValue1: {en: "17” (431.8mm) H x 16.5”(419.1mm) Ø", fr: "17” (431.8mm) H x 16.5”(419.1mm) Ø"},

  zetaModelsTitle: { en: "Halo Models", fr: "Modèles Halo" },
  modelAName: { en: "R1", fr: "R1)" },
  modelAPartNumber: { en: "Available in White & Black", fr: "Disponible en blanc et en noir" },
  modelBName: { en: "R2", fr: "R2" },
  modelBPartNumber: { en: "Available in White & Black", fr: "Disponible en blanc et en noir" },
  modelCName: { en: "R3", fr: "R3" },
  modelCPartNumber: { en: "Available in Black", fr: "Disponible en noir" },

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

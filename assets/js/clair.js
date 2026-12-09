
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
const videoSection = document.getElementById("other-models-section-covers");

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

    productName: { en: "Clair Obscure", fr: "Clair Obscure" },
    productSubheading: { en: "Changeable Silhouette Wall Light", fr: "Applique à silhouette modifiable" },
    productDescriptionTitle: { en: "Product Description", fr: "Description du produit" },
    productDescription: {
      en:
        "The Clair Obscure Architectural Up & Down Wall Light redefines exterior lighting with its clean silhouette and dynamic functionality. Designed with interchangeable shade options, it lets you customize the light pattern and visual impact—perfect for creating the right ambiance on any building façade. Durable and striking in black or white, it’s built for both performance and presence",
      fr:
        "L'applique murale Clair Obscure Series Architectural Up & Down redéfinit l'éclairage extérieur grâce à sa silhouette épurée et sa fonctionnalité dynamique. Conçue avec des abat-jour interchangeables, elle permet de personnaliser le faisceau lumineux et l'impact visuel, idéale pour créer l'ambiance parfaite sur n'importe quelle façade. Durable et élégante en noir ou en blanc, elle allie performance et présence.",
    },

    downloadsTitle: { en: "Downloads", fr: "Téléchargements" },
    specSheet: { en: "Spec Sheet", fr: "Fiche technique" },
    installationGuide: { en: "Installation Guide", fr: "Guide d'installation" },
    installationGuideEnglish: { en: "Installation Guide (EN; French warnings)", fr: "Guide d’installation (EN ; avertissements FR)" },
    sellSheet: { en: "Sell Sheet", fr: "Fiche de vente" },
    iesFile: { en: "IES File", fr: "Fichier IES" },
    productVideo: { en: "Product Video", fr: "Vidéo du produit" },

    productFeaturesTitle: { en: "Product Features", fr: "Caractéristiques du produit" },
    bodyAndCompositionTitle: { en: "Body & Composition", fr: "Corps & composition" },
    bodyAndCompositionList: {
      en: [
        "Die-Cast Aluminum Body with Glass Lens"
      ],
      fr: [
        "Corps en aluminium moulé sous pression avec lentille en verre"
      ],
    },

    bodyAndCompositionList2: {
      en: [
        "Integrated with a photocell switch optional on/off"
      ],
      fr: [
       "Interrupteur photoélectrique intégré (marche/arrêt) en option"
      ],
    },

    bodyAndCompositionList3: {
      en: [
        "Adjustable to up, down, or full light with a 0-100° adjustable beam angle with shutter dial"
      ],
      fr: [
       "Réglable en mode éclairage maximal, maximal ou maximal, avec un angle de faisceau ajustable de 0 à 100° grâce à une molette de réglage."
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
    operatingTempList: { en: ["-40°C to +50°C | -40°F to +122°F"], fr: ["-40°C à +50°C | -40°F à +122°F"] },

    lifeHoursTitle: { en: "Life Hours", fr: "Durée de vie" },
    lifeHoursList: { en: ["Rated Lifetime L70(hrs): > 100,000 hrs"], fr: ["Durée de vie nominale L70 (heures): > 100 000 heures"] },

    certificationsAndComplianceTitle: { en: "Certifications & Compliance", fr: "Certifications & Conformités" },
    certificationsAndComplianceList: { en: ["Certifications: ETL, ADA, IP65, IK08"], fr: ["Certifications : ETL, ADA, IP65, IK08"] },

    warrantyTitle: { en: "Warranty", fr: "Garantie" },
    warrantyList: { en: ["10-Year Limited Warranty"], fr: ["Garantie limitée de 10 ans"] },

    construction: {en: "Construction", fr: "Construction"},
    model1: {en: 'Clair Model', fr: "Modèle Clair"},
    model1W: {en: 'Width: 5.12" (130mm)', fr: "Largeur : 130 mm"},
    model1L: {en: 'Height: 5.51" (140mm)', fr: "Hauteur : 140 mm"},
    model1D: {en: 'Depth: 3.94" (100mm)', fr: "Profondeur : 100 mm"},
    model1We: {en: 'Weight: 3.0 lbs (1.56 kg)', fr: "Poids : 3.0 lbs"},

    model2: {en: 'Clair Square', fr: "Carré Clair"},
    model2W: {en: 'Width: 5.66" (144mm)', fr: "Largeur : 144 mm"},
    model2L: {en: 'Height: 5.70" (145mm)', fr: "Hauteur : 145 mm"},
    model2D: {en: 'Depth: 4.09" (104mm)', fr: "Profondeur : 104 mm"},

    model3: {en: 'Clair Round', fr: "Round Clair"},
    model3W: {en: 'Width: 5.66" (144mm)', fr: "Largeur : 144 mm"},
    model3L: {en: 'Height: 5.70" (145mm)', fr: "Hauteur : 145 mm"},
    model3D: {en: 'Depth: 5.47" (139mm)', fr: "Profondeur : 139 mm"},

    model4: {en: 'Clair Cloud', fr: "Clair Cloud"},
    model4W: {en: 'Width: 11.45" (291mm)', fr: "Largeur : 291 mm"},
    model4L: {en: 'Height: 7.71" (196mm)', fr: "Hauteur : 196 mm"},
    model4D: {en: 'Depth: 4.29" (109mm)', fr: "Profondeur : 109 mm"},




    specificationsTitle: { en: "Specifications", fr: "Spécifications" },
    voltage: { en: "Voltage", fr: "Tension" },
    wattageSelectable: { en: "Wattage Selectable", fr: "Puissance sélectionnable" },
    wattageDetails: { en: "Selectable: 8/12/16/20W", fr: "Sélectionnable : 8/12/16/20 W"},
    efficacy: { en: "Efficacy", fr: "Efficacité" },
    efficacyValue: { en: "Up to 84 lm/W", fr: "Jusqu'à 84 lm/W" },
    cctSelectable: { en: "CCT Selectable", fr: "Température de couleur sélectionnable" },
    cctValue: { en: "27/30/40/5000K", fr: "27/30/40/5000 K" },
    cri: { en: "CRI", fr: "IRC" },
    criValue: { en: "80", fr: "80" },
    lumens: { en: "Lumens", fr: "Lumens" },
    lumensValue: { en: "Up to 1,582 lm", fr: "Jusqu'à 1 582 lm" },
    beamAngle: { en: "Beam Angle", fr: "Angle du faisceau" },
    beamAngleValue: { en: "Selectable: 20/40/80/100°", fr: "Sélectionnable : 20/40/80/100°" },
    dimming: { en: "Dimming", fr: "Gradation" },
    dimmingValue: { en: "0-10V", fr: "0-10V" },
    mounting: { en: "Mounting", fr: "Montage" },
    mountingValue: { en: "Wall", fr: "Mur" },
    dimensions: {en: "Dimensions", fr: "Dimensions"},
    // In the translations object in the script
dimensionsValue1: {
en: [
'5.51" H × 3.94" L × 5.12" W (140 × 100 × 130 mm)'
],
fr: [
'5.51" H × 3.94" L × 5.12" W (140 × 100 × 130 mm)'
]
},
    zetaModelsTitle: { en: "Clair Models", fr: "Modèles Clair" },
    modelAName: { en: "Black", fr: "Noir" },
    modelAPartNumber: { en: "R31411", fr: "R31411" },
    modelBName: { en: "White", fr: "Blanc" },
    modelBPartNumber: { en: "R31412", fr: "R31412" },

    coverModelsTitle: {en: "Attachable Covers", fr: "Couvertures amovibles"},
    modelCName: { en: "Square", fr: "Carré" },
    modelCPartNumber: { en: "R59431", fr: "R59431" },
    modelDName: { en: "Round", fr: "Ronde" },
    modelDPartNumber: { en: "R59432", fr: "R59432" },
    modelEName: { en: "Cloud", fr: "Nuage" },
    modelEPartNumber: { en: "R59433", fr: "R59433" },
    modelFName: { en: "Black / 30W", fr: "Noir / 30W" },
    modelFPartNumber: { en: "R31314", fr: "R31314" },

   feature1: { en: "CCT", fr: "CCT"},
   feature1Sub: {en: "Selectable: 2700/3000/4000/5000K", fr: "Sélectionnable : 2700/3000/4000/5000 K"},
   feature2: { en: "Beam Angle", fr: "Angle du faisceau"},
   feature2Sub: {en: "Selectable: 20°/40°/80°/100°", fr: "Sélectionnable : 20°/40°/80°/100°"},
   feature3: { en: "Adjustable Lighting", fr: "Éclairage ajustable"},
   feature3Sub: {en: "Up, Down or Full Light", fr: "Lumière vers le haut, vers le bas ou pleine lumière"},


    relatedProduct1Desc: { en: "HourGlass Wall Sconce", fr: "Applique Murale Sablier" },
    relatedProduct2Desc: { en: "Cylinder Wall Sconce", fr: "Applique Murale Cylindrique" },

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

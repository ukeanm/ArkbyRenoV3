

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
    if (lang === "en") {
      btnEn.style.display = "none";
      btnEn.setAttribute("aria-pressed", "false");
      btnFr.style.display = "inline-block";
      btnFr.setAttribute("aria-pressed", "true");
    } else {
      btnFr.style.display = "none";
      btnFr.setAttribute("aria-pressed", "false");
      btnEn.style.display = "inline-block";
      btnEn.setAttribute("aria-pressed", "true");
    }
  }

  const btnEn = document.getElementById("lang-en");
  const btnFr = document.getElementById("lang-fr");

  btnEn?.addEventListener("click", () => {
    updateLanguage("en");
  });

  btnFr?.addEventListener("click", () => {
    updateLanguage("fr");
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

  function clamp(v, min, max) {
    return Math.min(Math.max(v, min), max);
  }
  function mix(a, b, t) {
    return [
      Math.round(a[0] + (b[0] - a[0]) * t),
      Math.round(a[1] + (b[1] - a[1]) * t),
      Math.round(a[2] + (b[2] - a[2]) * t),
    ];
  }
  function rgbString([r, g, b]) {
    return `rgb(${r},${g},${b})`;
  }
  function luminance([r, g, b]) {
    const rn = r / 255,
      gn = g / 255,
      bn = b / 255;
    return 0.2126 * rn + 0.7152 * gn + 0.0722 * bn;
  }

  function updateBlend() {
    const rect = videoSection.getBoundingClientRect();
    const scrollY = window.scrollY || window.pageYOffset;
    const winH =
      window.innerHeight || document.documentElement.clientHeight;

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
  const container = document.querySelector(".product-image-swiper");
  if (
    window.Swiper &&
    container &&
    !container.classList.contains("swiper-initialized")
  ) {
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
  const modelSwipers = document.querySelectorAll(
    ".other-models-section .model-image-swiper"
  );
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

    productName: { en: "Fusion", fr: "Fusion" },
    productSubheading: {
      en: "Cylinder Wall Sconce",
      fr: "Applique Murale Cylindrique",
    },
    productDescriptionTitle: {
      en: "Product Description",
      fr: "Description du produit",
    },
    productDescription: {
      en: 'The Fusion LED Decorative Cylinder Wall Sconce is an energy-efficient fixture that brings a modern touch to hotels, apartments, condos, and homes. Available in two sizes and black or white finishes, its dual-light design casts light up and down for a refined look.',
      fr: "L\'applique murale cylindrique décorative à DEL Fusion est un luminaire écoénergétique qui apporte une touche de modernité aux hôtels, appartements, copropriétés et maisons. Disponible en deux tailles et finitions noir ou blanc, son design à double éclairage diffuse une lumière vers le haut et vers le bas pour un style raffiné.",
    },

    downloadsTitle: { en: "Downloads", fr: "Téléchargements" },
    specSheet: { en: "Spec Sheet", fr: "Fiche technique" },
    installationGuide: {
      en: "Installation Guide",
      fr: "Guide d'installation",
    },
    sellSheet: { en: "Sell Sheet", fr: "Fiche de vente" },
    iesFile: { en: "IES File", fr: "Fichier IES" },

    productFeaturesTitle: {
      en: "Product Features",
      fr: "Caractéristiques du produit",
    },
    bodyAndCompositionTitle: {
      en: "Body & Composition",
      fr: "Corps & composition",
    },
    bodyAndCompositionList: {
      en: [
        "Die cast alumunium housing with Glass Lens"
      ],
      fr: [
        "Boîtier en aluminium moulé sous pression avec lentille en verre",
      ],
    },

    availableFinishesTitle: {
      en: "Available Finishes",
      fr: "Finitions disponibles",
    },
    blackFinish: { en: "Black", fr: "Noire" },
    whiteFinish: { en: "White", fr: "Blanc" },
    bronzeFinish: { en: "Bronze", fr: "Bronze" },
    silverFinish: { en: "Silver", fr: "Argent" },
    customFinish: { en: "Custom", fr: "Personnalisé" },

    operatingTempTitle: {
      en: "Environmental/Operating Temperature:",
      fr: "Température d'exploitation/environnementale:",
    },
    operatingTempList: {
      en: ["-40°C to +50°C | -40°F to +122°F"],
      fr: ["-40°C to +50°C | -40°F to +122°F"],
    },

    lifeHoursTitle: { en: "Life Hours", fr: "Durée de vie" },
    lifeHoursList: { en: ["Rated Lifetime L70(hrs): > 50,000 hrs"], fr: ["Durée de vie nominale L70 (heures): > 50 000 heures"] },


    certificationsAndComplianceTitle: {
      en: "Certifications & Compliance",
      fr: "Certifications & Conformités",
    },
    certificationsAndComplianceList: {
      en: ["Certifications: UL, IP65 Wet Location Rated"],
      fr: ["Certifications: UL, IP65 Wet Location Rated"],
    },

    warrantyTitle: { en: "Warranty", fr: "Garantie" },
    warrantyList: { en: ["10-Year Limited"], fr: ["Limité à 10 ans"] },


    construction: {en: "Construction", fr: "Construction"},
    model1: {en: '4" Model', fr: "Modèle 4 po"},
    model1Dia: {en: 'Diameter: 4.17" (106mm)', fr: "Diamètre : 106 mm"},
    model1W: { en: "Width: 4.53\" (115mm)", fr: "Largeur : 115 mm" },
    model1H: {en: 'Height: 11.02" (280mm)', fr: "Hauteur : 280 mm"},

    model2: {en: '6" Model', fr: "Modèle 6 po"},
    model2Dia: {en: 'Diameter: 5.71" (145mm)', fr: "Diamètre : 145 mm"},
    model2W: { en: "Width: 5.14\" (130mm)", fr: "Largeur : 130 mm" },
    model2H: {en: 'Height: 13" (330.3mm)', fr: "Hauteur : 330.3 mm"},




    specificationsTitle: { en: "Specifications", fr: "Spécifications" },
    voltage: { en: "Voltage", fr: "Tension" },
    wattageSelectable: {
      en: "Wattage Selectable",
      fr: "Puissance sélectionnable",
    },
    wattageDetails: {
      en: ['4”: 12/16/20W'],
      fr: ['4”: 12/16/20 W'],
    },
    wattageDetails2: {
      en: ["6”: 22/29/35W"],
      fr: ["6”: 22/29/35 W"],
    },

    efficacy: { en: "Efficacy", fr: "Efficacité" },
    efficacyValue: { en: "130 lm/W", fr: "130 lm/W" },
    cctSelectable: {
      en: "CCT Selectable",
      fr: "Température de couleur sélectionnable",
    },
    cctValue: { en: "30/40/5000K", fr: "30/40/5000 K" },
    cri: { en: "CRI", fr: "IRC" },
    criValue: { en: ">90", fr: ">90" },
    lumens: { en: "Lumens", fr: "Lumens" },
    lumensValue: { en: ' 4": Up to 2100 lm', fr: "4\" : Jusqu'à 2,100 lm" },
    lumensValue2: { en: '6": Up to 3400 lm', fr: "6\" : Jusqu'à 3,400 lm" },
    dimming: { en: "Dimming", fr: "Gradation" },
    dimmingValue: { en: "0-10V Dimming", fr: "Gradation 0-10 V" },
    mounting: { en: "Mounting", fr: "Montage" },
    mountingValue: { en: "Wall", fr: "Montage mural" },
    dimensions: { en: "Dimensions", fr: "Dimensions" },
    dimensionsValue1: {
      en: '4": 11.02" H x 5.53" W x 4.17" Ø (280 x 115 x 106 mm)',
      fr: '4": 11.02" H x 5.53" W x 4.17" Ø (280 x 115 x 106 mm)',
    },
    dimensionsValue2: {
      en: '6": 13.0" H x 5.71" W x 5.71" Ø (330.3 x 115 x 145 mm)',
      fr: '6": 13.0" H x 5.71" W x 5.71" Ø (330.3 x 115 x 145 mm)',
    },

    zetaModelsTitle: { en: "Fusion Models", fr: "Modèles Fusion" },
    modelAName: {
      en: 'Fusion 4"',
      fr: 'Fusion 4"',
    },
   
    modelBName: {
      en: 'Fusion 6"',
      fr: 'Fusion 6"',
    },

    relatedProduct1Desc: { en: "HourGlass Wall Sconce", fr: "Applique Murale Sablier"},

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


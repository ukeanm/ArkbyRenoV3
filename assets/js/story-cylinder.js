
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
    navHome: { en: "Home", fr: "Accueil" },
    navProducts: { en: "Products", fr: "Produits" },
    navCompany: { en: "Company", fr: "Entreprise" },
    navResources: { en: "Resources", fr: "Ressources" },
    navContact: { en: "Contact", fr: "Contact" },
    navFindAgent: { en: "Find An Agent", fr: "Trouver un agent" },
    navCollection: { en: "Collection", fr: "Collection" }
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
    navContact: { en: "Contact", fr: "Contact" },
    navFindAgent: { en: "Find An Agent", fr: "Trouver un agent" },
    navCollection: { en: "Collection", fr: "Collection" },

    productName: { en: "Story", fr: "Story" },
    productSubheading: { en: "Pendant Track Cylinder", fr: "Luminaire cylindrique à DEL" },
    productDescriptionTitle: { en: "Product Description", fr: "Description du produit" },
    productDescription: {
      en:
        'The Story Series Track Light luminaire offers a unique integrated built-in driver and anti-glare design, simple and stylish. To complement the cylinder head design, incorporate the Cylinder Track Pendant for areas dedicated to task or accent lighting. This addition enhances dimension and creates focal points within the space.',
      fr:
        'La série de luminaires série STORY Track Light offre un design unique intégré au built-in driver et au design anti-glare, simple et stylish. Pour compléter le cylinder head design, incorporer le Cylinder Track Pendant pour des années dédiés à travailler ou à accent lighting. Cette addition enhances dimension and creates focal points dans le space.',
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
        "High quality cold-forge aluminum housing for better heat dissipation"
      ],
      fr: [
        "Boîtier en aluminium forgé à froid de haute qualité pour une meilleure dissipation de la chaleur"
      ],
    },

    bodyAndCompositionList2: {
      en: [
        "External spring arms install to mounting surface without the need for a traditional recessed can"
      ],
      fr: [
        "Les bras de ressort externes s'installent sur la surface de montage sans nécessiter de boîtier encastré traditionnel."
      ],
    },

    bodyAndCompositionList3: {
      en: [
        "Built-in driver, anti-glare design with a sleek, modern profile to enhance any application"
      ],
      fr: [
        "Pilote intégré, conception antireflet avec un profil élégant et moderne pour rehausser n'importe quelle application"
      ],
    },


    availableFinishesTitle: { en: "Available Finishes", fr: "Finitions disponibles" },
    blackFinish: { en: "Black", fr: "Noire" },
    whiteFinish: { en: "White", fr: "Blanc" },
    bronzeFinish: { en: "Bronze", fr: "Bronze" },
    silverFinish: { en: "Silver", fr: "Argent" },
    nickelFinish: { en: "Brushed Nickel", fr: "Brushed Nickel" },
    customFinish: { en: "Custom", fr: "Personnalisé" },

    operatingTempTitle: { en: "Environmental/Operating Temperature:", fr: "Température d'exploitation/environnementale:" },
    operatingTempList: { en: ["Operating Temperature: -20°C to +45°C | -4°F to +113°F"], fr: ["Température d'exploitation : -20°C to +45°C | -4°F to +113°F"] },

    lifeHoursTitle: { en: "Life Hours", fr: "Durée de vie" },
    lifeHoursList: { en: ["Rated Lifetime L70(hrs): > 50,000 hrs"], fr: ["Durée de vie nominale L70 (heures): > 50 000 heures"] },

    certificationsAndComplianceTitle: { en: "Certifications & Compliance", fr: "Certifications & Conformités" },
    certificationsAndComplianceList: { en: "Certifications: DLC Premium, UL", fr: "Certifications: DLC Premium, UL" },

    warrantyTitle: { en: "Warranty", fr: "Garantie" },
    warrantyList: { en: ["5-Year Limited Warranty"], fr: ["Garantie limitée de 5 ans"] },

    construction: { en: "Construction", fr: "Construction" },
    model1Dia: { en: 'Diameter: 4.5" (115mm)', fr: "Diamètre : 115 mm" },
    model1H: { en: 'Height: 6.0" (152mm)', fr: "Hauteur : 152 mm" },

    specificationsTitle: { en: "Specifications", fr: "Spécifications", },
    voltage: { en: "Voltage", fr: "Tension" },
    wattageSelectable: { en: "Wattage Selectable", fr: "Puissance sélectionnable" },
    wattageDetails: { en: "30W", fr: "30 W" },
    efficacy: { en: "Efficacy", fr: "Efficacité" },
    efficacyValue: { en: "100 lm/W", fr: "100 lm/W" },
    cctSelectable: { en: "CCT Selectable", fr: "Température de couleur sélectionnable" },
    cctValue: { en: "27/30/35/40/5000K", fr: "27/30/35/40/5000 K" },
    cri: { en: "CRI", fr: "IRC" },
    criValue: { en: "95", fr: "95" },
    lumens: { en: "Lumens", fr: "Lumens" },
    lumensValue: { en: "3000 lm", fr: "3000 lm" },
    beamAngle: { en: "Beam Angle", fr: "Angle du faisceau" },
    beamAngleValue: { en: "40°", fr: "40°" },
    dimming: { en: "Dimming", fr: "Gradation" },
    dimmingValue: { en: "120V TRIAC Dimming", fr: "Gradation TRIAC 120 V" },
    mounting: { en: "Mounting", fr: "Montage" },
    mountingValue: { en: "Surface, Ceiling Pendant, Track Pendant", fr: "Surface, Suspendu, Rail" },
    dimensions: { en: "Dimensions", fr: "Dimensions" },
    // In the translations object in the script
    dimensionsValue1: {
      en: [
        '6.0" H × 4.5" Ø (152 × 115 mm)'
      ],
      fr: [
        '6.0" H × 4.5" Ø (152 × 115 mm)'
      ]
    },
    zetaModelsTitle: { en: "Track Head Models", fr: "Modèles de têtes de chenille" },
    modelAName: { en: "Black", fr: "Noir" },
    modelAPartNumber: { en: "R31401", fr: "R31401" },
    modelBName: { en: "White", fr: "Blanc" },
    modelBPartNumber: { en: "R31402", fr: "R31402" },

    trackLighting: { en: "Track Lighting", fr: "Éclairage sur rail" },
    connectors: { en: "Connector", fr: "Connecteur" },
    connectorxName: { en: "X", fr: "X" },
    connectorxPartNumber: { en: "R31315", fr: "R31315" },
    connectort: { en: "T", fr: "T" },
    connectori: { en: "I", fr: "I" },
    connectorl: { en: "L", fr: "L" },
    connectortracknozoom: { en: "Track Head (No Zoom)", fr: "Tête de Piste (Pas de Zoom)" },
    connectortrackzoom: { en: "Track Head (Zoom)", fr: "Tête de Piste (Zoom)" },
    connectorpendent: { en: "Pendant Cylinder", fr: "Cylindre Pendent" },
    connectorlinear: { en: "Track Linear", fr: "Piste Linéaire" },
    connectorlive: { en: "Live End", fr: "Extrémité Live" },
    connectorfeed: { en: "End Feed", fr: "Extrémité d'Alimentation" },
    connectorconduit: { en: "Conduit", fr: "Conduit" },
    connectorfloating: { en: "Floating Canopy", fr: "Canopée Flottante" },
    connectorflex: { en: "Flexible", fr: "Flexible" },


    relatedProduct1Desc: { en: "Track Linear Light", fr: "Luminaires linéaires sur rail à DEL" },
    relatedProduct2Desc: { en: "Track Cylinder Light", fr: "Luminaire cylindrique à DEL" },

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

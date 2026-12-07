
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
    navContact: { en: "Contact", fr: "Contactez-Nous" },
    navFindAgent: { en: "Find Your Rep", fr: "Trouvez votre représentant" },
    navCollection: { en: "Collection", fr: "Collection" },

    productName: { en: "Zeta", fr: "Zeta" },
    productSubheading: { en: "Architectural Downlight", fr: "Projecteur encastré architectural" },
    productDescriptionTitle: { en: "Product Description", fr: "Description du produit" },
    productDescription: {
      en:
        "The Zeta Series Architectural-Grade Downlight delivers high-performance lighting with selectable wattage, CCT, and support for both 0-10V and TRIAC dimming—offering flexible control across a range of applications.",
      fr:
        "Le luminaire encastré de qualité architecturale de la série Zeta offre un éclairage haute performance avec une puissance et une température de couleur sélectionnables, ainsi qu'une prise en charge de la gradation 0-10V et TRIAC, offrant un contrôle flexible pour une large gamme d'applications.",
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
        "Aluminum can with polycarbonate lens.",
      ],
      fr: [
        "Boîtier en aluminium avec lentille en polycarbonate.",],
    },

    availableFinishesTitle: { en: "Available Finishes", fr: "Finitions disponibles" },
    blackFinish: { en: "Black", fr: "Noire" },
    whiteFinish: { en: "White", fr: "Blanc" },
    bronzeFinish: { en: "Bronze", fr: "Bronze" },
    silverFinish: { en: "Silver", fr: "Argent" },
    nickelFinish: { en: "Brushed Nickel", fr: "Brushed Nickel" },
    customFinish: { en: "Custom", fr: "Personnalisé" },

    operatingTempTitle: { en: "Environmental/Operating Temperature:", fr: "Température d'exploitation/environnementale:" },
    operatingTempList: { en: ["-20°C to +45°C | -4°F to +113°F"], fr: ["-20°C to +45°C | -4°F to +113°F"] },

    lifeHoursTitle: { en: "Rated Lifetime Hours", fr: "Durée de vie" },
    lifeHoursList: { en: ["L70(hrs): > 50,000 hrs"], fr: ["Durée de vie nominale L70 (heures): > 50 000 heures"] },

    certificationsAndComplianceTitle: { en: "Certificiations & Compliance", fr: "Certifications & Conformités" },
    certificationsAndComplianceList: { en: ["Certificiations: Energy Star Certified, JA8 Compliant"], fr: ["Certifications : Certifié Energy Star, Conforme JA8"] },

    warrantyTitle: { en: "Warranty", fr: "Garantie" },
    warrantyList: { en: ["10-Year Limited"], fr: ["Garantie limitée de 10 ans"] },


    construction: { en: "Construction", fr: "Construction" },
    model1: { en: '4" Model', fr: "Modèle 4 po" },
    model1LW: { en: 'Lamp Width (without rim): 4.13 (105mm)', fr: "Largeur de la lampe (sans bordure) : 105 mm" },
    model1LR: { en: 'Lamp Width (with rim): 5.91 (150mm)', fr: "Largeur de la lampe (avec rebord) : 150 mm" },
    model1H: { en: 'Height: 5.57" (141.5mm)', fr: "Hauteur : 141.5 mm" },

    model2: { en: '6" Model', fr: "Modèle 6 po" },
    model2LW: { en: 'Lamp Width (without rim): 5.36 (136mm)', fr: "Largeur de la lampe (sans bordure) : 136 mm" },
    model2LR: { en: 'Lamp Width (with rim): 8.27 (210mm)', fr: "Largeur de la lampe (avec rebord) : 210 mm" },
    model2H: { en: "Height: 5.62\" (142.75mm)", fr: "Hauteur : 142,75 mm" },

    model3: { en: "8\" Model", fr: "Modèle 8 po" },
    model3LW: { en: 'Lamp Width (without rim): 6.54 (166mm)', fr: "Largeur de la lampe (sans bordure) : 166 mm" },
    model3LW: { en: 'Lamp Width (with rim): 10.24 (260mm)', fr: "Largeur de la lampe (avec rebord) : 260 mm" },
    model3H: { en: 'Height: 6.29" (160mm)', fr: "Hauteur : 160 mm" },

    model4: { en: '10" Model', fr: "Modèle 10 po" },
    model4LW: { en: 'Lamp Width (without rim): 7.45 (189.25mm)', fr: "Largeur de la lampe (sans bordure) : 189.25 mm" },
    model4LR: { en: "Lamp Width (with rim): 11.22 (285mm)", fr: "Largeur de la lampe (avec rebord) : 285 mm" },
    model4H: { en: 'Height: 6.76" (171.75mm)', fr: "Hauteur : 171.75 mm" },


    specificationsTitle: { en: "Specifications", fr: "Spécifications" },
    voltage: { en: "Voltage", fr: "Tension" },
    wattageSelectable: { en: "Wattage Selectable", fr: "Puissance sélectionnable" },
    wattageDetails: { en: ["4”: 6/9/13W"], fr: ["4”: 6/9/13 W"] },
    wattageDetails2: { en: ["6”: 10/16/27W"], fr: ["6”: 10/16/27 W"] },
    wattageDetails3: { en: ["8”: 18/27/36W"], fr: ["8”: 18/27/36 W"] },
    wattageDetails4: { en: ["10”: 20/30/40W"], fr: ["10”: 20/30/40 W"] },
    efficacy: { en: "Efficacy", fr: "Efficacité" },
    efficacyValue: { en: "Up to 110 lm/W", fr: "Jusqu'à 110 lm/W" },
    cctSelectable: { en: "CCT Selectable", fr: "Température de couleur sélectionnable" },
    cctValue: { en: "27/30/35/40/5000K", fr: "27/30/35/40/5000 K" },
    cri: { en: "CRI", fr: "IRC" },
    criValue: { en: ">93", fr: ">93" },
    lumens: { en: "Lumens", fr: "Lumens" },
    lumensValue: { en: "4\": Up to 1,430 lm", fr: "4\" : Jusqu'à 1 430 lm" },
    lumensValue2: { en: "6\": Up to 2,701 lm", fr: "6\" : Jusqu'à 2 701 lm" },
    lumensValue3: { en: "8\": Up to 3,601 lm", fr: "8\" : Jusqu'à 3 601 lm" },
    lumensValue4: { en: "10\": Up to 4,001 lm", fr: "10\" : Jusqu'à 4 001 lm" },
    beamAngle: { en: "Beam Angle", fr: "Angle du faisceau" },
    beamAngleValue: { en: "4\": 89°", fr: "4\" : 89°" },
    beamAngleValue2: { en: "6\": 97°", fr: "6\" : 97°" },
    beamAngleValue3: { en: "8\": 97°", fr: "8\" : 97°" },
    beamAngleValue4: { en: "10\": 97°", fr: "10\" : 97°" },
    dimming: { en: "Dimming", fr: "Gradation" },
    dimmingValue: { en: "0-10V & TRIAC 120V", fr: "Gradation 0-10 V et TRIAC 120 V" },
    mounting: { en: "Mounting", fr: "Montage" },
    mountingValue: { en: "Recessed", fr: "Encastré" },
    dimensions: { en: "Dimensions", fr: "Dimensions" },
    dimensionsValue1: {
      en: [
        '4": 5.57" H × 5.91" Ø (141.5 mm × 150 mm)',
        '6": 5.62" H × 8.27" Ø (142.75 mm × 210 mm)',
        '8": 6.29" H × 10.24" Ø (166 mm × 260 mm)',
        '10": 6.76" H × 11.22" Ø (171.7 mm × 285 mm)'
      ],
      fr: [
        '4": 5.57" H × 5.91" Ø (141.5 mm × 150 mm)',
        '6": 5.62" H × 8.27" Ø (142.75 mm × 210 mm)',
        '8": 6.29" H × 10.24" Ø (166 mm × 260 mm)',
        '10": 6.76" H × 11.22" Ø (171.7 mm × 285 mm)'
      ]
    },

    multiCctTitle: { en: "Selectable Color Temperatures (CCT)", fr: "Températures de couleur sélectionnables (CCT)" },

    zetaModelsTitle: { en: "Zeta Models", fr: "Modèles Zeta" },
    modelAName: { en: '4"', fr: '4"' },
    modelAPartNumber: { en: "R36221", fr: "R36221" },
    modelBName: { en: '6"', fr: '6"' },
    modelBPartNumber: { en: "R36222", fr: "R36222" },
    modelCName: { en: '8"', fr: '8"' },
    modelCPartNumber: { en: "R36223", fr: "R36223" },
    modelDName: { en: '10"', fr: '10"' },
    modelDPartNumber: { en: "R36224", fr: "R36224" },

    availableCCT: { en: "Selectable Color Temperature", fr: "Température de couleur sélectionnable" },

    relatedProductsTitle: { en: "Related Products", fr: "Produits associés" },
    relatedProduct1Name: { en: "Aura", fr: "Aura" },
    relatedProduct1Desc: { en: "Square Gimbal", fr: "Gimbal carré" },
    relatedProduct2Name: { en: "Aura", fr: "Aura" },
    relatedProduct2Desc: { en: "Circle Gimbal", fr: "Gimbal rond" },



    relatedProduct1Desc: { en: "Regressed Gimballs", fr: "Cardans régressés" },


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

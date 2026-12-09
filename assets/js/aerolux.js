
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

    productName: { en: "Aerolux", fr: "Aerolux" },
    productSubheading: { en: "Area Light With Field Adjustable Light Distribution", fr: "Éclairage de zone avec distribution de lumière réglable sur place" },
    productDescriptionTitle: { en: "Product Description", fr: "Description du produit" },
    productDescription: {
      en:
        "Featuring BeamFlex™ Technology, Aerolux enables field-selectable distribution (T2–T5) through integrated switches—providing precise control at the point of installation. It's sleek, curved form introduces a refined, low-profile presence—designed to blend into the environment while enhancing performance.",
      fr:
        "Doté de la technologie BeamFlex™, l'Aerolux permet une distribution sélectionnable sur place (T2 à T5) grâce à des commutateurs intégrés, offrant ainsi un contrôle précis au point d'installation. Son design élégant et incurvé lui confère une présence discrète et raffinée, conçue pour s'intégrer harmonieusement à l'environnement tout en optimisant les performances.",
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
        "Hermetic Seal Assurance: Integrated breather valve enables 100% airtight testing, ensuring long-term waterproof reliability",
      ],
      fr: [
        "Garantie d'étanchéité hermétique : une valve de ventilation intégrée permet des tests d'étanchéité à 100 %, assurant une fiabilité à long terme",
      ],
    },

    bodyAndCompositionList2: {
      en: [
        "Reduces Structural Stress: Lighter weight and compact profile minimize load on mounting poles",
      ],
      fr: [
        "Réduction des contraintes structurelles : Son poids plus léger et son profil compact minimisent la charge sur les poteaux de fixation.",
      ],
    },

    bodyAndCompositionList3: {
      en: [
        "4-Way field-adjustable switch for distribution T2/T3/T4/T5 (No lens swap required)",
      ],
      fr: [
        "Commutateur à 4 positions réglable sur place pour la distribution T2/T3/T4/T5 (aucun changement d'objectif requis)",
      ],
    },


    availableFinishesTitle: { en: "Available Finishes", fr: "Finitions disponibles" },
    blackFinish: { en: "Black", fr: "Noire" },
    whiteFinish: { en: "White", fr: "Blanc" },
    bronzeFinish: { en: "Bronze", fr: "Bronze" },
    silverFinish: { en: "Silver", fr: "Argent" },
    customFinish: { en: "Custom", fr: "Personnalisé" },

    operatingTempTitle: { en: "Environmental/Operating Temperature:", fr: "Température d'exploitation/environnementale:" },
    operatingTempList: { en: ["-40°C to +45°C | -40°F to +113°F"], fr: ["-40°C to +45°C | -40°F to +113°F"] },

    lifeHoursTitle: { en: "Life Hours", fr: "Durée de vie" },
    lifeHoursList: { en: ["Rated Lifetime L70(hrs): > 100,000 hrs"], fr: ["Durée de vie nominale L70 (heures): > 100 000 heures"] },

    certificationsAndComplianceTitle: { en: "Certifications & Compliance", fr: "Certifications & Conformités" },
    certificationsAndComplianceList: { en: ["Certifications: DLC Premium, UL, IP65"], fr: ["Certifications: DLC Premium, UL, IP65"] },

    warrantyTitle: { en: "Warranty", fr: "Garantie" },
    warrantyList: { en: ["10-Year Limited"], fr: ["Garantie limitée de 10 ans"] },

    dimensions: { en: "Dimensions", fr: "Dimensions" },
    model1: { en: "R1", fr: "R1" },
    model2: { en: "R2", fr: "R2" },

    model1Wi: { en: 'Width: 9.63" (244.6mm)', fr: "Largeur : 244.6 mm" },
    model1H: { en: 'Height: 7.05" (179.07mm)', fr: "Hauteur : 179.07 mm" },
    model1L: { en: "Length: 26.25\" (666.8mm)", fr: "Longueur : 666,8 mm" },

    model2Wi: { en: "Width: 12.82\" (325.5mm)", fr: "Largeur : 325,5 mm" },
    model2H: { en: "Height: 9.65\" (245.0mm)", fr: "Hauteur : 245,0 mm" },
    model2L: { en: "Length: 34.212\" (869.0mm)", fr: "Longueur : 869,0 mm" },


    specificationsTitle: { en: "Specifications", fr: "Spécifications" },
    voltage: { en: "Voltage", fr: "Tension" },
    wattageSelectable: { en: "Wattage Selectable", fr: "Puissance sélectionnable" },
    wattageDetails: { en: ["R1: 90/120/150W"], fr: ["R1 : 90 / 120 / 150W"] },
    wattageDetails2: { en: ["R2: 180/240/300W"], fr: ["R2 : 180 / 240 / 300W"] },
    efficacy: { en: "Efficacy", fr: "Efficacité" },
    efficacyValue: { en: "Up to 193 lm/W", fr: "Jusqu'à 193 lm/W" },
    cctSelectable: { en: "CCT Selectable", fr: "Température de couleur sélectionnable" },
    cctValue: { en: "30/40/5000K", fr: "30/40/5000 K" },
    cri: { en: "CRI", fr: "IRC" },
    criValue: { en: "83", fr: "83" },
    lumens: { en: "Lumens", fr: "Lumens" },
    lumensValue: { en: "Up to 55,463 lm", fr: "Jusqu'à 55,463 lm" },
    dimming: { en: "Surge Protection", fr: "Protection contre les surtensions" },
    dimmingValue: { en: "20 kVA", fr: "20 kVA" },
    mounting: { en: "Mounting", fr: "Montage" },
    mountingValue: { en: "Round or Square Pole-Mounted", fr: "Montage sur poteau rond ou carré" },
    beamAngle: { en: "Beam Angle", fr: "Angle du faisceau" },
    beamAngleValue: { en: "Selectable T2/T3/T4/T5", fr: "Sélectionnable T2/T3/T4/T5" },

    sliderTitle: { en: "Clear downward light, no upward leaking", fr: "Lumière directe vers le bas, aucune fuite vers le haut" },
    sliderDescription: { en: "Dark sky compliant lighting minimizes light pollution, glare, and light trespass by directing light downward, using shielding, and utilizing warm-toned bulbs (≤ 3000K). Certified by DarkSky International, these fixtures reduce energy waste and protect nocturnal ecosystems, human health, and nighttime visibility.", fr: "L'éclairage conforme à la norme Dark Sky minimise la pollution lumineuse, l'éblouissement et les nuisances lumineuses en dirigeant la lumière vers le bas, en utilisant des protections et des ampoules à lumière chaude (≤ 3000 K). Certifiés par DarkSky International, ces luminaires réduisent le gaspillage d'énergie et protègent les écosystèmes nocturnes, la santé humaine et la visibilité nocturne." },

    sliderOff: { en: "Off", fr: "À l'arrêt" },
    sliderOn: { en: "On", fr: "Sur" },


    streamlined1Heading: { en: "Light Distribution", fr: "Distribution de la lumière" },
    streamlined1SubHeading: { en: "Field Adjustable", fr: "Réglable sur le terrain" },
    streamlined1Body: {
      en: "With selectable Type II, III, IV, or V distributions, Aerolux adapts on site to meet project requirements—reducing complexity while delivering precise, application-specific lighting.",
      fr: "Avec des distributions sélectionnables de type II, III, IV ou V, Aerolux s'adapte sur place pour répondre aux exigences du projet, réduisant ainsi la complexité tout en fournissant un éclairage précis et adapté à l'application.",
    },

    streamlined2LeftHeading: { en: "Form, Redefined.", fr: "Forme, Redéfinie." },
    streamlined2LeftBody: {
      en: "An elegant, streamlined curved profile formed in die-cast aluminum—engineered for durability and designed to deliver lasting performance with a refined, modern presence.",
      fr: "Un profil incurvé élégant et épuré, fait d'aluminium moulé sous pression, conçu pour durer et offrir des performances durables avec une présence raffinée et moderne.",
    },

    streamlined2RightHeading: { en: "Three Finishes. One Refined Aesthetic", fr: "Trois Finitions. Une Esthétique Raffinée" },
    streamlined2RightFinishes: { en: "White, Bronze, Black", fr: "Blanc, Bronze, Noir" },
    streamlined2RightCustom: { en: "Custom Finishes Available", fr: "Finitions personnalisées offertes" },

    selectableCCT: { en: "Selectable CCT & Wattage", fr: "Température de couleur et puissance sélectionnables" },

    interactiveModelTitle: { en: "Explore the Light: Aerolux", fr: "Explorez la lumière : Aerolux" },
    interactiveModelDragHint: { en: "Drag to rotate.", fr: "Faites glisser pour pivoter." },

    relatedProductsTitle: { en: "Related Products", fr: "Produits associés" },
    relatedProduct1Name: { en: "Bellevue", fr: "Bellevue" },
    relatedProduct2Name: { en: "Halo", fr: "Halo" },
    relatedProduct3Name: { en: "Halo", fr: "Halo" },

    zetaModelsTitle: { en: "Stratos Model", fr: "Modèle Stratos" },
    modelAName: { en: "White", fr: "Blanc" },
    modelAPartNumber: { en: "R33421", fr: "R33421" },
    modelBName: { en: "Black", fr: "Noir" },
    modelBPartNumber: { en: "R33422", fr: "R33422" },

    relatedProduct1Desc: { en: "Lantern Post Top", fr: "Candélabre-lanterne" },
    relatedProduct2Desc: { en: "Double-Arm Post Top", fr: "Style À Deux Bras" },
    relatedProduct3Desc: { en: "Urban Post Top", fr: "Style Urbain En Forme De A" },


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
  if (!selectedText || !swatchButtons.length) return;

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

// Model viewer version switching
document.addEventListener("DOMContentLoaded", () => {
  const modelViewer = document.getElementById("aero-model-viewer");
  const modelBtns = document.querySelectorAll(".aero-model-btn");

  // Helper: flatten all materials and remove shiny/reflective properties
  function flattenMaterials(viewer) {
    if (!viewer.model) return;
    const materials = viewer.model.materials;
    if (!materials) return;
    materials.forEach(material => {
      if (material.pbrMetallicRoughness) {
        material.pbrMetallicRoughness.setRoughnessFactor(1);
        material.pbrMetallicRoughness.setMetallicFactor(0);
      }
    });
  }

  if (modelViewer) {
    // Re-apply flat matte finish every time any model finishes loading
    modelViewer.addEventListener("load", () => {
      flattenMaterials(modelViewer);
    });

    if (modelBtns.length > 0) {
      modelBtns.forEach(btn => {
        btn.addEventListener("click", () => {
          modelBtns.forEach(b => b.classList.remove("active"));
          btn.classList.add("active");

          const modelUrl = btn.getAttribute("data-model");
          if (modelUrl) {
            modelViewer.setAttribute("src", modelUrl);
            // flattenMaterials will be called again via the "load" event
          }
        });
      });
    }
  }
});

// Before/After Crossfade Slider Logic
document.addEventListener("DOMContentLoaded", () => {
  const crossfadeSlider = document.querySelector('.aero-crossfade-slider');
  const beforeImage = document.querySelector('.before-after-crossfade .ba-before');

  if (crossfadeSlider && beforeImage) {
    crossfadeSlider.addEventListener('input', (e) => {
      // 0 = fully before (opacity 1), 100 = fully after (opacity 0)
      const val = parseInt(e.target.value, 10);
      beforeImage.style.opacity = 1 - (val / 100);
    });
  }
});


(function () {
  // ======================================================
  // Application photo slider — stacked 3-D perspective
  // Newest photo = rightmost / closest.
  // Previous photos recede behind it to the left.
  // ======================================================

  // Images to cycle through (add / replace paths as needed)
  const APS_IMAGES = [
    { src: 'assets/img/aerolux/application/lane.webp', alt: 'Aerolux 3000K 60%' },
    { src: 'assets/img/aerolux/application/path.webp', alt: 'Aerolux 3000K 80%' },
    { src: 'assets/img/aerolux/application/rece.webp', alt: 'Aerolux 3000K 100%' },
    { src: 'assets/img/aerolux/application/road.webp', alt: 'Aerolux 4000K 60%' },

  ];

  const VISIBLE_BEHIND = 3; // how many previous cards are rendered

  document.addEventListener('DOMContentLoaded', function () {
    const stage = document.getElementById('apsStage');
    const dotsWrap = document.getElementById('apsDots');
    const prevBtn = document.getElementById('apsPrev');
    const nextBtn = document.getElementById('apsNext');

    if (!stage) return;

    const total = APS_IMAGES.length;
    let current = 0; // index of the active (front-right) image

    // ---- Build cards ----
    const cards = APS_IMAGES.map(function (img, i) {
      const card = document.createElement('div');
      card.className = 'aps-card';
      const el = document.createElement('img');
      el.src = img.src;
      el.alt = img.alt;
      el.loading = 'lazy';
      card.appendChild(el);
      // Allow clicking a background card to jump to it
      card.addEventListener('click', function () {
        const pos = parseInt(card.getAttribute('data-pos') || '0', 10);
        if (pos !== 0) { goTo((current - pos + total) % total); }
      });
      stage.appendChild(card);
      return card;
    });

    // ---- Build dots ----
    const dots = APS_IMAGES.map(function (_, i) {
      const d = document.createElement('button');
      d.className = 'aps-dot';
      d.setAttribute('aria-label', 'Go to photo ' + (i + 1));
      d.addEventListener('click', function () { goTo(i); });
      dotsWrap.appendChild(d);
      return d;
    });

    function clamp(n) { return ((n % total) + total) % total; }

    function goTo(idx) {
      current = clamp(idx);
      updateStage();
    }

    function updateStage() {
      cards.forEach(function (card, i) {
        // pos = how many steps behind the current (negative) or ahead (positive)
        // pos 0   => active (front right)
        // pos -1  => one behind
        // pos -2  => two behind
        // pos 1+  => not yet shown (coming next)
        let pos = i - current;
        // Wrap so cards loop correctly
        if (pos > total / 2) pos -= total;
        if (pos < -total / 2) pos += total;

        // Clamp to -(VISIBLE_BEHIND) to +positive pool
        const displayPos = Math.max(pos, -(VISIBLE_BEHIND));
        card.setAttribute('data-pos', displayPos);

        // Items far ahead are hidden off the right
        if (pos > 0) {
          card.setAttribute('data-pos', Math.min(pos, 3));
        }
      });

      // Dots
      dots.forEach(function (d, i) {
        d.classList.toggle('active', i === current);
      });
    }

    prevBtn.addEventListener('click', function () { goTo(current - 1); });
    nextBtn.addEventListener('click', function () { goTo(current + 1); });

    // Keyboard
    document.addEventListener('keydown', function (e) {
      const active = document.activeElement;
      if (active && stage.contains(active)) return;
      if (e.key === 'ArrowRight') goTo(current + 1);
      if (e.key === 'ArrowLeft') goTo(current - 1);
    });

    // Touch / swipe
    let touchStartX = 0;
    stage.addEventListener('touchstart', function (e) {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    stage.addEventListener('touchend', function (e) {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) {
        dx < 0 ? goTo(current + 1) : goTo(current - 1);
      }
    }, { passive: true });

    // Auto-advance every 5 s
    let autoTimer = setInterval(function () { goTo(current + 1); }, 5000);
    [prevBtn, nextBtn].forEach(function (b) {
      b.addEventListener('click', function () {
        clearInterval(autoTimer);
        autoTimer = setInterval(function () { goTo(current + 1); }, 5000);
      });
    });

    // Init
    updateStage();
  });
})();

document.addEventListener("DOMContentLoaded", () => {
  const mainBtns = document.querySelectorAll('.cct-main-btn');
  const subBtns = document.querySelectorAll('.cct-sub-btn');
  const mainImage = document.getElementById('assMainImage');

  // Handle main button clicks (accordion)
  mainBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Close others
      document.querySelectorAll('.cct-sub-options').forEach(sub => {
        sub.classList.remove('open');
      });
      document.querySelectorAll('.cct-main-btn').forEach(mBtn => {
        mBtn.classList.remove('active');
      });

      // Open clicked
      const subContainer = btn.nextElementSibling;
      if (subContainer) {
        subContainer.classList.add('open');
        btn.classList.add('active');

        // Automatically select the first sub-option
        const firstSub = subContainer.querySelector('.cct-sub-btn');
        if (firstSub) {
          firstSub.click();
        }
      }
    });
  });

  // Handle sub button clicks (image change)
  subBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();

      // Remove active from all sub buttons
      document.querySelectorAll('.cct-sub-btn').forEach(sBtn => {
        sBtn.classList.remove('active');
      });
      btn.classList.add('active');

      // Update Main Image with a smooth transition
      const newImage = btn.getAttribute('data-actual-image');
      const placeholder = btn.getAttribute('data-image');
      const targetSrc = newImage || placeholder;

      if (mainImage.src !== targetSrc && !mainImage.src.endsWith(targetSrc)) {
        mainImage.style.opacity = '0';
        setTimeout(() => {
          mainImage.src = targetSrc;
          mainImage.onload = () => {
            mainImage.style.opacity = '1';
          };
          mainImage.onerror = () => {
            mainImage.src = placeholder;
            mainImage.style.opacity = '1';
          };
        }, 200); // 400ms matches the CSS transition opacity
      }
    });
  });
});

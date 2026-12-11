
document.addEventListener("DOMContentLoaded", () => {
  const btnEn = document.getElementById("lang-en");
  const btnFr = document.getElementById("lang-fr");
  const downloadsEn = document.getElementById("downloads-en");
  const downloadsFr = document.getElementById("downloads-fr");

  function toggleDownloads(lang) {
    const mobileImgEn = document.getElementById("evoke-mobile-img-en");
    const mobileImgFr = document.getElementById("evoke-mobile-img-fr");
    const mobileLensEn = document.getElementById("evoke-mobile-lens-en");
    const mobileLensFr = document.getElementById("evoke-mobile-lens-fr");
    const mobileConfiguratorEn = document.getElementById("evoke-mobile-configurator-en");
    const mobileConfiguratorFr = document.getElementById("evoke-mobile-configurator-fr");

    if (lang === "en") {
      if (downloadsEn) downloadsEn.style.display = "block";
      if (downloadsFr) downloadsFr.style.display = "none";
      if (mobileImgEn) mobileImgEn.style.display = "block";
      if (mobileImgFr) mobileImgFr.style.display = "none";
      if (mobileLensEn) mobileLensEn.style.display = "block";
      if (mobileLensFr) mobileLensFr.style.display = "none";
      if (mobileConfiguratorEn) mobileConfiguratorEn.style.display = "block";
      if (mobileConfiguratorFr) mobileConfiguratorFr.style.display = "none";
    } else if (lang === "fr") {
      if (downloadsEn) downloadsEn.style.display = "none";
      if (downloadsFr) downloadsFr.style.display = "block";
      if (mobileImgEn) mobileImgEn.style.display = "none";
      if (mobileImgFr) mobileImgFr.style.display = "block";
      if (mobileLensEn) mobileLensEn.style.display = "none";
      if (mobileLensFr) mobileLensFr.style.display = "block";
      if (mobileConfiguratorEn) mobileConfiguratorEn.style.display = "none";
      if (mobileConfiguratorFr) mobileConfiguratorFr.style.display = "block";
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

    productName: { en: "Evoke", fr: "Evoke" },
    productSubheading: { en: "Architectural Round Highbay", fr: "Luminaire architectural à forme circulaire" },
    productDescriptionTitle: { en: "Product Description", fr: "Description du produit" },
    productDescription: {
      en:
        "Bring elegance and performance together with the EVOKE SERIES. Designed for modern offices, conference rooms, retail, and commercial spaces, this suspended architectural ring delivers a striking visual statement while offering versatile lighting control. With selectable light distributions, sleek aluminum construction, and customizable finishes, the EVOKE combines style, flexibility, and long-lasting reliability. Perfect for projects that demand both form and function.",
      fr:
        "Alliez élégance et performance avec la SÉRIE EVOKE. Conçu pour les bureaux modernes, les salles de conférence, le commerce de détail et les espaces commerciaux, cet anneau architectural suspendu offre une signature visuelle marquée tout en proposant un contrôle d’éclairage polyvalent. Avec des distributions lumineuses sélectionnables, une construction en aluminium épurée et des finis personnalisables, EVOKE combine style, flexibilité et fiabilité durable. Idéal pour les projets qui exigent à la fois la forme et la fonction.",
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
        "White or Black painted parts are treated with a five-stage phosphate bonding process and finished with high-reflective baked enamel",
      ],
      fr: [
        "Les pièces peintes blanches ou noires reçoivent un traitement au phosphate en cinq étapes et une finition à l’émail réfléchissant cuit au four",
      ],
    },

    bodyAndCompositionList2: {
      en: [
        "Frosted prismatic polycarbonate lens designed to reduce glare",
      ],
      fr: [
        "Lentille prismatique en polycarbonate givré conçue pour réduire l’éblouissement",
      ],
    },

    bodyAndCompositionList3: {
      en: [
        "Extruded Aluminum Exterior Construction",
      ],
      fr: [
        "Construction extérieure en aluminium extrudé",
      ],
    },


    availableFinishesTitle: { en: "Available Finishes", fr: "Finitions disponibles" },
    blackFinish: { en: "Black", fr: "Noire" },
    whiteFinish: { en: "White", fr: "Blanc" },
    bronzeFinish: { en: "Bronze", fr: "Bronze" },
    silverFinish: { en: "Silver", fr: "Argent" },
    customFinish: { en: "Custom", fr: "Personnalisé" },

    operatingTempTitle: { en: "Environmental/Operating Temperature:", fr: "Température d'exploitation/environnementale:" },
    operatingTempList: { en: ["-20°C to +40°C | -4°F to +104°F"], fr: ["-20°C to +40°C | -4°F to +104°F"] },

    lifeHoursTitle: { en: "Life Hours", fr: "Durée de vie" },
    lifeHoursList: { en: ["Rated Lifetime L70(hrs): > 50,000 hrs"], fr: ["Durée de vie nominale L70 (heures): > 50 000 heures"] },

    certificationsAndComplianceTitle: { en: "Certifications & Compliance", fr: "Certifications & Conformités" },
    certificationsAndComplianceList: { en: ["Certifications: DLC Premium, UL, IP65"], fr: ["Certifications: DLC Premium, UL, IP65"] },

    warrantyTitle: { en: "Warranty", fr: "Garantie" },
    warrantyList: { en: ["10-Year Limited"], fr: ["Garantie limitée de 10 ans"] },

    dimensions: { en: "Dimensions", fr: "Dimensions" },
    model1: { en: '18"', fr: '18"' },
    model2: { en: '24"', fr: '24"' },
    model3: { en: '36"', fr: '36"' },


    model1Wei: { en: "Weight: 13.22 lbs (6.0kg)", fr: "Poids : 13,22 lbs (6,0kg)" },
    model1H: { en: 'Height: 3.15" (80mm)', fr: "Hauteur : 80 mm" },
    model1D: { en: 'Diameter: 17.72" (450mm)', fr: "Diamètre : 450 mm" },

    model2Wei: { en: 'Weight: 16.09 lbs (7.3kg)', fr: "Poids : 16.09 lbs (7.3kg)" },
    model2H: { en: 'Height: 3.15" (80mm)', fr: "Hauteur : 80 mm" },
    model2D: { en: 'Diameter: 23.62" (600mm)', fr: "Diamètre : 600 mm" },

    model3Wei: { en: "Weight: 19.84 lbs (9.0kg)", fr: "Poids : 19,84 lbs (9,0kg)" },
    model3H: { en: 'Height: 3.15" (80mm)', fr: "Hauteur : 80 mm" },
    model3D: { en: 'Diameter: 35.43" (900mm)', fr: "Diamètre : 900 mm" },



    specificationsTitle: { en: "Specifications", fr: "Spécifications" },
    voltage: { en: "Voltage", fr: "Tension" },
    wattageSelectable: { en: "Wattage Selectable", fr: "Puissance sélectionnable" },
    wattageDetails: { en: ['18": 30/40/50/60W'], fr: ['18": 30 / 40 / 50 / 60W'] },
    wattageDetails2: { en: ['24": 40/60/80/100W'], fr: ['24": 40 / 60 / 80 / 100W'] },
    wattageDetails3: { en: ["36\": 60/100/140/175W"], fr: ["36\": 60 / 100 / 140 / 175W"] },

    efficacy: { en: "Efficacy", fr: "Efficacité" },
    efficacyValue: { en: "Up to 125 lm/W", fr: "Jusqu'à 125 lm/W" },
    cctSelectable: { en: "CCT Selectable", fr: "Température de couleur sélectionnable" },
    cctValue: { en: "27/30/35/40/5000K", fr: "27/30/35/40/5000 K" },
    cri: { en: "CRI", fr: "IRC" },
    criValue: { en: "90", fr: "90" },
    lumens: { en: "Lumens", fr: "Lumens" },
    lumensValue: { en: "Up to 22,942 lm | 3,096 lm Indirect", fr: "Jusqu’à 22 942 lm | 3 096 lm (vers le haut)" },
    dimming: { en: "Dimming", fr: "Gradation" },
    dimmingValue: { en: "0-10V DC", fr: "Gradation 0-10 V" },
    mounting: { en: "Mounting", fr: "Montage" },
    mountingValue: { en: "Suspended, Pendant, Surface", fr: "Suspendu, Pendant, Surface" },
    beamAngle: { en: "Beam Angle", fr: "Angle du faisceau" },
    beamAngleValue: { en: "120°", fr: "120°" },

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

    streamlined2LeftHeading: { en: "Three Sizes One Seamless Form", fr: "Trois formats Une forme continue" },
    streamlined2LeftBody: {
      en: "Designed to adapt across a range of spaces",
      fr: "Conçue pour s’adapter à une variété d’espaces",
    },

    streamlined2RightHeading: { en: "Finishes for Every Space", fr: "Finitions pour tous les espaces" },
    streamlined2RightFinishes: { en: "Standard white and black, custom finishes available", fr: "Blanc et noir standard, finis sur mesure offerts" },
    streamlined2RightCustom: { en: "", fr: "" },

    lensLeftHeading: { en: "Prismatic Lens", fr: "Lentille prismatique" },
    lensLeftBody: { en: "Textured diffusion. Softer light.", fr: "Diffusion texturée. Lumière adoucie." },

    lensRightHeading: { en: "UGR 18.7", fr: "UGR 18,7" },
    lensRightBody: { en: "Reduced glare. Enhanced comfort.", fr: "Éblouissement réduit. Confort accru" },

    indirectLeftHeading: { en: "Shaping Space Through Light", fr: "Façonner l'espace par la lumière" },
    indirectLeftBody: { en: "Direct and direct/indirect options, designed to shape the space", fr: "Des options directes et directes/indirectes, conçues pour modeler l'espace" },

    mobileFeaturesImg: {
      en: "/assets/img/evoke/mobile_features_en.png",
      fr: "/assets/img/evoke/mobile_features_fr.png"
    },

    selectableCCT: { en: "Selectable CCT & Wattage", fr: "Température de couleur et puissance sélectionnables" },

    interactiveModelTitle: { en: "Explore the Light: Evoke", fr: "Explorez la lumière : Evoke" },
    interactiveModelDragHint: { en: "Drag to rotate.", fr: "Faites glisser pour pivoter." },

    finishLabel: { en: "Finish", fr: "Finition" },
    finishWhite: { en: "White", fr: "Blanc" },
    finishBlack: { en: "Black", fr: "Noir" },
    finishCustom: { en: "Custom Finish", fr: "Finition personnalisée" },

    cctLabel: { en: "CCT & Output", fr: "CCT et sortie" },
    turnOn: { en: "Turn On", fr: "Allumer" },

    mountingLabel: { en: "Mounting", fr: "Montage" },
    surface: { en: "Surface", fr: "Surface" },
    pendantPole: { en: "Pendant Pole", fr: "Poteau suspendu" },
    pendant: { en: "Pendant", fr: "Suspension" },

    relatedProductsTitle: { en: "Related Products", fr: "Produits associés" },
    relatedProduct1Name: { en: "Aurora", fr: "Aurora" },
    relatedProduct2Name: { en: "Noir", fr: "Noir" },

    zetaModelsTitle: { en: "Stratos Model", fr: "Modèle Stratos" },
    modelAName: { en: "White", fr: "Blanc" },
    modelAPartNumber: { en: "R33421", fr: "R33421" },
    modelBName: { en: "Black", fr: "Noir" },
    modelBPartNumber: { en: "R33422", fr: "R33422" },

    relatedProduct1Desc: { en: "Ring Fixtures", fr: "Luminaire en Anneau" },
    relatedProduct2Desc: { en: "Decorative Dot Ceiling Fixture", fr: "Luminaires décoratifs à points pour plafond" },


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

      if (el.tagName === "IMG") {
        el.src = text;
      } else {
        el.textContent = text;
      }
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

// Evoke Distribution Switch Logic
document.addEventListener("DOMContentLoaded", () => {
  const stateButtons = document.querySelectorAll('.evoke-state-btn');
  const bgOff = document.querySelector('.evoke-bg-off');
  const bgDirect = document.querySelector('.evoke-bg-direct');
  const bgIndirect = document.querySelector('.evoke-bg-indirect');

  if (stateButtons.length > 0 && bgOff && bgDirect && bgIndirect) {
    const section = document.getElementById('evoke-switch');
    const loadImages = () => section.classList.add('evoke-media-ready');
    // Prepare all three states near the section so switching stays seamless.
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) { loadImages(); observer.disconnect(); }
      }, { rootMargin: '300px' });
      observer.observe(section);
    } else {
      loadImages();
    }

    stateButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        // Remove active class from all buttons
        stateButtons.forEach(b => b.classList.remove('active'));

        // Add active class to clicked button
        btn.classList.add('active');

        const state = btn.getAttribute('data-state');

        if (state === 'off') {
          bgOff.style.opacity = '1';
          bgDirect.style.opacity = '0';
          bgIndirect.style.opacity = '0';
        } else if (state === 'direct') {
          bgOff.style.opacity = '0';
          bgDirect.style.opacity = '1';
          bgIndirect.style.opacity = '0';
        } else if (state === 'indirect') {
          bgOff.style.opacity = '0';
          bgDirect.style.opacity = '0';
          bgIndirect.style.opacity = '1';
        }
      });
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
    {
      src: 'assets/img/evoke/application/evokegreen.webp',
      alt: 'Aerolux 3000K 60%',
    },
    {
      src: 'assets/img/evoke/application/library.webp',
      alt: 'Aerolux 3000K 100%',
    },
    {
      src: 'assets/img/evoke/application/finishes.webp',
      alt: 'Aerolux 3000K 60%',
    },
    {
      src: 'assets/img/evoke/application/evoke_stemmount.png',
      alt: 'Aerolux 4000K 60%',
    },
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
      // Set background variable for blurred effect
      card.style.setProperty('--card-bg', `url('${img.src}')`);

      const el = document.createElement('img');
      el.src = img.src;
      el.alt = img.alt;
      el.loading = 'lazy';
      card.appendChild(el);

      // Add overlay for text
      const overlay = document.createElement('div');
      overlay.className = 'aps-card-overlay';

      const title = document.createElement('h3');
      title.className = 'aps-card-title';
      title.textContent = img.title;

      const subtitle = document.createElement('h4');
      subtitle.className = 'aps-card-subtitle';
      subtitle.textContent = img.subtitle;

      overlay.appendChild(title);
      overlay.appendChild(subtitle);
      card.appendChild(overlay);

      // Allow clicking a background card to jump to it
      card.addEventListener('click', function () {
        if (i !== current) { goTo(i); }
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
        // pos = how many steps away from the current index (positive or negative)
        let pos = i - current;

        // Wrap so cards loop correctly
        if (pos > total / 2) pos -= total;
        if (pos < -total / 2) pos += total;

        // Set data-pos for CSS to handle transforms
        // We only care about 0 (center), -1 (left), 1 (right)
        // Others are shifted further or hidden
        if (pos === 0) {
          card.setAttribute('data-pos', 0);
        } else if (pos === -1) {
          card.setAttribute('data-pos', -1);
        } else if (pos === 1) {
          card.setAttribute('data-pos', 1);
        } else if (pos < -1) {
          card.setAttribute('data-pos', -2); // Out to left
        } else if (pos > 1) {
          card.setAttribute('data-pos', 2);  // Out to right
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

/* =====================================================
   EVOKE 3D CONFIGURATOR — Custom Finish + CCT/Wattage
   ===================================================== */
document.addEventListener('DOMContentLoaded', () => {

  // ── References ─────────────────────────────────────
  const modelViewer = document.getElementById('evoke-model-viewer');
  const swatches = document.querySelectorAll('.evoke-swatch');
  const spectrumSlider = document.getElementById('evoke-spectrum-slider');
  const customColorPreview = document.getElementById('evoke-custom-preview');
  const cctBtns = document.querySelectorAll('.evoke-cct-main');
  const wattBtns = document.querySelectorAll('.evoke-watt-btn');

  if (!modelViewer) return; // not on the evoke page

  // ── Finish presets ──────────────────────────────────
  const PRESETS = {
    white: [0.96, 0.96, 0.94, 1.0],
    bronze: [0.42, 0.30, 0.18, 1.0],
    black: [0.08, 0.08, 0.08, 1.0]
  };

  // ── CCT × Wattage → exposure table ─────────────────
  const EXPOSURE_MAP = {
    2700: { 60: 0.51, 80: 0.67, 100: 0.77 },
    3000: { 60: 0.55, 80: 0.72, 100: 0.82 },
    3500: { 60: 0.62, 80: 0.80, 100: 0.91 },
    4000: { 60: 0.68, 80: 0.88, 100: 1.00 },
    5000: { 60: 0.80, 80: 1.05, 100: 1.20 },
  };

  let activeCCT = 3000;
  let activeWatt = 60;
  let activeFinishColor = PRESETS.white;

  // ── Helpers ────────────────────────────────────────
  function flattenMaterials() {
    if (!modelViewer.model) return;
    (modelViewer.model.materials || []).forEach(mat => {
      if (mat.pbrMetallicRoughness) {
        mat.pbrMetallicRoughness.setRoughnessFactor(1);
        mat.pbrMetallicRoughness.setMetallicFactor(0);
      }
    });
  }

  function hexToRgba(hex) {
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;
    return [r, g, b, 1.0];
  }

  function hslToRgba(h, s, l) {
    h /= 360;
    s /= 100;
    l /= 100;
    let r, g, b;
    if (s === 0) {
      r = g = b = l;
    } else {
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const p = 2 * l - q;
      const hue2rgb = (p, q, t) => {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        if (t < 1 / 6) return p + (q - p) * 6 * t;
        if (t < 1 / 2) return q;
        if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
        return p;
      };
      r = hue2rgb(p, q, h + 1 / 3);
      g = hue2rgb(p, q, h);
      b = hue2rgb(p, q, h - 1 / 3);
    }
    return [r, g, b, 1.0];
  }

  function applyFinishColor(colorArray) {
    if (!modelViewer.model) return;
    const materials = modelViewer.model.materials || [];
    materials.forEach(mat => {
      const name = (mat.name || "").toLowerCase();
      // Skip all lighting, lens, and ceiling materials — only colorize the body (evoke-mat)
      if (name.includes('topleds')) return;
      if (name.includes('evoke-light')) return;
      if (name.includes('light-test-material')) return;
      if (name.includes('light-cone.001')) return;
      if (name.includes('ceiling-mat') || name === 'plane') return;

      if (mat.pbrMetallicRoughness) {
        mat.pbrMetallicRoughness.setBaseColorFactor(colorArray);
      }
    });
  }

  function applyLighting() {
    if (!modelViewer.model) return;

    // CCT color mapping (Linear RGB converted from sRGB for realistic glTF rendering)
    const colors = {
      2700: [1.0, 0.397, 0.095], // #ffa957 (sRGB: 255, 169, 87) -> linear
      3000: [1.0, 0.456, 0.144], // #ffb46b (sRGB: 255, 180, 107) -> linear
      3500: [1.0, 0.552, 0.250], // #ffc489 (sRGB: 255, 196, 137) -> linear
      4000: [1.0, 0.638, 0.366], // #ffd1a3 (sRGB: 255, 209, 163) -> linear
      5000: [1.0, 0.776, 0.611]  // #ffe4ce (sRGB: 255, 228, 206) -> linear
    };

    const baseColor = colors[activeCCT] || colors[3000];
    const intensity = activeWatt / 100;

    // Calculate final emissive color scaled by wattage percentage
    const finalEmissive = [
      baseColor[0] * intensity,
      baseColor[1] * intensity,
      baseColor[2] * intensity
    ];

    (modelViewer.model.materials || []).forEach(mat => {
      const name = (mat.name || "").toLowerCase();
      // Target both topleds, main lens (Evoke-Light), and the new Cube lens (light-test-material)
      if (name.includes('topleds') || name.includes('evoke-light') || name.includes('light-test-material')) {
        mat.setEmissiveFactor(finalEmissive);

        if (name.includes('light-test-material')) {
          // ── Authentic light cone with soft radial falloff ──────────────────
          // Build a canvas radial gradient: full colour at centre → transparent at the rim.
          // This is applied as the base-colour texture so the edges "bleed" away naturally.
          const SIZE = 512;
          const canvas = document.createElement('canvas');
          canvas.width = canvas.height = SIZE;
          const ctx = canvas.getContext('2d');

          // Convert linear RGB back to sRGB (0-255) for canvas
          const toSRGB = v => Math.round(Math.min(255, Math.pow(v, 1 / 2.2) * 255));
          const r = toSRGB(baseColor[0]);
          const g = toSRGB(baseColor[1]);
          const b = toSRGB(baseColor[2]);

          // Radial gradient: intense core (35%) → mid glow (65%) → fully transparent rim
          const cx = SIZE / 2, cy = SIZE / 2, radius = SIZE / 2;
          const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
          grad.addColorStop(0.00, `rgba(${r},${g},${b},${intensity})`);        // bright core
          grad.addColorStop(0.35, `rgba(${r},${g},${b},${intensity * 0.85})`); // warm mid
          grad.addColorStop(0.60, `rgba(${r},${g},${b},${intensity * 0.45})`); // soft glow
          grad.addColorStop(0.80, `rgba(${r},${g},${b},${intensity * 0.15})`); // feathered edge
          grad.addColorStop(1.00, `rgba(${r},${g},${b},0)`);                   // fully transparent rim

          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, SIZE, SIZE);

          // Apply the gradient texture to the material
          createImageBitmap(canvas).then(bitmap => {
            modelViewer.createTexture(bitmap).then(texture => {
              mat.setAlphaMode('BLEND');
              if (mat.pbrMetallicRoughness) {
                mat.pbrMetallicRoughness.setBaseColorFactor([1, 1, 1, 1]); // let texture drive tint
                mat.pbrMetallicRoughness.baseColorTexture.setTexture(texture);
                mat.pbrMetallicRoughness.setMetallicFactor(0);
                mat.pbrMetallicRoughness.setRoughnessFactor(1);
              }
              // Boosted emissive for bloom-like glow (3× scale)
              const boostedEmissive = finalEmissive.map(v => v * 3);
              mat.setEmissiveFactor(boostedEmissive);
            }).catch(() => {
              // Fallback: flat color if texture creation fails
              mat.setAlphaMode('BLEND');
              if (mat.pbrMetallicRoughness) {
                mat.pbrMetallicRoughness.setBaseColorFactor([...baseColor, intensity]);
              }
            });
          });

        } else if (name.includes('evoke-light')) {
          // Standard lens handling
          mat.setAlphaMode('BLEND');
          const lensColor = [...baseColor, intensity];
          if (mat.pbrMetallicRoughness) {
            mat.pbrMetallicRoughness.setBaseColorFactor(lensColor);
            mat.pbrMetallicRoughness.setMetallicFactor(0);
            mat.pbrMetallicRoughness.setRoughnessFactor(0.2);
          }
          const boostedEmissive = finalEmissive.map(v => v * 3);
          mat.setEmissiveFactor(boostedEmissive);

        } else if (mat.pbrMetallicRoughness) {
          mat.pbrMetallicRoughness.setBaseColorFactor([...finalEmissive, 1.0]);
        }
      }
    });
  }

  // ── Event Logic ────────────────────────────────────

  // 0. Power Toggle — swaps GLB file on power change
  const powerBtn = document.getElementById('evoke-power-toggle');
  const configSection = document.getElementById('evoke-configurator');
  const cctPanel = document.getElementById('evoke-cct-panel');
  const finishBar = document.querySelector('.evoke-finish-bar');
  const lightGlow = document.getElementById('evoke-light-glow');
  let isPoweredOn = false; // default OFF

  // CCT → sRGB colour for the light-dispersion glow
  // Values tuned to match real CCT chromaticity (warm → cool white)
  const GLOW_COLORS = {
    2700: '255, 158,  62',   // deep warm amber
    3000: '255, 178,  90',   // warm white
    3500: '255, 200, 130',   // neutral warm
    4000: '255, 220, 170',   // cool white
    5000: '255, 238, 210'    // daylight
  };

  function updateGlow() {
    // Glow has been removed.
  }

  // Track the last selected mount model (defaults to Surface)
  const OFF_MODEL = '/assets/models/evoke/evokeoff.glb';
  let lastOnModel = '/assets/models/evoke/Evoke-Surface.glb'; // default Surface

  function swapModel(url) {
    if (modelViewer.src !== url) {
      if (!modelViewer.src) {
        // Initial load edge case, just set it
        modelViewer.src = url;
      } else {
        // Smooth fade-out before swapping
        modelViewer.style.transition = 'opacity 0.4s ease-in-out';
        modelViewer.style.opacity = '0';

        setTimeout(() => {
          modelViewer.src = url;
          // The opacity will be restored to 1 inside the "load" event listener
        }, 400); // Wait for the fade-out to complete
      }
    }
  }

  function updatePowerState() {
    if (isPoweredOn) {
      powerBtn.textContent = 'Turn Off';
      powerBtn.classList.add('on');
      configSection.classList.add('is-on');
      cctPanel.classList.remove('is-locked');
      swapModel(lastOnModel); // restore last mount model
    } else {
      powerBtn.textContent = 'Turn On';
      powerBtn.classList.remove('on');
      configSection.classList.remove('is-on');
      cctPanel.classList.add('is-locked');
      swapModel(OFF_MODEL); // force off model
    }
    updateGlow();
  }

  powerBtn?.addEventListener('click', () => {
    isPoweredOn = !isPoweredOn;
    updatePowerState();
  });

  // 1. Preset Swatches
  swatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      // Update UI
      swatches.forEach(s => s.classList.remove('active'));
      swatch.classList.add('active');

      const finishKey = swatch.getAttribute('data-finish');
      if (PRESETS[finishKey]) {
        activeFinishColor = PRESETS[finishKey];
        applyFinishColor(PRESETS[finishKey]);
      }
    });
  });

  // 2. Custom Spectrum Slider
  if (spectrumSlider) {
    const ralDisplay = document.getElementById('evoke-ral-code');

    const RAL_MAP = [
      { h: 0, ral: "3020" }, // Traffic Red
      { h: 20, ral: "2004" }, // Pure Orange
      { h: 45, ral: "1018" }, // Zinc Yellow
      { h: 80, ral: "6018" }, // Yellow Green
      { h: 140, ral: "6024" }, // Traffic Green
      { h: 180, ral: "5012" }, // Light Blue
      { h: 210, ral: "5015" }, // Sky Blue
      { h: 240, ral: "5002" }, // Ultramarine Blue
      { h: 280, ral: "4005" }, // Blue Lilac
      { h: 320, ral: "4003" }, // Heather Violet
      { h: 350, ral: "3015" }, // Light Pink
      { h: 360, ral: "3020" }  // Loop back to red
    ];

    function getRALByHue(h) {
      let closest = RAL_MAP[0];
      let minDiff = 360;
      RAL_MAP.forEach(point => {
        const diff = Math.abs(h - point.h);
        if (diff < minDiff) {
          minDiff = diff;
          closest = point;
        }
      });
      return `RAL ${closest.ral}`;
    }

    spectrumSlider.addEventListener('input', (e) => {
      const hue = e.target.value;
      const rgba = hslToRgba(hue, 100, 50);

      // Update Preview UI
      if (customColorPreview) {
        customColorPreview.style.background = `hsl(${hue}, 100%, 50%)`;
      }

      // Update RAL Display
      if (ralDisplay) {
        ralDisplay.textContent = getRALByHue(hue);
      }

      // Remove active from predefined swatches
      swatches.forEach(s => s.classList.remove('active'));

      // Apply to model
      activeFinishColor = rgba;
      applyFinishColor(rgba);
    });
  }

  // 3. CCT Buttons
  cctBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (!isPoweredOn) return; // Prevent interaction if OFF
      cctBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCCT = parseInt(btn.getAttribute('data-cct'), 10);
      applyLighting();
      updateGlow();
    });
  });

  // 4. Wattage Buttons
  wattBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (!isPoweredOn) return; // Prevent interaction if OFF
      wattBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeWatt = parseInt(btn.getAttribute('data-watt'), 10);
      applyLighting();
      updateGlow();
    });
  });

  // 5. Mounting Buttons
  const mountBtns = document.querySelectorAll('.evoke-mount-btn');
  mountBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      mountBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const modelUrl = btn.getAttribute('data-model');
      if (modelUrl) {
        // Always remember the selected on-state model
        lastOnModel = modelUrl;
        // Only actually swap the model if currently powered on
        if (isPoweredOn) {
          swapModel(lastOnModel);
        }
      }
    });
  });

  // ── Initialization ──────────────────────────────────
  modelViewer.addEventListener('load', () => {
    flattenMaterials();
    // Always re-apply the active finish color (preserves white or custom across model swaps)
    applyFinishColor(activeFinishColor);
    // Apply lighting or off-state based on current power
    if (isPoweredOn) {
      applyLighting();
    }
    // Note: we do NOT call updatePowerState() here to avoid re-triggering a model swap loop

    // Restore opacity after smooth transition
    modelViewer.style.opacity = '1';
  });

  // Initial state config
  updatePowerState();

  // Initial RAL code
  if (spectrumSlider && document.getElementById('evoke-ral-code')) {
    document.getElementById('evoke-ral-code').textContent = "RAL 5015";
  }
});


/* =========================================================
   EVOKE DISTRIBUTION TOGGLE
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('evoke-dist-toggle');
  const toggleWrap = toggle?.closest('.evoke-dist-toggle-wrap');
  const imgDirect = document.getElementById('evoke-dist-img-direct');
  const imgIndirect = document.getElementById('evoke-dist-img-indirect');
  const labelRight = document.getElementById('evoke-dist-label-right');
  const labelLeft = document.querySelector('.evoke-dist-label--left');
  const infoPanel = document.getElementById('evoke-dist-info');

  if (!toggle) return;

  function applyState(isOn) {
    if (isOn) {
      // Switch to direct/indirect image
      imgDirect?.classList.remove('active');
      imgIndirect?.classList.add('active');
      // Show both labels
      labelLeft?.classList.add('visible');
      labelRight?.classList.add('visible');
      // Reveal info panel below
      infoPanel?.classList.add('visible');
      // Update toggle wrap for label brightness
      toggleWrap?.classList.add('is-on');
    } else {
      // Switch back to direct-only image
      imgIndirect?.classList.remove('active');
      imgDirect?.classList.add('active');
      // Hide both labels
      labelLeft?.classList.remove('visible');
      labelRight?.classList.remove('visible');
      // Hide info panel
      infoPanel?.classList.remove('visible');
      // Update toggle wrap
      toggleWrap?.classList.remove('is-on');
    }
  }

  toggle.addEventListener('change', () => {
    applyState(toggle.checked);
  });

  // Initial state: off
  applyState(false);
});

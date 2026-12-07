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
  const GREY = [96, 96, 96];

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

    const blendDistance = clamp(winH * 0.45, 180, 700);
    const ref = scrollY + winH / 2;

    let colorRGB = WHITE;
    const longBlend = blendDistance * 2;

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

document.addEventListener("DOMContentLoaded", () => {
  const translations = {
    navHome: { en: "Home", fr: "Accueil" },
    navProducts: { en: "Products", fr: "Produits" },
    navCompany: { en: "Company", fr: "Entreprise" },
    navResources: { en: "Resources", fr: "Ressources" },
    navContact: { en: "Contact", fr: "Contactez-Nous" },
    navFindAgent: { en: "Find Your Rep", fr: "Trouvez votre représentant" },
    navCollection: { en: "Collection", fr: "Collection" },

    productName: { en: "Aurora", fr: "Aurora" },
    productSubheading: { en: "Ring Fixtures", fr: "Ring Fixtures" },
    productDescriptionTitle: { en: "Product Description", fr: "Description du produit" },
    productDescription: {
      en: 'Bring elegance and performance together with the Aurora Series. Designed for modern offices, conference rooms, retail, and commercial spaces, this suspended architectural ring delivers a striking visual statement while offering versatile lighting control. With selectable light distributions, sleek aluminum construction, and customizable finishes, the Aurora combines style, flexibility, and long-lasting reliability. Perfect for projects that demand both form and function.',
      fr: 'Éclairez vos structures avec le système de bande linéaire architecturale directe/indirecte de la série Aurora. Conçu pour les bureaux modernes, les salles de conférence, les magasins et les espaces commerciaux, cet anneauarchitectural suspendu offre un aspect visuel saisissant touten permettant un contrôle polyvalent de l’éclairage. Avecdes distributions lumineuses réglables, une construction enaluminium élégante et des finitions personnalisables, l’Auroracombine style, flexibilité et fiabilité à long terme. Parfait pourles projets qui exigent à la fois forme et fonction.'
    },

    downloadsTitle: { en: "Downloads", fr: "Téléchargements" },
    specSheet: { en: "Spec Sheet", fr: "Fiche technique" },
    installationGuide: { en: "Installation Guide", fr: "Guide d'installation" },
    sellSheet: { en: "Sell Sheet", fr: "Fiche de vente" },
    iesFile: { en: "IES File", fr: "Fichier IES" },
    productVideo: { en: "Product Video", fr: "Vidéo du produit" },

    productFeaturesTitle: { en: "Product Features", fr: "Caractéristiques du produit" },
    bodyAndCompositionTitle: { en: "Body & Composition", fr: "Corps & composition" },
    bodyAndCompositionList2: {
      en: [
        "Extruded Aluminum Exterior Construction"
      ],
      fr: [
        "Construction extérieure en aluminium filé"
      ],
    },
    bodyAndCompositionList3: {
      en: [
        "Components receive a five-stage phosphate pretreatment and baked enamel finish."
      ],
      fr: [
        "Les composants subissent un prétraitement au phosphate en cinq étapes et un fini en émail cuit."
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
    operatingTempList: { en: ["-20°C to +40°C | -4°F to +104°F"], fr: ["-20°C to +40°C | -4°F to +104°F"] },

    lifeHoursTitle: { en: "Life Hours", fr: "Durée de vie" },
    lifeHoursList: { en: ["L70(hrs): 100,000 hrs"], fr: ["L70 (heures): 100 000 heures"] },

    certificationsAndComplianceTitle: { en: "Certifications & Compliance", fr: "Certifications & Conformités" },
    certificationsAndComplianceList: { en: "Certifications: UL", fr: "Certifications: UL"},

    warrantyTitle: { en: "Warranty", fr: "Garantie" },
    warrantyList: { en: ["10-Year Limited"], fr: ["Garantie limitée de 10 ans"] },

    specificationsTitle: { en: "Specifications", fr: "Spécifications" },
    voltage: { en: "Voltage", fr: "Tension" },

    construction: {en: "Construction", fr: "Construction"},
    model1: {en: '24" Model', fr: "Modèle de 24 pouces"},
    model1Dia: {en: 'Diameter: 23.7" (602mm)', fr: "Diamètre : 23,7 po (602 mm)"},
    model1H: {en: 'Height: 3.35"(85mm)', fr: "Hauteur : 3,35 po (85 mm)"},
    model1W: { en: "Weight: 5.6kg (12.4lbs)", fr: "Poids : 12,4 lb" },

    model2: {en: '36" Model', fr: "Modèle de 36 pouces"},
    model2Dia: {en: 'Diameter: 35.5" (902mm)', fr: "Diamètre : 35,5 po (902 mm)"},
    model2H: {en: 'Height: 3.35"(85mm)', fr: "Hauteur : 3,35 po (85 mm)"},
    model2W: { en: "Weight: 8.40kg (18.5lbs)", fr: "Poids : 18,5 lb" },

    model3: {en: '48" Model', fr: "Modèle de 48 pouces"},
    model3Dia: {en: 'Diameter: 47.3" (1202mm)', fr: "Diamètre : 47,3 po (1202 mm)"},
    model3H: {en: 'Height: 3.35"(85mm)', fr: "Hauteur : 3,35 po (85 mm)"},
    model3W: { en: "Weight: 11.05kg (24.3lbs)", fr: "Poids : 24,3 lb" },

    wattageSelectable: { en: "Wattage Selectable", fr: "Puissance sélectionnable" },
    wattageDetails: { en: "24”: 10/20/30/40W", fr: "24”: 10/20/30/40 W"},
    wattageDetails2: { en: "36”: 30/40/50/60W", fr: "36”: 30/40/50/60 W"},
    wattageDetails3: { en: "48”: 40/60/80/100W", fr: "48”: 40/60/80/100 W"},
    lightRatio: {en:"Light Ratios", fr: "Rapport de lumière" },
    ratio1: {en: "100 Direct", fr: "100 direct"},
    ratio2: {en: "80 Direct / 20 Indirect", fr: "80 directs / 20 indirects"},
    ratio3: {en: "70 Direct / 30 Indirect", fr: "70 directs / 30 indirects"},
    ratio4: {en: "60 Direct / 40 Indirect", fr: "60 directs / 40 indirects"},
    efficacy: { en: "Efficacy", fr: "Efficacité" },
    efficacyValue: { en: '24": Up to 143.7 lm/W', fr: "24\" : Jusqu'à 143.7 lm/W" },
    efficacyValue2: { en: '36": Up to 145.6 lm/W', fr: "36\" : Jusqu'à 145.6 lm/W" },
    efficacyValue3: { en: '48": Up to 140.2 lm/W', fr: "48\" : Jusqu'à 140.2 lm/W" },

    cctSelectable: { en: "CCT Selectable", fr: "Température de couleur sélectionnable" },
    cctValue: { en: "30/35/40/5000K", fr: "30/35/40/5000 K" },
    cri: { en: "CRI", fr: "IRC" },
    criValue: { en: "90", fr: "90" },
    lumens: { en: "Lumens", fr: "Lumens" },
    lumensValue: { en: "White: Up to 13,788 lm", fr: "Blanc: Jusqu'à 13 788 lm" },
    lumensValue2: { en: "Black: Up to 12,346 lm", fr: "Noir: Jusqu'à 12,346 lm" },
    beamAngle: { en: "Beam Angle", fr: "Angle du faisceau" },
    beamAngleValue: { en: ">100°", fr: ">100°" },
    dimming: { en: "Dimming", fr: "Gradation" },
    dimmingValue: { en: "0-10V Dimming", fr: "Gradation de 0 à 10 V" },
    mounting: { en: "Mounting", fr: "Montage" },
    mountingValue: { en: ["Suspended","Surface"], fr: ["Suspendu","En surface"] },
    dimensions: {en: "Dimensions", fr: "Dimensions"},
    dimensionsValue1: {
      en: [
        '24": Ø 23.7"(602mm) x 3.35" (85mm) H'
      ],
      fr: [
        '24 : Ø 602 mm x 85 mm H'
      ]
    },
    dimensionsValue2: {
      en: [
        '36": Ø 35.5"(902mm) x 3.35" (85mm) H'
      ],
      fr: [
        '36": Ø 902mm x 85mm H'
      ]
    },
    dimensionsValue3: {
      en: [
        '48": Ø 47.3"(1202mm) x 3.35" (85mm) H'
      ],
      fr: [
        '48": Ø 1202mm x 85mm H'
      ]
    },

    zetaModelsTitle: { en: "Available Sizes", fr: "Tailles offertes" },
    modelAName: { en: '24"', fr: '24"' },
    modelBName: { en: '36"', fr: '36"' },
    modelCName: { en: '48"', fr: '48"' },

    modelEName: { en: "Recessed", fr: "Encastré"},
    modelFName: { en: "Recessed", fr: "Encastré"},
    modelGName: { en: "Linear", fr: "Linéaire"},

    sizeTitle: { en: "Available Configurations", fr: "Configurations disponibles"},
    modelHName: { en: "Single", fr: "Célibataire"},
    modelIName: {en: "Double", fr: "Double"},
    modelLName: {en: "Triple", fr: "Tripler"},

    tracklighting: { en: "Track Lighting", fr: "Éclairage sur rail" },
    featuredOff: { en: "Off", fr: "À l'arrêt" },
    featuredOn: { en: "On", fr: "Sur" },
    featuredStrips: { en: "Strips", fr: "Bandes" },
    featuredV: { en: "V Connector", fr: "Connecteur en V" },
    featuredY: {en: "Y Connector", fr: "Connecteur en Y"},

    relatedProduct1Desc: { en: "X", fr: "X" },
    relatedProduct2Desc: { en: "Linear Strip", fr: "Bande linéaire" },
    relatedProduct3Desc: { en: "Hexagon", fr: "Hexagone" },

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
    }
  }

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

  fetch('/footer.html')
    .then(response => response.text())
    .then(data => {
      document.getElementById('footer-placeholder').innerHTML = data;

      const newElements = document.querySelectorAll("#footer-placeholder [data-key]");
      const combinedElements = [...elementsToTranslate, ...newElements];
      elementsToTranslate.forEach = combinedElements.forEach.bind(combinedElements);
      elementsToTranslate.length = combinedElements.length;
      for (let i = 0; i < combinedElements.length; i++) {
        elementsToTranslate[i] = combinedElements[i];
      }

      updateLanguage(currentLang);
      setVanta();
    })
    .catch(err => console.error('Failed to load footer:', err));

  updateLanguage(currentLang);
});

document.addEventListener("DOMContentLoaded", () => {
  const scrollElements = document.querySelectorAll(".scroll-animate");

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
  const galleryOptions = document.querySelectorAll(".image-gallery .option");
  galleryOptions.forEach((option) => {
    option?.addEventListener("click", () => {
      galleryOptions.forEach((btn) => btn.classList.remove("active"));
      option.classList.add("active");
    });
  });
});
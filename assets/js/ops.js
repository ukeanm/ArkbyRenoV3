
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
  const container = document.querySelector(".product-image-swiper");
  if (window.Swiper && container && !container.classList.contains("swiper-initialized")) {
    new Swiper(container, {
      loop: true,
      speed: 500,
      pagination: {
        el: ".product-image-swiper .product-swiper-pagination",
        clickable: true,
      },
    });
  }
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

    productName: { en: "Ops", fr: "Ops" },
    productSubheading: { en: "Trapezoid Wall Pack", fr: "Luminaires Muraux Minces À Défilement Absolu" },
    productDescriptionTitle: { en: "Product Description", fr: "Description du produit" },
    productDescription: {
      en:
        "The OPS Slim Architectural Wall Pack combines sleek, lowprofile design with versatile performance for a wide range of exterior applications. Featuring BeamFlex™ Technology with field-adjustable Type II to Type IV distributions, selectable 3000K–5000K CCT, and field-adjustable wattage, OPS delivers the ideal balance of efficiency, flexibility, and architectural aesthetics. Available in three sizes.",
      fr:
        "L’applique murale architecturale mince OPS combine un design élégant à profil bas à une performance polyvalente adaptée à une vaste gamme d’applications extérieures. Dotée de la technologie BeamFlex™ avec des distributions réglables sur le terrain de type II à type IV, d’une température de couleur (TC) sélectionnable de 3000 K à 5000 K et d’une puissance réglable sur le terrain, l’OPS offre un équilibre optimal entre efficacité, flexibilité et esthétique architecturale. Disponible en trois formats.",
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
        "BeamFlex™ Field-adjustable switch for distribution T2/T3/T4",
      ],
      fr: [
        "Sélecteur BeamFlex™ réglable sur le terrain pour les distributions de type II, III et IV",
      ],
    },

    bodyAndCompositionList2: {
      en: [
        "Die-cast aluminum body with Polycarbonate Lens",
      ],
      fr: [
        "Boîtier en aluminium moulé sous pression avec lentille en polycarbonate",
      ],
    },

    bodyAndCompositionList3: {
      en: [
        "Black, White and Custom finishes available",
      ],
      fr: [
        "Finitions noires, blanches et personnalisées offertes",
      ],
    },


    availableFinishesTitle: { en: "Available Finishes", fr: "Finitions disponibles" },
    blackFinish: { en: "Black", fr: "Noire" },
    whiteFinish: { en: "White", fr: "Blanc" },
    bronzeFinish: { en: "Bronze", fr: "Bronze" },
    silverFinish: { en: "Silver", fr: "Argent" },
    customFinish: { en: "Custom", fr: "Personnalisé" },

    operatingTempTitle: { en: "Environmental/Operating Temperature:", fr: "Température d'exploitation/environnementale:" },
    operatingTempList: { en: ["-40°C to +50°C | -40°F to +122°F"], fr: ["-40°C to +50°C | -40°F to +122°F"] },

    lifeHoursTitle: { en: "Rated Lifetime Hours", fr: "Durée de vie" },
    lifeHoursList: { en: ["L70(hrs): > 100,000 hrs"], fr: ["Durée de vie nominale L70 (heures): > 100 000 heures"] },

    certificationsAndComplianceTitle: { en: "Certifications & Compliance", fr: "Certifications & Conformités" },
    certificationsAndComplianceList: { en: "Certifications: DLC Premium, UL, IP65", fr: "Certifications: DLC Premium, UL, IP65s" },

    warrantyTitle: { en: "Warranty", fr: "Garantie" },
    warrantyList: { en: ["10-Year Limited"], fr: ["Garantie limitée de 10 ans"] },

    construction: { en: "Construction", fr: "Construction" },
    model1: { en: 'R1 Model', fr: "Modèle R1" },
    model1L: { en: 'Length: 8.3" (211mm)', fr: "Longueur : 211 mm" },
    model1H: { en: 'Height: 6.69" (170mm)', fr: "Hauteur : 170 mm" },
    model1W: { en: "Width: 5.43\" (138mm)", fr: "Largeur : 138 mm" },

    model2: { en: 'R2 Model', fr: "Modèle R2" },
    model2L: { en: 'Length: 13.34" (339mm)', fr: "Longueur : 339 mm" },
    model2H: { en: 'Height: 8.26" (210mm)', fr: "Hauteur : 210 mm" },
    model2W: { en: "Width: 5.86\" (149mm)", fr: "Largeur : 149 mm" },

    model3: { en: 'R3 Model', fr: "Modèle R3" },
    model3L: { en: 'Length: 16.92" (430mm)', fr: "Longueur : 430 mm" },
    model3H: { en: 'Height: 10.62" (270mm)', fr: "Hauteur : 270 mm" },
    model3W: { en: 'Width: 7.12" (181mm)', fr: "Largeur : 181 mm" },


    specificationsTitle: { en: "Specifications", fr: "Spécifications" },
    voltage: { en: "Voltage", fr: "Tension" },
    wattageSelectable: { en: "Wattage Selectable", fr: "Puissance sélectionnable" },
    wattageDetails: { en: ["R1: 25/30/40W"], fr: ["R1: 25/30/40 W"] },
    wattageDetails2: { en: ["R2: 60/80/100W"], fr: ["R2: 60/80/100 W"] },
    wattageDetails3: { en: ["R3: 90/120/150W"], fr: ["R3: 90/120/150 W"] },
    efficacy: { en: "Efficacy", fr: "Efficacité" },
    efficacyValue: { en: "Up to 146 lm/W", fr: "Jusqu'à 146 lm/W" },
    efficacyValue2: { en: "Up to 147 lm/W", fr: "Jusqu'à 147 lm/W" },
    efficacyValue3: { en: "Up to 186 lm/W", fr: "Jusqu'à 186 lm/W" },

    cctSelectable: { en: "CCT Selectable", fr: "Température de couleur sélectionnable" },
    cctValue: { en: "30/40/5000K", fr: "30/40/5000 K" },
    cri: { en: "CRI", fr: "IRC" },
    criValue: { en: "80", fr: "80" },
    lumens: { en: "Lumens", fr: "Lumens" },
    lumensValue: { en: "R1: Up to 5,653 lm", fr: "R1 : Jusqu'à 5,653 lm" },
    lumensValue2: { en: "R2: Up to 14,210 lm", fr: "R2 : Jusqu'à 14,210 lm" },
    lumensValue3: { en: "R3: Up to 24,748 lm", fr: "R3 : Jusqu'à 24,748 lm" },

    beamAngle: { en: "Beam Angle", fr: "Angle du faisceau" },
    beamAngleValue: { en: "T2, T3, T4", fr: "T2, T3, T4" },
    dimming: { en: "Dimming", fr: "Gradation" },
    dimmingValue: { en: "0-10V", fr: "0-10 V" },
    mounting: { en: "Mounting", fr: "Montage" },
    mountingValue: { en: "Wall Mount", fr: "Murale" },
    dimensions: { en: "Dimensions", fr: "Dimensions" },

    opsModelsTitle: { en: "Ops Models", fr: "Modèles Ops" },
    modelAName: { en: 'R1 | Ops 9"', fr: 'R1 | 9 po Ops' },
    modelBName: { en: 'R2 | Ops 14"', fr: 'R2 | 14 po Ops' },
    modelCName: { en: 'R3 | Ops 17"', fr: 'R3 | 17 po Ops' },


    relatedProduct1Desc: { en: "Semi-Circle Wall Pack", fr: "Appliques Murales Architecturales En Demi-cercle" },
    relatedProduct2Desc: { en: "Half-Moon Wall Pack", fr: "Appliques Murales Demi-lune" },
    relatedProduct3Desc: { en: "Full Cut Off Wall Pack", fr: "Appliques Murales À Coupure Totale" },
    relatedProduct4Desc: { en: "Changeable Silhoulette Wall Light", fr: "Applique à silhouette modifiable" },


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


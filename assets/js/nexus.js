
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



document.addEventListener("DOMContentLoaded", () => {
  const findYourRepBtn = document.getElementById("find-your-rep");
  if (findYourRepBtn) {
    findYourRepBtn?.addEventListener("click", () => {
      window.location.href = "reps.html";
    });
  }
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

    productName: { en: "Nexus", fr: "Nexus" },
    productSubheading: { en: "Line-Voltage Modular Lightbar", fr: "Barre lumineuse modulaire à tension de ligne​" },
    productDescriptionTitle: { en: "Product Description", fr: "Description du produit" },
    productDescription: {
      en: 'The NEXUS Modular Light Bar delivers a refined, low-profile lighting solution for coves, under-cabinet installations, and integrated architectural details. Available in multiple lengths with seamless runs up to 20 meters, NEXUS features precision connectors that create custom configurations, shapes, and continuous lighting patterns.',
      fr: 'La barre lumineuse modulaire NEXUS offre une solution d’éclairage raffinée et discrète, idéale pour les corniches, les installations sous les armoires et les détails architecturaux intégrés. Offerte en plusieurs longueurs avec des lignes continues pouvant atteindre 20 mètres, NEXUS est dotée de connecteurs de précision permettant de créer des configurations personnalisées, des formes variées et des motifs d’éclairage continus.'
    },
    videoTitle: { en: "Connect. Shape. Illuminate", fr: "Connecter. Former. Éclairer." },
    videoDescription: {
      en: "Nexus uses precision connectors to create seamless lines and custom light patterns. Runs up to 20 meters produce clean, uninterrupted illumination for coves, cabinetry, and architectural integrations.",
      fr: "Nexus utilise des connecteurs de précision pour créer des lignes sans joint et des motifs d’éclairage sur mesure. Des lignes continues jusqu’à 20 mètres produisent un éclairage net et ininterrompu pour les corniches, les armoires et les intégrations architecturales."
    },
    videoDescription2: {
      en: "Runs up to 20 meters produce clean, uninterrupted illumination for coves, cabinetry, and architectural integrations.",
      fr: "Des lignes continues jusqu’à 20 mètres produisent un éclairage net et ininterrompu pour les corniches, les armoires et les intégrations architecturales."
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
        "Modular components enable seamless connections"
      ],
      fr: [
        "Composants modulaires permettant des connexions sans interruption"
      ],
    },

    bodyAndCompositionList2: {
      en: [
        'Frosted Polycarbonate Lens'
      ],
      fr: [
        "Lentille en polycarbonate givrée"
      ],
    },

    bodyAndCompositionList3: {
      en: [
        'Compact design with uniform light distribution'
      ],
      fr: [
        "Design compact avec distribution lumineuse uniforme"
      ],
    },
    bodyAndCompositionList4: {
      en: [
        'Extruded Aluminum housing'
      ],
      fr: [
        "Boîtier en aluminium extrudé"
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
    operatingTempList: { en: ["-20°C to +45°C | -4°F to +113°F"], fr: ["-20°C à +45°C | -4°F à +113°F"] },

    lifeHoursTitle: { en: "Rated LifeTime Hours", fr: "Durée de vie nominale" },
    lifeHoursList: { en: ["L70(hrs): > 100,000 hrs"], fr: ["L70 (heures): > 100 000 heures"] },

    certificationsAndComplianceTitle: { en: "Certifications & Compliance", fr: "Certifications & Conformités" },
    certificationsAndComplianceList: { en: "Certifications: ETL, RoHS, Title-24, JA8", fr: "Certifications: ETL, RoHS, Title-24, JA8" },

    warrantyTitle: { en: "Warranty", fr: "Garantie" },
    warrantyList: { en: ["5-Year Limited"], fr: ["Garantie limitée de 5 ans"] },


    construction: { en: "Construction", fr: "Construction" },
    model1: { en: '6" Model', fr: "Modèle 6 po" },
    model1L: { en: 'Length: 6" (152mm)', fr: "Longueur : 152 mm" },
    model1H: { en: 'Height: 0.79" (20mm)', fr: "Hauteur : 20 mm" },
    model1W: { en: 'Width: 0.71" (18mm)', fr: "Largeur : 18 mm" },

    model2: { en: '12" Model', fr: "Modèle 12 po" },
    model2L: { en: 'Length: 12" (305mm)', fr: "Longueur : 305 mm" },
    model2H: { en: 'Height: 0.79" (20mm)', fr: "Hauteur : 20 mm" },
    model2W: { en: 'Width: 0.71" (18mm)', fr: "Largeur : 18 mm" },

    model3: { en: '24" Model', fr: "Modèle 24 po" },
    model3L: { en: 'Length: 24" (610mm)', fr: "Longueur : 610 mm" },
    model3H: { en: 'Height: 0.79" (20mm)', fr: "Hauteur : 20 mm" },
    model3W: { en: 'Width: 0.71" (18mm)', fr: "Largeur : 18 mm" },

    model4: { en: '48" Model', fr: "Modèle 48 po" },
    model4L: { en: 'Length: 48" (1217mm)', fr: "Longueur : 1217 mm" },
    model4H: { en: 'Height: 0.79" (20mm)', fr: "Hauteur : 20 mm" },
    model4W: { en: 'Width: 0.71" (18mm)', fr: "Largeur : 18 mm" },

    specificationsTitle: { en: "Specifications", fr: "Spécifications" },
    voltage: { en: "Voltage", fr: "Tension" },
    wattageSelectable: { en: "Wattage Selectable", fr: "Puissance sélectionnable" },
    wattageDetails: { en: '6" : 2.4W', fr: "6 po : 2.4W" },
    wattageDetails2: { en: '12" : 4.8W', fr: "12 po : 4.8W" },
    wattageDetails3: { en: '24" : 9.6W', fr: "24 po : 9.6W" },
    wattageDetails4: { en: '48" : 19.2W', fr: "48 po : 19.2W" },


    efficacy: { en: "Efficacy", fr: "Efficacité" },
    efficacyValue: { en: "Up to 62.5 lm/W", fr: "Jusqu'à 62,5 lm/W" },
    cctSelectable: { en: "CCT Selectable", fr: "Température de couleur sélectionnable" },
    cctValue: { en: "30/35/40/5000K", fr: "30/35/40/5000 K" },
    cri: { en: "CRI", fr: "IRC" },
    criValue: { en: "90+", fr: "90+" },
    lumens: { en: "Lumens", fr: "Lumens" },
    lumensValue: { en: "Up to 133-1190 lm", fr: "Jusqu'à 133-1190 lm" },
    beamAngle: { en: "Beam Angle", fr: "Angle du faisceau" },
    beamAngleValue: { en: "120°", fr: "120°" },
    dimming: { en: "Dimming", fr: "Gradation" },
    dimmingValue: { en: "TRIAC Dimming with compatible dimmers", fr: "Gradation avec dimmer compatible" },
    mounting: { en: "Mounting", fr: "Montage" },
    mountingValue: { en: ["Recessed"," Surface (2 brackets included)"], fr: ["Encastré","En surface (2 supports inclus)"] },
    dimensions: { en: "Dimensions", fr: "Dimensions" },
    dimensionsValue1: {
      en: [
        '2 ft: 484 L x 75 H x 60 W mm', '4 ft: 1084 L × 75 H × 52 W mm', '8 ft: 2284 L × 75 H × 60 W mm'
      ],
      fr: [
        '2 ft: 484 L x 75 H x 60 W mm', '4 ft: 1084 L × 75 H × 52 W mm', '8 ft: 2284 L × 75 H × 60 W mm'
      ]
    },
    zetaModelsTitle: { en: "Nexus Models", fr: "Modèles Nexus" },
    modelAName: { en: 'Available Sizes', fr: "Tailles offertes" },
    modelBName: { en: '6" | 12" | 24" | 48"', fr: "6 po | 12 po | 24 po | 48 po" },

    modelEName: { en: "Recessed Mounting", fr: "Montage encastré" },
    modelFName: { en: "Surface Mounting", fr: "Montage en surface" },

    tracklighting: { en: "Track Lighting", fr: "Éclairage sur rail" },
    featuredOff: { en: "Off", fr: "À l'arrêt" },
    featuredOn: { en: "On", fr: "Sur" },
    featuredStrips: { en: "Strips", fr: "Bandes" },
    featuredV: { en: "V Connector", fr: "Connecteur en V" },
    featuredY: { en: "Y Connector", fr: "Connecteur en Y" },

    relatedProduct1Desc: { en: "Hexagon", fr: "Hexagone" },
    relatedProduct2Desc: { en: "Linear Strip", fr: "Bande linéaire" },
    relatedProduct3Desc: { en: "X", fr: "X" },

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

    // Toggle video source based on language
    const videoElem = document.getElementById("nexus-video");
    const videoSrcElem = document.getElementById("nexus-video-src");
    if (videoElem && videoSrcElem) {
      const isFrench = (lang === "fr" || lang === "fr-CA");
      const targetSrc = isFrench
        ? "/assets/video/nexus/Nexus_video_2_FR.mp4"
        : "/assets/video/nexus/Nexus_video_2_EN.mp4";

      videoSrcElem.dataset.src = targetSrc;
      if (videoSrcElem.hasAttribute('src') && !videoSrcElem.src.endsWith(targetSrc)) {
        const wasPlaying = !videoElem.paused;
        videoSrcElem.src = targetSrc;
        videoElem.load();
        if (wasPlaying) videoElem.play().catch(() => {});
      }
    }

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

// Other existing DOMContentLoaded event listeners below (animations, swipers, intersection observers, etc.) remain unchanged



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

// Load the selected language only when the video is about to enter view.
document.addEventListener('DOMContentLoaded', () => {
  const video = document.getElementById('nexus-video');
  const source = document.getElementById('nexus-video-src');
  if (!video || !source) return;
  const load = () => {
    if (source.hasAttribute('src')) return;
    source.src = source.dataset.src;
    video.load();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(() => {});
  };
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { load(); observer.disconnect(); }
    }, { rootMargin: '200px' });
    observer.observe(video);
  } else {
    video.addEventListener('pointerdown', load, { once: true });
    video.addEventListener('keydown', load, { once: true });
  }
});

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

    productName: { en: "Array", fr: "Array" },
    productSubheading: { en: "Hexagon", fr: "Hexagone" },
    productDescriptionTitle: { en: "Product Description", fr: "Description du produit" },
    productDescription: {
en: 'Illuminate structures with the ARRAY Series Architectural Direct/Indirect Linear Strip System. This wall mounted fixture delivers fluid curves or sharp angles, adapting seamlessly to both organic and modern design visions.',
fr: 'Éclairez vos structures avec le système de bande linéaire architecturale directe/indirecte de la série ARRAY. Ce luminaire mural offre des courbes fluides ou des angles prononcés, s\'adaptant parfaitement aux styles de design, qu\'ils soient organiques ou modernes.'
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
        "Aluminum extruded body with powder coated finish"
      ],
      fr: [
        "Corps en aluminium extrudé avec finition en poudre"
      ],
    },

    bodyAndCompositionList2: {
      en: [
        '2", 4" and 8" lengths'
      ],
      fr: [
        "Longueurs de 2 po, 4 po et 8 po"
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
    operatingTempList: { en: ["Operating Temperature: -20°C to +40°C | -4°F to +104°F"], fr: ["Température d'exploitation : -20°C to +40°C | -4°F to +104°F"] },

    lifeHoursTitle: { en: "Life Hours", fr: "Durée de vie" },
    lifeHoursList: { en: ["Rated Lifetime L70(hrs): > 50,000 hrs"], fr: ["Durée de vie nominale L70 (heures) : > 50 000 heures"] },

    certificationsAndComplianceTitle: { en: "Certifications & Compliance", fr: "Certifications & Conformités" },
    certificationsAndComplianceList: { en: "Certifications: DLC Premium, UL", fr: "Certifications: DLC Premium, UL"},

    warrantyTitle: { en: "Warranty", fr: "Garantie" },
    warrantyList: { en: ["10-Year Limited Warranty"], fr: ["Garantie limitée de 10 ans"] },

    specificationsTitle: { en: "Specifications", fr: "Spécifications" },
    voltage: { en: "Voltage", fr: "Tension" },
    wattageSelectable: { en: "Wattage Selectable", fr: "Puissance sélectionnable" },
    wattageDetails: { en: "10-100W", fr: "10-100 W"},
    efficacy: { en: "Efficacy", fr: "Efficacité" },
    efficacyValue: { en: "Up to 130 lm/W", fr: "Jusqu'à 130 lm/W" },
    cctSelectable: { en: "CCT Selectable", fr: "Température de couleur sélectionnable" },
    cctValue: { en: "30/35/40/5000K", fr: "30/35/40/5000 K" },
    cri: { en: "CRI", fr: "IRC" },
    criValue: { en: ">90", fr: ">90" },
    lumens: { en: "Lumens", fr: "Lumens" },
    lumensValue: { en: "Up to 13,000 lm", fr: "Jusqu'à 13,000 lm" },
    beamAngle: { en: "Beam Angle", fr: "Angle du faisceau" },
    beamAngleValue: { en: "120°", fr: "120°" },
    dimming: { en: "Dimming", fr: "Gradation" },
    dimmingValue: { en: "0-10V Dimming", fr: "Gradation de 0 à 10 V" },
    mounting: { en: "Mounting", fr: "Montage" },
    mountingValue: { en: ['Wall Mount', 'Pendant', 'Surface'], fr: ['Montage mural', 'Suspendu', 'En saillie'] },
    dimensions: {en: "Dimensions", fr: "Dimensions"},
    // In the translations object in the script
dimensionsValue1: {
en: '2ft: 64.8" x 56.1"',
fr: '2ft: 64.8" x 56.1"'
},
dimensionsValue2: {
en: '4ft: 108" x 93.6"',
fr: '4ft: 108" x 93.6"'
},
dimensionsValue3: {
en: '8ft: 203" x 175"',
fr: '8ft: 203" x 175"'
},
    zetaModelsTitle: { en: "Mounting Options", fr: "Options de montage" },
    modelBName: { en: "Surface & Wall", fr: "Surfaces et murs" },
    modelCName: { en: "Pendant", fr: "Pendant"},

    modelEName: { en: "Pendant", fr: "Pendant"},
    modelFName: { en: "Pendant", fr: "Pendant"},
    modelGName: { en: "Linear", fr: "Linéaire"},


    tracklighting: { en: "Track Lighting", fr: "Éclairage sur rail" },
    featuredOff: { en: "Off", fr: "À l'arrêt" },
    featuredOn: { en: "On", fr: "Sur" },
    featuredStrips: { en: "Strips", fr: "Bandes" },
    featuredV: { en: "V Connector", fr: "Connecteur en V" },
    featuredY: {en: "Y Connector", fr: "Connecteur en Y"},

    relatedProduct1Desc: { en: "X", fr: "X" },
    relatedProduct2Desc: { en: "Linear Strip", fr: "Bande linéaire" },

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



// Language toggle & translation logic

document.addEventListener("DOMContentLoaded", () => {
  // Load footer.html dynamically into #footer-placeholder
  function loadFooter() {
    return fetch("/footer.html")
      .then((response) => response.text())
      .then((html) => {
        const placeholder = document.getElementById("footer-placeholder");
        if (placeholder) {
          placeholder.innerHTML = html;
        }
      })
      .catch((err) => {
        console.error("Error loading footer:", err);
      });
  }

  // Translation dictionary including footer keys and existing keys
  const translations = {
       navHome: { en: "Home", fr: "Accueil" },
    navProducts: { en: "Products", fr: "Produits" },
    navCompany: { en: "Company", fr: "Entreprise" },
    navResources: { en: "Resources", fr: "Ressources" },
    navContact: { en: "Contact", fr: "Contactez-Nous" },
    navFindAgent: { en: "Find Your Rep", fr: "Trouvez votre représentant" },
    navCollection: { en: "Collection", fr: "Collection" },

    productName: { en: "Array", fr: "Array" },
    productSubheading: { en: "Hexagon", fr: "Hexagone" },
    productDescriptionTitle: { en: "Product Description", fr: "Description du produit" },
    productDescription: {
en: 'Illuminate structures with the ARRAY Series Architectural Direct/Indirect Linear Strip System. This wall mounted fixture delivers fluid curves or sharp angles, adapting seamlessly to both organic and modern design visions.',
fr: 'Éclairez vos structures avec le système de bande linéaire architecturale directe/indirecte de la série ARRAY. Ce luminaire mural offre des courbes fluides ou des angles prononcés, s\'adaptant parfaitement aux styles de design, qu\'ils soient organiques ou modernes.'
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
        "Corners and other transition pieces are fully luminous"
      ],
      fr: [
        "Les angles et autres éléments de transition sont entièrement lumineux"
      ],
    },

    bodyAndCompositionList2: {
      en: [
        'Improved installation connection interface'
      ],
      fr: [
        "Interface de connexion d'installation améliorée"
      ],
    },

    bodyAndCompositionList3: {
      en: [
        'Prismatic Diffuser Lens rated UGR<22'
      ],
      fr: [
        "Lentille de diffusion prismatique classée UGR<22"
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
    operatingTempList: { en: ["-25°C to +40°C | -13°F to +104°F"], fr: ["-25°C to +40°C | -13°F to +104°F"] },

    lifeHoursTitle: { en: "Rated LifeTime Hours", fr: "Durée de vie nominale" },
    lifeHoursList: { en: ["Rated Lifetime L70(hrs): > 50,000 hrs"], fr: ["Durée de vie nominale L70 (heures) : > 50 000 heures"] },

    certificationsAndComplianceTitle: { en: "Certifications & Compliance", fr: "Certifications & Conformités" },
    certificationsAndComplianceList: { en: "Certifications: DLC Premium, UL", fr: "Certifications: DLC Premium, UL"},

    warrantyTitle: { en: "Warranty", fr: "Garantie" },
    warrantyList: { en: ["10-Year Limited Warranty"], fr: ["Garantie limitée de 10 ans"] },


    construction: {en: "Construction", fr: "Construction"},
    model1: {en: '2 FT Model', fr: "Modèle 2 pattes"},
    model1L: {en: 'Length: 25.63" (650.88mm)', fr: "Longueur : 650.88 mm"},
    model1H: { en: "Height: 2.36\" (59.93mm)", fr: "Hauteur : 59,93 mm" },
    model1W: { en: "Width: 2.95\" (75.01mm)", fr: "Largeur : 75,01 mm" },

    model2: {en: '4 FT Model', fr: "Modèle 4 pattes"},
    model2L: {en: 'Length: 47.25" (1200.2mm)', fr: "Longueur : 1200,2 mm"},
    model2H: { en: "Height: 2.36\" (59.93mm)", fr: "Hauteur : 59,93 mm" },
    model2W: { en: "Width: 2.95\" (75.01mm)", fr: "Largeur : 75,01 mm" },

    model3: {en: '8 FT Model', fr: "Modèle 8 pattes"},
    model3L: { en: "Length: 94.48\" (2399.90mm)", fr: "Longueur : 2399,90 mm" },
    model3H: { en: "Height: 2.36\" (59.93mm)", fr: "Hauteur : 59,93 mm" },
    model3W: { en: "Width: 2.95\" (75.01mm)", fr: "Largeur : 75,01 mm" },


    specificationsTitle: { en: "Specifications", fr: "Spécifications" },
    voltage: { en: "Voltage", fr: "Tension" },
    wattageSelectable: { en: "Wattage Selectable", fr: "Puissance sélectionnable" },
    wattageDetails: { en: "10-100W", fr: "10-100 W"},
    efficacy: { en: "Efficacy", fr: "Efficacité" },
    efficacyValue: { en: "Up to 130 lm/W", fr: "Jusqu'à 130 lm/W" },
    cctSelectable: { en: "CCT Selectable", fr: "Température de couleur sélectionnable" },
    cctValue: { en: "30/35/40/5000K", fr: "30/35/40/5000 K" },
    cri: { en: "CRI", fr: "IRC" },
    criValue: { en: ">90", fr: ">90" },
    lumens: { en: "Lumens", fr: "Lumens" },
    lumensValue: { en: "Up to 13,000 lm", fr: "Jusqu'à 13,000 lm" },
    beamAngle: { en: "Beam Angle", fr: "Angle du faisceau" },
    beamAngleValue: { en: "120°", fr: "120°" },
    dimming: { en: "Dimming", fr: "Gradation" },
    dimmingValue: { en: "0-10V Dimming", fr: "Gradation de 0 à 10 V" },
    mounting: { en: "Mounting", fr: "Montage" },
    mountingValue: { en: ['Wall Mount', 'Pendant', 'Surface'], fr: ['Montage mural', 'Suspendu', 'En saillie'] },
    dimensions: {en: "Dimensions", fr: "Dimensions"},
    // In the translations object in the script

    zetaModelsTitle: { en: "Mounting Options", fr: "Options de montage" },
    modelBName: { en: "Surface & Wall", fr: "Surfaces et murs" },
    modelCName: { en: "Pendant", fr: "Pendant"},

    modelEName: { en: "Pendant", fr: "Pendant"},
    modelFName: { en: "Pendant", fr: "Pendant"},
    modelGName: { en: "Linear", fr: "Linéaire"},


    tracklighting: { en: "Track Lighting", fr: "Éclairage sur rail" },
    featuredOff: { en: "Off", fr: "À l'arrêt" },
    featuredOn: { en: "On", fr: "Sur" },
    featuredStrips: { en: "Strips", fr: "Bandes" },
    featuredV: { en: "V Connector", fr: "Connecteur en V" },
    featuredY: {en: "Y Connector", fr: "Connecteur en Y"},

    relatedProduct1Desc: { en: "X", fr: "X" },
    relatedProduct2Desc: { en: "Linear Strip", fr: "Bande linéaire" },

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


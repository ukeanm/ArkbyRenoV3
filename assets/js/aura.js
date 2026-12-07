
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

    productName: { en: "Aura", fr: "Aura" },
    productSubheading: { en: "Regress Gimbals", fr: "Cardans Regress" },
    productDescriptionTitle: { en: "Product Description", fr: "Description du produit" },
   // Replaced the broken productDescription entry inside the translations object
   productDescription: {
      en: 'The AURA series Gimbal High Output Downlight delivers up to 900 lumens with 90 CRI in a sleek, small-aperture design—ideal for residential and commercial spaces.',
      fr: 'Le downlight à cardan à haut rendement de la AURA series offre jusqu\'à 900 lumens avec un IRC de 90 dans un design élégant à petite ouverture, idéal pour les espaces résidentiels et commerciaux.'
    },

    downloadsTitle: { en: "Downloads", fr: "Téléchargements" },
    specSheet: { en: "Spec Sheet", fr: "Fiche technique" },
    installationGuide: { en: "Installation Guide", fr: "Guide d'installation" },
    sellSheet: { en: "Sell Sheet", fr: "Fiche de vente" },
    iesFile: { en: "IES File", fr: "Fichier IES" },


    productFeaturesTitle: { en: "Product Features", fr: "Caractéristiques du produit" },
    bodyAndCompositionTitle: { en: "Body & Composition", fr: "Corps & composition" },
    bodyAndCompositionList: {
      en: [
        "IC-rated and Air-Tight ready for direct contact with insulation"
      ],
      fr: [
        "Certifié IC et étanche à l'air, prêt pour un contact direct avec l'isolation"]
    },

    availableFinishesTitle: { en: "Available Finishes", fr: "Finitions disponibles" },
    blackFinish: { en: "Black", fr: "Noire" },
    whiteFinish: { en: "White", fr: "Blanc" },
    bronzeFinish: { en: "Bronze", fr: "Bronze" },
    silverFinish: { en: "Silver", fr:  "Argent"},
    nickelFinish: { en: "Brushed Nickel", fr: "Brushed Nickel" },
    customFinish: { en: "Custom", fr: "Personnalisé" },

    
    operatingTempTitle: { en: "Environmental/Operating Temperature:", fr: "Température d'exploitation/environnementale:" },
    operatingTempList: { en: ["-20°C to +45°C | -4°F to +113°F"], fr: ["-20°C à +45°C | -4°F à +113°F"] },

    lifeHoursTitle: { en: "Rated LifeTime Hours", fr: "Durée de vie nominale" },
    lifeHoursList: { en: ["L70(hrs): > 50,000 hrs"], fr: ["L70 (heures): > 50 000 heures"] },

    certificationsAndComplianceTitle: { en: "Certifications & Compliance", fr: "Certifications & Conformités" },
    certificationsAndComplianceList: { en: "Certifications: DLC Premium, UL", fr: "Certifications: DLC Premium, UL"},

    warrantyTitle: { en: "Warranty", fr: "Garantie" },
    warrantyList: { en: ["5-Year Limited"], fr: ["Garantie limitée de 5 ans"] },


    construction: {en: "Construction", fr: "Construction"},
    model1: {en: '3.5" Round Gimbal', fr: "Cardan rond de 3,5 pouces"},
    model1Dia: {en: 'Diameter: 2.7" (68.6mm)', fr: "Longueur : 68.6 mm"},
    model1H: {en: 'Height: 3.4" (87mm)', fr: "Hauteur : 87 mm"},
    model1W: {en: 'Width: 4.4" (111mm)', fr: "Largeur : 111 mm"},

    model2: {en: '4" Round Gimbal', fr: "Cardan rond de 4 pouces"},
    model2Dia: {en: 'Diameter: 3" (76.2mm)', fr: "Longueur : 76.2 mm"},
    model2H: {en: 'Height: 2" (51mm)', fr: "Hauteur : 51 mm"},
    model2W: {en: 'Width: 4.9" (125mm)', fr: "Largeur : 125 mm"},

    model3: {en: '12W Square Gimbal', fr: "Gimbal carré 12W"},
    model3Dia: {en: 'Depth: 3.3" (82mm)', fr: "Profondeur : 82 mm"},
    model3H: {en: 'Height: 4.4" (110mm)', fr: "Hauteur : 110 mm"},
    model3W: {en: 'Width: 4.4" (110mm)', fr: "Largeur : 110 mm"},

    model4: {en: '24W Square Gimbal', fr: "Gimbal carré 24W"},
    model4Dia: {en: 'Depth: 3.3" (82mm)', fr: "Profondeur : 82 mm"},
    model4H: {en: 'Height: 4.4" (110mm)', fr: "Hauteur : 110 mm"},
    model4W: {en: 'Width: 7.9" (200mm)', fr: "Largeur : 200 mm"},

    model5: {en: '36W Square Gimbal', fr: "Gimbal carré 36W"},
    model5Dia: {en: 'Depth: 3.3" (82mm)', fr: "Profondeur : 82 mm"},
    model5H: {en: 'Height: 4.4" (110mm)', fr: "Hauteur : 110 mm"},
    model5W: {en: 'Width: 11.63" (295.3mm)', fr: "Largeur : 295,3 mm"},

    specificationsTitle: { en: "Specifications", fr: "Spécifications" },
    voltage: { en: "Voltage", fr: "Tension" },
    wattageSelectable: { en: "Wattage Selectable", fr: "Puissance sélectionnable" },
    wattageDetails: { en: ["12/24/36W"], fr: ["12/24/36 W"]},
    efficacy: { en: "Efficacy", fr: "Efficacité" },
    efficacyValue: { en: "Up to 75 lm/W", fr: "Jusqu'à 75 lm/W" },
    cctSelectable: { en: "CCT Selectable", fr: "Température de couleur sélectionnable" },
    cctValue: { en: "27/30/35/40/5000K", fr: "27/30/35/40/5000 K" },
    cri: { en: "CRI", fr: "IRC" },
    criValue: { en: "90", fr: "90" },
    lumens: { en: "Lumens", fr: "Lumens" },
    lumensValue: { en: "Circle: Up to 900 lm", fr: "Jusqu'à 900 lm" },
    lumensValue2: { en: "Square: Up to 2700 lm", fr: "Jusqu'à 2700 lm" },
    dimming: { en: "Dimming", fr: "Gradation" },
    dimmingValue: { en: "120V TRIAC Dimming", fr: "Gradation TRIAC 120 V" },
    mounting: { en: "Mounting", fr: "Montage" },
    mountingValue: { en: "Recessed", fr: "Encastré" },
    dimensions: {en: "Dimensions (Circle)", fr: "Dimensions (Cercle)"},
    dimensions2: {en: "Dimensions (Square)", fr: "Dimensions (Carré)"},

    
    multiCctTitle: { en: "Selectable Color Temperatures (CCT)", fr: "Températures de couleur sélectionnables (CCT)" },

    circleModelsTitle: { en: "Round Regress Gimbals", fr: "Luminaires à Cardan Encastrés" },
    modelAName: { en: '3.5"', fr: '3.5"' },
    modelAPartNumber: { en: "Avaiable in Black & White", fr: "Disponible en noir et blanc" },
    modelBName: { en: '4"', fr: '4"' },
    modelBPartNumber: { en: "Avaiable in Black & White", fr: "Disponible en noir et blanc" },

  
    squareModelsTitle: { en: "Square Regress Gimbals", fr:"Cardans à Régression Carrée"},
    modelCName: { en: '3.5" (12W)', fr: '3.5" (12 W)' },
    modelCPartNumber: { en: "Avaiable in Black & White", fr: "Disponible en noir et blanc" },
    modelDName: { en: '3.5" (2 x 12W heads)', fr: '3,5 po (2 têtes de 12 W)' },
    modelDPartNumber: { en: "Avaiable in Black & White", fr: "Disponible en noir et blanc" },
    modelEName: { en: '3.5" (3 x 12W heads)', fr: '3,5 po (3 têtes de 12 W)' },
    modelEPartNumber: { en: "Avaiable in Black & White", fr: "Disponible en noir et blanc" },
    


    availableCCT: { en: "Selectable Color Temperature", fr: "Température de couleur sélectionnable"},

    relatedProductsTitle: { en: "Related Products", fr: "Produits associés" },
    relatedProduct1Name: { en: "Zeta", fr: "Zeta" },
    relatedProduct1Desc: { en: "Aluminum Commercial Downlights", fr: "Plafonniers Commerciaux Al" },
    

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


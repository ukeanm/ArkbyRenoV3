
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

    productName: { en: "Aim", fr: "Aim" },
    productSubheading: { en: "Indirect Curved Panel", fr: "Panneau Indirect Incurvé" },
    productDescriptionTitle: { en: "Product Description", fr: "Description du produit" },
    productDescription: {
      en:
        "The Aim Series Curved Panel delivers sleek, recessed architectural lighting with a unique concave design that softens glare and provides even illumination. Its slim profile fits shallow plenums, while a UGR of less than 19 makes it ideal for offices, schools, and conference rooms.",
      fr:
        "Le panneau incurvé de la série AIM offre un éclairage architectural encastré élégant grâce à son design concave unique qui atténue l'éblouissement et assure un éclairage uniforme. Son profil mince s'adapte aux plénums peu profonds, tandis qu'un UGR inférieur à 19 le rend idéal pour les bureaux, les écoles et les salles de conférence.",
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
        "Prismatic lens provides high-performance diffusion with minimal light loss",
      ],
      fr: [
        "La lentille prismatique assure une diffusion haute performance avec une perte de lumière minimale",
      ],
    },

    bodyAndCompositionList2: {
      en: [
        "Edge-lit design with PMMA light guide plate for excellent optical clarity",
      ],
      fr: [
        "Conception à éclairage latéral avec plaque de guidage de lumière en PMMA pour une excellente clarté optique",
      ],
    },

    availableFinishesTitle: { en: "Available Finishes", fr: "Finitions disponibles" },
    blackFinish: { en: "Black Finish", fr: "Finition noire" },
    whiteFinish: { en: "White", fr: "Blanc" },
    bronzeFinish: { en: "Bronze", fr: "Bronze" },
    customFinish: { en: "Custom", fr: "Personnalisé" },

    controlsTitle: { en: "Controls", fr: "Commandes" },
    controlsList: {
      en: ["0-10V Dimming", "TRIAC Dimming"],
      fr: ["Gradation 0-10V", "Gradation TRIAC"],
    },

    ratingsAndEnvironmentalPerformanceTitle: {
      en: "Ratings & Environmental Performance",
      fr: "Performances et certifications environnementales",
    },
    operatingTempTitle: { en: "Environmental/Operating Temperature:", fr: "Température d'exploitation/environnementale:" },
    operatingTempList: { en: ["-25°C to +40°C | -13°F to +104°F"], fr: ["-25°C to +40°C | -13°F to +104°F"] },

    lifeHoursTitle: { en: "Life Hours", fr: "Durée de vie" },
    lifeHoursList: { en: ["Rated Lifetime L70(hrs): > 100,000 hrs"], fr: ["Durée de vie nominale L70 (heures) : > 100 000 heures"] },

    certificationsAndComplianceTitle: { en: "Certificiations & Compliance", fr: "Certifications & Conformités" },
    certificationsAndComplianceList: { en: ["Certificiations: Energy Star Certified, JA8 Compliant"], fr: ["Certifications : Certifié Energy Star, Conforme JA8"] },

    warrantyTitle: { en: "Warranty", fr: "Garantie" },
    warrantyList: { en: ["10-Year Limited Warranty"], fr: ["Garantie limitée de 10 ans"] },

    construction: {en: "Construction", fr: "Construction"},
    model1: {en: '1x4 Model', fr: "Modèle 1x4"},
    model1L: {en: 'Length: 11.91" (302.4mm)', fr: "Longueur : 302,4 mm"},
    model1H: {en: 'Height: 1.97"(50mm)', fr: "Hauteur : 50 mm"},
    model1W: {en: 'Width: 47.69" (1211.26mm)', fr: "Largeur : 1211,26 mm"},

    model2: {en: '2x2" Model', fr: "Modèle 2x2"},
    model2L: {en: 'Length: 23.69" (601.7mm)', fr: "Longueur : 601,7 mm"},
    model2H: {en: 'Height: 1.75"(44.5mm)', fr: "Hauteur : 44,5 mm"},
    model2W: {en: 'Width: 23.69" (601.7mm)', fr: "Largeur : 601,7 mm"},

    model3: {en: '2x4" Model', fr: "Modèle 2x4"},
    model3L: {en: 'Length: 47.3" (1200.2mm)', fr: "Longueur : 1200,2 mm"},
    model3H: {en: 'Height: 2.86"(72.6mm)', fr: "Hauteur : 72,6 mm"},
    model3W: {en: 'Width: 23.69" (601.7mm)', fr: "Largeur : 601,7 mm"},

    specificationsTitle: { en: "Specifications", fr: "Spécifications" },
    voltage: { en: "Voltage", fr: "Tension" },
    wattageSelectable: { en: "Wattage Selectable", fr: "Puissance sélectionnable" },
    wattageDetails : {en: ["1x4: 25/30/40W"], fr: ["1x4: 25/30/40 W"]},
    wattageDetails2 : {en: ["2x2: 25/30/40W"], fr: ["2x2: 25/30/40 W"]},
    wattageDetails3: { en: ["2x4: 30/40/50W"], fr: ["2x4 : 30/40/50 W"] },
    efficacy: { en: "Efficacy", fr: "Efficacité" },
    efficacyValue: { en: "Up to 125 lm/W", fr: "Jusqu'à 125 lm/W" },
    cctSelectable: { en: "CCT Selectable", fr: "Température de couleur sélectionnable" },
    cctValue: { en: "35/40/5000K", fr: "35/40/5000 K" },
    cri: { en: "CRI", fr: "IRC" },
    criValue: { en: ">80", fr: ">80" },
    lumens: { en: "Lumens", fr: "Lumens" },
    lumensValue: { en: "Up to 6,250 lm", fr: "Jusqu'à 6,250 lm" },
    ugrTitle: {en: "UGR", fr: "UGR"},
    ugrValue: { en: "<19", fr: "<19" },
    beamAngle: { en: "Beam Angle", fr: "Angle du faisceau" },
    dimming: { en: "Dimming", fr: "Gradation" },
    dimmingValue: { en: "0-10V", fr: "0-10 V" },
    mounting: { en: "Mounting", fr: "Montage" },
    mountingValue: { en: "Recessed (into exposed T-bars)", fr: "Encastré dans une ossature à profilés en T apparents" },
    dimensions: {en: "Dimensions", fr: "Dimensions"},
    dimensionsValue1: {en: '1x4: 1211.3 x 302.4 x 47.6mm – with driver', fr: '1x4: 1211.3 x 302.4 x 47.6 mm – avec tournevis'},
    dimensionsValue2: {en: '2x2: 601.7 x 601.7 x 44.5 mm – with driver', fr: '2x2: 601.7 x 601.7 x 44.5 mm – avec tournevis'},
    dimensionsValue3: {en: '2x4: 1200.2 x 601.7 x 44.5 mm – with driver', fr: '2x4: 1200.2 x 601.7 x 44.5 mm – avec tournevis'},

    
    multiCctTitle: { en: "Selectable Color Temperatures (CCT)", fr: "Températures de couleur sélectionnables (CCT)" },

    zetaModelsTitle: { en: "Aim Models", fr: "Modèles Aim" },
    modelAName: { en: "1x4", fr: "1x4" },
    modelAPartNumber: { en: "R35121", fr: "R35121" },
    modelBName: { en: "2x2", fr: "2x2" },
    modelBPartNumber: { en: "R35122", fr: "R35122" },
    modelCName: { en: "2x4", fr: "2x4" },
    modelCPartNumber: { en: "R35123", fr: "R35123" },
    

    relatedProductsTitle: { en: "Related Products", fr: "Produits associés" },
    relatedProduct1Name: { en: "Prism", fr: "Prism" },
    relatedProduct1Desc: { en: "Troffer", fr: "Chemins lumineux encastrés" },
    relatedProduct2Desc: { en: "Grid Ceiling Light", fr: "Cadres D’éclairage" },

  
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

// Existing aim.js content below (unchanged) can remain here, e.g., other DOMContentLoaded handlers, functions, etc.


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


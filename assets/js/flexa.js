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
  if (!document.querySelector(".gallery-swiper")) return;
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



// Reuse Evoke's finish swatches with Aura Mini's accessory galleries.
document.addEventListener("DOMContentLoaded", () => {
  function gallery(panel) {
    const container = panel.querySelector('.model-image-swiper');
    if (!container || !window.Swiper) return null;
    if (!container.swiper) new Swiper(container, {
      loop: false,
      speed: 500,
      pagination: { el: container.querySelector('.product-swiper-pagination'), clickable: true },
    });
    return container.swiper;
  }
  document.querySelectorAll('[data-flexa-accessory]').forEach(card => {
    const panels = [...card.querySelectorAll('[data-finish-panel]')];
    const buttons = [...card.querySelectorAll('[data-finish]')];
    let current = panels.find(panel => !panel.hidden);
    if (!current) return;
    gallery(current);
    buttons.forEach(button => button.addEventListener('click', () => {
      const next = panels.find(panel => panel.dataset.finishPanel === button.dataset.finish);
      if (!next || next === current) return;
      const index = gallery(current)?.activeIndex || 0;
      current.hidden = true;
      next.hidden = false;
      const swiper = gallery(next);
      swiper?.update();
      swiper?.slideTo(index, 0);
      current = next;
      buttons.forEach(item => {
        const selected = item === button;
        item.setAttribute('aria-pressed', String(selected));
        item.querySelector('.evoke-swatch').classList.toggle('active', selected);
      });
    }));
  });
});

// Language toggle & translation logic
document.addEventListener("DOMContentLoaded", () => {
  const translations = {
  "navHome": {
    "en": "Home",
    "fr": "Accueil"
  },
  "navProducts": {
    "en": "Products",
    "fr": "Produits"
  },
  "navCompany": {
    "en": "Company",
    "fr": "Entreprise"
  },
  "navResources": {
    "en": "Resources",
    "fr": "Ressources"
  },
  "navContact": {
    "en": "Contact",
    "fr": "Contactez-Nous"
  },
  "navFindAgent": {
    "en": "Find Your Rep",
    "fr": "Trouvez votre représentant"
  },
  "navCollection": {
    "en": "Collection",
    "fr": "Collection"
  },
  "footerContactTitle": {
    "en": "Contact",
    "fr": "Contact"
  },
  "footerNavigationTitle": {
    "en": "Navigation",
    "fr": "Navigation"
  },
  "productName": {
    "en": "Flexa",
    "fr": "Flexa"
  },
  "productSubheading": {
    "en": "Architectural Commercial Downlight",
    "fr": "Encastré architectural commercial"
  },
  "productFeaturesTitle": {
    "en": "Product Features",
    "fr": "Caractéristiques du produit"
  },
  "specificationsTitle": {
    "en": "Specifications",
    "fr": "Spécifications"
  },
  "downloadsTitle": {
    "en": "Downloads",
    "fr": "Téléchargements"
  },
  "specSheet": {
    "en": "Spec Sheet (EN)",
    "fr": "Fiche technique (EN)"
  },
  "accessoriesTitle": {
    "en": "Accessories",
    "fr": "Accessoires"
  },
  "round": {
    "en": "Round",
    "fr": "Rond"
  },
  "square": {
    "en": "Square",
    "fr": "Carré"
  },
  "wallWash": {
    "en": "Wall Wash",
    "fr": "Lèche-mur"
  },
  "productDescription": {
    "en": "The Flexa Series Architectural Commercial Downlight brings true flexibility to one platform. Field-adjustable wattage, selectable CCT, and a rotation-adjustable beam angle allow final lighting decisions on site, while 90+ CRI and precision optics deliver rich, accurate color. Interchangeable trims and fewer SKUs simplify specification, inventory, and installation.",
    "fr": "La série Flexa d’encastrés architecturaux commerciaux offre une véritable flexibilité sur une seule plateforme. La puissance réglable sur place, la température de couleur sélectionnable et l’angle de faisceau réglable par rotation permettent de finaliser les choix d’éclairage sur le chantier, tandis que l’IRC de 90+ et les optiques de précision restituent des couleurs riches et fidèles. Les garnitures interchangeables et le nombre réduit de références simplifient la spécification, l’inventaire et l’installation."
  },
  "featuresOptics": {
    "en": "90+ CRI Color Accuracy renders vivid, true-to-life colors designed for high-precision environments. Field-adjustable beam optics allow quick on-site tuning from focused accent spots to broad general illumination.",
    "fr": "La précision des couleurs avec un IRC de 90+ offre des couleurs vives et fidèles, adaptées aux environnements exigeant une grande précision. Les optiques de faisceau réglables sur place permettent de passer rapidement d’un éclairage d’accentuation ciblé à un éclairage général large."
  },
  "featuresReflectors": {
    "en": "Modular commercial downlight featuring interchangeable twist-lock trims. Interchangeable reflector options available in haze with white flanges or black with black flanges. Available with round, square, or wall wash reflector options in multiple sizes.",
    "fr": "Encastré commercial modulaire avec garnitures interchangeables à verrouillage par rotation. Réflecteurs interchangeables disponibles en finition haze avec collerettes blanches ou en noir avec collerettes noires. Réflecteurs ronds, carrés ou lèche-mur disponibles en plusieurs tailles."
  },
  "warrantyNote": {
    "en": "R36243: Use of the 4” reflector at higher wattages may reduce product lifespan. A 5-year limited warranty applies under these conditions.",
    "fr": "R36243 : l’utilisation du réflecteur de 4 po à des puissances élevées peut réduire la durée de vie du produit. Une garantie limitée de 5 ans s’applique dans ces conditions."
  },
  "voltage": {
    "en": "Input Voltage",
    "fr": "Tension d’entrée"
  },
  "voltageValue": {
    "en": "120–347V",
    "fr": "120–347V"
  },
  "wattage": {
    "en": "Selectable Wattage",
    "fr": "Puissance sélectionnable"
  },
  "wattageValue": {
    "en": "8/11/18W (R36241)\n20/25/36W (R36242)\n35/45/56W (R36243)",
    "fr": "8/11/18W (R36241)\n20/25/36W (R36242)\n35/45/56W (R36243)"
  },
  "cct": {
    "en": "Selectable CCT",
    "fr": "Température de couleur sélectionnable"
  },
  "cctValue": {
    "en": "2700/3000/3500/4000/5000K (Default 5000K)",
    "fr": "2700/3000/3500/4000/5000 K (5000 K par défaut)"
  },
  "powerFactor": {
    "en": "Power Factor",
    "fr": "Facteur de puissance"
  },
  "powerFactorValue": {
    "en": ">0.9",
    "fr": ">0.9"
  },
  "thd": {
    "en": "THD",
    "fr": "DHT"
  },
  "thdValue": {
    "en": "≤20%",
    "fr": "≤20%"
  },
  "cri": {
    "en": "CRI",
    "fr": "IRC"
  },
  "criValue": {
    "en": "90",
    "fr": "90"
  },
  "lumens": {
    "en": "Lumens",
    "fr": "Flux lumineux"
  },
  "lumensValue": {
    "en": "Up to 5,134 lm",
    "fr": "Jusqu’à 5 134 lm"
  },
  "efficacy": {
    "en": "Efficacy",
    "fr": "Efficacité"
  },
  "efficacyValue": {
    "en": "Up to 107 lm/W",
    "fr": "Jusqu’à 107 lm/W"
  },
  "beamAngle": {
    "en": "Beam Angle (Without Reflector)",
    "fr": "Angle du faisceau (sans réflecteur)"
  },
  "beamAngleValue": {
    "en": "38° – 75° (R36241)\n40° – 75° (R36242 / R36243)",
    "fr": "38° – 75° (R36241)\n40° – 75° (R36242 / R36243)"
  },
  "dimming": {
    "en": "Dimming",
    "fr": "Gradation"
  },
  "dimmingValue": {
    "en": "0–10V (All Models)\nTRIAC / ELV – 120V Only (R36241 / R36242)",
    "fr": "0–10 V (tous les modèles)\nTRIAC / ELV – 120 V uniquement (R36241 / R36242)"
  },
  "mounting": {
    "en": "Mounting",
    "fr": "Montage"
  },
  "mountingValue": {
    "en": "Recessed",
    "fr": "Encastré"
  },
  "applications": {
    "en": "Applications",
    "fr": "Applications"
  },
  "applicationsValue": {
    "en": "Commercial buildings, Hospitality, Offices, Lobbies",
    "fr": "Bâtiments commerciaux, hôtellerie, bureaux, halls"
  },
  "operatingTemperature": {
    "en": "Operating Temperature",
    "fr": "Température de fonctionnement"
  },
  "operatingTemperatureValue": {
    "en": "-20°C to +40°C (-4°F to +104°F)",
    "fr": "-20 °C à +40 °C (-4 °F à +104 °F)"
  },
  "ratedLifespan": {
    "en": "Rated Lifespan",
    "fr": "Durée de vie nominale"
  },
  "ratedLifespanValue": {
    "en": "L70 – 100,000 Hrs",
    "fr": "L70 – 100 000 heures"
  },
  "warranty": {
    "en": "Warranty",
    "fr": "Garantie"
  },
  "warrantyValue": {
    "en": "10-Year Limited Warranty",
    "fr": "Garantie limitée de 10 ans"
  },
  "availableFinishesTitle": {
    "en": "Available Finishes",
    "fr": "Finitions disponibles"
  },
  "whiteFlangeFinish": {
    "en": "Haze reflector with white flange",
    "fr": "Réflecteur haze avec collerette blanche"
  },
  "blackFlangeFinish": {
    "en": "Black reflector with black flange",
    "fr": "Réflecteur noir avec collerette noire"
  },
  "certificationsAndComplianceTitle": {
    "en": "Certifications & Compliance",
    "fr": "Certifications et conformité"
  },
  "finishWhite": {
    "en": "White",
    "fr": "Blanc"
  },
  "finishBlack": {
    "en": "Black",
    "fr": "Noir"
  }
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

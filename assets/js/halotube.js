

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

    productName: { en: "HaloTube™", fr: "HaloTube™" },
    productSubheading: { en: 'Adjustable Architectural Sign Light', fr: 'Lampe d’éclairage architectural réglable' },
    productDescriptionTitle: { en: "Product Description", fr: "Description du produit" },
    productDescription: {
      en:
        "Transform architectural signage and displays with the HaloTube™ Adjustable Architectural Sign Light. Designed to cast a rich, uniform glow, its rotatable body tilts up to 300° to wash surfaces in brilliant, accentuating light. Weatherproof and elegant, it brings stunning visual impact and effortless sophistication to any facade.",
      fr:
        "Transformez la signalétique et les affichages architecturaux avec la lampe d’éclairage architectural réglable HaloTube™. Conçue pour diffuser une lueur riche et uniforme, son corps rotatif s’incline jusqu’à 300° pour baigner les surfaces d’une lumière d’accentuation éclatante. Résistante aux intempéries et élégante, elle apporte un impact visuel saisissant et une sophistication naturelle à chaque façade.",
    },

    downloadsTitle: { en: "Downloads", fr: "Téléchargements" },
    specSheet: { en: "Spec Sheet", fr: "Fiche technique" },
    installationGuide: { en: "Installation Guide", fr: "Guide d'installation" },
    sellSheet: { en: "Sell Sheet", fr: "Fiche de vente" },
    iesFile: { en: "IES Files", fr: "Fichiers IES" },

    productFeaturesTitle: { en: "Features", fr: "Caractéristiques" },
    bodyAndCompositionTitle: { en: "Body & Composition", fr: "Corps & composition" },
    bodyAndCompositionList: {
      en: [
        "Heavy-duty extruded aluminum housing with standard white finish and custom color options for seamless design integration."
      ],
      fr: [
        "Boîtier robuste en aluminium extrudé avec fini blanc standard et options de couleur sur mesure pour une intégration architecturale harmonieuse.",
      ],
    },

    availableFinishesTitle: { en: "Available Finishes", fr: "Finitions disponibles" },
    blackFinish: { en: "Black ", fr: "Noire" },
    whiteFinish: { en: "White", fr: "Blanc" },
    bronzeFinish: { en: "Bronze", fr: "Bronze" },
    silverFinish: { en: "Silver", fr: "Argent" },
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

    lifeHoursTitle: { en: "Rated LifeTime Hours", fr: "Durée de vie nominale" },
    lifeHoursList: { en: ["L70(hrs): > 100,000 hrs"], fr: ["L70 (heures): > 100 000 heures"] },

    certificationsAndComplianceTitle: { en: "Certifications & Compliance", fr: "Certifications & Conformités" },
    certificationsAndComplianceList: { en: "Certifications: UL", fr: "Certifications: UL" },

    warrantyTitle: { en: "Warranty", fr: "Garantie" },
    warrantyList: { en: ["5-Year Limited "], fr: ["Garantie de 5 ans"] },


    construction: { en: "Construction", fr: "Construction" },
    model1: { en: '2FT', fr: "2 pi" },
    model1L: { en: 'Length: 27.76" (705mm)', fr: "Longueur : 705 mm" },
    model1W: { en: 'Width: 5.12" (130mm)', fr: "Largeur : 130 mm" },
    model1H: { en: 'Height: 6.06" (154mm)', fr: "Hauteur : 154 mm" },
    model1R: { en: "Radius: 1.57\" (40mm)", fr: "Rayon : 40 mm" },

    model2: { en: '3FT', fr: "3 pi" },
    model2L: { en: 'Length: 39.37" (1000mm)', fr: "Longueur : 1000 mm" },
    model2W: { en: 'Width: 5.12" (130mm)', fr: "Largeur : 130 mm" },
    model2H: { en: 'Height: 6.06" (154mm)', fr: "Hauteur : 154 mm" },
    model2R: { en: "Radius: 1.57\" (40mm)", fr: "Rayon : 40 mm" },

    model3: { en: '4FT', fr: "4 pi" },
    model3L: { en: 'Length: 51.18" (1300mm)', fr: "Longueur : 1300 mm" },
    model3W: { en: 'Width: 5.12" (130mm)', fr: "Largeur : 130 mm" },
    model3H: { en: 'Height: 6.06" (154mm)', fr: "Hauteur : 154 mm" },
    model3R: { en: "Radius: 1.57\" (40mm)", fr: "Rayon : 40 mm" },

    model4: { en: '6FT', fr: "6 pi" },
    model4L: { en: 'Length: 73.82" (1875mm)', fr: "Longueur : 1875 mm" },
    model4W: { en: 'Width: 5.12" (130mm)', fr: "Largeur : 130 mm" },
    model4H: { en: 'Height: 6.06" (154mm)', fr: "Hauteur : 154 mm" },
    model4R: { en: "Radius: 1.57\" (40mm)", fr: "Rayon : 40 mm" },

    specificationsTitle: { en: "Specifications", fr: "Spécifications" },
    voltage: { en: "Voltage", fr: "Tension" },
    wattageSelectable: { en: "Wattage", fr: "Puissance" },
    wattageDetails: { en: "2FT: 16W", fr: "2 pi : 16 W" },
    wattageDetails1: { en: "3FT: 20W", fr: "3 pi : 20 W" },
    wattageDetails2: { en: "4FT: 30W", fr: "4 pi : 30 W" },
    wattageDetails3: { en: "6FT: 40W", fr: "6 pi : 40 W" },
    efficacy: { en: "Efficacy", fr: "Efficacité" },
    efficacyValue: { en: "Up to 94 lm/W", fr: "Jusqu'à 94 lm/W" },
    cctSelectable: { en: "CCT Selectable", fr: "Température de couleur sélectionnable" },
    cctValue: { en: "27/30/35/40/5000K", fr: "27/30/35/40/5000 K" },
    cri: { en: "CRI", fr: "IRC" },
    criValue: { en: "90", fr: "90" },
    lumens: { en: "Lumens", fr: "Lumens" },
    lumensValue: { en: "Up to 3,760 lm", fr: "Jusqu'à 3 760 lm" },
    ugr: { en: "UGR", fr: "UGR" },
    ugrValue: { en: "<19 optimized for low UGR applications", fr: "<19 optimisé pour les applications à faible UGR" },
    beamAngle: { en: "Beam Angle", fr: "Angle du faisceau" },
    beamAngleValue: { en: ">120°", fr: ">12  0°" },
    dimming: { en: "Dimming", fr: "Gradation" },
    dimmingValue: { en: "0-10V", fr: "0-10V" },
    mounting: { en: "Mounting", fr: "Montage" },
    mountingValue: { en: "Surface Mount", fr: "Montage en surface" },

    zetaModelsTitle: { en: "Avaiable HaloTube™ Models", fr: "Modèles HaloTube™ disponibles" },
    modelAName: { en: '2FT ', fr: '2 pi' },
    modelBName: { en: '3FT ', fr: '3 pi' },
    modelCName: { en: '4FT ', fr: '4 pi' },
    modelDName: { en: '6FT', fr: '6 pi' },

    relatedProduct1Desc: { en: "Rounded Linear Strip", fr: "Bande architecturale arrondie" },
    relatedProduct2Desc: { en: "Linear Strip", fr: "Bande linéaire" },
    relatedProduct3Desc: { en: "X", fr: "X" },
    relatedProduct4Desc: { en: "Hexagon", fr: "Hexagone" },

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


(function () {
  // ======================================================
  // Application photo slider — stacked 3-D perspective
  // Newest photo = rightmost / closest.
  // Previous photos recede behind it to the left.
  // ======================================================

  // Images to cycle through (add / replace paths as needed)
  const APS_IMAGES = [
    { src: 'assets/img/halotube/application/1.png', alt: 'Application 1' },
    { src: 'assets/img/halotube/application/2.png', alt: 'Application 2' },
    { src: 'assets/img/halotube/application/3.png', alt: 'Application 3' },
    { src: 'assets/img/halotube/application/4.png', alt: 'Application 4' },
    { src: 'assets/img/halotube/application/5.png', alt: 'Application 5' },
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

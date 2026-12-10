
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
    // Add all keys needed for the page and footer translations
    navHome: { en: "Home", fr: "Accueil" },
    navProducts: { en: "Products", fr: "Produits" },
    navCompany: { en: "Company", fr: "Entreprise" },
    navResources: { en: "Resources", fr: "Ressources" },
    navContact: { en: "Contact", fr: "Contactez-Nous" },
    navFindAgent: { en: "Find Your Rep", fr: "Trouvez votre représentant" },
    navCollection: { en: "Collection", fr: "Collection" },

    productsTitle: { en: "Products", fr: "Produits" },

    searchPlaceholder: { en: "Search", fr: "Rechercher" },

    all: { en: "All", fr: "Toute" },
    wall: { en: "Wall", fr: "Mur" },
    surface: { en: "Surface", fr: "Surface" },
    recessed: { en: "Recessed", fr: "Encastré" },
    outdoor: { en: "Outdoor", fr: "Extérieur" },
    shape: { en: "Shape", fr: "Forme" },
    pendant: { en: "Pendant", fr: "Pendant" },
    indoor: { en: "Indoor", fr: "Intérieur" },

    productAurel: {"en": "LED Architectural Vanity Sconce with Ambient Nightlight", "fr": "Applique architecturale DEL pour meuble-lavabo avec veilleuse d’ambiance"},
    productAero: { en: "Field Adjustable Distribution Area Light", fr: "Luminaire de zone à distribution réglable sur le terrain" },
    productAim: { en: "Indirect Curved Panel", fr: "Panneau Indirect Incurvé" },
    productArrayHex: { en: "Hexagon", fr: "Hexagone" },
    productArrayLinear: { en: "Linear Strip", fr: "Bande linéaire" },
    productArteAdjCyl: { en: "Adjustable Cylinder Downlight", fr: "Plafonnier Cylindrique Réglable" },
    productArteCyl: { en: "Cylinder Downlight", fr: "Plafonnier cylindrique" },
    productAura: { en: "Regress Gimbals", fr: "Cardans Regress" },
    productAuraMini: { en: "Mini Potlights", fr: "Mini Plafonniers" },
    productAurora: { en: "Ring Fixtures", fr: "Luminaire en Anneau" },
    productBellevue: { en: "Lantern Post Top", fr: "Candélabre-lanterne" },
    productClessidra: { en: "HourGlass Wall Sconce", fr: "Applique Murale Sablier" },
    productCeto: { en: "Certified UFO Highbay", fr: "Baie de haute mer certifiée UFO" },
    productCinema: { en: "Semi-Circle Wall Pack", fr: "Appliques Murales Architecturales En Demi-cercle" },
    productClair: { en: "Changeable Silhoulette Wall Light", fr: "Applique à silhouette modifiable" },
    productEclipse: { en: "Half-Moon Wall Sconce", fr: "Appliques murales demi-lune" },
    productEvoke: { en: "Round Architectural Highbay", fr: "Luminaire architectural à forme circulaire " },
    productFusion: { en: "Cylinder Wall Sconce", fr: "Applique Murale Cylindrique" },
    productHaloDA: { en: "Double-Arm Post Top", fr: "Style À Deux Bras" },
    productHaloUrban: { en: "Urban Post Top", fr: "Style Urbain En Forme De A" },
    productHalotube: { en: "Architectural Adjustable Sign Light", fr: "Éclairage de panneau architectural réglable" },
    productLucid: { en: "Bi-Directional Pendant", fr: "Luminaire Rectangulaire Bidirectionnel" },
    productLumaflex: { en: "Neon Strip", fr: "Bandes Néon" },
    productMeridian: { en: "Full Cut-Off Pack", fr: "Appliques murales à coupure totale" },
    productNexus: { en: "Line-Voltage Modular Lightbar", fr: "Barre lumineuse modulaire à tension de ligne" },
    productNoir: { en: "Decorative Dot Ceiling Fixture", fr: "Luminaires décoratifs à points pour plafond" },
    productOps: { en: "Trapezoid Wall Pack", fr: "Luminaires Muraux Minces À Défilement Absolu" },
    productOscar: { en: "Slim Wall Sconce", fr: "Appliques Murales" },
    productPrism: { en: "Troffers", fr: "Chemins Lumineux Encastrés" },
    productRail: { en: "Rounded Linear Strip", fr: "Bande architecturale arrondie" },
    productStratos: { en: "Tri-illumination Vertical Pendant | Canadian Exclusive", fr: "Suspension Verticale Translucide à Triple Éclairage | Exclusivité canadienne" },
    productStiletto: { en: "Vanity Bar Light", fr: "Luminaires pour meubles-lavabos" },
    productStoryCyl: { en: "Pendant Track Cylinder", fr: "Luminaire cylindrique à DEL" },
    productStoryStrip: { en: "Linear Track Light", fr: "Projecteurs sur rail à DEL" },
    productStory: { en: "Track Head", fr: "Projecteurs sur rail à DEL" },
    productStoryJuno: { en: "J-Type Track Head", fr: "Tête de rail cylindrique type J" },
    productStoryJunoZoom: { en: "J-Type Zoomable Track Head", fr: "Projecteur sur rail type J à faisceau réglable" },
    productSylo: { en: "Bollard Lights", fr: "Bornes lumineuses" },
    productTelaio: { en: "Grid Ceiling Light", fr: "Cadres D’éclairage" },
    productTriton: { en: "Certified Linear Highbay", fr: "Baies de toit linéaires certifiées" },
    productZeta: { en: "Architectural Downlight", fr: "Projecteur encastré architectural" },

    footerContactTitle: { en: "Contact", fr: "Contact" },
    footerNavigationTitle: { en: "Navigation", fr: "Navigation" }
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


document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const products = Array.from(document.querySelectorAll('.product-card'));
  const searchInput = document.getElementById('product-search-input');

  const normalize = (str) => {
    if (!str) return '';
    const s = String(str).trim().toLowerCase();
    if (s === 'shapes' || s === 'shape') return 'shape';
    if (s === 'pendant' || s === 'Pendant') return 'Pendant';
    return s;
  };

  // Build a set of tags for each product from hidden .product-filter (+ series as fallback)
  const productTags = new Map();
  products.forEach(prod => {
    const tags = new Set();

    prod.querySelectorAll('.product-filter').forEach(el => {
      const tag = normalize(el.textContent);
      if (tag) tags.add(tag);
    });

    const seriesAttr = prod.getAttribute('data-series');
    if (seriesAttr) tags.add(normalize(seriesAttr));
    const seriesText = prod.querySelector('.product-series')?.textContent;
    if (seriesText) tags.add(normalize(seriesText));

    productTags.set(prod, tags);
  });

  // Function to filter products based on active filter and search query
  function filterProducts() {
    const activeFilterBtn = filterButtons.find(btn => btn.classList.contains('active'));
    const filter = activeFilterBtn ? normalize(activeFilterBtn.getAttribute('data-filter')) : 'all';
    const query = searchInput.value.trim().toLowerCase();

    products.forEach(prod => {
      const tags = productTags.get(prod);
      const name = prod.querySelector('.product-name')?.textContent.toLowerCase() || '';
      const series = prod.querySelector('.product-series')?.textContent.toLowerCase() || '';

      const matchesFilter = filter === 'all' || (tags && tags.has(filter));
      const matchesSearch = name.includes(query) || series.includes(query);

      prod.style.display = (matchesFilter && matchesSearch) ? '' : 'none';
    });
  }

  filterButtons.forEach(button => {
    button?.addEventListener('click', () => {
      filterButtons.forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      });
      button.classList.add('active');
      button.setAttribute('aria-pressed', 'true');

      filterProducts();
    });
  });

  searchInput?.addEventListener('input', () => {
    filterProducts();
  });

  // Initial filter on load
  filterProducts();
});




document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const products = Array.from(document.querySelectorAll('.product-card'));

  const normalize = (str) => {
    if (!str) return '';
    const s = String(str).trim().toLowerCase();
    if (s === 'shapes' || s === 'shape') return 'shape';
    if (s === 'pendant' || s === 'Pendant') return 'Pendant';
    if (s === 'wall' || s === 'wall') return 'wall';
    if (s === 'recessed' || s === 'recessed') return 'recessed';
    if (s === 'outdoor' || s === 'outdoor') return 'outdoor';
    if (s === 'surface' || s === 'surface') return 'surface';
    return s;
  };

  // Build a set of tags for each product from hidden .product-filter (+ series as fallback)
  const productTags = new Map();
  products.forEach(prod => {
    const tags = new Set();

    // Read hidden product-filter tags if present
    prod.querySelectorAll('.product-filter').forEach(el => {
      const tag = normalize(el.textContent);
      if (tag) tags.add(tag);
    });

    // Include series as a fallback
    const seriesAttr = prod.getAttribute('data-series');
    if (seriesAttr) tags.add(normalize(seriesAttr));
    const seriesText = prod.querySelector('.product-series')?.textContent;
    if (seriesText) tags.add(normalize(seriesText));

    productTags.set(prod, tags);
  });

  filterButtons.forEach(button => {
    button?.addEventListener('click', () => {
      // Update active state and aria-pressed
      filterButtons.forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      });
      button.classList.add('active');
      button.setAttribute('aria-pressed', 'true');

      const filter = normalize(button.getAttribute('data-filter'));

      products.forEach(prod => {
        const tags = productTags.get(prod);
        const show = filter === 'all' || (tags && tags.has(filter));
        prod.style.display = show ? '' : 'none';
      });

      // Intentionally no scrollIntoView to prevent page jump on filter click
    });
  });
});


// Toggle navigation menu on mobile when burger menu is clicked
document.addEventListener('DOMContentLoaded', function () {
  const burger = document.querySelector('.mobile-nav-toggle');
  const navmenu = document.getElementById('navmenu');

  burger?.addEventListener('click', function () {
    const expanded = burger.getAttribute('aria-pressed') === 'true';
    burger.setAttribute('aria-pressed', String(!expanded));
    navmenu.classList.toggle('mobile-active');
  });

  // Optional: allow toggle with keyboard (Enter/Space)
  burger?.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      burger.click();
    }
  });
});



//vanta

var setVanta = () => {
  if (window.VANTA) window.VANTA.CELLS({
    el: ".vanta-footer-background",
    mouseControls: true,
    touchControls: true,
    gyroControls: false,
    minHeight: 200.00,
    minWidth: 200.00,
    scale: 1.00,
    color1: 0x45ac8,
    color2: 0x53f5,
    size: 0.20,
    speed: 2.00
  })
}
if (typeof _strk !== "undefined") {
  _strk.push(function () {
    setVanta()
    if (window.edit_page && window.edit_page.Event) {
      window.edit_page.Event.subscribe("Page.beforeNewOneFadeIn", setVanta)
    }
  })
}
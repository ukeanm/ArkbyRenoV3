document.addEventListener("DOMContentLoaded", () => {
  const translations = {
    navHome: { en: "Home", fr: "Accueil" },
    navProducts: { en: "Products", fr: "Produits" },
    navCompany: { en: "Company", fr: "Entreprise" },
    navResources: { en: "Resources", fr: "Ressources" },
    navContact: { en: "Contact", fr: "Contactez-Nous" },
    navFindAgent: { en: "Find Your Rep", fr: "Trouvez votre représentant" },
    navCollection: { en: "Collection", fr: "Collection" },

    bannerTitle: { en: "Design Forward. Performance Driven.", fr: "Conception avant-gardiste. Axée sur la performance." },
    bannerSubTitle: { en: "Architectural Lighting Redefined", fr: "L'éclairage architectural redéfini" },
    bannerBtn: { en: "Start Your Journey", fr: "Commencez votre voyage" },

    coreValueTitle: { en: "Our Core Values", fr: "Nos valeurs fondamentales" },
    coreValueSubTitle1: { en: "Service First", fr: "Le service d'abord" },
    coreValueSubText1: {
      en: "Our priority is you — understanding your business goals and requirements through in-depth consultation, and responding with seamless support and tailored solutions. We’re committed to lighting your vision and delivering architectural lighting where every detail matters.",
      fr: "Notre priorité, c'est vous : comprendre vos objectifs et vos besoins grâce à une consultation approfondie, et vous apporter un soutien sans faille et des solutions sur mesure. Nous nous engageons à concrétiser votre vision et à réaliser un éclairage architectural où chaque détail compte."
    },
    coreValueSubTitle2: { en: "Quality Obsessed", fr: "Obsédé par la qualité" },
    coreValueSubText2: {
      en: "Because every detail counts, our fixtures are engineered with precision and crafted to elevate architectural spaces. Each product is rigorously tested to ensure reliable performance, long life, and flawless illumination. From material selection to final installation, we build with one purpose — to exceed expectations and set new benchmarks in architectural lighting.",
      fr: "Parce que chaque détail compte, nos luminaires sont conçus avec précision et fabriqués pour rehausser les espaces architecturaux. Chaque produit est rigoureusement testé afin d'assurer une performance fiable, une longue durée de vie et un éclairage impeccable. Du choix des matériaux à l'installation finale, nous n'avons qu'un seul objectif : dépasser les attentes et établir de nouvelles références en matière d'éclairage architectural."
    },
    coreValueSubTitle3: { en: "Research & Development", fr: "Recherche et développement" },
    coreValueSubText3: {
      en: "With our deep R&D roots, we have the flexibility to develop lighting to exact specifications — from custom optics and finishes to tailored distributions and mounting options. Inside and out, every RENO luminaire is built with best-in-class components, ensuring precision, performance, and seamless integration into architectural spaces.",
      fr: "Forts d'une solide expérience en recherche et développement, nous sommes en mesure de concevoir des luminaires répondant à des spécifications précises : optiques et finitions sur mesure, distributions et options de montage adaptées. Chaque luminaire RENO est conçu avec des composants haut de gamme, garantissant précision, performance et une intégration harmonieuse dans les espaces architecturaux."
    },
    productCard1: { en: "Indirect Curved Panel", fr: "Panneau Indirect Incurvé" },
    productCard2: { en: "Lantern Post Top", fr: "Candélabre-lanterne" },
    productCard3: { en: "Hexagon", fr: "Hexagone" },
    productCard4: { en: "Bi-Directional Pendant", fr: "Luminaire Rectangulaire Bidirectionnel" },
    productCard5: { en: "Decorative Dot Ceiling Fixture", fr: "Luminaires décoratifs à points pour plafond" },
    productCard6: { en: "Track Head", fr: "Projecteurs sur rail à DEL" },

    phProductSeries1: { en: "Aim", fr: "Aim" },
    phProductName1: { en: "Indirect Curved Panel", fr: "Panneau Indirect Incurvé" },
    phProductDesc1: { en: "An indirect lighting solution that provides soft, diffuse illumination by reflecting light off surfaces, which reduces glare, creates even lighting, and enhances visual comfort.", fr: "L’éclairage indirect fournit une lumière douce et diffuse en réfléchissant la lumière sur les surfaces, ce qui réduit l’éblouissement, crée un éclairage uniforme et rehausse le confort visuel." },

    phProductSeries2: { en: "Nexus", fr: "Nexus" },
    phProductName2: { en: "Line-Voltage Modular Lightbar", fr: "Barre lumineuse modulaire à tension de ligne​" },
    phProductDesc2: { en: "A refined, low-profile solution for coves, cabinetry, retail or hospitality spaces, and architectural environments.", fr: "Une solution discrète et raffinée pour les niches, les meubles, les espaces commerciaux ou hôteliers et les environnements architecturaux." },

    phProductSeries3: { en: "Array", fr: "Array" },
    phProductName3: { en: "Hexagon", fr: "Hexagone" },
    phProductDesc3: { en: "Create striking geometric patterns in contemporary environments.", fr: "Créez des motifs géométriques saisissants dans des environnements contemporains." },

    phProductSeries4: { en: "Lucid", fr: "Lucid" },
    phProductName4: { en: "Bi-Directional Pendant", fr: "Luminaire Rectangulaire Bidirectionnel" },
    phProductDesc4: { en: "Elevate the mood of any room with an inviting glow that effortlessly enhances modern architectural spaces, bringing a touch of timeless sophistication to both ceilings and walls​. The translucent lens provides an elegant, daylight-balanced glow for a warm, natural feel.", fr: "Doté d'une répartition directe-indirecte à 50/50 pour un éclairage uniforme, ce luminaire offre une lumière douce et homogène. Sa lentille translucide diffuse une lumière élégante, proche de la lumière du jour, pour une ambiance chaleureuse et naturelle." },

    phProductSeries5: { en: "Noir", fr: "Noir" },
    phProductName5: { en: "Decorative Dot Ceiling Fixture", fr: "Luminaires décoratifs à points pour plafond" },
    phProductDesc5: { en: "Elevate the mood of any room with an inviting glow that effortlessly enhances modern architectural spaces, bringing a touch of timeless sophistication to both ceilings and walls.​", fr: "Rehaussez l’ambiance de n’importe quelle pièce avec une lueur accueillante qui rehausse sans effort les espaces architecturaux modernes, apportant une touche de sophistication intemporelle aux plafonds et aux murs." },

    viewProduct: { en: "View Product", fr: "Voir le produit" },

    contactTitle: { en: "Have A Lighting Project?", fr: "Vous avez un projet d'éclairage?" },
    contactTitle2: { en: "We'd Love To Hear From You", fr: "Nous aimerions avoir de vos nouvelles" },

    learnBtn: { en: "Learn More", fr: "Apprendre encore plus" },

    footerContactTitle: { en: "Contact", fr: "Contactez-Nous" },
    footerNavigationTitle: { en: "Navigation", fr: "Navigation" },
    newsletterTitle: { en: "Join our list for the latest news and updates", fr: "Abonnez-vous à notre liste pour les dernières nouvelles et mises à jour" },
    subscribeBtn: { en: "Subscribe", fr: "S'abonner" },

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
  const contactTitles = document.querySelectorAll('.contact-title');

  contactTitles.forEach(el => {
    el?.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const xPercent = (x / rect.width) * 100;
      const yPercent = (y / rect.height) * 100;

      el.style.setProperty('--xpercent', `${xPercent}%`);
      el.style.setProperty('--ypercent', `${yPercent}%`);
    });

    el?.addEventListener('mouseleave', () => {
      el.style.setProperty('--xpercent', `50%`);
      el.style.setProperty('--ypercent', `50%`);
    });
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const mainEl = document.querySelector(".main.main-content-wrapper");
  const videoSection = document.getElementById("other-models-section");
  const navmenu = document.getElementById("navmenu");
  if (!mainEl || !videoSection || !navmenu) return;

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
  function colorDistance(c1, c2) {
    return Math.sqrt(
      (c1[0] - c2[0]) ** 2 +
      (c1[1] - c2[1]) ** 2 +
      (c1[2] - c2[2]) ** 2
    );
  }

  function updateBlend() {
    const rect = videoSection.getBoundingClientRect();
    const scrollY = window.scrollY || window.pageYOffset;
    const winH = window.innerHeight || document.documentElement.clientHeight;

    const top = rect.top + scrollY;
    const bottom = rect.bottom + scrollY;
    const blendDistance = clamp(winH * 0.45, 180, 700);
    const ref = scrollY + winH / 2;

    let colorRGB = WHITE;

    if (ref < top - blendDistance) {
      colorRGB = WHITE;
    } else if (ref >= top - blendDistance && ref < top) {
      const t = (ref - (top - blendDistance)) / blendDistance;
      colorRGB = mix(WHITE, BLACK, clamp(t, 0, 1));
    } else if (ref >= top && ref <= bottom) {
      colorRGB = BLACK;
    } else if (ref > bottom && ref <= bottom + blendDistance) {
      const t = (ref - bottom) / blendDistance;
      colorRGB = mix(BLACK, WHITE, clamp(t, 0, 1));
    } else {
      colorRGB = WHITE;
    }

    const bg = rgbString(colorRGB);
    mainEl.style.setProperty("--blend-page-bg", bg);

    const lum = luminance(colorRGB);
    const textColor = lum > 0.6 ? "#111111" : "#ffffff";
    videoSection.style.setProperty("--video-fg-color", textColor);

    if (colorDistance(colorRGB, BLACK) < 80) {
      navmenu.classList.add("nav-black-bg");
    } else {
      navmenu.classList.remove("nav-black-bg");
    }
  }

  window.addEventListener("scroll", updateBlend, { passive: true });
  window.addEventListener("resize", updateBlend, { passive: true });
  updateBlend();
});

document.addEventListener("DOMContentLoaded", function () {
  const howWeWork = document.getElementById('how-we-work');
  const img = new Image();
  img.src = '/assets/img/smt_led_grid_homepage.png';

  img.onload = function () {
    howWeWork.classList.add('bg-loaded');
  };
});

document.addEventListener("DOMContentLoaded", function () {
  const sections = [
    document.getElementById("how-we-work"),
    document.getElementById("gallery-slider"),
    document.getElementById("products"),
    document.getElementById("clients")
  ];
  const black = '#000000';
  const blue = '#0066cc';
  const white = '#ffffff';

  function blendColors(color1, color2, percent) {
    function hexToRgb(hex) {
      hex = hex.replace('#', '');
      if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);
      return [r, g, b];
    }
    const c1 = hexToRgb(color1);
    const c2 = hexToRgb(color2);
    const r = Math.round(c1[0] + (c2[0] - c1[0]) * percent);
    const g = Math.round(c1[1] + (c2[1] - c1[1]) * percent);
    const b = Math.round(c1[2] + (c2[2] - c1[2]) * percent);
    return `rgb(${r},${g},${b})`;
  }

  function updateBlend() {
    const scrollY = window.scrollY || window.pageYOffset;
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;

    const howWeWorkTop = sections[0].getBoundingClientRect().top + scrollY;
    const galleryTop = sections[1].getBoundingClientRect().top + scrollY;
    const galleryHeight = sections[1].offsetHeight;
    const galleryMid = galleryTop + galleryHeight / 2;
    const clientsBottom = sections[3].getBoundingClientRect().bottom + scrollY;

    const refPoint = scrollY + windowHeight / 2;

    let color;

    if (refPoint <= galleryTop) {
      let sectionScroll = (refPoint - howWeWorkTop) / (galleryTop - howWeWorkTop);
      let progress = Math.min(Math.max(sectionScroll / 0.4, 0), 1);
      color = blendColors(black, blue, progress);
    } else if (refPoint > galleryTop && refPoint < galleryMid) {
      let progress = (refPoint - galleryTop) / (galleryMid - galleryTop);
      progress = Math.min(Math.max(progress, 0), 1);
      color = blendColors(blue, white, progress);
    } else if (refPoint >= galleryMid && refPoint <= clientsBottom) {
      color = white;
    } else {
      color = white;
    }

    sections.forEach(section => {
      if (section) section.style.setProperty('--blend-bg-color', color);
    });
  }

  window.addEventListener('scroll', updateBlend, { passive: true });
  window.addEventListener('resize', updateBlend, { passive: true });
  updateBlend();
});

document.addEventListener('DOMContentLoaded', () => {
  const gallerySwiper = new Swiper('.gallery-swiper', {
    slidesPerView: 2,
    spaceBetween: 0,
    loop: true,
    speed: 1000,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
  });

  const galleryElement = document.querySelector('.gallery-swiper');
  galleryElement?.addEventListener('mouseenter', () => {
    gallerySwiper.autoplay.stop();
  });
  galleryElement?.addEventListener('mouseleave', () => {
    gallerySwiper.autoplay.start();
  });
});

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll('.reno-value-title').forEach(title => {
    if (title.dataset.animated === "1") return;
    const text = title.textContent;
    title.textContent = '';

    const inner = document.createElement('span');
    inner.className = 'reno-value-inner';
    inner.textContent = text;

    const underline = document.createElement('span');
    underline.className = 'reno-underline';

    title.appendChild(inner);
    title.appendChild(underline);

    title.dataset.animated = "1";
  });

  const options = { threshold: 0.45 };
  let lastY = window.scrollY;

  function setVisible(title) {
    title.classList.remove('hide');
    title.classList.add('visible');
  }
  function setHide(title) {
    title.classList.remove('visible');
    title.classList.add('hide');
  }

  const observer = new IntersectionObserver(function (entries, obs) {
    entries.forEach(entry => {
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

  document.querySelectorAll('.reno-value-title').forEach(title => observer.observe(title));

  document.querySelectorAll('.reno-value-title').forEach(setHide);
});

document.addEventListener('DOMContentLoaded', () => {
  gsap.utils.toArray('.product-item').forEach(item => {
    const image = item.querySelector('img');
    const name = item.querySelector('.product-item-name');
    const series = item.querySelector('.product-item-series');

    ScrollTrigger.create({
      trigger: item,
      start: "top 90%",
      onEnter: () => {
        gsap.timeline()
          .fromTo(item,
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }
          )
          .fromTo([name, series],
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.4, stagger: 0.1 },
            "-=0.3"
          )
          .fromTo(image,
            { scale: 1.1 },
            { scale: 1, duration: 0.8, ease: "power2.out" },
            0
          );
      }
    });
  });
});


gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

  gsap.registerPlugin(ScrollTrigger);

  const scrollWrapper = document.querySelector(".reno-products-scroll-wrapper");
  const scrollContent = document.querySelector(".reno-products-scroll");

  function setupHorizontalScroll() {
    const totalScrollWidth = scrollContent.scrollWidth - scrollWrapper.clientWidth;
    const viewportWidth = window.innerWidth || document.documentElement.clientWidth;

    // Kill previous ScrollTriggers for #reno-products
    ScrollTrigger.getAll().forEach(st => {
      if (st.trigger === document.querySelector("#reno-products")) st.kill();
    });

    // Disable pinning on viewport widths below 1200px to prevent scroll lock
    if (viewportWidth < 1200) {
      gsap.set(scrollContent, { x: 0 });
      return;
    }

    const scrollMultiplier = 1;

    ScrollTrigger.create({
      trigger: "#reno-products",
      start: "top top",
      end: () => "+=" + (totalScrollWidth * scrollMultiplier),
      scrub: 1.5,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      fastScrollEnd: true,
      onRefresh: self => {
        const newTotalScrollWidth = scrollContent.scrollWidth - scrollWrapper.clientWidth;
        self.end = "+=" + (newTotalScrollWidth * scrollMultiplier);
      },
      animation: gsap.to(scrollContent, {
        x: () => -totalScrollWidth * scrollMultiplier,
        ease: "power1.inOut",
      }),
    });
  }

  setupHorizontalScroll();

  function debounce(func, wait) {
    let timeout;
    return function () {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, arguments), wait);
    };
  }

  window.addEventListener("resize", debounce(() => {
    setupHorizontalScroll();
  }, 150));
});

document.addEventListener('DOMContentLoaded', () => {
  const clientsSwiper = new Swiper('.clients-swiper', {
    loop: true,
    speed: 6000,
    autoplay: {
      delay: 0,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    slidesPerView: 4,
    spaceBetween: 40,
    centeredSlides: false,
    freeMode: {
      enabled: true,
      momentum: false,
    },
    allowTouchMove: true,
    breakpoints: {
      0: {
        slidesPerView: 3,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 4,
        spaceBetween: 40,
      },
    },
    on: {
      init: function () {
        updateSlideOpacity(this);
      },
      slideChangeTransitionStart: function () {
        updateSlideOpacity(this);
      },
      sliderFirstMove: function () {
        updateSlideOpacity(this);
      },
      touchEnd: function () {
        updateSlideOpacity(this);
      }
    },
  });

  function updateSlideOpacity(swiper) {
    if (swiper?.slides) {
      swiper.slides.forEach((slide) => {
        const icon = slide.querySelector('.client-icon');
        if (icon) {
          icon.style.opacity = '0.3';
          icon.style.filter = 'grayscale(70%)';
        }
      });
    }

    if (swiper?.visibleSlides) {
      swiper.visibleSlides.forEach((slide) => {
        const icon = slide.querySelector('.client-icon');
        if (icon) {
          icon.style.opacity = '0.7';
          icon.style.filter = 'grayscale(30%)';
        }
      });

      if (swiper.visibleSlides.length > 0) {
        const firstVisibleSlide = swiper.visibleSlides[0];
        const icon = firstVisibleSlide.querySelector('.client-icon');
        if (icon) {
          icon.style.opacity = '1';
          icon.style.filter = 'none';
        }
      }
    }
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const mobileNavToggle = document.querySelector(".mobile-nav-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  if (mobileNavToggle && mobileMenu) {
    const mobileCloseBtn = document.createElement("button");
    mobileCloseBtn.setAttribute("aria-label", "Close mobile navigation menu");
    mobileCloseBtn.classList.add("mobile-nav-close-button");
    mobileCloseBtn.textContent = "×";

    mobileCloseBtn.style.position = "absolute";
    mobileCloseBtn.style.top = "10px";
    mobileCloseBtn.style.left = "10px";
    mobileCloseBtn.style.background = "transparent";
    mobileCloseBtn.style.border = "none";
    mobileCloseBtn.style.fontSize = "28px";
    mobileCloseBtn.style.cursor = "pointer";
    mobileCloseBtn.style.zIndex = "1001";

    mobileMenu.style.position = "relative";

    mobileMenu.appendChild(mobileCloseBtn);

    function openMobileMenu() {
      mobileMenu.style.display = "block";
      mobileMenu.setAttribute("aria-hidden", "false");
      mobileNavToggle.setAttribute("aria-expanded", "true");
    }

    function closeMobileMenu() {
      mobileMenu.style.display = "none";
      mobileMenu.setAttribute("aria-hidden", "true");
      mobileNavToggle.setAttribute("aria-expanded", "false");
    }

    closeMobileMenu();

    mobileNavToggle?.addEventListener("click", () => {
      if (mobileMenu.style.display === "block") {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    mobileCloseBtn?.addEventListener("click", () => {
      closeMobileMenu();
    });
  }

  const mainEl = document.querySelector(".main.main-content-wrapper");
  const videoSection = document.getElementById("other-models-section");
  const navmenu = document.getElementById("navmenu");
  if (!mainEl || !videoSection || !navmenu) return;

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
  function colorDistance(c1, c2) {
    return Math.sqrt(
      (c1[0] - c2[0]) ** 2 +
      (c1[1] - c2[1]) ** 2 +
      (c1[2] - c2[2]) ** 2
    );
  }

  function updateBlend() {
    const rect = videoSection.getBoundingClientRect();
    const scrollY = window.scrollY || window.pageYOffset;
    const winH = window.innerHeight || document.documentElement.clientHeight;

    const top = rect.top + scrollY;
    const bottom = rect.bottom + scrollY;
    const blendDistance = clamp(winH * 0.45, 180, 700);
    const ref = scrollY + winH / 2;

    let colorRGB = WHITE;

    if (ref < top - blendDistance) {
      colorRGB = WHITE;
    } else if (ref >= top - blendDistance && ref < top) {
      const t = (ref - (top - blendDistance)) / blendDistance;
      colorRGB = mix(WHITE, BLACK, clamp(t, 0, 1));
    } else if (ref >= top && ref <= bottom) {
      colorRGB = BLACK;
    } else if (ref > bottom && ref <= bottom + blendDistance) {
      const t = (ref - bottom) / blendDistance;
      colorRGB = mix(BLACK, WHITE, clamp(t, 0, 1));
    } else {
      colorRGB = WHITE;
    }

    const bg = rgbString(colorRGB);
    mainEl.style.setProperty("--blend-page-bg", bg);

    const lum = luminance(colorRGB);
    const textColor = lum > 0.6 ? "#111111" : "#ffffff";
    videoSection.style.setProperty("--video-fg-color", textColor);

    if (colorDistance(colorRGB, BLACK) < 80) {
      navmenu.classList.add("nav-black-bg");
    } else {
      navmenu.classList.remove("nav-black-bg");
    }
  }

  window.addEventListener("scroll", updateBlend, { passive: true });
  window.addEventListener("resize", updateBlend, { passive: true });
  updateBlend();
});

fetch('/footer.html')
  .then(response => response.text())
  .then(data => {
    document.getElementById('footer-placeholder').innerHTML = data;
  })
  .catch(err => console.error('Failed to load footer:', err));

document.addEventListener("DOMContentLoaded", function () {
  const desktopFindRepBtn = document.getElementById('find-your-rep');
  const mobileFindRepBtn = document.getElementById('mobile-find-your-rep');
  if (desktopFindRepBtn && mobileFindRepBtn) {
    mobileFindRepBtn?.addEventListener('click', () => desktopFindRepBtn.click());
  }

  const desktopLangEn = document.getElementById('lang-en');
  const desktopLangFr = document.getElementById('lang-fr');
  const mobileLangEn = document.getElementById('mobile-lang-en');
  const mobileLangFr = document.getElementById('mobile-lang-fr');

  if (desktopLangEn && mobileLangEn) {
    mobileLangEn?.addEventListener('click', () => desktopLangEn.click());
  }
  if (desktopLangFr && mobileLangFr) {
    mobileLangFr?.addEventListener('click', () => desktopLangFr.click());
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const desktopFindRepBtn = document.getElementById('find-your-rep');
  const mobileFindRepBtn = document.getElementById('mobile-find-your-rep');
  if (desktopFindRepBtn && mobileFindRepBtn) {
    mobileFindRepBtn?.addEventListener('click', () => desktopFindRepBtn.click());
  }

  const desktopLangEn = document.getElementById('lang-en');
  const desktopLangFr = document.getElementById('lang-fr');
  const mobileLangToggle = document.getElementById('mobile-lang-toggle');

  if (desktopLangEn && desktopLangFr && mobileLangToggle) {
    const isEnActive = desktopLangEn.classList.contains('active');
    mobileLangToggle.textContent = isEnActive ? 'EN' : 'FR';
    mobileLangToggle.setAttribute('aria-pressed', isEnActive ? 'true' : 'false');
    mobileLangToggle.setAttribute('aria-label', isEnActive ? 'Switch language to French' : 'Switch language to English');

    mobileLangToggle?.addEventListener('click', () => {
      if (desktopLangEn.classList.contains('active')) {
        desktopLangFr.click();
        mobileLangToggle.textContent = 'FR';
        mobileLangToggle.setAttribute('aria-pressed', 'true');
        mobileLangToggle.setAttribute('aria-label', 'Switch language to English');
      } else {
        desktopLangEn.click();
        mobileLangToggle.textContent = 'EN';
        mobileLangToggle.setAttribute('aria-pressed', 'true');
        mobileLangToggle.setAttribute('aria-label', 'Switch language to French');
      }
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const learnMoreBtn = document.getElementById("learn-more-btn");
  if (learnMoreBtn) {
    learnMoreBtn?.addEventListener("click", () => {
      window.location.href = "contact";
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const learnMoreBtn = document.getElementById("start-journey-btn");
  if (learnMoreBtn) {
    learnMoreBtn?.addEventListener("click", () => {
      window.location.href = "collection";
    });
  }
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
_strk.push(function () {
  setVanta()
  window.edit_page.Event.subscribe("Page.beforeNewOneFadeIn", setVanta)
})
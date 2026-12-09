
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
    
        productName: { en: "Arte", fr: "Arte" },
        productSubheading: { en: "Adjustable Cylinder Downlight", fr: "Plafonnier Cylindrique Réglable" },
        productDescriptionTitle: { en: "Product Description", fr: "Description du produit" },
        productDescription: {
          en:
            'RENO’s ARTE Series Cylinder Downlight is a seamless blend of form and function, this fixture radiates light evenly, casting a warm, inviting ambiance. Its clean lines and understated beauty complement any modern or transitional space. The versatility of the cylinder design makes it ideal for illuminating various settings, from residential interiors to commercial environments, adding a touch of refinement to any room or area.',
          fr:
            'Le plafonnier cylindrique de série ARTE de RENO allie parfaitement forme et fonction, diffusant la lumière de manière uniforme de façon à offrir une ambiance chaleureuse et accueillante. Ses lignes épurées et sa beauté discrète complètent tout espace moderne ou transitionnel. La polyvalence de sa conception cylindrique en fait le luminaire idéal pour divers milieux, des intérieurs résidentiels aux environnements commerciaux, ajoutant une touche de raffinement à toute pièce ou zone.',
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
          en: ["Airtight Design Suitable for Wet Locations"],
          fr: ["Design hermétique adapté aux emplacements humides"],
        },
    
        bodyAndCompositionList2: {
          en: ["Simple Snap-in installation mounted via clips"],
          fr: ["Installation simple par encliquetage montée à l'aide de clips"],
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

    lifeHoursTitle: { en: "Rated LifeTime Hours", fr: "Durée de vie nominale" },
    lifeHoursList: { en: ["Rated Lifetime L70(hrs): > 50,000 hrs"], fr: ["Durée de vie nominale L70 (heures) : > 50 000 heures"] },

    certificationsAndComplianceTitle: { en: "Certifications & Compliance", fr: "Certifications & Conformités" },
    certificationsAndComplianceList: { en: "Certifications: DLC Premium, UL", fr: "Certifications: DLC Premium, UL"},

    warrantyTitle: { en: "Warranty", fr: "Garantie" },
    warrantyList: { en: ["10-Year Limited "], fr: ["Garantie de 10 ans"] },


    construction: {en: "Construction", fr: "Construction"},
    model1: {en: 'Adjustable Cylinder Downlight', fr: "Modèle 2 pattes"},
    model1Dia: {en: 'Diameter: 2.75" (70mm)', fr: "Longueur : 70 mm"},
    model1H: {en: 'Height: 5" (128.5mm)', fr: "Hauteur : 128,5 mm"},

   

    
        specificationsTitle: { en: "Specifications", fr: "Spécifications" },
        voltage: { en: "Voltage", fr: "Tension" },
        wattageSelectable: { en: "Wattage Selectable", fr: "Puissance sélectionnable" },
        wattageDetails: { en: ["15W"], fr: ["15W"] },
        efficacy: { en: "Efficacy", fr: "Efficacité" },
        efficacyValue: { en: "125 lm/W", fr: "125 lm/W" },
        cctSelectable: { en: "CCT Selectable", fr: "Température de couleur sélectionnable" },
        cctValue: { en: "27/30/35/40/5000K", fr: "27/30/35/40/5000 K" },
        cri: { en: "CRI", fr: "IRC" },
        criValue: { en: ">90", fr: ">90" },
        lumens: { en: "Lumens", fr: "Lumens" },
        lumensValue: { en: "1,000 lm", fr: "1 000 lm" },
        beamAngle: { en: "Beam Angle", fr: "Angle du faisceau" },
        beamAngleValue: { en: "38°", fr: "38°" },
        dimming: { en: "Dimming", fr: "Gradation" },
        dimmingValue: { en: "120V TRIAC Dimming", fr: "Gradation TRIAC 120 V" },
        mounting: { en: "Mounting", fr: "Montage" },
        mountingValue: { en: "Drywall or Drop Ceiling", fr: "Cloison sèche ou faux plafond" },
        dimensions: { en: "Dimensions", fr: "Dimensions" },
        dimensionsValue1: { en: '5" Ø x 2" Ø (128.5 x 52mm)', fr: '5" Ø x 2" Ø (128.5 x 52mm)' },
    
        zetaModelsTitle: { en: "Arte Models", fr: "Modèles Arte" },
        modelAName: { en: "Black", fr: "Noir" },
        modelAPartNumber: { en: "R31406", fr: "R31406" },
        modelBName: { en: "White", fr: "Blanc" },
        modelBPartNumber: { en: "R31405", fr: "R31405" },
    
        relatedProduct1Desc: { en: "Cylinder Downlight", fr: "Plafonnier cylindrique" },
        relatedProduct2Desc: { en: "HourGlass Wall Sconce", fr: "Applique Murale Sablier" },
        relatedProduct3Desc: { en: "Cylinder Wall Sconce", fr: "Applique Murale Cylindrique" },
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
    
    // Other existing DOMContentLoaded event listeners (animations, swipers, etc.) remain unchanged below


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



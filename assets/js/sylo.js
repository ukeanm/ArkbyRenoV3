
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
        // add other keys if needed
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
        if (lang === "en") {
          btnEn.style.display = "none";
          btnEn.setAttribute("aria-pressed", "false");
          btnFr.style.display = "inline-block";
          btnFr.setAttribute("aria-pressed", "true");
        } else {
          btnFr.style.display = "none";
          btnFr.setAttribute("aria-pressed", "false");
          btnEn.style.display = "inline-block";
          btnEn.setAttribute("aria-pressed", "true");
        }
      }

      const btnEn = document.getElementById("lang-en");
      const btnFr = document.getElementById("lang-fr");

      btnEn?.addEventListener("click", () => {
        updateLanguage("en");
      });

      btnFr?.addEventListener("click", () => {
        updateLanguage("fr");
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

      function clamp(v, min, max) {
        return Math.min(Math.max(v, min), max);
      }
      function mix(a, b, t) {
        return [
          Math.round(a[0] + (b[0] - a[0]) * t),
          Math.round(a[1] + (b[1] - a[1]) * t),
          Math.round(a[2] + (b[2] - a[2]) * t),
        ];
      }
      function rgbString([r, g, b]) {
        return `rgb(${r},${g},${b})`;
      }
      function luminance([r, g, b]) {
        const rn = r / 255,
          gn = g / 255,
          bn = b / 255;
        return 0.2126 * rn + 0.7152 * gn + 0.0722 * bn;
      }

      function updateBlend() {
        const rect = videoSection.getBoundingClientRect();
        const scrollY = window.scrollY || window.pageYOffset;
        const winH =
          window.innerHeight || document.documentElement.clientHeight;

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
      const container = document.querySelector(".product-image-swiper");
      if (
        window.Swiper &&
        container &&
        !container.classList.contains("swiper-initialized")
      ) {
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
      const modelSwipers = document.querySelectorAll(
        ".other-models-section .model-image-swiper"
      );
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

        productName: { en: "Sylo", fr: "Sylo" },
        productSubheading: {
          en: "Bollard Lights",
          fr: "Bornes lumineuses",
        },
        productDescriptionTitle: {
          en: "Product Description",
          fr: "Description du produit",
        },
        productDescription: {
          en: "The Sylo Series Architectural Bollard features a sleek design with low-level illumination for walkways and paths. Customizable in color temperature and wattage, it adds character to any building exterior.",
          fr: "La borne architecturale Sylo présente un design élégant et un éclairage discret pour les allées et chemins. Personnalisable en température de couleur et en puissance, elle ajoute une touche de caractère à tout bâtiment.",
        },

        downloadsTitle: { en: "Downloads", fr: "Téléchargements" },
        specSheet: { en: "Spec Sheet", fr: "Fiche technique" },
        installationGuide: {
          en: "Installation Guide",
          fr: "Guide d'installation",
        },
        sellSheet: { en: "Sell Sheet", fr: "Fiche de vente" },
        iesFile: { en: "IES File", fr: "Fichier IES" },

        productFeaturesTitle: {
          en: "Features",
          fr: "Caractéristiques",
        },
        bodyAndCompositionTitle: {
          en: "Body & Composition",
          fr: "Corps & composition",
        },
        bodyAndCompositionList: {
          en: [
            "Corrosion resistant aluminum exterior"
          ],
          fr: [
          "Extérieur en aluminium résistant à la corrosion"
          ],
        },

        bodyAndCompositionList2: {
          en: [
            "Comes integrated with a photocell switch. Optional on/off"
          ],
          fr: [
          "Intègre un interrupteur à cellule photoélectrique. Fonction marche/arrêt en option."
          ],
        },

        availableFinishesTitle: {
          en: "Available Finishes",
          fr: "Finitions disponibles",
        },
        blackFinish: { en: "Black", fr: "Noire" },
        whiteFinish: { en: "White", fr: "Blanc" },
        bronzeFinish: { en: "Bronze", fr: "Bronze" },
        silverFinish: { en: "Silver", fr: "Argent" },
        customFinish: { en: "Custom", fr: "Personnalisé" },

        operatingTempTitle: {
          en: "Environmental/Operating Temperature:",
          fr: "Température d'exploitation/environnementale:",
        },
        operatingTempList: { en: ["-40°C to +50°C | -40°F to +122°F"], fr: ["-40°C à +50°C | -40°F à +122°F"] },

        lifeHoursTitle: { en: "Rated Lifetime Hours", fr: "Durée de vie" },
          lifeHoursList: { en: ["L70(hrs): > 100,000 hrs"], fr: ["Durée de vie nominale L70 (heures): > 100 000 heures"] },

        certificationsAndComplianceTitle: {
          en: "Certifications & Compliance",
          fr: "Certifications & Conformités",
        },
        certificationsAndComplianceList: {
          en: ["Certifications: UL, IP66"],
          fr: ["Certifications: UL, IP66"],
        },

        warrantyTitle: { en: "Warranty", fr: "Garantie" },
        warrantyList: { en: ["10-Year Limited"], fr: ["Garantie limitée de 10 ans"] },


        construction: {en: "Construction", fr: "Construction"},
        model1: {en: '41" Model', fr: "Modèle 41 po"},
        model1W: { en: "Width: 6.3\" (160mm)", fr: "Largeur : 160 mm" },
        model1Dia: {en: 'Diameter: 6.3" (160mm)', fr: "Diamètre : 160 mm"},
        model1BH: {en: 'Body Height: 34.1" (865mm)', fr: "Taille du corps : 865 mm"},
        model1FH: {en: 'Full Height: 41.3" (1048mm)', fr: "Taille du corps : 1048 mm"},


        model2: {en: '42" Model', fr: "Modèle 42 po"},
        model2W: { en: "Width: 6.3\" (160mm)", fr: "Largeur : 160 mm" },
        model2Dia: {en: 'Diameter: 6.3" (160mm)', fr: "Diamètre : 160 mm"},
        model2BH: {en: 'Body Height: 34.1" (865mm)', fr: "Taille du corps : 865 mm"},
        model2FH: {en: 'Full Height: 42.2" (1073mm)', fr: "Taille du corps : 1073 mm"},



        specificationsTitle: { en: "Specifications", fr: "Spécifications" },
        voltage: { en: "Voltage", fr: "Tension" },
        wattageSelectable: {
          en: "Wattage Selectable",
          fr: "Puissance sélectionnable",
        },
        wattageDetails: {
          en: ["14/19/24W"],
          fr: ["14/19/24 W"],
        },
        efficacy: { en: "Efficacy", fr: "Efficacité" },
        efficacyValue: { en: "115 lm/W", fr: "115 lm/W" },
        cctSelectable: {
          en: "CCT Selectable",
          fr: "Température de couleur sélectionnable",
        },
        cctValue: { en: "30/40/5000K", fr: "30/40/5000 K" },
        cri: { en: "CRI", fr: "IRC" },
        criValue: { en: "76", fr: "76" },
        lumens: { en: "Lumens", fr: "Lumens" },
        lumensValue: { en: "Up to 2,760 lm", fr: "Jusqu'à 2 760 lm" },
        beamAngle: {en: "Beam Distribution", fr: "Répartition du faisceau"},
        beamAngleValue: {en: "360°", fr: "360°" },
        mounting: { en: "Mounting", fr: "Montage" },
        mountingValue: { en: "R56003: Ground/base-mounted with anchor bolts", fr: "R56003 : Montage au sol/sur socle avec boulons d'ancrage" },
        dimensions: { en: "Dimensions", fr: "Dimensions" },
        dimensionsValue1: {
          en: '41": 41.3" H x 6.3" W (1048 x 160 mm)',
          fr: '41": 41.3" H x 6.3" W (1048 x 160 mm)',
        },
        dimensionsValue2: {
          en: '42": 42.2" H x 6.3" W (1073 x 160 mm)',
          fr: '42": 42.2" H x 6.3" W (1073 x 160 mm)',
        },

        zetaModelsTitle: { en: "Sylo Models", fr: "Modèles Sylo" },
        modelAName: {
          en: '41" Sylo',
          fr: '41" Sylo',
        },
        modelBName: {
          en: '42" Sylo',
          fr: '42" Sylo',
        },

        relatedProduct1Desc: { en: "Double-Arm Post Top", fr: "Style À Deux Bras"},
        relatedProduct2Desc: { en: "Urban Post Top", fr: "Style Urbain En Forme De A" },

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


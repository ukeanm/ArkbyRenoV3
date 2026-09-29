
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

        productName: { en: "Triton", fr: "Triton" },
        productSubheading: { en: "Certified Linear Highbay", fr: "Baies de toit linéaires certifiées" },
        productDescriptionTitle: { en: "Product Description", fr: "Description du produit" },
        productDescription: {
          en:
            "The Triton Sleek Linear High Bay is built for tough environments, engineered to withstand high-pressure washdowns and extreme temperatures. Its smooth housing ensures easy maintenance and delivers efficient lighting in food processing, manufacturing, cold storage, and laboratory applications.",
          fr:
            "Le luminaire industriel linéaire Triton Sleek est conçu pour les environnements difficiles et résiste aux lavages à haute pression et aux températures extrêmes. Son boîtier lisse facilite l'entretien et offre un éclairage efficace pour les applications agroalimentaires, industrielles, frigorifiques et de laboratoire.",
        },

        downloadsTitle: { en: "Downloads", fr: "Téléchargements" },
        specSheet: { en: "Spec Sheet", fr: "Fiche technique" },
        installationGuide: { en: "Installation Guide", fr: "Guide d'installation" },
        sellSheet: { en: "Sell Sheet", fr: "Fiche de vente" },
        iesFile: { en: "IES File", fr: "Fichier IES" },
        productVideo: { en: "Product Video", fr: "Vidéo du produit" },

        productFeaturesTitle: { en: "Features", fr: "Caractéristiques" },
        bodyAndCompositionTitle: { en: "Body & Composition", fr: "Corps & composition" },
        bodyAndCompositionList: {
          en: [
            "High quality cold-forge aluminum housing with glass lens for better heat dissipation"
          ],
          fr: [
            "Boîtier en aluminium forgé à froid de haute qualité avec lentille en verre pour une meilleure dissipation de la chaleur"
          ],
        },

        bodyAndCompositionList2: {
          en: [
            "IP69K Rated: Ensures complete protection against dust and high-pressure, high-temperature water jets"
          ],
          fr: [
            "Indice de protection IP69K : offre une protection complète contre la poussière et les jets d’eau à haute pression et haute température."
          ],
        },

        bodyAndCompositionList3: {
          en: [
            "NEMA 4X Certified: Ensures the fixture is water-tight and can withstand extreme conditions"
          ],
          fr: [
            "Certification NEMA 4X : garantit l’étanchéité du luminaire et sa résistance aux conditions extrêmes."
          ],
        },

        bodyAndCompositionList4: {
          en: [
            "Finish is salt-spray tested to 1,500 hours per ASTM B117"
          ],
          fr: [
            "La finition est testée au brouillard salin pendant 1 500 heures selon la norme ASTM B117"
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
        operatingTempList: { en: ["-40°C to +50°C | -40°F to +122°F"], fr: ["-40°C to +50°C | -40°F to +122°F"] },

        lifeHoursTitle: { en: "Rated Lifetime Hours", fr: "Durée de vie" },
        lifeHoursList: { en: ["L70(hrs): > 100,000 hrs"], fr: ["Durée de vie nominale L70 (heures) : > 100 000 heures"] },

        certificationsAndComplianceTitle: { en: "Certifications & Compliance", fr: "Certifications & Conformités" },
        certificationsAndComplianceList: { en: "Certifications: DLC Premium, UL, NSF/ANSI 2, IP69K, NEMA 4X, ASTM B117", fr: "Certifications : DLC Premium, UL, NSF/ANSI 2, IP69K, NEMA 4X, ASTM B117",},

        warrantyTitle: { en: "Warranty", fr: "Garantie" },
        warrantyList: { en: ["10-Year Limited"], fr: ["Garantie limitée de 10 ans"] },


        construction: {en: "Construction", fr: "Construction"},
        model1L: {en: 'Length: 21" (534mm)', fr: "Longueur : 534 mm"},
        model1H: {en: 'Height: 2.29" (58.1mm)', fr: "Hauteur : 58.1 mm"},
        model1Wi: {en: 'Width: 12.8" (325mm)', fr: "Largeur : 325 mm"},
        model1We: {en: 'Weight: 11.5 lbs" (5.2 kg)', fr: "Poid : 11.5 lbs"},

        specificationsTitle: { en: "Specifications", fr: "Spécifications" },
        voltage: { en: "Voltage", fr: "Tension" },
        wattageSelectable: { en: "Wattage Selectable", fr: "Puissance sélectionnable" },
        wattageDetails: { en: "100/150/200W", fr: "100/150/200 W"},
        efficacy: { en: "Efficacy", fr: "Efficacité" },
        efficacyValue: { en: "150 lm/W", fr: "150 lm/W" },
        cctSelectable: { en: "CCT Selectable", fr: "Température de couleur sélectionnable" },
        cctValue: { en: "35/40/5000K", fr: "35/40/5000 K" },
        cri: { en: "CRI", fr: "IRC" },
        criValue: { en: ">80", fr: ">80" },
        lumens: { en: "Lumens", fr: "Lumens" },
        lumensValue: { en: "Up to 30,869 lm", fr: "Jusqu'à 30,869 lm" },
        beamAngle: { en: "Beam Angle", fr: "Angle du faisceau" },
        beamAngleValue: { en: "90°", fr: "90°" },
        dimming: { en: "Dimming", fr: "Gradation" },
        dimmingValue: { en: "0-10V Dimming", fr: "Gradation 0-10V" },
        mounting: { en: "Mounting", fr: "Montage" },
        mountingValue: { en: "Suspended (Included) or Surface (Additional)", fr: "Suspendu (Inclus) ou de surface (Supplémentaire)" },
        dimensions: {en: "Dimensions", fr: "Dimensions"},
        // In the translations object in the script
dimensionsValue1: {
  en: [
    '21" L × 12.8" W × 2.29" H (534 × 325 × 58.1 mm)'
  ],
  fr: [
  '21" L × 12.8" W × 2.29" H (534 × 325 × 58.1 mm)'
  ]
},
        zetaModelsTitle: { en: "Triton Model", fr: "Modèl Triton" },
        modelAName: { en: "NSF/IP69K Linear Highbay", fr: "Luminaire Linéaire Profilé Pour Plafonds Élevés NSF" },
        modelAPartNumber: { en: "Certifications: DLC Premium, UL, NSF/ANSI 2, IP69K, NEMA 4X, ASTM B117", fr: "Certifications : DLC Premium, UL, NSF/ANSI 2, IP69K, NEMA 4X, ASTM B117" },
        modelBName: { en: "Smooth & Sealed Housing", fr: "Boîtier lisse et étanche" },
      modelBPartNumber: { en: "Keeps contaminants out and makes sanitation simple", fr: "Empêche les contaminants d'entrer et simplifie l'assainissement" },

   

        availableCCT: { en: "Selectable Color Temperature", fr: "Température de couleur sélectionnable"},

        relatedProduct1Desc: { en: "Certified UFO Highbay", fr: "Baie de haute mer certifiée UFO"},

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

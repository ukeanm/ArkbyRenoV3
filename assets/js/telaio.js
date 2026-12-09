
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

        productName: { en: "Telaio", fr: "Telaio" },
        productSubheading: { en: "Grid Ceiling Light", fr: "Cadres D’éclairage" },
        productDescriptionTitle: { en: "Product Description", fr: "Description du produit" },
        productDescription: {
  en:
    'The pre-assembled design of the Telaio Series Grid Frame Light ensures quick and seamless integration into standard grid systems, offering an innovative solution with smooth, fully luminous light distribution. Designed to fit perfectly within T-bar ceilings while accommodating the existing acoustictile on top, it’s the ultimate blend of efficiency and sophistication.',
  fr:
    "La conception préassemblée des cadres d’éclairage de la série Telaio permet une intégration rapide et transparente dans les systèmes de plafond suspendu standards, ce qui en fait une solution novatrice offrant une distribution douce et efficace de la lumière. Conçu pour convenir parfaitement aux plafonds en T et s’adapter aux carreaux insonorisants existants, ce luminaire offre une combinaison parfaite d’efficacité et de sophistication.",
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
            "Smooth, continuous lighting distribution with reduced glare"
          ],
          fr: [
            "Distribution de lumière douce et continue avec un éblouissement réduit"
          ],
        },

        bodyAndCompositionList2: {
          en: [
            "Drops into standard T-grids while accommodating existing ceiling tiles"
          ],
          fr: [
            "S'intègre aux grilles en T standard tout en s'adaptant aux dalles de plafond existantes."
          ],
        },

        bodyAndCompositionList3: {
          en: [
            "Unique zero-distance back cover and frame design for enhanced dustproof protection"
          ],
          fr: [
            "Conception unique du boîtier et du cadre à distance zéro pour une protection renforcée contre la poussière"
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
        operatingTempList: { en: ["-40°C to +45°C | -40°F to +113°F"], fr: ["-40°C à +45°C | -40°F à +113°F"] },

        lifeHoursTitle: { en: "Rated Lifetime Hours", fr: "Durée de vie" },
        lifeHoursList: { en: ["Rated Lifetime L70(hrs): > 100,000 hrs"], fr: ["Durée de vie nominale L70 (heures) : > 100 000 heures"] },

        certificationsAndComplianceTitle: { en: "Certifications & Compliance", fr: "Certifications & Conformités" },
        certificationsAndComplianceList: { en: "Certifications: DLC Premium, UL", fr: "Certifications: DLC Premium, UL"},

        warrantyTitle: { en: "Warranty", fr: "Garantie" },
        warrantyList: { en: ["10-Year Limited"], fr: ["Garantie limitée de 10 ans"] },

        construction: {en: "Construction", fr: "Construction"},
        model1: {en: '1x4 Model', fr: "Modèle 1x4"},
        model1L: {en: 'Length: 47.75" (1213mm)', fr: "Longueur : 1213 mm"},
        model1H: {en: 'Height: 0.98" (24.9mm)', fr: "Hauteur : 24.0 mm"},
        model1Wi: {en: 'Width: 11.92" (303mm)', fr: "Largeur : 303 mm"},
        model1We: {en: 'Weight: 2.31 lbs" (1.05 kg)', fr: "Poid : 2.31 lbs"},

        model2: {en: '2x2 Model', fr: "Modèle 2x2"},
        model2L: {en: 'Length: 23.74" (603mm)', fr: "Longueur : 603 mm"},
        model2H: {en: 'Height: 0.98" (24.9mm)', fr: "Hauteur : 24.0 mm"},
        model2Wi: {en: 'Width: 23.74" (603mm)', fr: "Largeur : 603 mm"},
        model2We: {en: 'Weight: 1.94 lbs" (0.9 kg)', fr: "Poid : 1.94 lbs"},

        model3: {en: '2x4 Model', fr: "Modèle 2x4"},
        model3L: {en: 'Length: 47.75" (1213mm)', fr: "Longueur : 1213 mm"},
        model3H: {en: 'Height: 0.98" (24.9mm)', fr: "Hauteur : 24.0 mm"},
        model3Wi: {en: 'Width: 23.74" (603mm)', fr: "Largeur : 603 mm"},
        model3We: {en: 'Weight: 2.86 lbs" (1.3 kg)', fr: "Poid : 2.86 lbs"},

        

        specificationsTitle: { en: "Specifications", fr: "Spécifications" },
        voltage: { en: "Voltage", fr: "Tension" },
        wattageSelectable: { en: "Wattage Selectable", fr: "Puissance sélectionnable" },
        wattageDetails: { en: ["1x4: 20/25/30/35/40W"], fr: ["1x4 : 20/25/30/35/40 W"] },
        wattageDetails2: { en: ["2x2: 20/25/30/35/40W"], fr: ["2x2 : 20/25/30/35/40 W"] },
        wattageDetails3: { en: ["2x4: 30/35/40/45/50W"], fr:  ["2x4: 30/35/40/45/50 W"]},
        efficacy: { en: "Efficacy", fr: "Efficacité" },
        efficacyValue: { en: "Up to 133 lm/W", fr: "Jusqu'à 133 lm/W" },
        cctSelectable: { en: "CCT Selectable", fr: "Température de couleur sélectionnable" },
        cctValue: { en: "30/35/40/50/6500K", fr: "30/35/40/50/6500 K" },
        cri: { en: "CRI", fr: "IRC" },
        criValue: { en: "80", fr: "80" },
        lumens: { en: "Lumens", fr: "Lumens" },
        lumensValue: { en: "1x4: Up to 5,200 lm", fr: "1x4 : Jusqu'à 5,200 lm" },
        lumensValue2: { en: "2x2: Up to 5,200 lm", fr: "2x2 : Jusqu'à 5,200 lm" },
        lumensValue3: { en: "2x4: Up to 6,450 lm", fr: "2x4 : Jusqu'à 6,450 lm" },
        beamAngle: { en: "Beam Angle", fr: "Angle du faisceau" },
        beamAngleValue: { en: "120°", fr: "120°" },
        dimming: { en: "Dimming", fr: "Gradation" },
        dimmingValue: { en: "0-10V Continuous Dimming to 5%", fr: "0-10 V Gradation continue à 5 %" },
        mounting: { en: "Mounting", fr: "Montage" },
        mountingValue: { en: "T-Grid", fr: "Grille en T" },
        dimensions: {en: "Dimensions", fr: "Dimensions"},
        // In the translations object in the script
dimensionsValue1: {
  en: [
  '1x4: 11.92” W x 47.75” L x 0.98” H',	
'2x2: 23.74” W x 23.74” L x 0.98” H',
'2x4: 23.74” W x 47.75” L x 0.98” H',
  ],
  fr: [
 ' 1 x 4 : 303 x 1 213 x 24,90 mm (l x l x H)',
'2 x 2 : 603 x 603 x 24,90 mm (l x L x H)',
'2 x 4 : 603 x 1 213 x 24,90 mm (l x l x H)',
  ]
},
        zetaModelsTitle: { en: "Telaio Models", fr: "Modèles Telaio" },
        modelAName: { en: "1x4", fr: "1x4" },
        modelBName: { en: "2x2", fr: "2x2" },
        modelCName: { en: "2x4", fr: "2x4" },

        relatedProduct1Desc: { en: "Troffers", fr: "Chemins Lumineux Encastrés" },
        relatedProduct2Desc: { en: "Indirect Curved Panel", fr: "Panneau Indirect Incurvé" },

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


document.addEventListener("DOMContentLoaded", () => {
  const translations = {
    navHome: { en: "Home", fr: "Accueil" },
    navProducts: { en: "Products", fr: "Produits" },
    navCompany: { en: "Company", fr: "Entreprise" },
    navResources: { en: "Resources", fr: "Ressources" },
    navContact: { en: "Contact", fr: "Contactez-Nous" },
    navFindAgent: { en: "Find Your Rep", fr: "Trouvez votre représentant" },
    navCollection: { en: "Collection", fr: "Collection" },

    beamflexTitle: { en: "BeamFlex", fr: "BeamFlex" },
    beamflexSubtitle: { en: "Field Adjustable Beam Angle and Light Distribution Technology", fr: "Technologie de réglage de l'angle de faisceau et de distribution de la lumière sur le terrain" },

    beamflexSectionSub: { en: "<span style=\"color: #0066cc;\">BeamFlex™</span> is Reno’s adjustable optical system that allows beam angles to be modified on site, giving one luminaire the flexibility to support multiple lighting scenarios.", fr: "<span style=\"color: #007bff;\">BeamFlex™</span> est le système optique ajustable de Reno qui permet de modifier les angles de faisceau sur place, offrant ainsi à un seul luminaire la flexibilité nécessaire pour prendre en charge de multiples scénarios d'éclairage." },

    configTitle: { en: "Adjustable Control Beam", fr: "Poutre de commande ajustable" },
    configSubtitle: { en: "4 CONFIGURATIONS", fr: "3 CONFIGURATIONS" },

    configTitleT2: { en: "Narrow Forward Throw", fr: "Lancer étroit vers l'avant" },
    configAngleT2: { en: "60°", fr: "60°" },
    configSubtitleHoverT2: { en: "Designed for linear applications where light needs to project outward along a path.", fr: "Conçu pour les applications linéaires où la lumière doit se projeter vers l'extérieur le long d'un trajet." },
    configDescT2: { en: "Common uses include sidewalks, pathways, alleys, and narrow roadways. Type II optics provide elongated coverage with controlled lateral spread, improving visibility while minimizing spill light beyond the target area.", fr: "Les utilisations courantes incluent les trottoirs, les sentiers, les ruelles et les routes étroites. Les optiques de type II offrent une couverture allongée avec diffusion latérale contrôlée, améliorant la visibilité tout en minimisant la diffusion de la lumière au-delà de la zone cible." },

    configTitleT3: { en: "Area & Parking Coverage", fr: "Couverture de la zone et du stationnement" },
    configAngleT3: { en: "90°", fr: "90°" },
    configSubtitleHoverT3: { en: "A versatile distribution for general outdoor area lighting.", fr: "Couverture de la zone et du stationnement" },
    configDescT3: { en: "Offers a wider lighting distribution suitable for medium-width roadways and general parking areas.", fr: "Offre une distribution d'éclairage plus large adaptée aux routes de largeur moyenne et aux aires de stationnement générales." },

    configTitleT4: { en: "Forward Throw & Perimeter Lighting", fr: "Projection avant et éclairage périphérique" },
    configAngleT4: { en: "120°", fr: "120°" },
    configSubtitleHoverT4: { en: "Engineered for applications where light must project outward from a mounting point near the edge of an area.", fr: "Conçu pour les applications où la lumière doit être projetée vers l'extérieur à partir d'un point de fixation situé en bordure de zone." },
    configDescT4: { en: "Commonly used for building perimeters, wall-mounted luminaires, and parking lot edges, Type IV pushes light away from structures to illuminate adjacent spaces efficiently.", fr: "Couramment utilisé pour l'éclairage des périmètres de bâtiments, des appliques murales et des bordures de stationnement, le luminaire de type IV éloigne la lumière des structures afin d'éclairer efficacement les espaces adjacents." },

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

      el.innerHTML = text;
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



const repLocations = {
  rep1: { lat: 33.5207, lng: -86.8025 }, // Alabama
  rep2: { lat: 34.0489, lng: -111.0937 }, // Arizona
  rep3: { lat: 37.7749, lng: -122.4194 }, // California (Northern)
  rep4: { lat: 28.5383, lng: -81.3792 }, // Florida (Orlando)
  rep5: { lat: 25.7617, lng: -80.1918 }, // Florida (Miami)
  rep6: { lat: 45.5017, lng: -73.5673 }, // Montreal, QC
  rep7: { lat: 49.2827, lng: -123.1207 }, // Vancouver, BC
  rep8: { lat: 51.0447, lng: -114.0719 }  // Calgary, AB
};

let map;
let marker;

function initMap() {
  if (!document.getElementById("map") || !window.google?.maps) return;
  map = new google.maps.Map(document.getElementById("map"), {
    center: { lat: 39.8283, lng: -98.5795 }, // Center USA
    zoom: 4,
  });
  marker = new google.maps.Marker({
    map: map,
  });
}

function zoomToLocation(repKey) {
  const location = repLocations[repKey];
  if (!location || !map || !marker) return;
  map.setCenter(location);
  map.setZoom(10);
  marker.setPosition(location);
}

document.addEventListener("DOMContentLoaded", () => {
  initMap();

  // Attach click listeners to rep-box images (if any images inside rep-box)
  document.querySelectorAll(".rep-box img").forEach((img) => {
    img.style.cursor = "pointer";
    img?.addEventListener("click", () => {
      const repKey = img.closest(".rep-box")?.getAttribute("data-key");
      if (repKey) {
        zoomToLocation(repKey);
      }
    });
  });

  // If rep-boxes don't have images but user wants the whole rep-box clickable, 
  // we can attach click to rep-box div itself:
  document.querySelectorAll(".rep-box").forEach((box) => {
    box.style.cursor = "pointer";
    box?.addEventListener("click", () => {
      const repKey = box.getAttribute("data-key");
      if (repKey) {
        zoomToLocation(repKey);
      }
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".rep-box").forEach((repBox) => {
    const tabs = repBox.querySelectorAll('[role="tab"]');
    const tabPanels = repBox.querySelectorAll('[role="tabpanel"]');

    tabs.forEach((tab) => {
      tab?.addEventListener("click", () => {
        // Deselect all tabs
        tabs.forEach(t => {
          t.setAttribute("aria-selected", "false");
          t.setAttribute("tabindex", "-1");
        });
        // Hide all tab panels
        tabPanels.forEach(panel => panel.hidden = true);

        // Select clicked tab
        tab.setAttribute("aria-selected", "true");
        tab.setAttribute("tabindex", "0");

        // Show associated panel
        const panelId = tab.getAttribute("aria-controls");
        const panel = repBox.querySelector(`#${panelId}`);
        if (panel) panel.hidden = false;
      });

      // Keyboard navigation for tabs
      tab?.addEventListener("keydown", (e) => {
        let index = Array.from(tabs).indexOf(e.target);
        if (e.key === "ArrowRight") {
          e.preventDefault();
          let nextIndex = (index + 1) % tabs.length;
          tabs[nextIndex].focus();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          let prevIndex = (index - 1 + tabs.length) % tabs.length;
          tabs[prevIndex].focus();
        }
      });
    });
  });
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
            li.innerHTML = item;
            el.appendChild(li);
          });
        } else {
          el.innerHTML = translation[lang].join(", ");
        }
      } else {
        el.innerHTML = translation[lang];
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

// --- Beamflex Tabbed Slider Logic ---
document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll(".slider-tab");
  const bgs = document.querySelectorAll(".slider-bg");

  if (tabs.length === 0 || bgs.length === 0) return;

  function activateSlide(index) {
    // Remove active from all
    tabs.forEach(t => t.classList.remove("active"));
    bgs.forEach(b => b.classList.remove("active"));

    // Add active to selected
    if (tabs[index] && bgs[index]) {
      tabs[index].classList.add("active");
      bgs[index].classList.add("active");
    }
  }

  tabs.forEach((tab, index) => {
    // Change on hover
    tab.addEventListener("mouseenter", () => {
      activateSlide(index);
    });
    // Change on click (for mobile/safeguard)
    tab.addEventListener("click", () => {
      activateSlide(index);
    });
  });
});



// assets/js/rep.js

document.addEventListener("DOMContentLoaded", () => {
  // Load footer.html dynamically into the footer placeholder
  function loadFooter() {
    return fetch('/footer.html')
      .then(response => response.text())
      .then(html => {
        const placeholder = document.getElementById('footer-placeholder');
        placeholder.innerHTML = html;

        // Add class for Vanta effect on footer container
        // Try to add to <footer> inside footer.html, else fallback to placeholder container
        const footerElem = placeholder.querySelector('footer');
        if (footerElem) {
          footerElem.classList.add('vanta-footer-background');
        } else {
          placeholder.classList.add('vanta-footer-background');
        }

        return placeholder;
      })
      .catch(err => {
        console.error('Error loading footer:', err);
      });
  }

  // Translations dictionary (extended with footer keys)
  const translations = {
    navHome: { en: "Home", fr: "Accueil" },
    navProducts: { en: "Products", fr: "Produits" },
    navCompany: { en: "Company", fr: "Entreprise" },
    navResources: { en: "Resources", fr: "Ressources" },
    navContact: { en: "Contact", fr: "Contactez-Nous" },
    navFindAgent: { en: "Find Your Rep", fr: "Trouvez votre représentant" },
    navCollection: { en: "Collection", fr: "Collection" },

    pageTitle: { en: "Find Your Representative", fr: "Trouvez votre représentant" },

    emailLabel: { en: "Email", fr: "Courriel" },
    locationLabel: { en: "Location", fr: "Localisation" },
    websiteLabel: { en: "Website", fr: "Site web" },

    canadaReps: { en: "Canadian Reps", fr: "Représentants du Canada" },
    usReps: { en: "US reps", fr: "Représentants américains" },

    visitSite: { en: "Visit Site", fr: "Visitez le site" },

    // US Reps
    rep1Company: { en: "5th Street Lighting", fr: "5th Street Lighting" },
    rep1Name: { en: "Paul Cohen", fr: "Paul Cohen" },

    rep2Company: { en: "All Things Lighting", fr: "All Things Lighting" },
    rep2Name: { en: "Kyle Webb", fr: "Kyle Webb" },

    rep3Company: { en: "AX7 Lighting", fr: "AX7 Lighting" },
    rep3Name: { en: "David Cunningham", fr: "David Cunningham" },

    rep4Company: { en: "Celco Lighting", fr: "Celco Lighting" },
    rep4Name: { en: "Mike Kontovich", fr: "Mike Kontovich" },

    rep5Company: { en: "EARP & Associates", fr: "EARP & Associates" },
    rep5Name: { en: "Shelley Aldridge", fr: "Shelley Aldridge" },

    rep6Company: { en: "Foundation Electrical Sales", fr: "Foundation Electrical Sales" },
    rep6Name: { en: "Craig Morrison", fr: "Craig Morrison" },

    rep7Company: { en: "FRM Lighting & Controls", fr: "FRM Lighting & Controls" },
    rep7Name: { en: "Craig Morrison", fr: "Craig Morrison" },
    rep7tab2: { en: "Rich Cook", fr: "Rich Cook" },
    rep7tab3: { en: "Glenn Buchholz", fr: "Glenn Buchholz" },

    rep8Company: { en: "Golden Lights", fr: "Golden Lights" },
    rep8Name: { en: "Derek Duncin", fr: "Derek Duncin" },

    rep9Company: { en: "Integrity Lighting Partners", fr: "Integrity Lighting Partners" },
    rep9Name: { en: "Matt Finnerty", fr: "Matt Finnerty" },

    rep10Company: { en: "Montana MFG Representatives", fr: "Montana MFG Representatives" },
    rep10Name: { en: "Raelynn Minzel", fr: "Raelynn Minzel" },

    rep11Company: { en: "Professional Lighting Services", fr: "Professional Lighting Services" },
    rep11Name: { en: "Mike Netherton", fr: "Mike Netherton" },

    rep12Company: { en: "The Agency Sales", fr: "The Agency Sales" },
    rep12Name: { en: "Aimee Morriss", fr: "Aimee Morriss" },

    rep13Company: { en: "McKenna Agencies", fr: "McKenna Agencies" },

    rep14Company: { en: "AM Agency", fr: "AM Agency" },

    rep15Company: { en: "Integra Agencies", fr: "Integra Agencies" },

    rep16Company: { en: "Electriwest", fr: "Electriwest" },

    rep17Company: { en: "Éclairage Optimum Inc", fr: "Éclairage Optimum Inc" },

    rep18Company: { en: "Solution BFC", fr: "Solution BFC" },

    rep19Company: { en: "Reno Lighting", fr: "Reno Lighting" },

    rep20Company: { en: "Reno Lighting (East)", fr: "Reno Lighting (East)" },

    rep21Company: { en: "J&S Design", fr: "J&S Design" },

    rep22Company: { en: "Alliance Marketing", fr: "Alliance Marketing" },

    rep23Company: { en: "Michael Kraus Accociates LLC", fr: "Michael Kraus Accociates LLC" },

    rep24Company: { en: "CSA Enterprises LTD", fr: "CSA Enterprises LTD" },
    rep24Name1: { en: "Dwayne Farrell", fr: "Dwayne Farrell" },
    rep24Name2: { en: "Rene Gaudet", fr: "Rene Gaudet" },
    rep24Name3: { en: "Chris Blagdon", fr: "Chris Blagdon" },
    rep24Name4: { en: "Keith Russell", fr: "Keith Russell" },
    rep24Name5: { en: "Josh Sheridan", fr: "Josh Sheridan" },
    rep24Name6: { en: "Phil Patterson", fr: "Phil Patterson" },
    rep24Name7: { en: "Wayne Comeau", fr: "Wayne Comeau" },
    rep24Name8: { en: "Cameron Chisholm", fr: "Cameron Chisholm" },
    rep24Name9: { en: "Steve Cummings", fr: "Steve Cummings" },

    rep25Company: { en: "Controls Plus", fr: "Control Plus" },
    rep25Name: { en: "Brady Tellis", fr: "Brady Tellis" },

    footerContactTitle: { en: "Contact", fr: "Contact" },
    footerNavigationTitle: { en: "Navigation", fr: "Navigation" }
  };

  const btnEn = document.getElementById("lang-en");
  const btnFr = document.getElementById("lang-fr");
  const btnUs = document.getElementById("btn-us");
  const btnCa = document.getElementById("btn-ca");
  const repBoxes = document.querySelectorAll("#find-rep-container > .rep-box");

  let currentLang = "en";
  let currentCountry = "ca";

  let elementsToTranslate = [];

  function updateLanguage(lang) {
    elementsToTranslate.forEach(el => {
      const key = el.getAttribute("data-key");
      if (!key) return;
      const translation = translations[key];
      if (!translation) return;

      if (
        el.tagName === "A" &&
        translation[lang].includes("@") &&
        el.classList.contains("rep-email")
      ) {
        el.textContent = translation[lang];
        el.href = "mailto:" + translation[lang];
        return;
      }

      if (
        el.tagName === "A" &&
        el.classList.contains("rep-website") &&
        translation[lang]
      ) {
        const website = translation[lang];
        el.textContent = website;
        el.href = website.startsWith("http") ? website : "https://" + website;
        return;
      }

      el.textContent = translation[lang];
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
  }

  function updateCountry(country) {
    currentCountry = country;
    repBoxes.forEach(box => {
      if (box.getAttribute("data-country") === country) {
        box.style.display = "";
      } else {
        box.style.display = "none";
      }
    });

    if (btnUs && btnCa) {
      if (country === "us") {
        btnUs.classList.add("active");
        btnUs.setAttribute("aria-pressed", "true");
        btnCa.classList.remove("active");
        btnCa.setAttribute("aria-pressed", "false");
      } else {
        btnCa.classList.add("active");
        btnCa.setAttribute("aria-pressed", "true");
        btnUs.classList.remove("active");
        btnUs.setAttribute("aria-pressed", "false");
      }
    }
  }

  function refreshElementsToTranslate() {
    // Select elements with data-key from the entire document including dynamically loaded footer
    elementsToTranslate = Array.from(document.querySelectorAll("[data-key]"));
  }

  // Vanta effect instance holder
  let vantaEffect = null;

  // Initialize or re-initialize Vanta background effect on footer
  function setVanta() {
    if (window.VANTA) {
      if (vantaEffect) {
        vantaEffect.destroy();
        vantaEffect = null;
      }
      vantaEffect = window.VANTA.CELLS({
        el: ".vanta-footer-background",
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.00,
        minWidth: 200.00,
        scale: 1.00,
        color1: 0x045ac8,
        color2: 0x0053f5,
        size: 0.20,
        speed: 2.00
      });
    }
  }

  // Load footer and then initialize translations, country display, and Vanta background
  loadFooter().then(() => {
    refreshElementsToTranslate();
    updateLanguage(currentLang);
    updateCountry(currentCountry);
    setVanta();
  });

  // Event listeners for language toggles
  if (btnEn)
    btnEn?.addEventListener("click", () => {
      if (currentLang !== "en") {
        currentLang = "en";
        updateLanguage(currentLang);
      }
    });

  if (btnFr)
    btnFr?.addEventListener("click", () => {
      if (currentLang !== "fr") {
        currentLang = "fr";
        updateLanguage(currentLang);
      }
    });

  // Event listeners for country toggles
  if (btnUs)
    btnUs?.addEventListener("click", () => {
      if (currentCountry !== "us") {
        updateCountry("us");
      }
    });

  if (btnCa)
    btnCa?.addEventListener("click", () => {
      if (currentCountry !== "ca") {
        updateCountry("ca");
      }
    });

  // Optional: clean up Vanta on page unload
  window.addEventListener('beforeunload', () => {
    if (vantaEffect) {
      vantaEffect.destroy();
      vantaEffect = null;
    }
  });
});



const repLocations = {
  // Rep 1 multiple locations
  "rep1-tab1": { lat: 34.139872, lng: -84.503855 }, // California (North)
  "rep1-tab2": { lat: 34.139872, lng: -84.503855 }, // Idaho
  "rep1-tab3": { lat: 34.139872, lng: -84.503855 }, // Oregon
  "rep1-tab4": { lat: 34.139872, lng: -84.503855 }, // Washington

  // Rep 2 multiple locations
  "rep2-tab1": { lat: 34.139872, lng: -84.503855 }, // Alabama
  "rep2-tab2": { lat: 34.139872, lng: -84.503855 }, // Florida
  "rep2-tab3": { lat: 34.139872, lng: -84.503855 }, // Georgia

  // Rep 3 single location
  rep3: { lat: 40.7128, lng: -74.0060 }, // New York

  // Rep 4 single location
  rep4: { lat: 35.051714, lng: -85.3023177 }, // Tennessee (East)

  // Rep 5 multiple locations
  "rep5-tab1": { lat: 35.6729639, lng: -79.0193 }, // North Carolina
  "rep5-tab2": { lat: 37.4316, lng: -78.6569 }, // Virginia

  // Rep 6 multiple locations
  "rep6-tab1": { lat: 40.4173, lng: -82.9071 }, // Ohio
  "rep6-tab2": { lat: 41.2033, lng: -77.1945 }, // Pennsylvania

  // Rep 7 multiple locations
  "rep7-tab1": { lat: 28.5383, lng: -81.3792 }, // Orlando
  "rep7-tab2": { lat: 25.7617, lng: -80.1918 }, // Miami
  "rep7-tab3": { lat: 27.9506, lng: -82.4572 }, // Tampa
  "rep7-tab4": { lat: 30.3322, lng: -81.6557 }, // Jacksonville

  // Rep 8 multiple locations
  "rep8-tab1": { lat: 33.4484, lng: -112.0740 }, // Arizona
  "rep8-tab2": { lat: 36.1699, lng: -115.1398 }, // Nevada

  // Rep 9 single location
  rep9: { lat: 42.4072, lng: -71.3824 }, // Massachusetts

  // Rep 10 multiple locations
  "rep10-tab1": { lat: 46.8797, lng: -110.3626 }, // Montana
  "rep10-tab2": { lat: 43.0759, lng: -107.2903 }, // Wyoming

  // Rep 11 multiple locations
  "rep11-tab1": { lat: 39.7684, lng: -86.1581 }, // Indiana
  "rep11-tab2": { lat: 37.8393, lng: -84.2700 }, // Kentucky

  // Rep 12 single location
  rep12: { lat: 40.6331, lng: -89.3985 }, // Illinois

  // Rep 13 multiple locations (Canada)
  "rep13-tab1": { lat: 50.95194, lng: -50.95194 }, // Calgary
  "rep13-tab2": { lat: 53.5460771, lng: -113.6240432 }, // Edmonton
  "rep13-tab3": { lat: 53.5460771, lng: -113.6240432 }, // Northwest Territories

  // Rep 15 single location (Canada)
  rep15: { lat: 49.8951, lng: -97.1384 }, // Manitoba

  // Rep 16 single location (Canada)
  rep16: { lat: 52.9399, lng: -106.4509 }, // Saskatchewan

  // Rep 17 single location (Canada)
  rep17: { lat: 46.8435709, lng: -71.2905855 }, // Quebec

  // Rep 18 single location (Canada)
  rep18: { lat: 45.590413, lng: -73.746584 }, // Montreal

  // Rep 19 multiple locations (Canada)
  "rep19-tab1": { lat: 43.8561716, lng: -79.3841708 }, // Ontario
  "rep19-tab2": { lat: 43.8561716, lng: -79.3841708 }, // Nunavut
  "rep19-tab3": { lat: 43.8561716, lng: -79.3841708 }, // Nunavut
  "rep19-tab4": { lat: 43.8561716, lng: -79.3841708 }, // Nunavut
  "rep19-tab5": { lat: 43.8561716, lng: -79.3841708 }, // Nunavut
  "rep19-tab6": { lat: 43.8561716, lng: -79.3841708 }, // Nunavut
  "rep19-tab7": { lat: 43.8561716, lng: -79.3841708 }, // Nunavut

  // Rep 23 multiple locations (US)
  "rep23-tab1": { lat: 40.6803, lng: -74.0205 }, // New York
  "rep23-tab2": { lat: 40.0757, lng: -74.4041 }, // New Jersey

  // Rep 24 multiple locations (Canada)
  "rep24-tab1": { lat: 45.9404, lng: -66.5905 }, // New Brunswick
  "rep24-tab2": { lat: 47.5350, lng: -52.7533 }, // Newfoundland
  "rep24-tab3": { lat: 44.6383, lng: -63.6640 }, // Nova Scotia
  "rep24-tab4": { lat: 45.9404, lng: -66.5905 }, // P.E.I.

  "rep25": { lat: 39.103736, lng: -104.838879 }, // Colorado

};

let map;
let marker;

window.initMap = function () {
  map = L.map('map').setView([39.8283, -98.5795], 4);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    detectRetina: true,
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  // Custom marker icon to ensure it loads correctly without broken image paths
  const customIcon = L.icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });

  marker = L.marker([39.8283, -98.5795], { icon: customIcon }).addTo(map);
};

function zoomToLocation(repKey) {
  const location = repLocations[repKey];
  if (!location) return;
  map.setView([location.lat, location.lng], 10);
  marker.setLatLng([location.lat, location.lng]);
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("map")) {
    initMap();
  }
  // For reps with tabs, zoom map on tab click
  document.querySelectorAll(".rep-box").forEach((repBox) => {
    const tabs = repBox.querySelectorAll('[role="tab"]');
    const tabPanels = repBox.querySelectorAll('[role="tabpanel"]');

    if (tabs.length > 0) {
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

          // Zoom to location for this tab
          const tabId = tab.id;
          zoomToLocation(tabId);
        });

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

      // Initialize map to first tab location
      const firstTabId = tabs[0].id;
      zoomToLocation(firstTabId);

    } else {
      // For reps with no tabs (single location), zoom on rep-box click
      const repKey = repBox.getAttribute("data-key");
      repBox.style.cursor = "pointer";
      repBox?.addEventListener("click", () => {
        zoomToLocation(repKey);
      });
    }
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
  const repBoxes = document.querySelectorAll(".rep-box");

  repBoxes.forEach((repBox) => {
    repBox.style.cursor = "pointer";
    repBox?.addEventListener("click", () => {
      // Zoom map to rep location
      const repKey = repBox.getAttribute("data-key");
      if (repKey && typeof zoomToLocation === "function") {
        zoomToLocation(repKey);
      }
      // Scroll smoothly to the map container
      const mapContainer = document.getElementById("map-container");
      if (mapContainer) {
        mapContainer.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
});




// English French Single toggle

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


document.addEventListener("DOMContentLoaded", () => {
  const translations = {
    navHome: { en: "Home", fr: "Accueil" },
    navProducts: { en: "Products", fr: "Produits" },
    navCompany: { en: "Company", fr: "Entreprise" },
    navResources: { en: "Resources", fr: "Ressources" },
    navContact: { en: "Contact", fr: "Contactez-Nous" },
    navFindAgent: { en: "Find Your Rep", fr: "Trouvez votre représentant" },
    navCollection: { en: "Collection", fr: "Collection" },
    
    contactUsTitle: {en: "Contact Us", fr: "Contactez-nous"},
    firstName: {en: "First Name", fr: "Prénom"},
    firstNameFeed: {en: "Please enter your first name.", fr: "Veuillez entrer votre prénom."},
    lastName: {en: "Last Name", fr: "Nom" },
    lastNameFeed: {en: "Please enter your last name.", fr: "Veuillez entrer votre nom de famille."},
    email: {en: "Email", fr: "Courriel"},
    emailFeed: {en: "Please enter a valid email address.", fr: "Veuillez indiquer une adresse courriel valide."},
    postal: {en: "Postal / Zip Code", fr: "Postal/Zip Code"},
    postalFeed: {en: "Please enter your postal or zip code.", fr: "Veuillez entrer votre code postal."},
    message: {en: "Message", fr: "Message"},
    messageFeed: {en: "Please enter a message.", fr: "Veuillez saisir un message."},

  
    rep1Company: { en: "Jean-Claude Lespérance", fr: "Jean-Claude Lespérance" },
    
    rep2Company: { en: "Robert Stollar", fr: "Robert Stollar" },

    rep3Company: { en: "Miranda Stallard", fr: "Miranda Stallard" },

    rep4Company: { en: "Christine Provencher", fr: "Christine Provencher" },

    rep5Company: { en: "Karyn Marche", fr: "Karyn Marche" },
   
    rep6Company: { en: "Mia Privitera", fr: "Mia Privitera" },

    rep7Company: { en: "Alexander Cropley", fr: "Alexander Cropley" },

    rep8Company: { en: "Alexa Genovese", fr: "Alexa Genovese" },

    rep9Company: { en: "Micheal Ercegovic", fr: "Micheal Ercegovic" },

    rep10Company: { en: "Eric Patrick", fr: "Eric Patrick" },

    rep11Company: { en: "Shelley Morgan", fr: "Shelley Morgan" },

    rep12Company: { en: "Lorenzo Vaccarino", fr: "Lorenzo Vaccarino" },



    title1: {en:"VP of Sales", fr:"Vice-Président des ventes" },
    title2: {en:"National Projects/Product Manager", fr:"Directeur national – Projets et produits" },
    title3: {en:"National Sales Manager", fr:"Directeur national des ventes" },
    title4: {en:"Director of Regional Sales East", fr:"Directeur régional des ventes – Est" },
    title5: {en:"Account Manager", fr:"Gestionnaire de comptes" },
    title6: {en:"Technical Specifications Specialist", fr:"Technical Specifications Specialist" },
    title7: {en:"Account Manager - South Western Ontario", fr:"Gestionnaire de comptes – Sud-Ouest de l’Ontario" },
    title8: {en:"Account Manager - GTA East", fr:"Gestionnaire de comptes – RGT Est" },
    title9: {en:"Customer Service Manager", fr:"Gestionnaire du service à la clientèle" },
    title10: {en:"RMA / Warranty", fr:"RMA / Garantie" },
    title11: {en:"Director of Sales, USA", fr:"Directeur des ventes, États-Unis" },
    title12: {en:"Regional Sales Manager - Eastern", fr:"Directeur régional des ventes - Est" },



    submit: {en: "Send Message", fr: "Envoyer un message"},
    
   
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

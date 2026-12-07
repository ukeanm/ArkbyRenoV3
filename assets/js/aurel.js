// Product values follow the existing data-key and en/fr translation framework.
// Sources and asset provenance: assets/documents/aurel/README.md
document.addEventListener("DOMContentLoaded", () => {
  const translations = {
  "navHome": {
    "en": "Home",
    "fr": "Accueil"
  },
  "navProducts": {
    "en": "Products",
    "fr": "Produits"
  },
  "navCompany": {
    "en": "Company",
    "fr": "Entreprise"
  },
  "navContact": {
    "en": "Contact",
    "fr": "Contactez-nous"
  },
  "navFindAgent": {
    "en": "Find Your Rep",
    "fr": "Trouvez votre représentant"
  },
  "footerNavigationTitle": {
    "en": "Navigation",
    "fr": "Navigation"
  },
  "newsletterTitle": {
    "en": "Join our list for the latest news and updates",
    "fr": "Inscrivez-vous pour recevoir nos actualités"
  },
  "subscribeBtn": {
    "en": "Subscribe",
    "fr": "S’abonner"
  },
  "specificationsTitle": {
    "en": "Specifications",
    "fr": "Spécifications"
  },
  "downloadsTitle": {
    "en": "Downloads",
    "fr": "Téléchargements"
  },
  "specSheet": {
    "en": "Spec Sheet",
    "fr": "Fiche technique"
  },
  "sellSheet": {
    "en": "Sell Sheet",
    "fr": "Fiche de vente"
  },
  "voltage": {
    "en": "Voltage",
    "fr": "Tension"
  },
  "wattage": {
    "en": "Wattage",
    "fr": "Puissance"
  },
  "cctSelectable": {
    "en": "CCT Selectable",
    "fr": "Température de couleur sélectionnable"
  },
  "cri": {
    "en": "CRI",
    "fr": "IRC"
  },
  "lumens": {
    "en": "Lumens",
    "fr": "Lumens"
  },
  "efficacy": {
    "en": "Efficacy",
    "fr": "Efficacité"
  },
  "beamAngle": {
    "en": "Beam Angle",
    "fr": "Angle du faisceau"
  },
  "lifeHoursTitle": {
    "en": "Life Hours",
    "fr": "Durée de vie"
  },
  "mounting": {
    "en": "Mounting",
    "fr": "Montage"
  },
  "dimensions": {
    "en": "Dimensions",
    "fr": "Dimensions"
  },
  "availableFinishesTitle": {
    "en": "Available Finishes",
    "fr": "Finitions disponibles"
  },
  "dimming": {
    "en": "Dimming",
    "fr": "Gradation"
  },
  "operatingTempTitle": {
    "en": "Environmental/Operating Temperature:",
    "fr": "Température d’exploitation/environnementale:"
  },
  "warrantyTitle": {
    "en": "Warranty",
    "fr": "Garantie"
  },
  "productName": {
    "en": "Aurel",
    "fr": "Aurel"
  },
  "productSubheading": {
    "en": "LED Architectural Vanity Sconce with Ambient Nightlight",
    "fr": "Applique architecturale DEL pour meuble-lavabo avec veilleuse d’ambiance"
  },
  "productDescription": {
    "en": "Elevate modern residential and hospitality interiors with our 24-inch LED Architectural Vanity Sconce, a versatile lighting solution that seamlessly merges high-performance primary task illumination with an integrated night light for ultimate evening convenience.",
    "fr": "Sublimez les intérieurs résidentiels et hôteliers modernes avec notre applique architecturale DEL de 24 pouces pour meuble-lavabo, une solution d’éclairage polyvalente qui allie harmonieusement un éclairage fonctionnel principal haute performance à une veilleuse intégrée pour un confort optimal en soirée."
  },
  "pageTitle": {
    "en": "Aurel Series - LED Architectural Vanity Sconce with Ambient Nightlight",
    "fr": "Aurel - Applique architecturale DEL pour meuble-lavabo avec veilleuse d’ambiance"
  },
  "voltageValue": {
    "en": "120V",
    "fr": "120V"
  },
  "wattageValue": {
    "en": "25W + 5W Nightlight",
    "fr": "25 W + veilleuse de 5 W"
  },
  "cctSelectableValue": {
    "en": "2700/3000/3500/4000/5000K",
    "fr": "2700/3000/3500/4000/5000 K"
  },
  "criValue": {
    "en": "90+",
    "fr": "90+"
  },
  "lumensValue": {
    "en": "Up to 1,336 lm",
    "fr": "Jusqu’à 1 336 lm"
  },
  "efficacyValue": {
    "en": "Up to 53 lm/W",
    "fr": "Jusqu’à 53 lm/W"
  },
  "beamAngleValue": {
    "en": "140°",
    "fr": "140°"
  },
  "dimmingValue": {
    "en": "Non-Dimmable",
    "fr": "Non gradable"
  },
  "mountingValue": {
    "en": "Wall / junction box",
    "fr": "Mur / boîte de jonction"
  },
  "operatingTempTitleValue": {
    "en": "−20°C to +40°C (−4°F to +104°F)",
    "fr": "−20 °C à +40 °C (−4 °F à +104 °F)"
  },
  "lifeHoursTitleValue": {
    "en": "L70: approximately 100,000 hours",
    "fr": "L70 : environ 100 000 heures"
  },
  "warrantyTitleValue": {
    "en": "5 years",
    "fr": "5 ans"
  },
  "installationGuide": {
    "en": "Installation Guide",
    "fr": "Guide d’installation (anglais)"
  },
  "iesFile": {
    "en": "IES File",
    "fr": "Fichier IES"
  },
  "model1": {
    "en": "24\" Model",
    "fr": "Modèle 24 po"
  },
  "model1L": {
    "en": "Length: 24\" (609.6mm)",
    "fr": "Longueur : 609,6 mm"
  },
  "model1W": {
    "en": "Width: 5\" (127mm)",
    "fr": "Largeur : 127 mm"
  },
  "model1D": {
    "en": "Depth: 3.1\" (78.74mm)",
    "fr": "Profondeur : 78,74 mm"
  },
  "certificationsAndComplianceTitle": {
    "en": "Certifications & Compliance",
    "fr": "Certifications & Conformités"
  },
  "relatedProductsTitle": {
    "en": "Related Products",
    "fr": "Produits connexes"
  },
  "relatedProduct2Name": {
    "en": "Oscar",
    "fr": "Oscar"
  },
  "relatedProduct2Desc": {
    "en": "Slim Wall Sconce",
    "fr": "Appliques Murales"
  }
};

  const btnEn = document.getElementById("lang-en");
  const btnFr = document.getElementById("lang-fr");
  let currentLang = "en";
  try { currentLang = localStorage.getItem("preferredLanguage") === "fr" ? "fr" : "en"; } catch {}
  function updateLanguage(lang) {
    currentLang = lang;
    document.querySelectorAll("[data-key]").forEach(el => {
      const value = translations[el.dataset.key]?.[lang];
      if (value === undefined) return;
      if (Array.isArray(value) && el.tagName === "UL") {
        el.replaceChildren(...value.map(text => { const li = document.createElement("li"); li.textContent = text; return li; }));
      } else { el.textContent = Array.isArray(value) ? value.join(", ") : value; }
    });
    document.documentElement.lang = lang;
    document.title = translations.pageTitle[lang];
    document.querySelector('meta[name="description"]').content = translations.productDescription[lang];
    [btnEn, btnFr].forEach(btn => {
      const active = btn.id === `lang-${lang}`;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    const mobile = document.getElementById("mobile-lang-toggle");
    if (mobile) {
      mobile.textContent = lang.toUpperCase();
      mobile.setAttribute("aria-label", lang === "en" ? "Switch language to French" : "Passer en anglais");
    }
    document.querySelectorAll(".downloads-lang").forEach(el => { el.style.display = el.id === `downloads-${lang}` ? "" : "none"; });
    try { localStorage.setItem("preferredLanguage", lang); } catch {}
  }
  btnEn?.addEventListener("click", () => updateLanguage("en"));
  btnFr?.addEventListener("click", () => updateLanguage("fr"));
  updateLanguage(currentLang);
  fetch("/footer.html")
    .then(response => { if (!response.ok) throw new Error("Footer unavailable"); return response.text(); })
    .then(html => {
      document.getElementById("footer-placeholder").innerHTML = html;
      updateLanguage(currentLang);
      if (typeof setVanta === "function") setVanta();
    })
    .catch(error => console.error("Failed to load footer:", error));
  if (window.Swiper) {
    document.querySelectorAll(".product-image-swiper").forEach(container => {
      new Swiper(container, {
        loop: false, speed: 500,
        pagination: { el: container.querySelector(".product-swiper-pagination"), clickable: true },
        navigation: { nextEl: container.querySelector(".swiper-button-next"), prevEl: container.querySelector(".swiper-button-prev") }
      });
    });

    document.querySelectorAll(".other-models-section .model-image-swiper").forEach(container => {
      new Swiper(container, {
        loop: container.querySelectorAll(".swiper-slide").length > 1,
        speed: 500
      });
    });

  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle("visible", entry.isIntersecting));
  }, { threshold: 0.1 });
  document.querySelectorAll(".scroll-animate").forEach(el => observer.observe(el));
});


(function () {
  // ======================================================
  // Application photo slider — stacked 3-D perspective
  // Newest photo = rightmost / closest.
  // Previous photos recede behind it to the left.
  // ======================================================

  // Images to cycle through (add / replace paths as needed)
  const APS_IMAGES = [
    { src: 'assets/img/aurel/application/aurel-application-01.png', alt: 'Application 1' },
    { src: 'assets/img/aurel/application/aurel-application-02.png', alt: 'Application 2' },
    { src: 'assets/img/aurel/application/aurel-application-03.png', alt: 'Application 3' },
    { src: 'assets/img/aurel/application/aurel-application-04.png', alt: 'Application 4' },
    { src: 'assets/img/aurel/application/aurel-application-05.png', alt: 'Application 5' },
    { src: 'assets/img/aurel/application/aurel-application-06.png', alt: 'Application 6' },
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

// Product facts and translations are sourced from the linked Flexa specification sheet.
document.addEventListener('DOMContentLoaded', () => {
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
    "fr": "Contact"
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
    "fr": "Inscrivez-vous pour recevoir nos nouvelles"
  },
  "subscribeBtn": {
    "en": "Subscribe",
    "fr": "S’inscrire"
  },
  "productName": {
    "en": "Flexa",
    "fr": "Flexa"
  },
  "productSubheading": {
    "en": "Architectural Commercial Downlight",
    "fr": "Encastré architectural commercial"
  },
  "featuresTitle": {
    "en": "Product Features",
    "fr": "Caractéristiques du produit"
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
    "en": "Spec Sheet (EN)",
    "fr": "Fiche technique (EN)"
  },
  "modelsTitle": {
    "en": "Light Engines",
    "fr": "Modules lumineux"
  },
  "accessoriesTitle": {
    "en": "Available Flexa Accessories",
    "fr": "Accessoires Flexa disponibles"
  },
  "round": {
    "en": "Round",
    "fr": "Rond"
  },
  "square": {
    "en": "Square",
    "fr": "Carré"
  },
  "wallwash": {
    "en": "Wallwash",
    "fr": "Lèche-mur"
  },
  "dimensionsTitle": {
    "en": "Dimensions & Cut-outs",
    "fr": "Dimensions et découpes"
  },
  "dimensionsLink": {
    "en": "View dimensions and compatibility in the spec sheet (pages 6–8).",
    "fr": "Consultez les dimensions et la compatibilité dans la fiche technique (pages 6–8)."
  },
  "orderNumber": {
    "en": "Order #",
    "fr": "N° de commande"
  },
  "model": {
    "en": "Model",
    "fr": "Modèle"
  },
  "wattage": {
    "en": "Selectable Wattage",
    "fr": "Puissance sélectionnable"
  },
  "output": {
    "en": "Maximum Output",
    "fr": "Flux maximal"
  },
  "beam": {
    "en": "Beam Angle¹",
    "fr": "Angle du faisceau¹"
  },
  "energyStar": {
    "en": "ENERGY STAR #",
    "fr": "N° ENERGY STAR"
  },
  "modelCaption": {
    "en": "Flexa light engine specifications",
    "fr": "Spécifications des modules lumineux Flexa"
  },
  "photometryNote": {
    "en": "Maximum outputs shown at 5000K with a 6-inch round haze reflector and white flange. Beam setting: narrow for R36241; wide for R36242 and R36243. Output varies with wattage, CCT, reflector and beam angle.",
    "fr": "Flux maximaux à 5000 K avec un réflecteur rond haze de 6 po et une collerette blanche. Faisceau étroit pour R36241; large pour R36242 et R36243. Le flux varie selon la puissance, la température de couleur, le réflecteur et le faisceau."
  },
  "beamNote": {
    "en": "¹ Adjustable beam angles are specified without a reflector.",
    "fr": "¹ Les angles de faisceau réglables sont indiqués sans réflecteur."
  },
  "warrantyNote": {
    "en": "R36243: Use of the 4-inch reflector at higher wattages may reduce product lifespan. A 5-year limited warranty applies under these conditions.",
    "fr": "R36243 : l’utilisation du réflecteur de 4 po à des puissances élevées peut réduire la durée de vie du produit. Une garantie limitée de 5 ans s’applique dans ces conditions."
  },
  "roundSizes": {
    "en": "4″ / 6″ / 8″ / 10″",
    "fr": "4 / 6 / 8 / 10 po"
  },
  "squareSizes": {
    "en": "4″ / 6″ / 8″",
    "fr": "4 / 6 / 8 po"
  },
  "wallwashSizes": {
    "en": "4″ / 6″ / 8″",
    "fr": "4 / 6 / 8 po"
  },
  "reflectorFinishes": {
    "en": "Haze / white flange or black / black flange",
    "fr": "Haze / collerette blanche ou noir / collerette noire"
  },
  "wallwashFinish": {
    "en": "Haze reflector / white flange",
    "fr": "Réflecteur haze / collerette blanche"
  },
  "accessoryNote": {
    "en": "Reflector sizes are nominal. See the spec sheet for exact dimensions, cut-outs and light engine compatibility.",
    "fr": "Les tailles des réflecteurs sont nominales. Consultez la fiche technique pour les dimensions exactes, les découpes et la compatibilité des modules lumineux."
  },
  "cutoutType": {
    "en": "Reflector",
    "fr": "Réflecteur"
  },
  "nominalSize": {
    "en": "Nominal Size",
    "fr": "Taille nominale"
  },
  "cutout": {
    "en": "Ceiling Cut-out",
    "fr": "Découpe au plafond"
  },
  "cutoutCaption": {
    "en": "Ceiling cut-outs by reflector type and nominal size",
    "fr": "Découpes au plafond par type et taille nominale de réflecteur"
  },
  "productDescription": {
    "en": "The Flexa Series Architectural Commercial Downlight brings true flexibility to one platform. Field-adjustable wattage, selectable CCT, and a rotation-adjustable beam angle allow final lighting decisions on site, while 90+ CRI and precision optics deliver rich, accurate color. Interchangeable trims and fewer SKUs simplify specification, inventory, and installation.",
    "fr": "La série Flexa offre une plateforme flexible d’encastrés architecturaux commerciaux. La puissance sélectionnable, la température de couleur réglable et l’angle de faisceau ajustable par rotation permettent de finaliser l’éclairage sur place. Son IRC de 90+ et ses optiques de précision restituent fidèlement les couleurs. Les garnitures interchangeables simplifient la spécification, l’inventaire et l’installation."
  },
  "features": {
    "en": [
      "90+ CRI color accuracy for vivid, true-to-life colors.",
      "Field-adjustable beam optics, from focused accent lighting to broad general illumination.",
      "Modular design with interchangeable twist-lock trims.",
      "Round, square and wall wash reflectors in multiple sizes.",
      "Haze reflectors with white flanges or black reflectors with black flanges."
    ],
    "fr": [
      "IRC de 90+ pour une restitution vive et fidèle des couleurs.",
      "Optiques réglables sur place, de l’éclairage d’accentuation à l’éclairage général.",
      "Conception modulaire avec garnitures interchangeables à verrouillage par rotation.",
      "Réflecteurs ronds, carrés et lèche-mur en plusieurs tailles.",
      "Réflecteurs haze avec collerette blanche ou réflecteurs noirs avec collerette noire."
    ]
  },
  "voltage": {
    "en": "Input Voltage",
    "fr": "Tension d’entrée"
  },
  "voltageValue": {
    "en": "120–347V",
    "fr": "120–347V"
  },
  "cct": {
    "en": "Selectable CCT",
    "fr": "Température de couleur sélectionnable"
  },
  "cctValue": {
    "en": "2700 / 3000 / 3500 / 4000 / 5000K (default 5000K)",
    "fr": "2700 / 3000 / 3500 / 4000 / 5000 K (5000 K par défaut)"
  },
  "cri": {
    "en": "CRI",
    "fr": "IRC"
  },
  "criValue": {
    "en": "90",
    "fr": "90"
  },
  "lumens": {
    "en": "Lumens",
    "fr": "Flux lumineux"
  },
  "lumensValue": {
    "en": "Up to 5,134 lm",
    "fr": "Jusqu’à 5 134 lm"
  },
  "efficacy": {
    "en": "Efficacy",
    "fr": "Efficacité"
  },
  "efficacyValue": {
    "en": "Up to 107 lm/W",
    "fr": "Jusqu’à 107 lm/W"
  },
  "powerFactor": {
    "en": "Power Factor",
    "fr": "Facteur de puissance"
  },
  "powerFactorValue": {
    "en": ">0.9",
    "fr": ">0.9"
  },
  "thd": {
    "en": "THD",
    "fr": "DHT"
  },
  "thdValue": {
    "en": "≤20%",
    "fr": "≤20%"
  },
  "dimming": {
    "en": "Dimming",
    "fr": "Gradation"
  },
  "dimmingValue": {
    "en": "0–10V: all models. TRIAC / ELV: 120V only, R36241 and R36242.",
    "fr": "0–10 V : tous les modèles. TRIAC / ELV : 120 V uniquement, R36241 et R36242."
  },
  "mounting": {
    "en": "Mounting",
    "fr": "Montage"
  },
  "mountingValue": {
    "en": "Recessed",
    "fr": "Encastré"
  },
  "temperature": {
    "en": "Operating Temperature",
    "fr": "Température de fonctionnement"
  },
  "temperatureValue": {
    "en": "−20°C to +40°C (−4°F to +104°F)",
    "fr": "−20 °C à +40 °C (−4 °F à +104 °F)"
  },
  "lifespan": {
    "en": "Rated Lifespan",
    "fr": "Durée de vie nominale"
  },
  "lifespanValue": {
    "en": "L70 – 100,000 hours",
    "fr": "L70 – 100 000 heures"
  },
  "warranty": {
    "en": "Warranty",
    "fr": "Garantie"
  },
  "warrantyValue": {
    "en": "10-year limited warranty; R36243 exception below.",
    "fr": "Garantie limitée de 10 ans; exception R36243 ci-dessous."
  },
  "certifications": {
    "en": "Certifications & Compliance",
    "fr": "Certifications et conformité"
  },
  "certificationsValue": {
    "en": "cETLus, ENERGY STAR, JA8 Title 24, FCC",
    "fr": "cETLus, ENERGY STAR, JA8 Title 24, FCC"
  },
  "applications": {
    "en": "Applications",
    "fr": "Applications"
  },
  "applicationsValue": {
    "en": "Commercial buildings, hospitality, offices, lobbies.",
    "fr": "Bâtiments commerciaux, hôtellerie, bureaux et halls."
  }
};
  const englishButton = document.getElementById('lang-en');
  const frenchButton = document.getElementById('lang-fr');
  function updateLanguage(lang) {
    document.querySelectorAll('[data-key]').forEach(element => {
      const value = translations[element.dataset.key]?.[lang];
      if (value === undefined) return;
      if (Array.isArray(value)) {
        element.replaceChildren(...value.map(text => {
          const li = document.createElement('li'); li.textContent = text; return li;
        }));
      } else element.textContent = value;
    });
    document.documentElement.lang = lang;
    for (const [button, language] of [[englishButton, 'en'], [frenchButton, 'fr']]) {
      button.classList.toggle('active', language === lang);
      button.setAttribute('aria-pressed', String(language === lang));
    }
    try { localStorage.setItem('preferredLanguage', lang); } catch { /* Storage is optional. */ }
  }
  englishButton.addEventListener('click', () => updateLanguage('en'));
  frenchButton.addEventListener('click', () => updateLanguage('fr'));
  let language = 'en';
  try { if (localStorage.getItem('preferredLanguage')?.startsWith('fr')) language = 'fr'; } catch { /* Use English. */ }
  updateLanguage(language);
  if (window.Swiper) new Swiper('.product-image-swiper', {
    slidesPerView: 1,
    speed: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 400,
    pagination: { el: '.product-swiper-pagination', clickable: true },
    a11y: { enabled: true }
  });
});

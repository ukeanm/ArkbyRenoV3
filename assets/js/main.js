/**
* Template Name: Devin
* Template URL: https://bootstrapmade.com/devin-bootstrap-template/
* Updated: Jul 23 2025 with Bootstrap v5.3.7
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

document.addEventListener("DOMContentLoaded", () => {
  const downloadsEn = document.getElementById("downloads-en");
  const downloadsFr = document.getElementById("downloads-fr");
  if (!downloadsEn || !downloadsFr) return;

  function syncDownloadLanguage() {
    const isFrench = document.documentElement.lang.toLowerCase().startsWith("fr");
    downloadsEn.style.display = isFrench ? "none" : "block";
    downloadsFr.style.display = isFrench ? "block" : "none";
  }

  new MutationObserver(syncDownloadLanguage).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"]
  });
  syncDownloadLanguage();
});

(function () {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   * and hide/show header based on scroll direction
   */
  let lastScrollTop = 0;

  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader) return;

    if (selectHeader.classList.contains('scroll-up-sticky') || selectHeader.classList.contains('sticky-top') || selectHeader.classList.contains('fixed-top')) {
      window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
    }

    let currentScroll = window.scrollY || document.documentElement.scrollTop;

    // Do not hide header if mobile nav is open
    if (selectBody.classList.contains('mobile-nav-active')) {
      selectHeader.classList.remove('header-hidden');
      lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
      return;
    }

    // Hide header on scroll down, show on scroll up
    if (currentScroll > 150) {
      if (currentScroll > lastScrollTop) {
        // Scrolling down
        selectHeader.classList.add('header-hidden');
      } else {
        // Scrolling up
        selectHeader.classList.remove('header-hidden');
      }
    } else {
      // Near top of page, always show header
      selectHeader.classList.remove('header-hidden');
    }

    // For Mobile or negative scrolling
    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn?.addEventListener('click', mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu?.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu?.addEventListener('click', function (e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader & Page Transitions
   */
  const preloader = document.querySelector('#preloader');

  if (preloader) {
    // 1) Fade out preloader on page load
    window.addEventListener('load', () => {
      preloader.classList.add('loaded');
    });

    // 2) Fade in preloader when navigating to internal links
    document.body.addEventListener('click', (e) => {
      const target = e.target.closest('a');

      // Ignore if not a link, has target="_blank", or is a hash link or JS link
      if (!target ||
        target.target === '_blank' ||
        target.getAttribute('href')?.startsWith('#') ||
        target.getAttribute('href')?.startsWith('javascript:') ||
        target.classList.contains('glightbox') || // Ignore lightbox links
        target.hasAttribute('download')) {
        return;
      }

      let href = target.getAttribute('href');

      // If valid internal navigation, intercept it
      if (href) {
        e.preventDefault();

        // Show the preloader again (fades to black with light beam)
        preloader.classList.remove('loaded');

        // Wait for the CSS transition to finish (600ms), then navigate
        setTimeout(() => {
          window.location.href = href;
        }, 600);
      }
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop?.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function (swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function (isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function () {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function (filters) {
      filters?.addEventListener('click', function () {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /*
   * Pricing Toggle
   */

  const pricingContainers = document.querySelectorAll('.pricing-toggle-container');

  pricingContainers.forEach(function (container) {
    const pricingSwitch = container.querySelector('.pricing-toggle input[type="checkbox"]');
    const monthlyText = container.querySelector('.monthly');
    const yearlyText = container.querySelector('.yearly');

    pricingSwitch?.addEventListener('change', function () {
      const pricingItems = container.querySelectorAll('.pricing-item');

      if (this.checked) {
        monthlyText.classList.remove('active');
        yearlyText.classList.add('active');
        pricingItems.forEach(item => {
          item.classList.add('yearly-active');
        });
      } else {
        monthlyText.classList.add('active');
        yearlyText.classList.remove('active');
        pricingItems.forEach(item => {
          item.classList.remove('yearly-active');
        });
      }
    });
  });

  /**
   * Frequently Asked Questions Toggle
   */
  document.querySelectorAll('.faq-item h3, .faq-item .faq-toggle, .faq-item .faq-header').forEach((faqItem) => {
    faqItem?.addEventListener('click', () => {
      faqItem.parentNode.classList.toggle('faq-active');
    });
  });

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function (e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

})();

document.addEventListener("DOMContentLoaded", () => {
  const findYourRepBtn = document.getElementById("find-your-rep");
  if (findYourRepBtn) {
    findYourRepBtn?.addEventListener("click", () => {
      window.location.href = "reps.html";
    });
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const video = document.querySelector('.hero-bg-video');
  if (video) {
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(error => {
        // Auto-play was prevented
        // You can handle the error or ignore it here
        console.warn('Autoplay prevented:', error);
      });
    }
  }
});

//mobile nav menu
document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.querySelector('.mobile-nav-toggle');
  const body = document.body;

  toggleBtn?.addEventListener('click', () => {
    body.classList.toggle('mobile-nav-active');
    // Update aria-expanded for accessibility
    const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', !expanded);
  });
});

// hero slider (home page)
document.addEventListener('DOMContentLoaded', function () {
  new Swiper('.hero-slider', {
    loop: true,
    speed: 1000,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    effect: 'slide',
    allowTouchMove: false,
  });
});

// navigation mobile
document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.querySelector('.mobile-nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!toggleBtn || !mobileMenu) return;

  toggleBtn?.addEventListener('click', () => {
    const isActive = mobileMenu.classList.toggle('active');
    toggleBtn.setAttribute('aria-expanded', isActive);
    if (isActive) {
      toggleBtn.classList.remove('bi-list');
      toggleBtn.classList.add('bi-x');
    } else {
      toggleBtn.classList.remove('bi-x');
      toggleBtn.classList.add('bi-list');
    }
  });

  // Close mobile menu on link or button click inside menu
  mobileMenu.querySelectorAll('a, button').forEach(el => {
    el?.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
      toggleBtn.setAttribute('aria-expanded', false);
      toggleBtn.classList.remove('bi-x');
      toggleBtn.classList.add('bi-list');
    });
  });
});


document.addEventListener('DOMContentLoaded', function () {
  const gallery = document.querySelector('.gallery-swiper');
  if (!gallery || gallery.swiper) return;
  const gallerySwiper = new Swiper(gallery, {
    slidesPerView: 2, // default for larger screens
    spaceBetween: 0,
    loop: true,
    speed: 1000,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    breakpoints: {
      // When window width is <= 767px (mobile), show 1 slide per view
      0: {
        slidesPerView: 1,
      },
      768: {
        slidesPerView: 2,
      }
    },
  });

  const hoverArea = document.getElementById('gallery-hover-area');
  let intervalId = null;

  function startFastScroll() {
    if (intervalId) return;
    intervalId = setInterval(() => {
      gallerySwiper.slideNext();
    }, 300);
  }

  function stopFastScroll() {
    clearInterval(intervalId);
    intervalId = null;
  }

  if (hoverArea) {
    hoverArea?.addEventListener('mouseenter', () => {
      gallerySwiper.autoplay.stop();
      startFastScroll();
    });

    hoverArea?.addEventListener('mouseleave', () => {
      stopFastScroll();
      gallerySwiper.autoplay.start();
    });
  }
});



// Get Modal
var modal = document.getElementById('myModal');

// Get pseudoelement to open Modal
var btn = document.getElementById("sized");

// Get the <span> element to close Modal
var span = document.getElementsByClassName("close")[0];

// When user clicks button, open Modal
btn.onclick = function () {
  modal.style.display = "block";
  modal.setAttribute('aria-hidden', 'false');
  btn.setAttribute('aria-expanded', 'true');
};

// When user clicks Close (x), close Modal
span.onclick = function () {
  modal.style.display = "none";
  modal.setAttribute('aria-hidden', 'true');
  btn.setAttribute('aria-expanded', 'false');
};

// When user clicks anywhere outside of the Modal, close Modal
window.onclick = function (event) {
  if (event.target == modal) {
    modal.style.display = "none";
    modal.setAttribute('aria-hidden', 'true');
    btn.setAttribute('aria-expanded', 'false');
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const desktopLangEn = document.getElementById('lang-en');
  const desktopLangFr = document.getElementById('lang-fr');
  const mobileLangToggle = document.getElementById('mobile-lang-toggle');

  if (!desktopLangEn || !desktopLangFr || !mobileLangToggle) return;

  // Function to update mobile toggle button UI based on active desktop language button
  function updateMobileToggleUI() {
    if (desktopLangEn.classList.contains('active')) {
      mobileLangToggle.textContent = 'EN';
      mobileLangToggle.setAttribute('aria-pressed', 'true');
      mobileLangToggle.setAttribute('aria-label', 'Switch language to French');
    } else if (desktopLangFr.classList.contains('active')) {
      mobileLangToggle.textContent = 'FR';
      mobileLangToggle.setAttribute('aria-pressed', 'true');
      mobileLangToggle.setAttribute('aria-label', 'Switch language to English');
    }
  }

  // Initialize mobile toggle UI on page load
  updateMobileToggleUI();

  // Listen for desktop language buttons clicks to update mobile toggle UI
  desktopLangEn?.addEventListener('click', () => {
    updateMobileToggleUI();
  });
  desktopLangFr?.addEventListener('click', () => {
    updateMobileToggleUI();
  });

  // Mobile toggle click: trigger desktop toggle button click accordingly
  mobileLangToggle?.addEventListener('click', () => {
    if (desktopLangEn.classList.contains('active')) {
      desktopLangFr.click();
    } else {
      desktopLangEn.click();
    }
    updateMobileToggleUI();
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const desktopFindRepBtn = document.getElementById('find-your-rep');
  const mobileFindRepBtn = document.getElementById('mobile-find-your-rep');
  if (desktopFindRepBtn && mobileFindRepBtn) {
    mobileFindRepBtn?.addEventListener('click', () => desktopFindRepBtn.click());
  }
});



//vanta

var setVanta = () => {
  if (window.VANTA) window.VANTA.CELLS({
    el: ".vanta-footer-background",
    mouseControls: true,
    touchControls: true,
    gyroControls: false,
    minHeight: 250.00,
    minWidth: 250.00,
    scale: 1.00,
    color1: 0x45ac8,
    color2: 0x53f5,
    size: 0.20,
    speed: 2.00
  })
}
if (typeof _strk !== "undefined") {
  _strk.push(function () {
    setVanta();
    window.edit_page?.Event?.subscribe("Page.beforeNewOneFadeIn", setVanta);
  });
}

document.addEventListener("DOMContentLoaded", function () {
  const previewButtons = document.querySelectorAll(".btn-preview");
  const modal = document.getElementById("previewModal");
  const closeBtn = document.getElementById("closePreview");
  const pdfFrame = document.getElementById("pdfPreviewFrame");
  const downloadLink = document.getElementById("downloadLink");

  previewButtons.forEach((btn) => {
    btn?.addEventListener("click", () => {
      const pdfUrl = btn.getAttribute("data-pdf");
      if (pdfUrl) {
        pdfFrame.src = pdfUrl;
        downloadLink.href = pdfUrl;
        modal.style.display = "flex";
        document.body.style.overflow = "hidden"; // prevent background scroll
      }
    });
  });

  closeBtn?.addEventListener("click", () => {
    modal.style.display = "none";
    pdfFrame.src = "";
    document.body.style.overflow = ""; // restore scroll
  });

  modal?.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
      pdfFrame.src = "";
      document.body.style.overflow = "";
    }
  });
});




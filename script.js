function initMap() {
  const mapElement = document.querySelector('.map');
  if (!mapElement) return;

  const location = { lat: 47.52348935117323, lng: 5.659232574189156 };

  const map = new google.maps.Map(mapElement, {
    center: location,
    zoom: 17,
    disableDefaultUI: true,
  });
}

// --- SCRIPT PRINCIPAL ---
document.addEventListener("DOMContentLoaded", () => {
  // Nav toggle
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navToggle.classList.toggle('active');
    nav.classList.toggle('open');
  });
}
  // --- Fermeture auto du menu hamburger ---
const navLinks = document.querySelectorAll('.nav a');

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (nav.classList.contains('open')) {
      nav.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
});



  // Expandable cards
  document.querySelectorAll(".expandable-card").forEach(card => {
    card.querySelector(".expandable-title").addEventListener("click", () => {
      card.classList.toggle("expanded");
    });
  });

  // Popups
  document.querySelectorAll("[data-popup-target]").forEach(btn => {
    const targetId = btn.getAttribute("data-popup-target");
    const popup = document.getElementById(targetId);
    if (!popup) return;

    btn.addEventListener("click", e => {
      e.preventDefault();
      popup.style.display = "flex";
    });

    const closeBtn = popup.querySelector(".popup-close");
    closeBtn?.addEventListener("click", () => popup.style.display = "none");

    popup.addEventListener("click", e => {
      if (e.target === popup) popup.style.display = "none";
    });
  });

  // Gallery
function setupGalleryScroll(gallerySelector, btnLeftSelector, btnRightSelector, imagesPerScrollDesktop = 2, mode = "fixed") {
  const gallery = document.querySelector(gallerySelector);
  const btnLeft = document.querySelector(btnLeftSelector);
  const btnRight = document.querySelector(btnRightSelector);
  if (!gallery || !btnLeft || !btnRight) return;

  const gap = parseInt(getComputedStyle(gallery).gap) || 20;

  const getScrollAmount = () => {
    if (mode === "dynamic") {
      return gallery.clientWidth; // scroll par largeur visible
    } else {
      const items = gallery.querySelectorAll('img, .avis-card');
      if (!items.length) return 0;
      if (window.innerWidth <= 768) return items[0].offsetWidth + gap;
      let width = 0;
      for (let i = 0; i < imagesPerScrollDesktop; i++) {
        if (items[i]) width += items[i].offsetWidth + gap;
      }
      return width;
    }
  };

  btnRight.addEventListener('click', () => {
    gallery.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
  });

  btnLeft.addEventListener('click', () => {
    gallery.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
  });
}

// Images → scroll fixe
setupGalleryScroll('.gallery-images', '.scroll-left-images', '.scroll-right-images', 2, "fixed");

// Avis → scroll dynamique
setupGalleryScroll('.gallery-avis', '.scroll-left-avis', '.scroll-right-avis', 1, "dynamic");
});
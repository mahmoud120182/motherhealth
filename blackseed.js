/* ============================================
   BLACKSEED - MOBILE-OPTIMIZED SCRIPTS
   ============================================ */

document.addEventListener("DOMContentLoaded", function () {
  // ========== MOBILE MENU ==========
  var menuBtn = document.getElementById("menuBtn");
  var mobileMenu = document.getElementById("mobileMenu");
  var mobileNavLinks = document.querySelectorAll(".mobile-nav-link");
  var menuOpen = false;

  function toggleMenu() {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle("hidden", !menuOpen);
    var icon = menuBtn.querySelector("iconify-icon");
    icon.setAttribute("icon", menuOpen ? "lucide:x" : "lucide:menu");

    // Prevent body scroll when menu is open
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }

  menuBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    toggleMenu();
  });

  for (var i = 0; i < mobileNavLinks.length; i++) {
    mobileNavLinks[i].addEventListener("click", function () {
      if (menuOpen) toggleMenu();
    });
  }

  document.addEventListener("click", function (e) {
    if (
      menuOpen &&
      !mobileMenu.contains(e.target) &&
      !menuBtn.contains(e.target)
    ) {
      toggleMenu();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menuOpen) {
      toggleMenu();
      menuBtn.focus();
    }
  });

  // ========== NAVBAR SCROLL ==========
  var navbar = document.getElementById("navbar");

  function handleNavbarScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  // ========== ACTIVE NAV LINK ==========
  var sections = document.querySelectorAll("section[id]");
  var navLinks = document.querySelectorAll(".nav-link");

  function updateActiveLink() {
    var scrollY = window.scrollY + 120;
    for (var i = 0; i < sections.length; i++) {
      var section = sections[i];
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute("id");

      if (scrollY >= top && scrollY < top + height) {
        for (var j = 0; j < navLinks.length; j++) {
          navLinks[j].classList.remove("active");
          if (navLinks[j].getAttribute("href") === "#" + id) {
            navLinks[j].classList.add("active");
          }
        }
      }
    }
  }

  // ========== BACK TO TOP ==========
  var backToTopBtn = document.getElementById("backToTop");

  function handleBackToTop() {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add("visible");
    } else {
      backToTopBtn.classList.remove("visible");
    }
  }

  backToTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ========== SCROLL ANIMATIONS ==========
  var scrollElements = document.querySelectorAll(".scroll-animate");

  // Use simpler threshold on mobile for better performance
  var isMobile = window.innerWidth < 640;

  var scrollObserver = new IntersectionObserver(
    function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add("visible");
        }
      }
    },
    {
      threshold: isMobile ? 0.05 : 0.1,
      rootMargin: "0px 0px -30px 0px",
    },
  );

  for (var i = 0; i < scrollElements.length; i++) {
    scrollObserver.observe(scrollElements[i]);
  }

  // ========== COMBINED SCROLL HANDLER ==========
  var ticking = false;

  function onScroll() {
    if (!ticking) {
      if (window.requestAnimationFrame) {
        window.requestAnimationFrame(function () {
          handleNavbarScroll();
          updateActiveLink();
          handleBackToTop();
          ticking = false;
        });
      }
      ticking = true;
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });

  // Initial run
  handleNavbarScroll();
  updateActiveLink();
  handleBackToTop();

  // ========== SMOOTH SCROLL ==========
  var anchorLinks = document.querySelectorAll('a[href^="#"]');
  for (var i = 0; i < anchorLinks.length; i++) {
    anchorLinks[i].addEventListener("click", function (e) {
      e.preventDefault();
      var targetId = this.getAttribute("href");
      if (targetId === "#") return;

      var target = document.querySelector(targetId);
      if (target) {
        var navHeight = navbar.offsetHeight;
        var offset = target.offsetTop - navHeight - 10;
        window.scrollTo({ top: offset, behavior: "smooth" });
      }
    });
  }

  // ========== LAZY LOAD IMAGES ==========
  var images = document.querySelectorAll("section:not(#hero) img");
  for (var i = 0; i < images.length; i++) {
    if (!images[i].hasAttribute("loading")) {
      images[i].setAttribute("loading", "lazy");
    }
    // Add decoding for better performance
    if (!images[i].hasAttribute("decoding")) {
      images[i].setAttribute("decoding", "async");
    }
  }

  // ========== HANDLE RESIZE (re-configure observer) ==========
  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      isMobile = window.innerWidth < 640;
    }, 250);
  });
});

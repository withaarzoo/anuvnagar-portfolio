/**
 * Anuv Nagar — Personal Portfolio
 * Main Application Script (YouTube Tutorial Edition)
 * Clean, structured, and modular step-by-step logic.
 */

// ==========================================================================
// 0. MAIN INITIALIZER & DOM READY
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  initPortfolio();
});

function initPortfolio() {
  initPreloader();
  initScrollToTop();
  initSmoothScroll();
  initPhotoSlider();
  initScrollAnimations();
  console.log("Portfolio successfully initialized.");
}

// ==========================================================================
// 1. NAVBAR & SMOOTH SCROLL NAVIGATION START
// ==========================================================================
/**
 * Smooth Scroll for Navigation and Anchor Links
 * Enables buttery smooth jumping to sections (#projects, #about, #contact)
 */

// ==========================================================================
// 1. NAVBAR & SMOOTH SCROLL NAVIGATION END
// ==========================================================================

// ==========================================================================
// 2. ABOUT SECTION - PHOTOGRAPHY AUTO-SLIDER START
// ==========================================================================
/**
 * Infinite Auto-sliding Photography Carousel
 * Slides photos seamlessly in an infinite forward loop and syncs dot indicators.
 */

// ==========================================================================
// 2. ABOUT SECTION - PHOTOGRAPHY AUTO-SLIDER END
// ==========================================================================

// ==========================================================================
// 3. SCROLL-TRIGGERED REVEAL ANIMATIONS START
// ==========================================================================
/**
 * Scroll-Triggered Reveal Animations
 * Uses high-performance IntersectionObserver to trigger entrance animations on scroll
 */

// ==========================================================================
// 3. SCROLL-TRIGGERED REVEAL ANIMATIONS END
// ==========================================================================

// ==========================================================================
// 4. SCROLL TO TOP & CIRCULAR PROGRESS RING START
// ==========================================================================
/**
 * Scroll To Top with Dynamic Circular Progress
 * Reveals button when scrolling down, updates circular SVG progress ring,
 * and smoothly scrolls back to the top when clicked.
 */

// ==========================================================================
// 4. SCROLL TO TOP & CIRCULAR PROGRESS RING END
// ==========================================================================

// ==========================================================================
// 5. APPLICATION PRELOADER & FONT SYNCHRONIZATION START
// ==========================================================================
/**
 * Application Preloader & Zero-FOUT Font Synchronization
 * Keeps the overlay visible until all critical fonts are ready,
 * then unveils the portfolio and triggers hero entrance animations.
 */
function initPreloader() {
  const preloader = document.getElementById("app-preloader");
  if (!preloader) {
    document.body.classList.add("content-ready");
    return;
  }

  const isFromLoader = window.location.search.includes("loaded=true");
  // If user came via loading.html, assets are cached; reveal with a gentle 250ms crossfade.
  // If directly loaded or refreshed, keep preloader visible for 2600ms so user sees the animation.
  const minDuration = isFromLoader ? 250 : 2600;
  const minTimerPromise = new Promise((resolve) =>
    setTimeout(resolve, minDuration),
  );

  // Ensure Geist Pixel Variable and Inter fonts are compiled in browser memory before showing text
  const fontPromise =
    document.fonts && document.fonts.load
      ? Promise.race([
          Promise.all([
            document.fonts.load('16px "Geist Pixel Variable"'),
            document.fonts.load('16px "Inter"'),
            document.fonts.ready,
          ]),
          new Promise((resolve) => setTimeout(resolve, 3500)), // Safety fallback timeout
        ])
      : Promise.resolve();

  Promise.all([fontPromise, minTimerPromise]).then(() => {
    // Reveal content and trigger hero keyframe entrance animations
    document.body.classList.add("content-ready");
    preloader.classList.add("preloader-fade-out");

    // Clean up query param if loaded=true was passed
    if (isFromLoader && window.history.replaceState) {
      const cleanUrl = window.location.pathname + window.location.hash;
      window.history.replaceState({}, document.title, cleanUrl);
    }

    // Completely remove preloader from layout after transition completes
    setTimeout(() => {
      preloader.style.display = "none";
    }, 700);
  });
}
// ==========================================================================
// 5. APPLICATION PRELOADER & FONT SYNCHRONIZATION END
// ==========================================================================

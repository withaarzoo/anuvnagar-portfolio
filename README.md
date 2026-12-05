# Anuv Nagar — Modern Developer Portfolio Website

This is a modern, minimal, and fully responsive personal portfolio website built using HTML, CSS, and Vanilla JavaScript.

This project is designed with a dark-mode aesthetic, bento-grid layouts, glassmorphism UI, and smooth micro-interactions. It showcases developer projects, work experience, education, personal interests, photography, and contact links in a clean and structured interface.

The website includes features like a dual-stage asset and font preloader (`loading.html` + in-app overlay), floating glassmorphism pill navigation, staggered bento project cards with expandable hover buttons, interactive work experience timeline, infinite auto-sliding photography carousel, floating scroll-to-top button with a live SVG circular progress ring, and scroll-triggered entrance animations.

This project is perfect for beginners and intermediate developers who want to learn how to build a real-world, high-performance developer portfolio using pure HTML, CSS, and JavaScript without any external frameworks.

You can also use this project as your own personal portfolio, client project reference, or learning resource for modern frontend development.

---

## Full Source Code

If you want the complete source code for this project, click here: [click me](https://codewithaarzoo.vercel.app/)

### Want Custom Modification Or New Website?

If you want:

- Changes in this project
- Extra features added
- UI redesign
- Performance optimization
- Or a completely new website built from scratch

Then contact me directly on WhatsApp.

WhatsApp : [chat with me](https://api.whatsapp.com/send/?phone=917908198383)

Serious projects need serious execution.

---

## Images and Assets

This GitHub repository contains the main project structure and starter code files.

The project assets, custom illustrations, and step-by-step code explanation are covered in detail inside the full YouTube tutorial. You can download the required assets and follow the tutorial step by step from here:

YouTube Tutorial: [watch now](https://www.youtube.com/@CodeWithAarzoo)

---

## Live Demo

You can check the live version of this website here: [click me](https://anuvvnagar-portfolio-cwa.netlify.app/)

---

## Project Structure

```bash
portfolio-website/
│
├── index.html
├── loading.html
├── netlify.toml
│
├── css/
│   └── style.css
│
├── js/
│   └── main.js
│
└── assets/
    └── images/
        ├── profile.png
        ├── project-1.png
        ├── project-2.png
        ├── project-3.png
        ├── project-4.png
        ├── project-5.png
        ├── about-photography.jpg
        ├── about-photo-2.jpg
        ├── about-photo-3.jpg
        ├── about-photo-4.jpg
        ├── game-cod.svg
        ├── game-asphalt.svg
        ├── game-pubg.svg
        ├── game-angrybirds.svg
        └── game-subway.svg
```

---

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- Geist Pixel Variable Font (CDN + WOFF2 Preload)
- Google Fonts (`Inter`, `Caveat`, `Pixelify Sans`, `Silkscreen`)
- Remix Icon (`v4.6.0`)
- Intersection Observer API
- Font Loading API (`document.fonts`)
- SessionStorage API
- SVG Circular Progress Ring
- CSS Custom Properties (Variables)
- CSS Grid & Bento Layouts
- Flexbox
- CSS Keyframe Animations & Transitions
- Glassmorphism UI (`backdrop-filter`)
- Netlify Configuration (`netlify.toml`)
- Responsive Web Design

---

## How To Run The Project

1. Clone the repository

```bash
git clone https://github.com/withaarzoo/anuvnagar-portfolio.git
```

1. Open the project folder

```bash
cd anuvnagar-portfolio
```

1. Run the project using Live Server

You can use the Live Server extension in VS Code to run the project locally.

Because this project uses `loading.html` routing, `sessionStorage`, and the browser Font Loading API for zero-FOUT rendering, running it through Live Server or a local development server ensures smooth transitions between the preloader and main portfolio page.

---

## Key Features

- Fully responsive modern developer portfolio website
- Deep dark-mode theme with crimson/pink ambient glow blobs (`#DD0E45`)
- Dedicated preloader route (`loading.html`) with critical image and font caching
- In-app preloader overlay with custom Uiverse tilting ramp & bouncing sphere loader
- Zero-FOUT (Flash of Unstyled Text) font synchronization
- Floating pill-shaped glassmorphism navbar
- Custom geometric SVG monogram logo
- Full-width hero section with subtle vertical guide grid lines
- Pixel-styled display typography paired with clean sans-serif body text
- Bento-grid "Projects" section ("A few things I've shipped")
- 1 full-width featured project card + 4 staggered 2-column bento cards
- Subtle bottom-right radial accent tint and grid line reveal on card hover
- Expandable glassmorphism project buttons (expands from icon to "Read more" on hover)
- Bento-grid "About Me" section ("A bit about me")
- Personal context card and portrait illustration card
- Education milestone card with glowing dot indicator
- Horizontal work experience timeline (converts to vertical timeline on mobile)
- "When not coding" gaming interests card with handwritten annotation & floating game icons
- Infinite auto-sliding photography carousel with cloned slide for seamless looping
- Interactive carousel dot indicators with pause-on-hover and tab-visibility support
- Symmetrical "Contact" section with reverse bottom ambient glow blob and grid lines
- Glassmorphism social icon buttons (X/Twitter, Instagram, LinkedIn, YouTube) and "Email me" CTA pill
- Floating Scroll-to-Top button with dynamic SVG circular scroll progress ring
- Scroll-triggered reveal animations with staggered delays
- Custom WebKit and Firefox dark scrollbar with crimson hover glow
- Accessibility support with `prefers-reduced-motion` media query and ARIA attributes
- Production-ready `netlify.toml` with security headers and immutable asset caching

---

## Website Sections

The portfolio is organized into 5 clean, modular sections:

1. **Floating Navbar** – Brand monogram logo, divider line, section links (`Work`, `About me`, `Contact`), and external `Resume` link.
2. **Hero Section** – Top ambient glow blob, vertical grid lines, pixel-art headline, developer bio, and glassmorphism CTA button.
3. **Projects Section** – Bento grid showcasing shipped products (`LetItConvert`, `DgiSight`, `Cashocket`, `Code With Aarzoo`, `Oxzeen`).
4. **About Me Section** – 3-row bento layout covering background context, portrait, education, work experience timeline, favorite games, and travel photography slider.
5. **Contact Section** – Bottom ambient glow blob, call-to-action heading, social media links, and direct email button.

---

## Main JavaScript Features

The `js/main.js` file is structured into 5 modular steps:

- **`initPreloader()`** – Synchronizes `Geist Pixel Variable` and `Inter` fonts with `sessionStorage` and smoothly fades out the preloader overlay before triggering hero entrance animations.
- **`initSmoothScroll()`** – Enables smooth scrolling to anchor sections (`#projects`, `#about`, `#contact`).
- **`initPhotoSlider()`** – Controls the infinite forward-looping photography carousel, synchronizes pagination dots, pauses on mouse hover, and pauses when the browser tab is inactive (`visibilitychange`).
- **`initScrollAnimations()`** – Uses `IntersectionObserver` to trigger `.reveal-on-scroll` entrance animations and staggered child animations as elements enter the viewport.
- **`initScrollToTop()`** – Uses `requestAnimationFrame` on scroll to toggle the floating button and dynamically calculate the SVG `stroke-dashoffset` for the circular progress ring.

---

## Design Highlights

- Pure dark background (`#000000`) with dark charcoal bento containers (`#141417`)
- Signature crimson-pink ambient radial gradients (`#DD0E45` & `#FF1E5A`)
- Frosted glassmorphism buttons and navigation bar (`backdrop-filter: blur(14px)`)
- Retro-modern pixel typography mixed with clean modern UI cards
- Architectural vertical grid lines in Hero, Preloader, and Contact sections
- Interactive card hover states with subtle border highlights and masked corner grids
- Handwritten annotation note with custom SVG curved arrow in the gaming card

---

## Fonts Used

### Geist Pixel Variable

Used for:

- Main Hero title
- Section headings (`Projects`, `About me`, `Contact`)
- Bento card titles

### Inter

Used for:

- Body text and descriptions
- Navigation links
- Project tags and timeline metadata
- Buttons and status indicators

### Caveat

Used for:

- Handwritten annotation note ("some of my favourite games") in the About section

---

## Icon Library

This project uses **Remix Icon (`v4.6.0`)** via CDN.

Icons are used throughout the website for:

- Resume external link arrows (`ri-arrow-right-up-line`)
- Expandable project card buttons (`ri-arrow-right-line`)
- Social media links (`ri-twitter-x-line`, `ri-instagram-line`, `ri-linkedin-fill`, `ri-youtube-fill`)
- Scroll-to-top floating button (`ri-arrow-up-line`)

---

## Animations Used

The project includes custom CSS and JavaScript animations such as:

- Uiverse tilting glass ramp and bouncing glowing sphere loader
- Ambient radial glow pulse animation
- Navbar slide-down entrance animation
- Hero title, description, and CTA staggered fade-up animations
- Expandable pill button width and text reveal transition
- Bento card bottom-right radial glow and grid mask reveal on hover
- Staggered pop-in entrance for favourite game app icons
- Staggered fade-up for work experience timeline nodes
- Infinite seamless slide transition for the photography carousel
- Real-time SVG circular progress ring stroke animation on scroll
- Respects user accessibility settings via `@media (prefers-reduced-motion: reduce)`

No external animation library (like GSAP or Framer Motion) is required.

---

## Responsive Design

The website is optimized for:

- Desktop screens
- Laptop screens
- Tablets (`<= 900px`)
- Mobile devices (`<= 640px`)

Responsive adaptations include:

- Collapsing 2-column bento grids into clean single-column stacks on mobile
- Converting the horizontal work experience timeline into a vertical left-aligned timeline on smaller screens
- Adjusting typography with fluid `clamp()` scales
- Hiding even vertical grid lines on smaller viewports for a cleaner layout

---

## Author

**CodeWithAarzoo (Md Aarzoo Islam)**

- Website / Source Code: [codewithaarzoo.vercel.app](https://codewithaarzoo.vercel.app/)
- Instagram: [https://www.instagram.com/codewithaarzoo.in/](https://www.instagram.com/codewithaarzoo.in/)
- WhatsApp: [Chat with me](https://api.whatsapp.com/send/?phone=917908198383)

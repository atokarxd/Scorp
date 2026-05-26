# 🦂 Scorp

**Scorp** is a modern, visual experience and UX-focused web application built for the *Web Development Tools* university practice. The platform implements a book database and rating system – best imagined as a "book IMDb". 

The current frontend-only version includes 15 built-in books (mainly in Sci-Fi, Fantasy, and Poetry genres) and dynamic features, providing an excellent foundation for future backend integration.

---

## 📂 File Structure

The project uses an SCSS-based, modular architecture:

```text
📁 Project root
├── index.html            # The HTML skeleton of the entire page
├── script.js             # Central JavaScript logic and DOM manipulation
├── styles.scss           # Main SCSS entry point (merging modules)
├── styles.css            # Compiled CSS used by the browser
├── styles.css.map        # Source map for easy debugging
└── 📁 styles/            # SCSS submodules
    ├── _variables.scss   # Design tokens, mixins, functions
    ├── _base.scss        # Reset, global styles, typography
    ├── _nav.scss         # Navigation bar and menu styles
    ├── _hero.scss        # Hero section and parallax floating books
    ├── _book.scss        # Book cards, covers, modal windows
    ├── _sections.scss    # Grids, feature blocks, section layouts
    ├── _footer.scss      # Footer styles
    └── _extra.scss       # UI animations, marquee, and micro-interactions

```

---

## 🏗️ Page Structure

### 1. Navigation (Navbar)

Dynamic, scroll-responsive header. Contains a theme toggler (light, dark, midnight mode), a navigation menu for discovery, and a quick search module.

### 2. Hero Section

An eye-catching entry point with interactive elements. Alongside the call-to-action (CTA) buttons, there are 4 floating book covers that perform unique asynchronous parallax movements upon scrolling.

### 3. Weekly Shelf Section

Responsive CSS Grid (1-2 columns on mobile, up to 5 columns on desktop) showcasing 10 books. Category filters (All, Sci-Fi, Fantasy, Poetry) above the grid aid navigation.

### 4. Featured Book

The current "book of the month" section. Asymmetrical, two-column layout: on the left is the book cover (which straightens out with an interactive 3D hover effect), and on the right are the metadata, description, quote, and dynamic statistics (with a count-up animation).

### 5. Quote Section

An inspiration block built on a multi-column layout, designed to increase user engagement (and fictional buying desire). It operates with subtle bottom-up floating entrance animations.

### 6. Marquee

Decorative text ribbon (Daily offer, Bestseller list, Award-winning books, etc.) powered by an infinite CSS animation, with proper accessibility (`aria-hidden="true"`).

---

## ⚙️ JavaScript Features & UI/UX Solutions

The project uses native (Vanilla) JavaScript, relying on modern web APIs:

### Custom Web Components & DOM

* **`<folio-badge>` Custom Element:** A custom HTML element with a Shadow DOM. It observes the `label` and `variant` attributes (`observedAttributes`) and automatically re-renders one of the four visual styles (default, accent, muted, outline).

### Animations and Interactions

* **Parallax Collage:** The floating covers in the Hero section are driven by `requestAnimationFrame` with unique scroll speeds (`translateY`, `rotate`), offloading the main thread.
* **3D Tilt Cards:** Subtle `perspective`, `rotateX/Y`, and `scale` transformations run on the book cards triggered by mouse movement.
* **Magnetic Buttons:** The `.btn-primary` elements follow the mouse position, creating a slight magnetic attraction effect.
* **Cursor Glow:** On desktop devices, a faint, dynamically rendered light spot follows the mouse pointer.
* **Count-Up Statistics:** The numerical data of featured books spin up from 0 to their final value as soon as the section becomes visible.

### Search, Filtering, and Navigation

* **Real-time Search:** After typing a minimum of 2 characters, the system filters based on title, author, and category. Results appear on a floating panel with miniature covers and keywords highlighted with an `<em>` tag. The search can also be focused using the `Cmd/Ctrl + K` shortcut.
* **Advanced Theme Switcher:** A three-state system (light -> dark -> midnight). It respects system preferences (`prefers-color-scheme`), stores the state in `localStorage`, while icons and ARIA labels update dynamically.
* **Scroll Observers:** The `IntersectionObserver` API handles the `Scroll Reveal` (entrance animations after 10% visibility) and `Scroll Spy` (highlighting the active menu item on scroll) features.
* **Smart Navbar & Progress Bar:** When scrolling down, the header disappears; when scrolling up, it returns immediately. A thin bar at the top of the page indicates the visual scroll progress.
* **Mobile Search:** A responsive state where tapping the search icon hides the navigation, making room for the focused search field.

---

## 📚 Book Data Model

Book data is stored in a global `BOOKS` array (in a JSON-like structure):

| Field | Type | Description |
| --- | --- | --- |
| `id` | String | Unique identifier (e.g., `b1` – `b15`) |
| `title` | String | Title of the book |
| `author` | String | Author's name |
| `category` | String | Genre classification |
| `year` | Number | Release year |
| `pages` | Number | Number of pages |
| `rating` | Number | User rating |
| `color` | String | Dominant background color of the cover (hex/rgb) |
| `accent` | String | Accent/text color of the cover (hex/rgb) |
| `blurb` | String | Short description / blurb |

---

## 🔗 Resources & Documentation

During the development of the project, I relied on the following modern web standards and techniques:

1. [Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)
2. [Parallax Depth Cards (Inspiration)](https://codepen.io/andymerskin/pen/XNMWvQ)
3. [Element.animate() method](https://developer.mozilla.org/en-US/docs/Web/API/Element/animate)
4. [window.requestAnimationFrame()](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame)
5. [Making a CSS Only Infinite Text Marquee](https://www.youtube.com/watch?v=uw5jVO1eNF8)
6. [CSS color-mix() function](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/color-mix)
7. [Quote source: Seneca](https://www.citatum.hu/szerzo/lucius_annaeus_seneca/7?r=6)

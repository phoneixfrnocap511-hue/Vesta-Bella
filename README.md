# Vesta Bella Restaurant Website

Welcome to the refactored, professional version of **Vesta Bella** (previously referenced as Bella Vista), a premium Italian restaurant website. This project has been redesigned to achieve production-quality code, clean semantic HTML5 structures, and robust client-side interactivity, while preserving the restaurant's authentic brand colors (burgundy `#8B0000` and cream `#fff8f0`) and layout.

---

## 📂 Folder Structure

The project directory is structured as follows:

```text
vestaBella/
├── index.html          # Home page with hero slider, canvas, and audio elements
├── about.html          # Company history, chef details, promo video, and FAQ accordion
├── menu.html           # Interactive dynamic menu & jQuery UI course order planner
├── gallery.html        # CSS Grid photo gallery & jQuery Lightbox overlay
├── reservation.html    # Tabbed booking and registration forms with digital signature canvas
├── contact.html        # Contact form, store hours, and Google Maps integration
├── login.html          # Interactive customer login panel with real-time validations
├── dashboard.html      # Customer portal for loyalty tracking, reservation cancels, and reward redeems
│
├── css/
│   ├── style.css       # Core stylesheets & CSS variable configuration
│   └── responsive.css  # Responsive media queries for desktop, tablet, and mobile
│
├── js/
│   ├── script.js       # Main website scripts, burger menu, and floating particles canvas
│   ├── validation.js   # Client-side form validations and digital signature canvas draw
│   ├── slider.js       # jQuery-based automatic fade hero image slider
│   └── ajax.js         # Fetch API JSON menu rendering and interaction triggers
│
├── data/
│   └── menu.json       # JSON database containing menu dishes, prices, and categories
│
├── assets/             # Brand logos, valet details, and core media files
└── images/             # Restaurant photos, specials, and gallery content
```

---

## 🛠️ Features & Technical Highlights

### 1. HTML5 Semantics & Accessibility
We implemented 16 essential semantic tags for structured layouts and SEO optimization:
*   `<header>` / `<nav>` / `<main>` / `<section>` / `<footer>` / `<article>` / `<aside>` for clean logical divisions.
*   `<figure>` & `<figcaption>` to pair dishes with their descriptive text.
*   `<details>` & `<summary>` for a native, interactive accordion FAQ section on the About page.
*   `<time>` for operational timings and events formatting.
*   `<audio>` for ambient backing music controls in the footer.
*   `<video>` for kitchen promo videos.
*   `<canvas>` for interactive digital signatures and decorative floating particles.
*   `<mark>` for highlighted promotional discounts (`15% OFF`).

### 2. Styling (CSS3)
*   **CSS Variables**: Color palette (`--primary-color`, `--accent-color`, `--bg-color`) and typography are centrally declared inside `:root`.
*   **Layout Systems**: Replaced rigid alignments with flexible CSS Grid and Flexbox layouts.
*   **Transitions**: Fluid transition timing on hover triggers for links, buttons, and cards.

### 3. Responsive Web Design
*   Optimized for three viewports: **Desktop**, **Tablet**, and **Mobile**.
*   Implements an animated mobile navigation drawer menu triggered via a hamburger button.
*   Ensures 0px horizontal scrolling and eliminates content overlaps.

### 4. Interactive Forms & JavaScript Validations (`validation.js`)
*   **Reservation Form**: Collects Name, Email, Phone, Booking Date, Time, Guests, and Occasion.
*   **Registration Form**: Collects Full Name, Username, Email, Password, Confirm Password, Gender, Date of Birth, Phone Number, Country, and Terms Acceptance.
*   **Validations**:
    *   Mandatory input checks.
    *   Email format verification using Regular Expressions.
    *   10-digit mobile number format validation.
    *   Username minimum character checks (minimum 5 characters).
    *   Strong password complexity constraints (must contain uppercase, lowercase, numbers, and symbols).
    *   Password matching confirmation.
    *   Interactive validation error message displays beside input fields.

### 5. jQuery & jQuery UI Widgets
*   **Hero Image Slider**: Automates sliding fades on the home page with manually overriding Next/Prev arrows.
*   **Lightbox Gallery Modal**: Click any photo in `gallery.html` to trigger an immersive, overlay-styled image viewer.
*   **Datepicker**: Integrates a custom-themed jQuery UI date picker on the Reservation Date field with past-dates restricted (`minDate: 0`).
*   **Sortable Lists**:
    *   Allows ranking Seating Preferences (Window View, Quiet Corner, Patio, etc.) on `reservation.html` by dragging list items.
    *   Allows curating Course Order sequences on `menu.html`.

### 6. Dynamic JSON Loading (AJAX / Fetch API)
*   Menu items, category badges, and pricing are stored cleanly in `data/menu.json`.
*   Renders menu cards dynamically in the DOM via the standard Fetch API inside `js/ajax.js`.
*   Supports interactive category filters (Mains, Pizzas, Desserts, Combos).

---

## 🚀 Running the Project

1.  Clone/Download the repository folder.
2.  Open the directory in your preferred web browser or code editor.
3.  Because `menu.html` fetches data from a local JSON file (`data/menu.json`), running it directly through `file://` protocols might trigger browser CORS policy blocks.
    *   *Solution*: Run the project using a simple local development server.
    *   *If using VS Code*: Click "Go Live" via the **Live Server** extension.
    *   *If using Python*: Run `python3 -m http.server 8000` in the terminal and open `http://localhost:8000`.

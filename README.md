# Week 1 Web Development Internship

A cohesive collection of three frontend web development assignments built with **pure semantic HTML5, modern CSS3, and Vanilla JavaScript** — with zero external CSS or JavaScript UI frameworks.

---

## Internship Assignment Overview

This repository organizes all Week 1 Web Development Internship deliverables into one unified project hub (`index.html`), paired with individual project folders, verified responsive screenshots across desktop, tablet, and mobile viewports, and deployment-ready static assets.

### Objective

- Demonstrate mastery of core **semantic HTML5** structure, accessibility landmarks, and native form validation.
- Engineer **mobile-first responsive layouts** using CSS Flexbox, CSS Grid (`repeat()`), custom properties, and smooth keyframe animations without external frameworks.
- Build interactive client-side experiences using **pure Vanilla JavaScript** (dark/light theme persistence, category filtering, accessible mobile drawers, and DOM validation feedback).

---

## Technologies Used

- **Markup:** Semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `footer`)
- **Styling:** CSS3 (Custom Properties, Flexbox, CSS Grid, Media Queries, `@keyframes`, `prefers-reduced-motion`, Print CSS)
- **Scripting:** Vanilla JavaScript (ES6+, `localStorage`, `IntersectionObserver`, Constraint Validation API)
- **Tooling & QA:** Git, Headless Google Chrome & Chrome DevTools Protocol (automated responsive & functional audit)

---

## Projects Included

### 1. Personal Portfolio Website (`portfolio-website/`)

A five-page developer portfolio for **Mushirabanu Abdulsad Kanuga** (*Aspiring Frontend Developer | Full-Stack Developer*, Valsad, India).

- **Pages:** Home (`index.html`), About (`about.html`), Projects (`projects.html`), Resume (`resume.html`), and Contact (`contact.html`)
- **Profile & Academics:** M.S. in Computer Science (CA) — Semester 1 (2026) and BCA Graduate (2023–2026, **8.20/10 CGPA**) at Dolat-Usha Institute of Applied Sciences & Dhiru-Sarla Institute, Valsad
- **Training & Achievements:** 136-hour IT Skills Development training at RUDRASOFT ITEK (`PASS`, `VERY GOOD`) plus 6 academic, competition, hackathon, and DevOps workshop achievements
- **Projects Showcased:**
  1. **MediGuide AI – AI-Powered Medical Report Explainer & Health Assistant** (`React.js`, `Node.js`, `Express.js`, `MongoDB`, `Google Gemini API`) — [Repository](https://github.com/mushirakanuga/MediGuide-AI)
  2. **Employee Leave Management System** (`Python`, `MongoDB Atlas`) — [Repository](https://github.com/abrarbalia/Elms)
  3. **Cruise Booking – Cruise Management & Booking Website** — [Repository](https://github.com/mushirakanuga/Cruise-booking)
  4. **Electricity Bill Payment System** (`MERN Stack`, `PHP`, `MySQL`)
- **Features:** Persistent Dark/Light theme toggle, project category filtering, ATS resume view with Print/Save PDF and dedicated CV PDF drop path (`portfolio-website/assets/cv/Mushira-Kanuga-CV.pdf`), mobile drawer navigation, scroll-reveal animations, and HTML5-validated contact form.

### 2. Responsive Business Landing Page (`business-landing-page/`)

A distinct digital agency landing page for **NEXORA DIGITAL** (*"A modern digital agency helping businesses build beautiful websites and digital experiences"*).

- **Sections:** Sticky navbar with mobile drawer, Hero with studio visual & metrics, 6 Services (*Website Development, UI/UX Design, Responsive Web Design, E-commerce Development, SEO Optimization, Website Maintenance*), About Studio, Why Choose Us, Client Testimonials, Contact Section with validated inquiry form (*Full Name, Email, Phone, Message*), and Footer.

### 3. CSS Challenge Suite (`css-challenge/`)

Three dedicated CSS3 engineering exercises:

- **Flexbox Challenge (`flexbox.html`):** Three feature cards in one horizontal row on desktop (`display: flex`, `justify-content`, `align-items`, `gap`, `flex: 1 1 0%`) and stacked vertically on mobile, plus interactive `align-items` controls.
- **CSS Grid Challenge (`grid.html`):** Eight-tile analytics dashboard built with `display: grid`, `repeat()`, `minmax(0, 1fr)`, column spans, and `3 → 2 → 1` responsive rearrangement.
- **Animation Challenge (`animations.html`):** Interactive demonstrations of animated button hover sheen, `@keyframes` loading spinner with pause/resume control, fade-in entrance with replay control, card lift hover effect, and animated navigation underline.

---

## Folder Structure

```text
week1-web-development-internship/
│
├── index.html                          # Root project hub linking all three tasks
├── README.md                           # Main repository documentation
├── .gitignore                          # Git ignore rules
│
├── portfolio-website/
│   ├── index.html
│   ├── about.html
│   ├── projects.html
│   ├── contact.html
│   ├── resume.html
│   ├── README.md
│   ├── css/style.css
│   ├── js/script.js
│   └── assets/
│       ├── cv/PLACE_YOUR_CV_HERE.txt   # Place Mushira-Kanuga-CV.pdf here
│       ├── icons/
│       └── images/
│
├── business-landing-page/
│   ├── index.html
│   ├── README.md
│   ├── css/style.css
│   ├── js/script.js
│   └── assets/images/
│
├── css-challenge/
│   ├── index.html
│   ├── flexbox.html
│   ├── grid.html
│   ├── animations.html
│   ├── README.md
│   ├── css/style.css
│   └── js/script.js
│
└── screenshots/
    ├── portfolio-home-desktop.png
    ├── portfolio-home-mobile.png
    ├── portfolio-projects.png
    ├── portfolio-contact.png
    ├── landing-desktop.png
    ├── landing-hero-mobile.png
    ├── landing-services.png
    ├── landing-contact-form.png
    ├── flex-desktop.png
    ├── flex-mobile.png
    ├── grid-layout.png
    └── animation-demo.png
```

---

## Setup & How to Run

### Run Locally

1. Clone or open the `week1-web-development-internship` folder.
2. Start any static HTTP server from the repository root (for example using Python or Node.js):

   ```bash
   # Using Python 3
   python -m http.server 5500

   # Or using Node.js (npx)
   npx serve . -l 5500
   ```

3. Open **`http://localhost:5500`** in your browser to access the Week 1 Project Hub, then navigate to:
   - Portfolio Website: `http://localhost:5500/portfolio-website/index.html`
   - Business Landing Page: `http://localhost:5500/business-landing-page/index.html`
   - CSS Challenge Suite: `http://localhost:5500/css-challenge/index.html`

> **Adding Your CV PDF:** Place your official CV file at `portfolio-website/assets/cv/Mushira-Kanuga-CV.pdf` so the **Download CV** buttons download your exact PDF directly.

---

## Screenshots

### Portfolio Website
| Desktop Home (`1440×900`) | Mobile Home (`390×844`) |
| :---: | :---: |
| ![Portfolio Home Desktop](screenshots/portfolio-home-desktop.png) | ![Portfolio Home Mobile](screenshots/portfolio-home-mobile.png) |

| Projects Filtering | Contact Page |
| :---: | :---: |
| ![Portfolio Projects](screenshots/portfolio-projects.png) | ![Portfolio Contact](screenshots/portfolio-contact.png) |

### Business Landing Page (NEXORA DIGITAL)
| Desktop Hero (`1440×900`) | Mobile Hero (`390×844`) |
| :---: | :---: |
| ![Landing Desktop](screenshots/landing-desktop.png) | ![Landing Hero Mobile](screenshots/landing-hero-mobile.png) |

| Services Grid | Contact Inquiry Form |
| :---: | :---: |
| ![Landing Services](screenshots/landing-services.png) | ![Landing Contact Form](screenshots/landing-contact-form.png) |

### CSS Challenge Suite
| Flexbox Desktop (`1440×900`) | Flexbox Mobile (`390×844`) |
| :---: | :---: |
| ![Flexbox Desktop](screenshots/flex-desktop.png) | ![Flexbox Mobile](screenshots/flex-mobile.png) |

| CSS Grid Dashboard | CSS Animations Showcase |
| :---: | :---: |
| ![Grid Layout](screenshots/grid-layout.png) | ![Animation Demo](screenshots/animation-demo.png) |

---

## Repository & Deployment Links

- **GitHub Repository URL:** `https://github.com/mushirakanuga/week1-web-development-internship` *(Push local `main` branch)*
- **Live Hub URL (GitHub Pages):** `https://mushirakanuga.github.io/week1-web-development-internship/`
- **Live Portfolio URL:** `https://mushirakanuga.github.io/week1-web-development-internship/portfolio-website/`
- **Live Landing Page URL:** `https://mushirakanuga.github.io/week1-web-development-internship/business-landing-page/`
- **Live CSS Challenge URL:** `https://mushirakanuga.github.io/week1-web-development-internship/css-challenge/`

---

## Author

**Mushirabanu Abdulsad Kanuga**  
Aspiring Frontend Developer | Full-Stack Developer  
Location: Valsad, India  
Email: [kanugamushirak@gmail.com](mailto:kanugamushirak@gmail.com) · Phone: +91 90167 04554  
GitHub: [https://github.com/mushirakanuga](https://github.com/mushirakanuga) · LinkedIn: [https://www.linkedin.com/in/mushira-kanuga/](https://www.linkedin.com/in/mushira-kanuga/)

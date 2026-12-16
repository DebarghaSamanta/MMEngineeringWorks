# MM Engineering Works - B2B Fastener Manufacturing Website

A modern, responsive, high-performance web platform built with **React**, **Vite**, and **Tailwind CSS**, intelligently separated from the provided industrial HTML codebases into modular components and pages.

---

## 📁 Project Structure

```
frontend/
├── index.html                  # HTML entry point with Google Fonts (Manrope, Inter, Material Symbols)
├── package.json                # Project dependencies and npm scripts
├── vite.config.js              # Vite build configuration
├── tailwind.config.js          # Tailored design system tokens (colors, typography, spacing)
├── postcss.config.js           # PostCSS Tailwind & Autoprefixer plugins
└── src/
    ├── main.jsx                # Application entry point
    ├── App.jsx                 # Routing (react-router-dom), global RFQ modal & scroll management
    ├── index.css               # Global base styles & Tailwind layers
    ├── components/
    │   ├── Header.jsx          # Fixed responsive navigation, brand logo, plant hours & quote trigger
    │   ├── Footer.jsx          # Comprehensive 4-column industrial footer & navigation links
    │   └── RFQModal.jsx        # Instant quotation popup modal accessible from anywhere on the site
    └── pages/
        ├── HomePage.jsx        # Hero with metallurgical blueprint, trust metrics, 5 alloys, sectors & preview
        ├── ProductsPage.jsx    # Interactive product filtering (screws/rivets/materials), specs tables & RFQ form
        ├── ContactPage.jsx     # Quotation Form MM-104, WhatsApp drawing desk, interactive logistics map
        ├── TestimonialsPage.jsx# Client sectors, verified sourcing reviews, 3 long-term partnership pillars
        ├── AboutPage.jsx       # 35-year legacy, evolutionary milestones (1990–2025), cold-forging values
        └── GalleryPage.jsx     # Production floor & QA visual gallery with lightbox inspection modal
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

---

## 🎨 Features & Highlights

- **Intelligent Component Separation**: Common headers, footers, modal overlays, and shared layout primitives separated into reusable components.
- **Dynamic Product Filtering**: Category tabs (`All`, `Screws`, `Rivets`) and material pills (`All`, `SS`, `MS`, `Al`, `Cu`, `Brass`) with real-time DOM filtering.
- **RFQ Pre-fill Flow**: Clicking *"Enquire About This Product"* on any item smoothly scrolls down and pre-selects the product title, category, and material alloy into the formal RFQ form.
- **Interactive Global RFQ Modal**: Every *"Request a Quote"* button in the header, footer, or hero sections can summon the instant RFQ modal.
- **Exact Industrial Design System**: Fully configured Tailwind theme preserving the custom dark green/copper color palette (`#00251d`, `#885121`, `#f7faf7`), typography (`Manrope` + `Inter`), and spacing scale.


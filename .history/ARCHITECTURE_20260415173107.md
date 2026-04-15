# 🔧 APPLICATION ARCHITECTURE GUIDE

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    USER BROWSER                             │
│              (http://localhost:5175/)                       │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                   REACT APPLICATION                         │
│                    (App.tsx)                                │
│  ┌─────────────────────────────────────────────────────┐   │
│  │        React Router BrowserRouter                   │   │
│  │  ┌─────────────────────────────────────────────┐   │   │
│  │  │           Routes (5 Pages)                  │   │   │
│  │  │  ✓ Home  /                                  │   │   │
│  │  │  ✓ About /about                             │   │   │
│  │  │  ✓ Services /services                       │   │   │
│  │  │  ✓ Contact /contact                         │   │   │
│  │  │  ✓ Quote /quote                             │   │   │
│  │  └─────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─ Navbar (Always Visible) ──────────────────────────┐   │
│  │ Logo │ About │ Services │ Contact │ Quote         │   │
│  └────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─ Page Content (Changes Based on Route) ──────────┐    │
│  │ HeroSection                                       │    │
│  │ Services/Features/Projects/Benefits/Testimonials │    │
│  │ FAQ/Contact_Form/Quote_Form                      │    │
│  └────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─ Footer (Always Visible) ──────────────────────────┐   │
│  │ Company Info │ Links │ Contact │ Social           │   │
│  └────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                    DATA LAYER                               │
│            mockData.ts (Single Source of Truth)             │
│                                                             │
│  ✓ navLinks        │ ✓ servicesData  │ ✓ faqData          │
│  ✓ heroData        │ ✓ featuresData  │ ✓ contactInfoData  │
│  ✓ projectsData    │ ✓ benefitsData  │ ✓ companyInfo      │
│  ✓ testimonialsData                                        │
└─────────────────────────────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                    STYLING LAYER                            │
│                  global.css                                 │
│                                                             │
│  • Navigation Styles      • Service Card Styles             │
│  • Hero Section Styles    • Feature Styles                  │
│  • Footer Styles          • Form Styles                     │
│  • Responsive Media Queries (768px, 480px)                 │
│  • Animations & Transitions                                │
│  • Color Variables & Typography                            │
└─────────────────────────────────────────────────────────────┘
```

---

## Component Hierarchy

```
App
├── Navbar
│   ├── Logo (Text: "🏢 RAM Building")
│   └── NavLinks
│       ├── About Link
│       ├── Services Link
│       ├── Contact Link
│       └── Quote Link
├── Routes
│   ├── Route: Home (/)
│   │   ├── HeroSection
│   │   ├── Services (3 cards)
│   │   ├── Features (3 items)
│   │   ├── Projects (3 items)
│   │   ├── Benefits (3 cards)
│   │   └── Testimonials (2 items)
│   ├── Route: About (/about)
│   │   ├── HeroSection
│   │   ├── Company Story Section
│   │   ├── Statistics Grid
│   │   ├── Features (3 items)
│   │   └── Mission & Vision
│   ├── Route: Services (/services)
│   │   ├── HeroSection
│   │   ├── Services Grid (3 cards)
│   │   ├── Additional Services (4 cards)
│   │   └── Projects Grid (all 4 projects)
│   ├── Route: Contact (/contact)
│   │   ├── HeroSection
│   │   ├── Contact Form
│   │   ├── Contact Info (phone, email, address, hours)
│   │   └── Office Locations (2 locations)
│   └── Route: Quote (/quote)
│       ├── HeroSection
│       ├── Quote Request Form
│       │   ├── Name field
│       │   ├── Email field
│       │   ├── Phone field
│       │   ├── Project Type dropdown
│       │   ├── Budget dropdown
│       │   ├── Timeline dropdown
│       │   └── Description textarea
│       └── Benefits Section
└── Footer
    ├── About Us Section
    ├── Quick Links
    ├── Services Links
    └── Contact Info & Social Links
```

---

## Data Flow Diagram

```
┌──────────────────────────────┐
│    mockData.ts               │
│  (Central Data Store)        │
│                              │
│ • navLinks                   │
│ • heroData                   │
│ • servicesData               │
│ • featuresData               │
│ • projectsData               │
│ • benefitsData               │
│ • testimonialsData           │
│ • faqData                    │
│ • contactInfoData            │
│ • companyInfo                │
└──────────────────────────────┘
            │
        ┌───┴───┬──────────┬────────┬──────────┐
        │       │          │        │          │
        ▼       ▼          ▼        ▼          ▼
    Home.tsx About.tsx Services.tsx Contact.tsx Quote.tsx
        │       │          │        │          │
        └───────────────────────────┬──────────┘
                                   │
         ┌─────────────────────────┴──────────────────┐
         │                                             │
         ▼                                             ▼
    Components Receive Data            Components Render JSX
    (as props)                         (with styling from global.css)
         │                                             │
         └─────────────────────────────┬──────────────┘
                                       │
                                       ▼
                              global.css (Styling)
                              Transforms JSX to
                              Styled HTML/CSS
                                       │
                                       ▼
                                  Browser Renders
                                  Visual Output
```

---

## Page Structure Template

```
Every Page Follows This Pattern:
┌────────────────────────────────────────┐
│         HeroSection Component          │
│  (Full-width banner with image)        │
├────────────────────────────────────────┤
│                                        │
│     Main Content Section(s)            │
│   (Services, Features, FAQ, Forms)     │
│                                        │
│     Footer Component                   │
│  (Always at bottom of page)            │
└────────────────────────────────────────┘
```

---

## State Management Flow

```
┌─────────────────┐
│    User Input   │      (e.g., Fill form, Click button)
│   (Browser)     │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────────┐
│  React Event Handler            │
│  (onClick, onChange, onSubmit)  │
└────────┬────────────────────────┘
         │
         ▼
┌─────────────────────────────────┐
│  Component State Update          │
│  (useState Hook)                 │
└────────┬────────────────────────┘
         │
         ▼
┌─────────────────────────────────┐
│  Component Re-renders            │
│  New JSX with updated state      │
└────────┬────────────────────────┘
         │
         ▼
┌─────────────────────────────────┐
│  CSS Applied from global.css     │
│  Styling is applied to new JSX   │
└────────┬────────────────────────┘
         │
         ▼
┌─────────────────────────────────┐
│  Browser Displays Updated UI     │
│  User sees the change            │
└─────────────────────────────────┘
```

---

## Component Props & Data Flow

```
mockData.ts Exports:
├─ servicesData: Service[]
├─ featuresData: Feature[]
├─ projectsData: Project[]
├─ benefitsData: Benefit[]
├─ testimonialsData: Testimonial[]
├─ faqData: FAQItem[]
└─ navLinks: NavLink[]

         ▼▼▼

Components Import:
├─ Home.tsx
│  ├─ uses heroData
│  ├─ passes to HeroSection
│  ├─ uses servicesData
│  ├─ passes to Services
│  └─ ...continues for all components
├─ About.tsx
│  ├─ uses companyInfo
│  ├─ uses featuresData
│  └─ displays statistics
└─ Contact.tsx
   ├─ uses contactInfoData
   └─ renders contact form
```

---

## Styling Architecture

```
global.css Structure:
├─ Global Styles
│  ├─ * { Box sizing }
│  ├─ body { Font family }
│  └─ a { Links styling }
│
├─ Component-Specific Styles
│  ├─ .navbar & .navbar-*
│  ├─ .hero & .hero-*
│  ├─ .service-card & .services-grid
│  ├─ .feature-item & .features-grid
│  ├─ .project-card & .projects-grid
│  ├─ .testimonial-card & .testimonials-grid
│  ├─ .faq-* (FAQ specific)
│  ├─ .contact-* (Contact specific)
│  ├─ .form-* (Form styling)
│  ├─ .footer & .footer-*
│  └─ Utility classes (.section-title, etc.)
│
├─ Animations
│  ├─ @keyframes fadeInUp
│  ├─ .hero-button:hover
│  ├─ transition properties
│  └─ transform effects
│
└─ Responsive Media Queries
   ├─ @media (max-width: 768px)  [Tablet]
   └─ @media (max-width: 480px)  [Mobile]
```

---

## Routing Configuration

```
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />}>
      └─ Displays: Hero + Services + Features + Projects + Benefits + Testimonials
    
    <Route path="/about" element={<About />}>
      └─ Displays: Hero + Story + Stats + Features + Mission/Vision
    
    <Route path="/services" element={<ServicesPage />}>
      └─ Displays: Hero + Services + Additional Services + Portfolio
    
    <Route path="/contact" element={<Contact />}>
      └─ Displays: Hero + Contact Form + Info + Office Locations
    
    <Route path="/quote" element={<Quote />}>
      └─ Displays: Hero + Quote Form + Benefits Info
  </Routes>
</BrowserRouter>
```

---

## Build & Deployment Pipeline

```
Source Code (React + TypeScript)
    │
    ▼
Vite Build Tool
    │
    ├─ TypeScript Compilation
    ├─ JSX to JavaScript
    ├─ CSS Processing
    ├─ Asset Optimization
    └─ Minification
    │
    ▼
dist/ (Optimized Build)
    ├─ index.html
    ├─ assets/
    │  ├─ main.js (minified)
    │  ├─ style.css (minified)
    │  └─ ...chunks
    └─ (Ready for deployment)
    │
    ▼
Web Server (Hosting Platform)
    ├─ Netlify
    ├─ Vercel
    ├─ GitHub Pages
    └─ Traditional Hosting
    │
    ▼
User Browser (http://yoursite.com/)
    └─ Displays Website
```

---

## Component Dependency Tree

```
App.tsx (Main)
├── BrowserRouter (React Router)
├── <Navbar />
│   ├─ Reads: navLinks from mockData
│   ├─ Shows: Logo + Navigation Links
│   └─ Feature: Active Route Highlighting
│
├── <Routes>
│   ├── "/" ─→ <Home />
│   │   ├── <HeroSection data={heroData[0]} />
│   │   ├── <Services services={servicesData} />
│   │   ├── <Features features={featuresData} />
│   │   ├── <Projects projects={projectsData.slice(0,3)} />
│   │   ├── <Benefits benefits={benefitsData} />
│   │   └── <Testimonials testimonials={testimonialsData} />
│   │
│   ├── "/about" ─→ <About />
│   │   ├── <HeroSection data={...} />
│   │   ├── Story Section (reads companyInfo)
│   │   ├── Stats Grid
│   │   ├── <Features features={featuresData} />
│   │   └── Mission/Vision Section
│   │
│   ├── "/services" ─→ <ServicesPage />
│   │   ├── <HeroSection data={...} />
│   │   ├── <Services services={servicesData} />
│   │   ├── Additional Services Grid
│   │   └── <Projects projects={projectsData} />
│   │
│   ├── "/contact" ─→ <Contact />
│   │   ├── <HeroSection data={...} />
│   │   ├── Contact Form (Form State)
│   │   ├── Contact Info (reads contactInfoData)
│   │   └── Office Locations
│   │
│   └── "/quote" ─→ <Quote />
│       ├── <HeroSection data={...} />
│       ├── Quote Form (Form State)
│       │   ├─ Name Input
│       │   ├─ Email Input
│       │   ├─ Phone Input
│       │   ├─ Project Type Dropdown
│       │   ├─ Budget Dropdown
│       │   ├─ Timeline Dropdown
│       │   └─ Description Textarea
│       └── Benefits Section
│
└── <Footer />
    └─ Reads: navLinks, contactInfoData, companyInfo
       Shows: Company Info + Links + Contact + Social
```

---

## File Modification Impact Map

```
What You Edit              │ What Gets Affected
─────────────────────────────────┼──────────────────────────────────
mockData.ts                │ ALL pages, ALL content
                           │ (Change here to change content)
─────────────────────────────────┼──────────────────────────────────
global.css                 │ Entire website appearance
                           │ (Change here to change styling)
─────────────────────────────────┼──────────────────────────────────
Navbar.tsx                 │ Logo text and navbar styling
                           │ (Change here for branding)
─────────────────────────────────┼──────────────────────────────────
App.tsx                    │ Routing and overall layout
                           │ (Change only if adding pages)
─────────────────────────────────┼──────────────────────────────────
Home.tsx                   │ Only home page layout
                           │ (Usually don't need to edit)
─────────────────────────────────┼──────────────────────────────────
Component files            │ Specific component rendering
    (Services.tsx, etc.)   │ (Usually don't need to edit)
```

---

## Technology Stack Interaction

```
┌─────────────────────────────────────────────────────────────┐
│                    BROWSER                                  │
│  (Chrome, Firefox, Safari, Edge)                            │
│  • DOM Rendering                                            │
│  • Event Handling                                           │
│  • CSS Application                                          │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                  REACT 19                                   │
│  • Virtual DOM                                              │
│  • Component Rendering                                      │
│  • State Management                                         │
│  • Props Passing                                            │
│  • Hooks (useState)                                         │
└──────────────────────┬──────────────────────────────────────┘
                       │
        ┌──────────────┼──────────────┐
        │              │              │
        ▼              ▼              ▼
┌─────────────┐ ┌──────────────┐ ┌──────────────┐
│ TypeScript  │ │ React Router │ │ CSS          │
│ • Type      │ │ • Browser    │ │ • Styling    │
│   Safety    │ │   History    │ │ • Layout     │
│ • Interfaces│ │ • Route      │ │ • Responsive │
│ • Classes   │ │   Matching   │ │ • Animations │
└─────────────┘ └──────────────┘ └──────────────┘
        │              │              │
        └──────────────┼──────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                    VITE                                     │
│  • Module Bundling                                          │
│  • Hot Module Replacement (HMR)                             │
│  • Asset Optimization                                       │
│  • Development Server                                       │
│  • Production Build                                         │
└─────────────────────────────────────────────────────────────┘
```

---

## Real-Time Development Flow

```
1. Edit mockData.ts
   └─ Save file (Ctrl+S)
      └─ Vite detects change (HMR)
         └─ Recompiles only changed file
            └─ Browser auto-refreshes
               └─ You see changes immediately

2. Edit global.css
   └─ Save file (Ctrl+S)
      └─ Vite detects change (HMR)
         └─ Recompiles CSS
            └─ Browser auto-applies new styles
               └─ You see styling changes immediately

3. Edit React component
   └─ Save file (Ctrl+S)
      └─ Vite detects change (HMR)
         └─ Recompiles component
            └─ React updates DOM
               └─ Browser reflects changes
                  └─ State is preserved (if possible)
```

---

**Architecture Guide Complete! Your application is well-organized and scalable.**

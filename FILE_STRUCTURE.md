# 📂 PROJECT FILE STRUCTURE & NAVIGATION GUIDE

## Quick File Lookup

### 🔴 **MOST IMPORTANT FILES TO EDIT**

#### Content Changes
```
src/data/mockData.ts          ← Edit ALL website content here
```
This single file contains:
- All services
- All projects  
- All testimonials
- All FAQ questions
- Company information
- Contact information
- Navigation links

#### Styling Changes
```
src/styles/global.css         ← Edit ALL website styling here
```
This single file contains:
- All colors
- All fonts
- All spacing
- All layouts
- All animations

#### Logo & Branding
```
src/components/Navbar.tsx     ← Logo text and navbar styling
index.html                    ← Page title and favicon
```

---

## 🌳 Complete Project Tree

```
kittu/
│
├── 📄 Documentation Files (READ THESE FIRST!)
│   ├── QUICK_START.md                    ⭐ Start here!
│   ├── CUSTOMIZATION_GUIDE.md            💡 Detailed how-to
│   ├── README_PROJECT.md                 📚 Full docs
│   ├── PROJECT_SUMMARY.md                ✅ Completion summary
│   └── This file                         🗂️  File navigation
│
├── src/
│   ├── 📄 Main App Files
│   │   ├── App.tsx                       🔀 Routes & main layout
│   │   ├── main.tsx                      🔧 React entry point
│   │   └── App.css                       CSS for app
│   │
│   ├── 📁 components/                    🧩 Reusable components
│   │   ├── Navbar.tsx                    📌 Navigation bar
│   │   ├── HeroSection.tsx               🎨 Hero banners
│   │   ├── Services.tsx                  💼 Services grid
│   │   ├── Features.tsx                  ✨ Features section
│   │   ├── Projects.tsx                  🏗️  Portfolio
│   │   ├── Benefits.tsx                  🎁 Benefits cards
│   │   ├── Testimonials.tsx              ⭐ Client reviews
│   │   ├── FAQ.tsx                       ❓ FAQ section
│   │   ├── Footer.tsx                    🔗 Footer
│   │   └── index.ts                      📤 Export file
│   │
│   ├── 📁 pages/                         📄 Full page components
│   │   ├── Home.tsx                      🏠 Landing page
│   │   ├── About.tsx                     ℹ️  About page
│   │   ├── Services.tsx                  🛠️  Services page
│   │   ├── Contact.tsx                   📞 Contact page
│   │   ├── Quote.tsx                     💰 Quote page
│   │   └── index.ts                      📤 Export file
│   │
│   ├── 📁 data/                          📊 Content & data
│   │   └── mockData.ts                   ⭐⭐⭐ EDIT CONTENT HERE
│   │
│   ├── 📁 styles/                        🎨 Styling
│   │   └── global.css                    ⭐⭐⭐ EDIT STYLING HERE
│   │
│   ├── index.css                         Base styles
│   └── ...
│
├── public/                               📸 Static assets
│   ├── images/                           (Your images go here)
│   └── favicon.ico                       Website icon
│
├── 📄 Configuration Files
│   ├── index.html                        🏷️  HTML template
│   ├── vite.config.ts                    ⚙️  Build config
│   ├── tsconfig.json                     🔷 TypeScript config
│   ├── package.json                      📦 Dependencies
│   └── .eslintrc.cjs                     ✅ Linting config
│
└── ...other files
```

---

## 🎯 Edit Workflow

### **To Change Website Content:**
1. Open `src/data/mockData.ts`
2. Find the data you want to change
3. Edit the value
4. Save file (Ctrl+S)
5. See changes immediately in browser

**Example**:
```typescript
// Company name
export const companyInfo = {
  name: 'RAM Building Constructions',  ← Change this
};

// Services
export const servicesData = [
  {
    title: 'Residential Construction',  ← Change this
  }
];
```

### **To Change Website Styling:**
1. Open `src/styles/global.css`
2. Find the selector you want to change
3. Edit the property
4. Save file (Ctrl+S)
5. See changes immediately in browser

**Example**:
```css
/* Primary color - change from #0066cc to your color */
.navbar-logo {
  color: #0066cc;  ← Change this
}

/* Button color - change from #ff6b35 to your color */
.hero-button {
  background-color: #ff6b35;  ← Change this
}
```

---

## 📋 File-by-File Guide

### **App.tsx** (Router Setup)
```
What: Main application file with routing
Edit: Only if adding new pages
Contains: Route definitions
```

### **Navbar.tsx** (Navigation)
```
What: Top navigation bar component
Edit: Logo text and styling
Contains: Navigation links from mockData
```

### **Home.tsx** (Landing Page)
```
What: Home page component
Contains: Hero, Services, Features, Projects, Benefits, Testimonials
Edit: Only if restructuring page layout
```

### **About.tsx** (About Page)
```
What: About company page
Contains: Company story, statistics, mission/vision
Uses: companyInfo from mockData
```

### **Services.tsx** (Services Page)
```
What: Services listing page
Contains: Services from mockData
Edit: mockData to change services
```

### **Contact.tsx** (Contact Page)
```
What: Contact form and info page
Contains: Contact form, office locations
Uses: contactInfoData from mockData
```

### **Quote.tsx** (Quote Page)
```
What: Quote request form page
Contains: Quote form with dropdown fields
Edit: Form fields or add new fields
```

### **mockData.ts** ⭐ MOST IMPORTANT
```
What: All website content
Contains: Services, projects, testimonials, FAQ, company info, contact info
Edit: ALL content changes go here
Size: ~350 lines with all data
```

### **global.css** ⭐ ALL STYLING
```
What: All website styling
Contains: Colors, fonts, layouts, animations
Edit: ALL styling changes go here
Size: ~800+ lines of CSS
Sections: Navbar, Hero, Services, Features, Footer, etc.
```

---

## 🔍 Find & Replace Quick Reference

### **Change Company Name Everywhere:**
1. Ctrl+H (Find & Replace)
2. Find: `RAM Building Constructions`
3. Replace with: `Your Company Name`
4. Click "Replace All"

### **Change Primary Color:**
1. In `global.css` only
2. Ctrl+H (Find & Replace)
3. Find: `#0066cc`
4. Replace with: `#yourcolor`
5. Click "Replace All" (in global.css)

### **Change Accent Color:**
1. In `global.css` only
2. Ctrl+H (Find & Replace)
3. Find: `#ff6b35`
4. Replace with: `#yourcolor`
5. Click "Replace All" (in global.css)

---

## 📊 File Size Reference

| File | Size | Lines | Purpose |
|------|------|-------|---------|
| mockData.ts | 15KB | 350+ | All content |
| global.css | 20KB | 800+ | All styling |
| App.tsx | 1KB | 30 | Routes |
| Navbar.tsx | 1.5KB | 40 | Navigation |
| Home.tsx | 2KB | 45 | Home page |
| Other pages | 5-8KB | 100-200 | Other pages |
| Components | 10KB | 300+ | All components |
| **Total src/** | **~65KB** | **~2000** | Full codebase |

---

## 🎨 Component Dependencies

```
App.tsx (Main)
├── Navbar (Always shown)
├── Routes
│   ├── Home
│   │   ├── HeroSection
│   │   ├── Services
│   │   ├── Features
│   │   ├── Projects
│   │   ├── Benefits
│   │   └── Testimonials
│   ├── About
│   │   ├── HeroSection
│   │   └── Features
│   ├── Services
│   │   ├── HeroSection
│   │   ├── Services
│   │   └── Projects
│   ├── Contact
│   │   └── HeroSection
│   └── Quote
│       └── HeroSection
└── Footer (Always shown)
```

---

## 🔄 Data Flow

```
mockData.ts (Central data source)
    ↓
Components receive data via props
    ↓
Components render JSX
    ↓
CSS from global.css styles the output
    ↓
Browser displays the page
```

---

## 📱 Responsive Design Files

Edit breakpoints in `global.css`:

```css
/* Desktop - Default */
.services-grid {
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
}

/* Tablet - 768px and below */
@media (max-width: 768px) {
  .services-grid {
    grid-template-columns: 1fr;
  }
}

/* Mobile - 480px and below */
@media (max-width: 480px) {
  .navbar-logo {
    font-size: 1.2rem;
  }
}
```

---

## 🎯 Common Editing Tasks

| Task | File | Line(s) | How |
|------|------|---------|-----|
| Change company name | mockData.ts | ~8 | Edit string |
| Add service | mockData.ts | ~25-35 | Copy/paste object |
| Change colors | global.css | Multiple | Find & Replace |
| Add project | mockData.ts | ~55-70 | Copy/paste object |
| Update contact | mockData.ts | ~195+ | Edit contactInfoData |
| Change logo | Navbar.tsx | ~16 | Edit text |
| Update FAQ | mockData.ts | ~165+ | Copy/paste object |

---

## 📚 Documentation Map

```
START HERE
    ↓
QUICK_START.md ...................... 5-minute setup
    ↓
CUSTOMIZATION_GUIDE.md .............. Detailed how-to
    ↓
README_PROJECT.md ................... Full documentation
    ↓
PROJECT_SUMMARY.md .................. Project overview
    ↓
This file (FILE_STRUCTURE.md) ....... Navigation guide
    ↓
In-Code Comments & Notes
```

---

## ⌨️ VS Code Tips

### **Useful Shortcuts**
- `Ctrl+P` - Quick file open
- `Ctrl+H` - Find & Replace
- `Ctrl+/` - Comment/uncomment
- `Ctrl+Shift+F` - Search all files
- `Ctrl+Alt+Left/Right` - Navigate between files
- `Ctrl+Shift+P` - Command palette

### **Extensions Recommended**
- Prettier - Code formatter
- ESLint - Code linting
- CSS Peek - CSS preview
- Better Comments - Comment highlights

---

## 🔐 What NOT to Edit

❌ `App.tsx` - Unless adding new routes
❌ `main.tsx` - Entry point (don't touch)
❌ `vite.config.ts` - Build config
❌ `tsconfig.json` - TypeScript config
❌ `package.json` - Unless installing packages
❌ Component structure - Unless you know React

---

## ✅ Safe to Edit

✅ `mockData.ts` - HIGHLY RECOMMENDED
✅ `global.css` - HIGHLY RECOMMENDED  
✅ `Navbar.tsx` - Logo/branding
✅ Component styling props
✅ HTML structure in pages

---

## 🚀 Next Steps

1. **Read**: QUICK_START.md (5 minutes)
2. **Edit**: src/data/mockData.ts (change content)
3. **Edit**: src/styles/global.css (change colors)
4. **Edit**: src/components/Navbar.tsx (change logo)
5. **Test**: npm run dev and view changes
6. **Deploy**: npm run build when ready

---

## 📞 Got a Question?

- **How to change content?** → mockData.ts
- **How to change colors?** → global.css
- **How to add a page?** → Create in pages/, add route
- **How to customize component?** → Edit component file or mockData
- **Something broken?** → Check browser console (F12)

---

**File Structure Guide Complete! Happy Coding! 🎉**

# 🚀 QUICK START GUIDE - RAM Building Constructions

## ⚡ Get Started in 5 Minutes

### 1. Start Development Server
```bash
npm run dev
```
✅ App runs on http://localhost:5175/

### 2. Edit Company Name
**File**: `src/data/mockData.ts` (Lines 5-8)
```typescript
export const companyInfo = {
  name: 'RAM Building Constructions',  // ← Change this
  tagline: 'Excellence in Construction, Excellence in Service',  // ← And this
};
```

### 3. Change Brand Colors
**File**: `src/styles/global.css`
Find and replace:
- `#0066cc` → Your primary color
- `#ff6b35` → Your accent color

### 4. Update Services
**File**: `src/data/mockData.ts` (Search for `servicesData`)
```typescript
{
  id: 1,
  icon: '🏗️',  // Change emoji
  title: 'Your Service Title',
  description: 'Your description',
  features: ['Feature 1', 'Feature 2'],
}
```

### 5. Add Your Contact Info
**File**: `src/data/mockData.ts` (Search for `contactInfoData`)
```typescript
export const contactInfoData = {
  phone: '+1-YOUR-NUMBER',
  email: 'your@email.com',
  address: 'Your Address',
};
```

## 📝 Essential Files to Edit

| File | What to Change |
|------|---|
| `src/data/mockData.ts` | All content, services, projects |
| `src/styles/global.css` | Colors, fonts, spacing |
| `src/components/Navbar.tsx` | Logo and branding |
| `index.html` | Site title and favicon |

## 🎨 Theme Color Quick Reference

```css
Primary Blue:      #0066cc     (Links, buttons, headings)
Accent Orange:     #ff6b35     (CTA buttons)
Dark Text:         #333        (Main text)
Light Text:        #666        (Sub text)
Light Background:  #f0f4f8     (Section bg)
White:             #fff        (Cards, sections)
```

## 📱 Page Routes

| Page | URL | File |
|------|-----|------|
| Home | `/` | `src/pages/Home.tsx` |
| About | `/about` | `src/pages/About.tsx` |
| Services | `/services` | `src/pages/Services.tsx` |
| Contact | `/contact` | `src/pages/Contact.tsx` |
| Quote | `/quote` | `src/pages/Quote.tsx` |

## 🔄 Nav Links Update

**File**: `src/data/mockData.ts` (Search for `navLinks`)
```typescript
export const navLinks = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
  { label: 'Quote Request', href: '/quote' },
];
```

## 🖼️ Replace Images

Find image URLs in `src/data/mockData.ts`:
```typescript
image: 'https://images.unsplash.com/...'
```

Replace with:
1. **Unsplash URL**: Go to unsplash.com, find image, copy URL
2. **Local image**: Upload to `public/` folder, use `/filename.jpg`

## 📋 Data Structure Quick Reference

**Services**: Title, description, icon, features
**Projects**: Title, category, image, description, location
**Testimonials**: Name, title, quote, avatar image
**Benefits**: Icon, title, list of items
**FAQ**: Question and answer pairs

## 🎯 Most Common Changes

### Change Logo Text
`src/components/Navbar.tsx` Line ~18
```typescript
<span>RAM Building</span>  // ← Change this
```

### Change Hero Title
`src/pages/Home.tsx` - Update `heroData[0].title`

### Change Primary Color Theme
`src/styles/global.css` - Find/Replace `#0066cc`

### Change Footer Year
`src/components/Footer.tsx` - Auto-updates (current year)

### Change Contact Email
`src/data/mockData.ts` - Find `contactInfoData`

## ✅ Deployment Checklist

Before going live:
- [ ] Update all company info in `mockData.ts`
- [ ] Change colors to brand colors
- [ ] Replace all placeholder images
- [ ] Update contact information
- [ ] Test forms (or setup backend)
- [ ] Test on mobile devices
- [ ] Update `index.html` title
- [ ] Add favicon
- [ ] Run `npm run build`
- [ ] Deploy `dist/` folder

## 🏗️ Build for Production

```bash
npm run build
```
Creates optimized files in `dist/` folder

Preview build locally:
```bash
npm run preview
```

## 📚 File Organization

```
kittu/
├── src/
│   ├── components/      ← Reusable components
│   ├── pages/          ← Page components (Home, About, etc)
│   ├── data/           ← mockData.ts (ALL CONTENT HERE)
│   ├── styles/         ← global.css (ALL STYLING HERE)
│   ├── App.tsx         ← Routes (DON'T EDIT)
│   └── main.tsx        ← Entry point (DON'T EDIT)
├── public/             ← Static files (images, icons)
├── index.html          ← Main HTML file
└── vite.config.ts      ← Build config (DON'T EDIT)
```

## 🎓 Learning Resources

Want to customize more?
- React Docs: https://react.dev
- TypeScript: https://www.typescriptlang.org
- React Router: https://reactrouter.com
- CSS Guide: https://developer.mozilla.org/en-US/docs/Web/CSS

## 💡 Pro Tips

1. **Search & Replace**: Use VS Code Find & Replace to change company name everywhere
2. **Mobile Testing**: Open DevTools (F12) and toggle device toolbar (Ctrl+Shift+M)
3. **Browser Sync**: Changes auto-reload in browser (HMR)
4. **Console Errors**: Check browser console (F12) for any errors
5. **Form Testing**: Open browser console to see form data logged

## ⚡ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+S` | Save file |
| `Ctrl+H` | Find & Replace |
| `Ctrl+Shift+M` | Toggle mobile view |
| `F12` | Open Dev Tools |
| `Ctrl+Shift+Delete` | Clear cache |

## 🆘 Common Issues & Fixes

**Port 5175 already in use?**
- Vite auto-selects next port (5174, 5176...)
- Or change port: `npm run dev -- --port 3000`

**Styles not updating?**
- Hard refresh: `Ctrl+Shift+R`
- Clear cache: `Ctrl+Shift+Delete`

**Images not showing?**
- Check image URL is valid
- Use local images in `public/` folder
- Clear browser cache

---

## 🎉 You're All Set!

Your RAM Building Constructions website is ready to customize!

**Start Here**:
1. Open `src/data/mockData.ts`
2. Update company name and contact info
3. Replace images with your content
4. Save and see changes live!

**Need Help?** Check `CUSTOMIZATION_GUIDE.md` for detailed instructions.

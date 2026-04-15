# RAM Building Constructions - Setup & Customization Guide

## ✅ What's Been Created

Your React application is now fully functional with the following structure:

### Pages Implemented
1. **Home Page** (`/`) - Landing page with hero, services, features, projects, benefits, testimonials
2. **About Page** (`/about`) - Company information, achievements, mission & vision
3. **Services Page** (`/services`) - Detailed service listings with portfolio
4. **Contact Page** (`/contact`) - Contact form and office information
5. **Quote Page** (`/quote`) - Project quote request form with detailed fields

### Components Created
- **Navbar** - Sticky navigation with active routes
- **HeroSection** - Full-width banner component
- **Services** - Service cards grid
- **Features** - Feature showcase with images
- **Projects** - Portfolio grid
- **Benefits** - Benefits cards
- **Testimonials** - Client testimonial cards
- **FAQ** - Expandable FAQ accordion
- **Footer** - Footer with company info and links

## 🎨 Customization Guide

### 1. Change Company Branding

**File**: `src/data/mockData.ts`

```typescript
// Change company info
export const companyInfo = {
  name: 'Your Company Name',
  tagline: 'Your Tagline',
  description: 'Your description',
  founded: '2020',
  projects: '100+',
  clients: '50+',
  team: '25+',
};

// Change contact info
export const contactInfoData = {
  phone: '+1-XXX-XXX-XXXX',
  email: 'your@email.com',
  address: 'Your Address',
};
```

### 2. Change Colors & Styling

**File**: `src/styles/global.css`

Search and replace these colors:
- `#0066cc` - Primary blue (change to your brand color)
- `#ff6b35` - Accent orange (change as needed)
- `#333` - Dark text (keep or change)
- `#666` - Light text (keep or change)

Example - Change primary color:
```css
/* Find all instances of #0066cc and replace with your color */
/* For example, change to #0052a3 or any hex color */
.navbar-logo {
  color: #0052a3; /* Change from #0066cc */
}
```

### 3. Update Services Data

**File**: `src/data/mockData.ts`

```typescript
export const servicesData = [
  {
    id: 1,
    icon: '🏗️',  // Change emoji
    title: 'Your Service Title',
    description: 'Your service description',
    features: ['Feature 1', 'Feature 2', 'Feature 3'],
  },
  // Add more services
];
```

### 4. Add New Navigation Links

**File**: `src/data/mockData.ts`

```typescript
export const navLinks = [
  { label: 'Your Page', href: '/your-page' },
  // Add new links here
];
```

Then add the page in `src/pages/YourPage.tsx` and update `src/App.tsx`:

```typescript
import { YourPage } from './pages/YourPage';

// In Routes:
<Route path="/your-page" element={<YourPage />} />
```

### 5. Replace Images

Current setup uses Unsplash URLs. To replace:

**Option 1**: Use different Unsplash images
- Go to unsplash.com
- Search for your image
- Copy the URL and replace in `mockData.ts`

**Option 2**: Use local images
- Add images to `public/` folder
- Update paths in `mockData.ts`:
```typescript
image: '/your-image.jpg' // Instead of URL
```

### 6. Update Projects Portfolio

**File**: `src/data/mockData.ts`

```typescript
export const projectsData = [
  {
    id: 1,
    title: 'Project Name',
    category: 'Category',
    image: 'image-url',
    description: 'Description',
    location: 'Location',
  },
  // Add more projects
];
```

### 7. Add Testimonials

**File**: `src/data/mockData.ts`

```typescript
export const testimonialsData = [
  {
    id: 1,
    name: 'Client Name',
    title: 'Client Title/Company',
    quote: 'Their quote about your service',
    image: 'avatar-url',
  },
  // Add more testimonials
];
```

### 8. Update FAQ

**File**: `src/data/mockData.ts`

```typescript
export const faqData = [
  {
    id: 1,
    question: 'Your question?',
    answer: 'Your answer to the question.',
  },
  // Add more FAQs
];
```

## 🚀 Running the Application

### Development Mode
```bash
cd c:\Users\DELL\Desktop\kittu
npm run dev
```
- Opens on `http://localhost:5175/`
- Auto-refreshes on file changes

### Production Build
```bash
npm run build
```
- Creates optimized build in `dist/` folder
- Run `npm run preview` to test production build

## 📱 Responsive Design

The application is responsive with breakpoints:
- **Desktop**: Full width (1200px max-width)
- **Tablet**: 768px and below (single column grid)
- **Mobile**: 480px and below (full width, adjusted font sizes)

To adjust breakpoints, edit `src/styles/global.css`:
```css
@media (max-width: 768px) {
  /* Tablet styles */
}

@media (max-width: 480px) {
  /* Mobile styles */
}
```

## 🔧 Form Handling

Both contact and quote forms are functional with:
- Form validation
- Success message display
- Form reset on submission
- Console logging of data

To integrate with backend:
1. Replace console.log with API call
2. Add error handling
3. Update success/error messages

Example:
```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      body: JSON.stringify(formData),
    });
    // Handle response
  } catch (error) {
    // Handle error
  }
};
```

## 📋 Checklist for Full Customization

- [ ] Update company name and logo in Navbar
- [ ] Change all colors to match brand
- [ ] Update all mock data (services, projects, testimonials)
- [ ] Replace placeholder images
- [ ] Update contact information
- [ ] Add/remove pages as needed
- [ ] Update FAQ with your questions
- [ ] Test on mobile devices
- [ ] Update favicon in `index.html`
- [ ] Add Google Analytics or tracking
- [ ] Set up backend for form submissions
- [ ] Deploy to hosting platform

## 🎯 Next Steps

1. **Backend Integration**: Connect forms to backend API
2. **Content Marketing**: Add blog section
3. **SEO**: Add meta tags and structured data
4. **Analytics**: Integrate Google Analytics
5. **Authentication**: Add user login if needed
6. **E-commerce**: Add online booking/payment
7. **Notification**: Add email notifications for form submissions

## 📞 Support Files

- `README_PROJECT.md` - Detailed project documentation
- `src/data/mockData.ts` - All demo data in one place
- `src/styles/global.css` - All styling

## ⚡ Performance Tips

1. **Optimize Images**: Use WebP format for smaller sizes
2. **Lazy Loading**: Images load as user scrolls
3. **Code Splitting**: Routes are code-split automatically
4. **Minification**: Production build is minified

## 🐛 Troubleshooting

**Port Already in Use**
- Vite will automatically select next available port (5174, 5175...)
- Or specify port: `npm run dev -- --port 3000`

**Styling Not Applied**
- Clear browser cache (Ctrl+Shift+Delete)
- Restart dev server

**Updates Not Showing**
- Hot Module Replacement (HMR) should work automatically
- If not, refresh browser with `Ctrl+Shift+R`

## 📚 Technologies Stack

- React 19 - Latest React version
- TypeScript - Type safety
- Vite - Fast build tool
- React Router v7 - Client-side routing
- CSS3 - Modern styling

---

**Your application is ready to customize! Start by updating the mock data in `src/data/mockData.ts`**

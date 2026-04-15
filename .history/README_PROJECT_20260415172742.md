# RAM Building Constructions - React Application

A modern, responsive React web application for RAM Building Constructions featuring a clean design with multiple pages for showcasing construction services.

## Features

✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
✅ **Multiple Pages** - Home, About, Services, Contact, and Quote Request pages
✅ **Client Routing** - Smooth navigation using React Router
✅ **Mock Data** - Pre-configured data for demonstration
✅ **Modern Styling** - Professional CSS with hover effects and animations
✅ **Contact Forms** - Functional contact and quote request forms
✅ **Interactive Components** - FAQ accordion, service cards, testimonials
✅ **Professional Layout** - Based on modern construction company designs

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Navbar.tsx      # Navigation bar with routing
│   ├── HeroSection.tsx # Large banner sections
│   ├── Services.tsx    # Services grid display
│   ├── Features.tsx    # Features showcase
│   ├── Projects.tsx    # Portfolio projects
│   ├── Benefits.tsx    # Benefits cards
│   ├── Testimonials.tsx# Client testimonials
│   ├── FAQ.tsx         # Expandable FAQ section
│   ├── Footer.tsx      # Footer with links
│   └── index.ts        # Component exports
├── pages/              # Page components
│   ├── Home.tsx        # Home page with hero and content
│   ├── About.tsx       # Company information
│   ├── Services.tsx    # Detailed services page
│   ├── Contact.tsx     # Contact form and info
│   └── Quote.tsx       # Quote request form
├── data/               # Mock data
│   └── mockData.ts     # All demo data
├── styles/             # Global styles
│   └── global.css      # All styling
├── App.tsx             # Main app with routing
├── main.tsx            # React entry point
└── index.css           # Base styles
```

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open browser to `http://localhost:5175/`

### Building for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

## Pages & Routes

- **Home** `/` - Landing page with hero, services, features, and projects
- **About** `/about` - Company information, statistics, mission & vision
- **Services** `/services` - Detailed service offerings and portfolio
- **Contact** `/contact` - Contact form and office information
- **Quote** `/quote` - Project quote request form

## Components

### Navbar
- Sticky navigation with active route highlighting
- Logo and company branding
- Links to all pages

### HeroSection
- Full-width banner with background image
- Title and subtitle
- Call-to-action button

### Services
- Grid layout of service cards
- Icons and descriptions
- Feature lists with checkmarks

### Features
- Three-column layout
- Image and description
- Professional styling

### Projects
- Portfolio grid with images
- Category badges
- Project details

### Benefits
- Icon-based cards
- Feature lists
- Professional layout

### Testimonials
- Client quotes
- Avatar images
- Client information

### FAQ
- Expandable/collapsible questions
- Smooth animations
- Multiple questions

### Footer
- Company information
- Quick links
- Contact details
- Social media links

## Customization

### Update Company Information
Edit `src/data/mockData.ts` to change:
- Company name, logo, contact info
- Services, projects, and benefits
- Testimonials and FAQ

### Update Styling
Modify `src/styles/global.css` to change:
- Colors (brand colors)
- Fonts
- Spacing and layouts
- Responsive breakpoints

### Add New Pages
1. Create a new file in `src/pages/`
2. Import components and mock data
3. Add route to `src/App.tsx`
4. Update nav links in `mockData.ts`

## Technologies Used

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router v7** - Client-side routing
- **CSS3** - Styling with animations
- **Unsplash** - Free placeholder images

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Mobile Responsive

- Tablet breakpoint: 768px
- Mobile breakpoint: 480px
- Fully responsive navigation
- Optimized layouts for all screen sizes

## Form Features

- Contact form validation
- Quote request with project details
- Form submission feedback
- Button states and animations

## Performance

- Lazy image loading
- Optimized CSS with single stylesheet
- Minimal JavaScript bundle
- Fast Vite build times

## Future Enhancements

- Map integration for office locations
- Blog section for updates
- Team member profiles
- Image gallery/lightbox
- Newsletter signup
- Service booking system
- Payment integration

## License

This project is created for educational and demonstration purposes.

## Support

For questions or customization needs, please contact the development team.

---

**Developed with React + TypeScript + Vite**

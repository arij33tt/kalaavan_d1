# KalaaVan - Artisan Platform

A beautiful Next.js e-commerce platform showcasing traditional Indian artisans and their handcrafted products.

![Next.js](https://img.shields.io/badge/Next.js-15.1.11-black)
![React](https://img.shields.io/badge/React-19.0.3-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.6-38bdf8)

## 🎨 Features

- **Home Landing Page** - Stunning hero section with about, testimonials, and contact
- **Artisan Profiles** - Showcase artisan stories, craft processes, and testimonials
- **Product Categories** - Browse products by category with featured artisans
- **Product Details** - Detailed product views with galleries, specifications, and reviews
- **Shopping Cart** - Full cart functionality with order summary and recommendations
- **Responsive Design** - Mobile-first design that works on all devices
- **Dark Mode Support** - Complete dark mode implementation
- **Beautiful Animations** - Smooth transitions and micro-interactions

## 🛠️ Tech Stack

- **Framework**: Next.js 15.1.11 (App Router)
- **UI Library**: React 19.0.3
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3.4.6
- **Icons**: Heroicons 2.2.0
- **Charts**: Recharts 2.15.2
- **Fonts**: Crimson Text, Source Sans 3, Nunito Sans

## 🎨 Design System

- **Color Palette**: Warm earth tones (Saddle Brown, Chocolate, Peru)
- **Typography**: 
  - Headings: Crimson Text (serif)
  - Body: Source Sans 3 (sans-serif)
  - Captions: Nunito Sans (sans-serif)
- **Spacing Scale**: Consistent 8px to 96px scale
- **Shadows**: Warm-tinted shadows for depth
- **Animations**: Fade-in, slide, and pulse effects

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/arij33tt/kalaavan_d1.git
cd kalaavan_d1
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:4028](http://localhost:4028) in your browser

## 📜 Available Scripts

- `npm run dev` - Start development server on port 4028
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier
- `npm run type-check` - Run TypeScript type checking

## 📁 Project Structure

```
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── home-landing/       # Home page
│   │   ├── artisan-profiles/   # Artisan profiles page
│   │   ├── product-categories/ # Product categories page
│   │   ├── product-details/    # Product details page
│   │   └── shopping-cart/      # Shopping cart page
│   ├── components/             # Shared components
│   │   ├── common/             # Common components (Header, Footer, etc.)
│   │   └── ui/                 # UI components (Icons, Images)
│   └── styles/                 # Global styles
│       ├── index.css
│       └── tailwind.css
├── public/                     # Static assets
├── next.config.mjs             # Next.js configuration
├── tailwind.config.js          # Tailwind CSS configuration
└── tsconfig.json               # TypeScript configuration
```

## 🌐 Pages

1. **Home Landing** (`/home-landing`)
   - Hero section with call-to-action
   - About section
   - Testimonials carousel
   - Contact form

2. **Artisan Profiles** (`/artisan-profiles`)
   - Artisan hero section
   - Artisan stories
   - Craft process showcase
   - Customer testimonials
   - Featured products
   - Related artisans

3. **Product Categories** (`/product-categories`)
   - Category hero
   - Category cards
   - Featured artisan section
   - Product filters

4. **Product Details** (`/product-details`)
   - Product image gallery
   - Product information
   - Specifications
   - Artisan story panel
   - Customer reviews
   - Social sharing
   - Related products

5. **Shopping Cart** (`/shopping-cart`)
   - Cart items with quantity controls
   - Order summary
   - Recommended products
   - Empty cart state

## 🎯 Key Features

### Artisan Stories Carousel
- Auto-playing carousel with 6 artisan stories
- Responsive design (1 card on mobile, 2 on tablet, 3 on desktop)
- Hover pause functionality
- Navigation arrows and dot indicators

### Shopping Cart
- Add/remove items
- Quantity controls (1-10 items)
- Price formatting in INR
- Order summary with shipping
- Save for later functionality
- Recommended products

### Design Highlights
- Warm earth-tone color palette
- Custom typography system
- Smooth animations and transitions
- Responsive grid layouts
- Accessible components with ARIA labels
- Focus states for keyboard navigation

## 🚀 Deployment

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/arij33tt/kalaavan_d1)

Or manually:

1. Push your code to GitHub (already done!)
2. Go to [Vercel](https://vercel.com)
3. Import your GitHub repository
4. Vercel will auto-detect Next.js and configure settings
5. Click "Deploy"

### Environment Variables

No environment variables are required for basic deployment.

## 📝 License

This project is private and proprietary.

## 👨‍💻 Author

Created with ❤️ for showcasing traditional Indian artisans and their crafts.

## 🙏 Acknowledgments

- Artisan images and stories are for demonstration purposes
- Icons from [Heroicons](https://heroicons.com/)
- Fonts from [Google Fonts](https://fonts.google.com/)

---

**Built with Next.js 15 and Tailwind CSS**

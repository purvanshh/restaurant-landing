# Épicurien - Premium Restaurant Landing Page

A luxury fine dining landing page featuring sophisticated animations, built with modern web technologies.

![Next.js](https://img.shields.io/badge/Next.js-16.1-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwindcss)
![Three.js](https://img.shields.io/badge/Three.js-3D-black?logo=three.js)

## ✨ Features

- **Animated Background Paths** - 36 SVG paths with Framer Motion animations
- **3D Elements** - Three.js floating golden chalice with subtle animations
- **Scroll Reveal** - GSAP ScrollTrigger-powered section animations
- **Premium Design** - Gold (#D4AF37) accent on deep charcoal (#0A0A0A)
- **Typography** - Cormorant Garamond + Inter font pairing
- **Performance Optimized** - 3D disabled on mobile, respects reduced motion
- **SEO Ready** - Meta tags, Open Graph, Twitter cards

## 🍽️ Sections

| Section | Description |
|---------|-------------|
| Hero | Animated paths, text reveal, 3D element, CTAs |
| Experience | Philosophy, Unsplash imagery, stats |
| Menu | 3 signature dishes with hover effects |
| Chefs | Team profiles with grayscale-to-color transition |
| Reservations | Booking form, contact info |
| Footer | Branding, links, social |

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Animations**: GSAP + Framer Motion
- **3D Graphics**: Three.js (@react-three/fiber)
- **Icons**: Lucide React

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Design system
│   ├── layout.tsx           # SEO, fonts
│   └── page.tsx             # Page composition
├── components/
│   ├── ui/                  # shadcn + custom UI
│   ├── sections/            # Page sections
│   ├── animations/          # GSAP utilities
│   └── 3d/                  # Three.js components
└── lib/
    └── utils.ts             # Utilities
```

## 🎨 Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Background | `#0A0A0A` | Main background |
| Secondary | `#111111` | Cards, elevated surfaces |
| Gold | `#D4AF37` | Accents, CTAs, highlights |
| Text Primary | `#FFFFFF` | Headlines |
| Text Secondary | `#CCCCCC` | Body text |

## 📄 License

MIT License

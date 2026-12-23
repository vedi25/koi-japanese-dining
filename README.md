# KŌI — Japanese Dining

A fictional luxury Japanese omakase restaurant website concept designed and engineered as a portfolio showcase. It explores editorial typography, restrained Japanese visual language, cinematic scroll choreography, and tactile pointer interactions across a dark charcoal (`#0E0D0C`), warm ivory (`#F3EDE4`), muted burgundy (`#6E2431`), and subtle gold (`#C5A267`) palette.

> **Disclaimer:** KŌI — Japanese Dining is a **fictional restaurant concept**. All restaurant addresses, phone numbers, email addresses, WhatsApp links, social handles, and reservation submissions are **demo placeholders** for portfolio preview only. No live reservation backend is connected and no booking is submitted or confirmed.

## Live Demo

- **Vercel Deployment:** `Add your deployed Vercel URL here` *(no Vercel URL was found in this repository during audit)*

## Key Features

- **Cinematic Hero Experience:** Layered background photography with scroll parallax, gentle mouse-driven micro-parallax, a warm golden spotlight following fine pointers, staggered masked headline reveals, an animated *Explore Menu* highlight, and a floating sake photography card with spring 3D tilt and a slow gold border reflection.
- **Editorial Storytelling & Philosophy:** Two-column craftsmanship feature with clip-path image reveal, ambient warm lighting sheen, drifting Japanese calligraphy accents (`心`), and atelier metrics.
- **Interactive Seasonal Menu & Full Visual Drawer:** Category-filtered 15-dish showcase (`All`, `Nigiri & Sushi`, `Sashimi`, `Signature Rolls`, `Otsumami`, `Warm Plates & Robata`, `Ramen & Rice Bowls`, `Desserts`) plus a slide-over 27-dish visual menu drawer (including `Sake & Tea` pairings), each card featuring spring 3D tilt, cursor-following soft spotlight, layered image motion, and a keyboard-accessible dish detail modal.
- **Chef's Specials & 18-Course Omakase Centerpiece:** Alternating feature spreads with directional clip-path reveals, provenance details, and course progression breakdown.
- **Curated Photography Exhibition Gallery:** Asymmetrical alternating-parallax masonry grid with per-plate spring 3D tilt, warm golden cursor reflections, architectural corner ticks, subtle Japanese plate marks (`間`, `酒`, `技`, `室`, `茶`), hover editorial captions, and a fullscreen directional lightbox with Escape and arrow-key navigation plus a clickable plate index rail.
- **Horizontal Experience Showcase:** Snap-scrolling storytelling sequence with a live scroll-linked progress rail, chapter selector (`01`–`05`), and private dining details.
- **Demo Reservation Inquiry Flow:** Client-side validated form with clear non-confirmed inquiry drafts and demo WhatsApp message preview generation.
- **Custom Pointer & Motion System:** Spring-based outer ring and central dot cursor with contextual labels (`VIEW`, `EXPLORE`, `DISCOVER`), magnetic CTAs, CSS-animated floating gold dust motes (18 desktop / 10 mobile), and scroll-drawn sumi-e ink brush section transitions.
- **Accessibility & Performance Safeguards:** Skip-to-content link, semantic ARIA roles/labels, keyboard-accessible modals and drawers, `prefers-reduced-motion` support via both Framer Motion `MotionConfig` and CSS media queries, automatic fine-pointer gating for mouse effects, native cursors preserved on all form fields, and lazy-loaded below-the-fold photography.

## Technology Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8 (`vite.config.ts` copies `src/assets` into `dist/src/assets` on build so local image paths resolve in production)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animation:** Framer Motion 15
- **Icons:** Lucide React
- **Typography:** Cormorant Garamond, DM Sans, and Noto Serif JP (Google Fonts)

## Getting Started

### Prerequisites

- Node.js 18+ (20+ recommended)
- npm 9+

### Installation

```bash
git clone <your-repository-url>
cd koi-japanese-dining
npm install
```

### Development Commands

```bash
# Start the local development server (port 3000)
npm run dev

# Type-check the project with TypeScript
npm run lint

# Build the production bundle into dist/
npm run build

# Preview the production build locally
npm run preview

# Remove generated build artifacts
npm run clean
```

## Project Structure

```text
├── index.html                  # Document metadata, OpenGraph/Twitter tags, JSON-LD, fonts
├── package.json                # Project manifest (koi-japanese-dining)
├── vite.config.ts              # Vite build config + unbundled src/assets copy plugin
└── src/
    ├── App.tsx                 # Root shell, MotionConfig, section wiring, active observer
    ├── index.css               # Tailwind v4 theme tokens, button sweeps, keyframes, cursor rules
    ├── data/
    │   └── restaurant.ts       # Demo restaurant copy, menu items, gallery & image manifest
    ├── assets/images/          # 29 bespoke food/interior JPEGs + 2 SVG monograph plates
    └── components/             # Modular sections, interactive cards, cursor, modals & drawers
```

## Credits & Notice

Created as a fictional hospitality design & frontend engineering showcase. Replace all placeholder contact information, WhatsApp number, social links, and map details in `src/data/restaurant.ts` before adapting for any real venue.

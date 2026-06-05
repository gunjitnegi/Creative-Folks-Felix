# Creative Folks Felix — Growth-First Marketing Agency

A premium, high-performance web experience built for Creative Folks Felix, a growth-first marketing agency helping brands scale profitably. 

This project utilizes cutting-edge modern web technologies and animations to deliver a seamless, cinematic user experience.

## Tech Stack
- **Framework:** React 18 (TypeScript)
- **Bundler:** Vite
- **Animations:** GSAP (GreenSock) & Framer Motion
- **Scroll Handling:** Lenis (Smooth Scrolling)
- **Styling:** Vanilla CSS with custom tailored design system
- **Icons:** Lucide React

## Key Features
- **Cinematic Case Studies:** 3D perspective gallery built with Framer Motion, optimized for fluid horizontal scrolling on desktop and standard vertical stacking on mobile.
- **Magnetic Proximity Typography:** Interactive GSAP physics engine that makes headline text lift and glow dynamically based on mouse cursor proximity.
- **Custom Amoeba Cursor:** Replaces the standard browser cursor with a breathing orange highlight that morphs into a translucent amoeba shape when hovering over interactive elements.
- **Smart Contact Layer:** Sliding contact overlay form with Email JS integration (or similar) and contextual "Copy/Call/Map" interactive quick actions.
- **GSAP Scroll Pinning:** High-fidelity scroll-triggered zoom transitions and full-screen video scrubbing.
- **Fully Responsive:** Meticulously engineered CSS clamps and `@media` queries ensure the complex desktop layouts degrade gracefully on smaller mobile viewports.
- **Video Security:** Global CSS overrides applied to `<video>` elements to disable right-click, text-selection, and native Picture-in-Picture controls to prevent media theft.

## Getting Started

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run Development Server:**
   ```bash
   npm run dev
   ```

3. **Build for Production:**
   ```bash
   npm run build
   ```

## Folder Structure
- `src/components/`: Houses all the React functional components (`HeroSection`, `ServicesGrid`, `ImpactSection`, etc.).
- `src/index.css`: The global design system, CSS variables, utility classes, custom cursor styling, and video protections.
- `src/context/`: Context providers (e.g., `OverlayContext` for managing the Contact slide-out state).
- `public/`: Static assets such as videos and favicons.

## License
&copy; 2026 Creative Folks Felix. All rights reserved.
# Creative-Folks-Felix

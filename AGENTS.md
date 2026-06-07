# AGENTS.md — Silver Bawarchi Restaurant Website

This document provides an overview of the project structure for developers and AI agents working on this codebase.

## Project Overview

A full-featured restaurant brochure website for **Silver Bawarchi**, a multi-cuisine restaurant and artisan bakery in Hyderabad, India. Built with TanStack Start and deployed on Netlify.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | TanStack Start (React 19) |
| Routing | TanStack Router (file-based) |
| Styling | Tailwind CSS 4 + Custom CSS |
| Fonts | Cormorant Garamond, Cinzel, Jost (Google Fonts) |
| Build | Vite 7 |
| Deploy | Netlify |

## Directory Structure

```
src/
  routes/
    __root.tsx       # HTML shell, font links, global meta tags
    index.tsx        # Entire homepage (all sections as named components)
  styles.css         # Global CSS: custom properties, animation utilities, component styles
public/
  favicon.ico
netlify.toml         # Build config — output dir: dist, command: vite build
README.md
AGENTS.md
```

## Key Architecture Decisions

### Single Route File
All page sections live in `src/routes/index.tsx` as named React components. This is a static brochure site — splitting into separate routes would add complexity without benefit.

### Inline Styles + CSS Classes Hybrid
Tailwind CSS 4 is loaded but used minimally for responsive breakpoints (`hidden md:flex`). The Art Deco / Indian heritage aesthetic required precise CSS custom properties and pseudo-element decorators that Tailwind's utility approach doesn't suit well. Unique layout or spacing values use inline styles; reusable patterns use CSS classes defined in `styles.css`.

### Design System (CSS Variables)
All design tokens are CSS custom properties in `src/styles.css`:

| Variable | Purpose |
|---|---|
| `--burgundy` | Primary brand dark red |
| `--gold` / `--gold-light` | Accent gold tones |
| `--ivory` / `--ivory-warm` | Background tones |
| `--charcoal` | Dark sections background |

### Scroll Animations
`useScrollReveal()` hook uses `IntersectionObserver` to toggle visibility state, which applies `animate-fade-up` class (defined in `styles.css`) with `animation-delay` utilities (`.delay-1` through `.delay-5`) for staggered reveals.

### Reservation Form
Currently client-only with a simulated success state. To make functional, connect to a Netlify Function (`netlify/functions/reservation.ts`) that sends a confirmation email or writes to Netlify Database.

### Images
All photography sourced from Unsplash CDN with `w=` and `q=` size/quality params. Replace with actual restaurant photography for production.

## Sections (in order)

1. **Navbar** — Sticky, transparent-to-dark on scroll, mobile hamburger menu
2. **Hero** — Full-screen with background image, animated text stagger, floating stats
3. **About** — Brand story, overlapping image composition, feature grid
4. **Menu** — Filterable dish catalogue with category tabs, veg indicators, price display
5. **Specialties** — Hover-reveal image cards for signature dishes
6. **Gallery** — Asymmetric CSS Grid photo layout
7. **Chefs** — Team profiles with circular portrait photos
8. **Reservation** — Multi-field booking form with success confirmation state
9. **Contact** — Operating hours, address, social links, coordinate display
10. **Footer** — Brand wordmark and legal links

## Conventions

- Components: PascalCase named functions, co-located in the same file for this single-page site
- No external state management — local `useState` only
- Fonts loaded via Google Fonts links in `__root.tsx` `head()`
- TypeScript strict mode via `tsconfig.json`

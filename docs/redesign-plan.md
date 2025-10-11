# Liquid Glass Redesign Plan

## Executive Summary
Transform muratalla.me portfolio from current dark theme to Apple's Liquid Glass design language using Astro, TypeScript, Tailwind CSS v4, and React components.

## Design Philosophy: Liquid Glass
**Core Principles:**
1. **Translucent Surfaces** - Layered glass panels with backdrop blur, subtle grain, specular highlights
2. **Adaptive Color & Depth** - Surfaces tint to content; dynamic elevation system (z, shadow, blur)
3. **Motion That Breathes** - Micro-interactions with spring physics; scroll/hover/press parallax
4. **Legibility First** - Dynamic contrast management; text outlines/shadows on glass
5. **Context Aware** - Light/dark themes; gradient atmospheres react to section context

## Technology Stack
- **Framework**: Astro 5.14.1 (SSG with islands architecture)
- **Styling**: Tailwind CSS v4.0.0 with @theme directive
- **Components**: React 19.2.0 for interactive islands
- **Motion**: Framer Motion (to be added)
- **Build**: Bun for package management

## Implementation Phases

### Phase 1: Foundation (Tokens & Config)
- [ ] Design token system in `tokens/design-tokens.ts`
  - Color roles (surfaceGlass, textOnGlass, accent variations)
  - Elevation scale (e0-e5 with blur/shadow/ring/tint)
  - Spacing, radii, motion curves
- [ ] Tailwind v4 configuration extension
  - Glass elevation utilities (`.glass-e1`, `.glass-e2`, etc.)
  - Tint system (`.tint-{color}`)
  - Atmospheric gradients
- [ ] Noise texture generation (CSS paint or optimized PNG)

### Phase 2: Core Components
- [ ] `<NavBar />` - Sticky glass with scroll state transitions
- [ ] `<Hero />` - Full-bleed atmo gradient + glass callout card
- [ ] `<Section />` - Wrapper with adaptive gradient backgrounds
- [ ] `<ProjectCard />` - Glass panel with hover elevation
- [ ] `<Footer />` - Low elevation glass band

### Phase 3: Interaction & Motion
- [ ] Motion utility system (`utils/motion.ts`)
  - floatIn, glassHover, pressDepth, sweep transitions
- [ ] Scroll-driven animations (parallax, blur shifts)
- [ ] Prefers-reduced-motion fallbacks

### Phase 4: Accessibility & Performance
- [ ] Contrast analysis tool (`utils/contrast.ts`)
- [ ] Focus ring system for glass surfaces
- [ ] Backdrop-filter optimization
- [ ] Lighthouse target: 90+ (perf, a11y, best practices)

### Phase 5: Polish & Documentation
- [ ] Visual regression testing (before/after screenshots)
- [ ] Component API documentation
- [ ] Migration guide for future maintenance

## Current State Analysis
**Existing Components:**
- Hero, About, Portfolio, ProjectCard, Skills, Contact, Footer
- UI primitives: Section, Container, Card, Button, Badge
- Already using Tailwind v4 with @theme directive

**Current Color System:**
- Dark gradient background (#0f1419 → #1a1520 → #2d1b2e)
- Purple accent (#8b5cf6), Pink accent (#ec4899)
- Grayscale text hierarchy

**Spacing & Typography:**
- Custom font stack (-apple-system, BlinkMacSystemFont)
- Existing animations (fade-in, slide-up, bounce-slow)

## Migration Strategy
1. **Non-breaking** - Enhance existing components incrementally
2. **Token-driven** - All new styles use CSS variables for theme adaptability
3. **Performance-first** - Minimize backdrop-filter usage, batch glass layers
4. **Accessible** - Maintain/improve WCAG AA contrast, keyboard navigation

## Success Metrics
- [ ] Lighthouse scores: 90+ across all categories
- [ ] Zero a11y regressions (keyboard, screen reader, contrast)
- [ ] Smooth 60fps animations on mid-range devices
- [ ] < 100KB additional CSS after tree-shaking
- [ ] Visual wow factor 🚀

## Rollback Plan
Git tag created: `pre-liquid-glass-backup-20251010`
Branch: `feat/liquid-glass-redesign`
Rollback: `git checkout pre-liquid-glass-backup-20251010`

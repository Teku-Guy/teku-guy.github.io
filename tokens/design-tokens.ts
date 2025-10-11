/**
 * Liquid Glass Design Token System
 *
 * Comprehensive token architecture for Apple-inspired glass UI
 * All tokens map to CSS variables for theme adaptability
 */

// ============================================================================
// COLOR SYSTEM
// ============================================================================

export const colors = {
  // Glass Surfaces (with opacity for layering)
  surfaceGlass: {
    light: 'rgba(255, 255, 255, 0.7)',
    dark: 'rgba(26, 21, 32, 0.7)',  // #1a1520 with alpha
  },
  surfaceGlassAlt: {
    light: 'rgba(255, 255, 255, 0.5)',
    dark: 'rgba(45, 27, 46, 0.5)',  // #2d1b2e with alpha
  },

  // Text on Glass (adaptive contrast)
  textOnGlass: {
    light: 'rgba(0, 0, 0, 0.95)',
    dark: 'rgba(255, 255, 255, 0.95)',
  },
  textOnGlassSecondary: {
    light: 'rgba(0, 0, 0, 0.7)',
    dark: 'rgba(255, 255, 255, 0.7)',
  },
  textOnGlassMuted: {
    light: 'rgba(0, 0, 0, 0.5)',
    dark: 'rgba(255, 255, 255, 0.5)',
  },

  // Existing theme colors
  backgroundPrimary: {
    light: '#f5f5f7',
    dark: '#0f1419',
  },
  backgroundSecondary: {
    light: '#ffffff',
    dark: '#1a1520',
  },
  backgroundTertiary: {
    light: '#fafafa',
    dark: '#2d1b2e',
  },

  // Accents
  accentPrimary: {
    light: '#8b5cf6',  // Purple
    dark: '#a78bfa',   // Lighter purple for dark mode
  },
  accentSecondary: {
    light: '#ec4899',  // Pink
    dark: '#f472b6',   // Lighter pink
  },
  accentSoft: {
    light: 'rgba(139, 92, 246, 0.15)',
    dark: 'rgba(167, 139, 250, 0.15)',
  },

  // Specular highlights for glass
  specular: {
    light: 'rgba(255, 255, 255, 0.8)',
    dark: 'rgba(255, 255, 255, 0.2)',
  },
} as const;

// ============================================================================
// ELEVATION SCALE (Glass Depth System)
// ============================================================================

export type ElevationLevel = 'e0' | 'e1' | 'e2' | 'e3' | 'e4' | 'e5';

export interface ElevationToken {
  backdropBlur: string;
  shadow: string;
  ring: string;
  tintOpacity: number;
  translateY?: string;  // Hover lift
}

export const elevation: Record<ElevationLevel, ElevationToken> = {
  // e0: Flat, no glass
  e0: {
    backdropBlur: '0px',
    shadow: 'none',
    ring: 'none',
    tintOpacity: 0,
  },

  // e1: Minimal glass (badges, chips)
  e1: {
    backdropBlur: '8px',
    shadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    ring: '1px solid rgba(255, 255, 255, 0.1)',
    tintOpacity: 0.08,
  },

  // e2: Standard glass (cards, nav)
  e2: {
    backdropBlur: '16px',
    shadow: '0 4px 16px rgba(0, 0, 0, 0.15)',
    ring: '1px solid rgba(255, 255, 255, 0.12)',
    tintOpacity: 0.12,
  },

  // e3: Elevated glass (modals, popovers)
  e3: {
    backdropBlur: '24px',
    shadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
    ring: '1px solid rgba(255, 255, 255, 0.15)',
    tintOpacity: 0.16,
    translateY: '-4px',
  },

  // e4: High elevation (overlays)
  e4: {
    backdropBlur: '32px',
    shadow: '0 12px 48px rgba(0, 0, 0, 0.25)',
    ring: '1px solid rgba(255, 255, 255, 0.18)',
    tintOpacity: 0.2,
    translateY: '-8px',
  },

  // e5: Maximum elevation (full-screen takeovers)
  e5: {
    backdropBlur: '40px',
    shadow: '0 24px 64px rgba(0, 0, 0, 0.3)',
    ring: '1px solid rgba(255, 255, 255, 0.2)',
    tintOpacity: 0.25,
    translateY: '-12px',
  },
} as const;

// ============================================================================
// GLASS OPACITY RAMP
// ============================================================================

export const glassOpacity = {
  g0: 0,      // Transparent
  g1: 0.1,    // Hint
  g2: 0.25,   // Subtle
  g3: 0.4,    // Noticeable
  g4: 0.55,   // Strong
  g5: 0.7,    // Very strong
  g6: 0.85,   // Nearly opaque
} as const;

// ============================================================================
// SPACING SCALE
// ============================================================================

export const spacing = {
  'space-1': '0.25rem',   // 4px
  'space-2': '0.5rem',    // 8px
  'space-3': '0.75rem',   // 12px
  'space-4': '1rem',      // 16px
  'space-5': '1.5rem',    // 24px
  'space-6': '2rem',      // 32px
  'space-7': '3rem',      // 48px
  'space-8': '4rem',      // 64px
  'space-9': '6rem',      // 96px
  'space-10': '8rem',     // 128px
} as const;

// ============================================================================
// BORDER RADII
// ============================================================================

export const radii = {
  'r-s': '0.375rem',   // 6px
  'r-m': '0.5rem',     // 8px
  'r-l': '0.75rem',    // 12px
  'r-xl': '1rem',      // 16px
  'r-2xl': '1.5rem',   // 24px
  'r-3xl': '2rem',     // 32px
  'r-full': '9999px',
} as const;

// ============================================================================
// MOTION SYSTEM
// ============================================================================

export const motion = {
  // Easing curves
  easing: {
    linear: 'linear',
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    easeInOutQuint: 'cubic-bezier(0.86, 0, 0.07, 1)',  // Liquid glass signature
    springGentle: 'cubic-bezier(0.34, 1.56, 0.64, 1)', // Spring physics approximation
  },

  // Durations
  duration: {
    instant: '100ms',
    fast: '200ms',
    medium: '300ms',
    slow: '500ms',
    slower: '700ms',
  },

  // Presets for common patterns
  presets: {
    floatIn: {
      initial: { opacity: 0, y: 20, scale: 0.95 },
      animate: { opacity: 1, y: 0, scale: 1 },
      transition: { duration: 0.5, ease: [0.86, 0, 0.07, 1] },
    },
    glassHover: {
      scale: 1.02,
      y: -2,
      transition: { duration: 0.2, ease: [0.34, 1.56, 0.64, 1] },
    },
    pressDepth: {
      scale: 0.98,
      y: 1,
      transition: { duration: 0.1 },
    },
    sweep: {
      backgroundPosition: ['0% 0%', '100% 100%'],
      transition: { duration: 3, ease: 'linear', repeat: Infinity },
    },
  },
} as const;

// ============================================================================
// TYPOGRAPHY
// ============================================================================

export const typography = {
  fontFamily: {
    sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", "SF Pro Display", sans-serif',
    mono: '"SF Mono", Menlo, Monaco, "Courier New", monospace',
  },

  fontSize: {
    xs: '0.75rem',      // 12px
    sm: '0.875rem',     // 14px
    base: '1rem',       // 16px
    lg: '1.125rem',     // 18px
    xl: '1.25rem',      // 20px
    '2xl': '1.5rem',    // 24px
    '3xl': '1.875rem',  // 30px
    '4xl': '2.25rem',   // 36px
    '5xl': '3rem',      // 48px
    '6xl': '3.75rem',   // 60px
    '7xl': '4.5rem',    // 72px
  },

  fontWeight: {
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },

  lineHeight: {
    tight: '1.2',
    snug: '1.375',
    normal: '1.5',
    relaxed: '1.625',
    loose: '2',
  },
} as const;

// ============================================================================
// Z-INDEX SCALE
// ============================================================================

export const zIndex = {
  base: 0,
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
} as const;

// ============================================================================
// NOISE TEXTURE CONFIG
// ============================================================================

export const noise = {
  opacity: 0.03,  // Very subtle grain
  blend: 'overlay' as const,
  size: '200px',  // Tile size for repeating pattern
} as const;

// ============================================================================
// EXPORT ALL TOKENS
// ============================================================================

export const tokens = {
  colors,
  elevation,
  glassOpacity,
  spacing,
  radii,
  motion,
  typography,
  zIndex,
  noise,
} as const;

export default tokens;

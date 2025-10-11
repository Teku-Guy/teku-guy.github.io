/**
 * Motion Utilities for Liquid Glass UI
 *
 * Framer Motion configuration and presets for consistent animations
 */

import type { Transition, Variant } from 'framer-motion';

// ============================================================================
// EASING CURVES
// ============================================================================

export const easing = {
  linear: [0, 0, 1, 1] as const,
  easeIn: [0.4, 0, 1, 1] as const,
  easeOut: [0, 0, 0.2, 1] as const,
  easeInOut: [0.4, 0, 0.2, 1] as const,
  easeInOutQuint: [0.86, 0, 0.07, 1] as const, // Liquid glass signature
  springGentle: [0.34, 1.56, 0.64, 1] as const, // Spring physics approximation
} as const;

// ============================================================================
// TRANSITIONS
// ============================================================================

export const transitions = {
  instant: {
    duration: 0.1,
    ease: easing.easeOut,
  },
  fast: {
    duration: 0.2,
    ease: easing.easeOut,
  },
  medium: {
    duration: 0.3,
    ease: easing.easeInOut,
  },
  slow: {
    duration: 0.5,
    ease: easing.easeInOutQuint,
  },
  slower: {
    duration: 0.7,
    ease: easing.easeInOutQuint,
  },
  spring: {
    type: 'spring' as const,
    stiffness: 300,
    damping: 30,
  },
  springGentle: {
    type: 'spring' as const,
    stiffness: 200,
    damping: 25,
  },
} as const;

// ============================================================================
// ANIMATION PRESETS
// ============================================================================

export interface AnimationPreset {
  initial: Variant;
  animate: Variant;
  exit?: Variant;
  transition?: Transition;
}

/**
 * Float in from below with scale
 * Perfect for cards, modals, and feature sections
 */
export const floatIn: AnimationPreset = {
  initial: {
    opacity: 0,
    y: 20,
    scale: 0.95,
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
  transition: {
    duration: 0.5,
    ease: easing.easeInOutQuint,
  },
};

/**
 * Glass hover effect
 * Subtle lift with spring physics
 */
export const glassHover = {
  scale: 1.02,
  y: -2,
  transition: transitions.springGentle,
};

/**
 * Press depth effect
 * Quick scale-down on click/tap
 */
export const pressDepth = {
  scale: 0.98,
  y: 1,
  transition: transitions.instant,
};

/**
 * Fade in (opacity only)
 */
export const fadeIn: AnimationPreset = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: transitions.medium,
};

/**
 * Slide up (vertical movement only)
 */
export const slideUp: AnimationPreset = {
  initial: { y: 40, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  exit: { y: -40, opacity: 0 },
  transition: transitions.slow,
};

/**
 * Slide down
 */
export const slideDown: AnimationPreset = {
  initial: { y: -40, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  exit: { y: 40, opacity: 0 },
  transition: transitions.slow,
};

/**
 * Scale in (zoom effect)
 */
export const scaleIn: AnimationPreset = {
  initial: { scale: 0.9, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  exit: { scale: 0.9, opacity: 0 },
  transition: transitions.medium,
};

/**
 * Stagger children animation
 * Use with motion.div parent and stagger prop
 */
export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

/**
 * Stagger children item
 */
export const staggerItem: AnimationPreset = {
  initial: { y: 20, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: transitions.medium,
};

// ============================================================================
// SCROLL-TRIGGERED ANIMATIONS
// ============================================================================

/**
 * Generate scroll-triggered viewport props for motion components
 * @param once - Only animate once when entering viewport
 * @param amount - Amount of element visible before triggering (0-1)
 */
export function getScrollTrigger(once = true, amount: number | 'some' | 'all' = 0.3) {
  return {
    whileInView: 'animate',
    viewport: { once, amount },
  };
}

// ============================================================================
// PARALLAX UTILITIES
// ============================================================================

/**
 * Simple parallax effect based on mouse position
 * @param strength - Parallax strength multiplier (default: 10)
 */
export function getParallaxProps(strength = 10) {
  return {
    style: {
      transform: 'translateZ(0)', // Force GPU acceleration
    },
    whileHover: {
      scale: 1.02,
    },
    transition: transitions.springGentle,
  };
}

// ============================================================================
// REDUCED MOTION SUPPORT
// ============================================================================

/**
 * Check if user prefers reduced motion
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Get animation props respecting user's motion preferences
 * @param preset - Animation preset to use
 * @param reducedVersion - Simplified animation for reduced motion (default: fade only)
 */
export function getResponsiveAnimation(
  preset: AnimationPreset,
  reducedVersion?: AnimationPreset
): AnimationPreset {
  if (prefersReducedMotion()) {
    return reducedVersion || fadeIn;
  }
  return preset;
}

// ============================================================================
// GLASS MORPHISM SPECIFIC
// ============================================================================

/**
 * Elevation shift on hover (for glass cards)
 * @param fromLevel - Starting elevation (1-5)
 * @param toLevel - Hover elevation (1-5)
 */
export function getElevationHover(fromLevel: number, toLevel: number) {
  const liftDistance = (toLevel - fromLevel) * -2; // -2px per level

  return {
    whileHover: {
      y: liftDistance,
      transition: transitions.springGentle,
    },
    whileTap: {
      scale: 0.98,
      transition: transitions.instant,
    },
  };
}

/**
 * Light sweep effect for hero sections
 * Infinite subtle gradient animation
 */
export const lightSweep = {
  animate: {
    backgroundPosition: ['0% 0%', '100% 100%'],
  },
  transition: {
    duration: 3,
    ease: 'linear',
    repeat: Infinity,
    repeatType: 'reverse' as const,
  },
};

/**
 * Shimmer effect for loading states
 */
export const shimmer = {
  animate: {
    opacity: [0.5, 1, 0.5],
  },
  transition: {
    duration: 2,
    ease: 'easeInOut',
    repeat: Infinity,
  },
};

// ============================================================================
// EXPORT ALL
// ============================================================================

export const motionPresets = {
  floatIn,
  fadeIn,
  slideUp,
  slideDown,
  scaleIn,
  staggerContainer,
  staggerItem,
  glassHover,
  pressDepth,
  lightSweep,
  shimmer,
} as const;

export default motionPresets;

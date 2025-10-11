/**
 * Contrast Analysis Utilities
 *
 * Dynamic contrast checking for glass surfaces to ensure WCAG AA compliance
 */

// ============================================================================
// COLOR UTILITIES
// ============================================================================

/**
 * Convert hex color to RGB
 */
function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}

/**
 * Convert RGB to relative luminance
 * Formula from WCAG 2.1 spec
 */
function getLuminance(r: number, g: number, b: number): number {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const sRGB = c / 255;
    return sRGB <= 0.03928 ? sRGB / 12.92 : Math.pow((sRGB + 0.055) / 1.055, 2.4);
  });

  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

/**
 * Calculate contrast ratio between two colors
 * @returns Contrast ratio (1-21)
 */
export function getContrastRatio(color1: string, color2: string): number {
  const rgb1 = hexToRgb(color1);
  const rgb2 = hexToRgb(color2);

  if (!rgb1 || !rgb2) {
    console.warn('Invalid color format provided to getContrastRatio');
    return 1;
  }

  const lum1 = getLuminance(rgb1.r, rgb1.g, rgb1.b);
  const lum2 = getLuminance(rgb2.r, rgb2.g, rgb2.b);

  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);

  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Check if contrast meets WCAG AA standard
 * @param ratio - Contrast ratio
 * @param level - 'AA' or 'AAA'
 * @param isLargeText - Text is ≥18pt or ≥14pt bold
 */
export function meetsWCAG(
  ratio: number,
  level: 'AA' | 'AAA' = 'AA',
  isLargeText = false
): boolean {
  if (level === 'AAA') {
    return isLargeText ? ratio >= 4.5 : ratio >= 7;
  }
  // AA standard
  return isLargeText ? ratio >= 3 : ratio >= 4.5;
}

// ============================================================================
// GLASS SURFACE ANALYSIS
// ============================================================================

/**
 * Simulate glass surface color with backdrop blur
 * Approximates the final rendered color after blur
 *
 * @param glassColor - RGBA color of glass surface
 * @param backdropColor - Color behind the glass
 * @param blurAmount - Blur radius in px (affects color mixing)
 * @returns Approximate final color
 */
export function simulateGlassColor(
  glassColor: { r: number; g: number; b: number; a: number },
  backdropColor: { r: number; g: number; b: number },
  blurAmount: number
): { r: number; g: number; b: number } {
  // Blur increases backdrop influence
  const blurFactor = Math.min(blurAmount / 40, 0.5); // Max 50% backdrop influence
  const glassFactor = glassColor.a * (1 - blurFactor);
  const backdropFactor = 1 - glassFactor;

  return {
    r: Math.round(glassColor.r * glassFactor + backdropColor.r * backdropFactor),
    g: Math.round(glassColor.g * glassFactor + backdropColor.g * backdropFactor),
    b: Math.round(glassColor.b * glassFactor + backdropColor.b * backdropFactor),
  };
}

/**
 * Analyze contrast for text on glass surface
 *
 * @param textColor - Text color (hex)
 * @param glassRgba - Glass surface color with alpha
 * @param backdropColor - Background color behind glass (hex)
 * @param blurAmount - Backdrop blur amount in px
 * @returns Analysis result with recommendations
 */
export function analyzeGlassContrast(
  textColor: string,
  glassRgba: { r: number; g: number; b: number; a: number },
  backdropColor: string,
  blurAmount: number
): {
  ratio: number;
  meetsAA: boolean;
  meetsAAA: boolean;
  recommendation: 'safe' | 'add-shadow' | 'add-outline' | 'increase-contrast';
} {
  const backdropRgb = hexToRgb(backdropColor);
  if (!backdropRgb) {
    return {
      ratio: 1,
      meetsAA: false,
      meetsAAA: false,
      recommendation: 'increase-contrast',
    };
  }

  // Simulate final glass color
  const finalSurface = simulateGlassColor(glassRgba, backdropRgb, blurAmount);
  const finalSurfaceHex = `#${finalSurface.r.toString(16).padStart(2, '0')}${finalSurface.g
    .toString(16)
    .padStart(2, '0')}${finalSurface.b.toString(16).padStart(2, '0')}`;

  const ratio = getContrastRatio(textColor, finalSurfaceHex);
  const meetsAA = meetsWCAG(ratio, 'AA', false);
  const meetsAAA = meetsWCAG(ratio, 'AAA', false);

  let recommendation: 'safe' | 'add-shadow' | 'add-outline' | 'increase-contrast';

  if (meetsAAA) {
    recommendation = 'safe';
  } else if (meetsAA && ratio >= 4.5) {
    recommendation = 'safe';
  } else if (ratio >= 3.5) {
    recommendation = 'add-shadow'; // Close, add text shadow
  } else if (ratio >= 2.5) {
    recommendation = 'add-outline'; // Needs stronger treatment
  } else {
    recommendation = 'increase-contrast'; // Not salvageable, change colors
  }

  return { ratio, meetsAA, meetsAAA, recommendation };
}

// ============================================================================
// TEXT SHADOW GENERATORS
// ============================================================================

/**
 * Generate text shadow CSS for improved contrast on glass
 * @param strength - 'subtle' | 'medium' | 'strong'
 */
export function getTextShadowForGlass(
  strength: 'subtle' | 'medium' | 'strong' = 'medium'
): string {
  const shadows = {
    subtle: '0 1px 2px rgba(0, 0, 0, 0.3)',
    medium: '0 2px 4px rgba(0, 0, 0, 0.4), 0 1px 2px rgba(0, 0, 0, 0.3)',
    strong:
      '0 2px 8px rgba(0, 0, 0, 0.5), 0 1px 4px rgba(0, 0, 0, 0.4), 0 0 1px rgba(0, 0, 0, 0.6)',
  };

  return shadows[strength];
}

/**
 * Generate text outline (stroke) for maximum contrast
 * @param color - Outline color (usually dark or light based on text)
 * @param width - Outline width in px
 */
export function getTextOutline(color: string = '#000000', width: number = 1): string {
  // Using multiple text-shadows to create stroke effect
  const offsets = [
    [-width, -width],
    [-width, 0],
    [-width, width],
    [0, -width],
    [0, width],
    [width, -width],
    [width, 0],
    [width, width],
  ];

  return offsets.map(([x, y]) => `${x}px ${y}px 0 ${color}`).join(', ');
}

// ============================================================================
// ADAPTIVE TEXT COLOR
// ============================================================================

/**
 * Get optimal text color (black or white) based on background
 * @param backgroundColor - Background color (hex)
 * @returns '#000000' or '#ffffff'
 */
export function getAdaptiveTextColor(backgroundColor: string): '#000000' | '#ffffff' {
  const rgb = hexToRgb(backgroundColor);
  if (!rgb) return '#ffffff';

  const luminance = getLuminance(rgb.r, rgb.g, rgb.b);

  // Threshold for switching (0.5 is middle, 0.6 biases toward dark text)
  return luminance > 0.6 ? '#000000' : '#ffffff';
}

/**
 * Get adaptive text color for glass surfaces
 * Takes into account both glass and backdrop
 */
export function getAdaptiveTextColorForGlass(
  glassRgba: { r: number; g: number; b: number; a: number },
  backdropColor: string,
  blurAmount: number
): '#000000' | '#ffffff' {
  const backdropRgb = hexToRgb(backdropColor);
  if (!backdropRgb) return '#ffffff';

  const finalSurface = simulateGlassColor(glassRgba, backdropRgb, blurAmount);
  const finalSurfaceHex = `#${finalSurface.r.toString(16).padStart(2, '0')}${finalSurface.g
    .toString(16)
    .padStart(2, '0')}${finalSurface.b.toString(16).padStart(2, '0')}`;

  return getAdaptiveTextColor(finalSurfaceHex);
}

// ============================================================================
// PRESET CONFIGURATIONS
// ============================================================================

/**
 * Get CSS text styling for glass based on contrast analysis
 */
export function getGlassTextStyling(
  textColor: string,
  glassRgba: { r: number; g: number; b: number; a: number },
  backdropColor: string,
  blurAmount: number
): {
  color: string;
  textShadow?: string;
  WebkitTextStroke?: string;
} {
  const analysis = analyzeGlassContrast(textColor, glassRgba, backdropColor, blurAmount);

  const styling: {
    color: string;
    textShadow?: string;
    WebkitTextStroke?: string;
  } = {
    color: textColor,
  };

  switch (analysis.recommendation) {
    case 'safe':
      // No additional styling needed
      break;
    case 'add-shadow':
      styling.textShadow = getTextShadowForGlass('medium');
      break;
    case 'add-outline':
      styling.textShadow = getTextShadowForGlass('strong');
      styling.WebkitTextStroke = '0.5px rgba(0, 0, 0, 0.3)';
      break;
    case 'increase-contrast':
      // Use adaptive color
      const adaptiveColor = getAdaptiveTextColorForGlass(glassRgba, backdropColor, blurAmount);
      styling.color = adaptiveColor;
      styling.textShadow = getTextShadowForGlass('strong');
      break;
  }

  return styling;
}

// ============================================================================
// EXPORT ALL
// ============================================================================

export const contrastUtils = {
  getContrastRatio,
  meetsWCAG,
  analyzeGlassContrast,
  getTextShadowForGlass,
  getTextOutline,
  getAdaptiveTextColor,
  getAdaptiveTextColorForGlass,
  getGlassTextStyling,
} as const;

export default contrastUtils;

/**
 * Theme configuration system
 * Supports configurable base color for the application
 */

export type ThemeColor = 
  | 'slate'
  | 'stone'
  | 'neutral'
  | 'zinc'
  | 'blue'
  | 'emerald'
  | 'teal'
  | 'cyan'
  | 'indigo'
  | 'purple'
  | 'green'
  | 'orange'
  | 'amber';

export const THEME_COLORS: Record<ThemeColor, string> = {
  slate: 'slate',
  stone: 'stone',
  neutral: 'neutral',
  zinc: 'zinc',
  blue: 'blue',
  emerald: 'emerald',
  teal: 'teal',
  cyan: 'cyan',
  indigo: 'indigo',
  purple: 'purple',
  green: 'green',
  orange: 'orange',
  amber: 'amber',
};

export const DEFAULT_THEME_COLOR: ThemeColor = 'emerald';

export function getThemeColor(): ThemeColor {
  // Get from environment variable or localStorage
  const envColor = process.env.NEXT_PUBLIC_THEME_COLOR as ThemeColor;
  
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('theme-color') as ThemeColor;
    if (stored && stored in THEME_COLORS) {
      return stored;
    }
  }
  
  if (envColor && envColor in THEME_COLORS) {
    return envColor;
  }
  
  return DEFAULT_THEME_COLOR;
}

export function setThemeColor(color: ThemeColor): void {
  if (color in THEME_COLORS) {
    localStorage.setItem('theme-color', color);
    // Update CSS variable for immediate effect
    const hslValue = getColorHSL(color);
    document.documentElement.style.setProperty('--theme-base-color', hslValue);
  }
}

/**
 * Convert theme color name to HSL value
 * These are tailwind color bases that work well for theming
 */
function getColorHSL(color: ThemeColor): string {
  const colors: Record<ThemeColor, string> = {
    slate: '215 16% 47%',
    stone: '25 5% 45%',
    neutral: '0 0% 45%',
    zinc: '240 6% 45%',
    blue: '217 91% 60%',
    emerald: '160 84% 39%',
    teal: '173 80% 40%',
    cyan: '189 100% 47%',
    indigo: '226 100% 55%',
    purple: '280 85% 56%',
    green: '142 72% 29%',
    orange: '25 95% 53%',
    amber: '38 92% 50%',
  };
  
  return colors[color];
}

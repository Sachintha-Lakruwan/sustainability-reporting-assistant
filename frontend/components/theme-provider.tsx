'use client';

import { ReactNode, useEffect } from 'react';
import { getThemeColor } from '@/lib/theme';

export function ThemeProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const themeColor = getThemeColor();
    
    // Map theme color to HSL values
    const colors: Record<string, string> = {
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
    
    const hslValue = colors[themeColor] || colors['emerald'];
    document.documentElement.style.setProperty('--theme-base-color', hslValue);
  }, []);

  return <>{children}</>;
}

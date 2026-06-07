'use client';

import { useState } from 'react';
import { THEME_COLORS, ThemeColor, setThemeColor, getThemeColor } from '@/lib/theme';
import { Button } from '@/components/ui/button';

export function ThemeSwitcher() {
  const [currentTheme, setCurrentTheme] = useState<ThemeColor>(getThemeColor());

  const handleThemeChange = (color: ThemeColor) => {
    setThemeColor(color);
    setCurrentTheme(color);
  };

  return (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-medium">Theme Color:</label>
      <div className="flex flex-wrap gap-2">
        {Object.keys(THEME_COLORS).map((color) => (
          <Button
            key={color}
            onClick={() => handleThemeChange(color as ThemeColor)}
            variant={currentTheme === color ? 'default' : 'outline'}
            size="sm"
            className="w-full"
          >
            {color.charAt(0).toUpperCase() + color.slice(1)}
          </Button>
        ))}
      </div>
    </div>
  );
}

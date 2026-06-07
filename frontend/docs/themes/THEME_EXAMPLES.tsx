/**
 * Example: Adding ThemeSwitcher to your app
 * 
 * This file demonstrates how to integrate the theme switcher
 * into your existing UI components.
 */

import { ThemeSwitcher } from '@/components/theme-switcher';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { setThemeColor, getThemeColor, THEME_COLORS, ThemeColor } from '@/lib/theme';
import { useState } from 'react';

/**
 * Example 1: Adding to Settings Page
 */
export function SettingsPageExample() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>Customize how the application looks</CardDescription>
        </CardHeader>
        <CardContent>
          <ThemeSwitcher />
        </CardContent>
      </Card>
    </div>
  );
}

/**
 * Example 2: Adding to Topbar/Header
 */
export function TopbarExample() {
  return (
    <div className="flex items-center justify-between p-4 border-b">
      <h1 className="text-lg font-semibold">My App</h1>
      
      <div className="flex items-center gap-4">
        {/* Other topbar items */}
        <ThemeSwitcher />
      </div>
    </div>
  );
}

/**
 * Example 3: Minimal Theme Selector
 */
export function MinimalThemeSelectorExample() {
  return (
    <div className="flex gap-2">
      {Object.keys(THEME_COLORS).map((color) => (
        <button
          key={color}
          onClick={() => setThemeColor(color as ThemeColor)}
          className="w-8 h-8 rounded-full border-2 border-gray-300 hover:border-gray-500 transition-colors"
          style={{
            backgroundColor: `hsl(var(--theme-base-color))`,
          }}
          title={color}
        />
      ))}
    </div>
  );
}

/**
 * Example 4: Theme Selector with Descriptions
 */
export function EnhancedThemeSelectorExample() {
  const colorDescriptions: Record<string, string> = {
    slate: 'Cool and professional',
    stone: 'Warm and natural',
    neutral: 'Balanced and minimal',
    zinc: 'Modern and neutral',
    blue: 'Bright and energetic',
    emerald: 'Fresh and vibrant',
    teal: 'Calm and cool',
    cyan: 'Crisp and clean',
    indigo: 'Deep and sophisticated',
    purple: 'Creative and bold',
    green: 'Growth and nature',
    orange: 'Warm and friendly',
    amber: 'Energetic and warm',
  };
  
  return (
    <div className="grid grid-cols-2 gap-3">
      {Object.keys(THEME_COLORS).map((color) => (
        <button
          key={color}
          onClick={() => setThemeColor(color as ThemeColor)}
          className="p-3 rounded-lg border-2 border-transparent hover:border-primary transition-colors text-left"
          style={{
            backgroundColor: `hsl(var(--theme-base-color) / 0.1)`,
            borderColor: 'hsl(var(--theme-base-color))',
          }}
        >
          <div className="flex items-center gap-2">
            <div
              className="w-4 h-4 rounded-full"
              style={{
                backgroundColor: `hsl(var(--theme-base-color))`,
              }}
            />
            <div>
              <div className="font-medium">{color.charAt(0).toUpperCase() + color.slice(1)}</div>
              <div className="text-xs text-gray-500">{colorDescriptions[color]}</div>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}

/**
 * Example 5: Inline Theme Selector (Compact)
 */
export function InlineThemeSelectorExample() {
  const [currentTheme, setCurrentTheme] = useState(getThemeColor());
  
  return (
    <div className="flex items-center gap-2 p-2 bg-gray-100 rounded-lg">
      <span className="text-sm font-medium">Theme:</span>
      <div className="flex gap-1">
        {Object.keys(THEME_COLORS).map((color) => (
          <button
            key={color}
            onClick={() => {
              setThemeColor(color as ThemeColor);
              setCurrentTheme(color as ThemeColor);
            }}
            className={`w-6 h-6 rounded-full transition-transform ${
              currentTheme === color ? 'ring-2 ring-offset-2 ring-primary scale-110' : ''
            }`}
            style={{
              backgroundColor: `hsl(var(--theme-base-color))`,
            }}
            title={color}
          />
        ))}
      </div>
    </div>
  );
}

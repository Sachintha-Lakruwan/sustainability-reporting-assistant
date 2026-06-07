# Theme Configuration Guide

## Overview

The frontend now includes a **configurable theme color system** that allows you to customize the base theme color of the entire application. Instead of the previous black and white only design, you can now select from multiple color themes that automatically update the primary color and related theme elements throughout the app.

## Available Theme Colors

The following theme colors are available:

- **slate** - Cool gray
- **stone** - Warm gray
- **neutral** - Neutral gray
- **zinc** - Cool neutral gray
- **blue** - Bright blue
- **emerald** - Green (default)
- **teal** - Teal/turquoise
- **cyan** - Cyan
- **indigo** - Indigo blue
- **purple** - Purple
- **green** - Forest green
- **orange** - Orange
- **amber** - Amber/yellow

## Configuration Methods

### 1. Environment Variable (Default)

Set the default theme color using the `NEXT_PUBLIC_THEME_COLOR` environment variable:

```bash
# .env.local
NEXT_PUBLIC_THEME_COLOR=blue
```

Available values: `slate`, `stone`, `neutral`, `zinc`, `blue`, `emerald`, `teal`, `cyan`, `indigo`, `purple`, `green`, `orange`, `amber`

Default: `emerald`

### 2. Runtime Selection (User Preference)

Users can change the theme color at runtime using the `ThemeSwitcher` component:

```tsx
import { ThemeSwitcher } from '@/components/theme-switcher';

export function SettingsPanel() {
  return (
    <div>
      <ThemeSwitcher />
    </div>
  );
}
```

The selected theme is automatically saved to browser `localStorage` and persists across sessions.

## How It Works

### Theme Provider

The `ThemeProvider` component sets up the theme on app initialization:

```tsx
// app/layout.tsx
import { ThemeProvider } from '@/components/theme-provider';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

### CSS Variables

The theme system uses CSS custom properties (variables) to manage colors:

- `--theme-base-color` - The HSL color value that all theme colors derive from
- `--primary` - Main brand color
- `--primary-foreground` - Text color on primary backgrounds
- `--accent` - Accent color
- `--sidebar-primary` - Sidebar primary color
- `--chart-1` through `--chart-5` - Chart colors

All color tokens are automatically updated when the theme changes.

## Usage Examples

### Adding Theme Switcher to UI

```tsx
import { ThemeSwitcher } from '@/components/theme-switcher';

export function TopBar() {
  return (
    <div className="p-4 border-b">
      <ThemeSwitcher />
    </div>
  );
}
```

### Using Theme Colors in Components

```tsx
export function CustomButton() {
  return (
    <button className="bg-primary text-primary-foreground px-4 py-2 rounded">
      Click me
    </button>
  );
}
```

### Accessing Theme Programmatically

```tsx
import { getThemeColor, setThemeColor, THEME_COLORS } from '@/lib/theme';

export function MyComponent() {
  // Get current theme
  const currentTheme = getThemeColor();
  
  // Set theme
  const handleThemeChange = (color) => {
    setThemeColor(color);
  };
  
  // List available themes
  const themes = Object.keys(THEME_COLORS);
}
```

## Customization

### Adding New Theme Colors

To add a new theme color, edit `lib/theme.ts`:

```typescript
export type ThemeColor = 
  | 'slate'
  | 'stone'
  // ... add your new color
  | 'mycolor';

function getColorHSL(color: ThemeColor): string {
  const colors: Record<ThemeColor, string> = {
    // ... existing colors
    mycolor: '200 80% 50%', // HSL format
  };
  
  return colors[color];
}
```

### Modifying Color Lightness/Saturation

The theme system uses HSL (Hue, Saturation, Lightness) color values. You can adjust the saturation or lightness:

```typescript
// In lib/theme.ts, getColorHSL function
// Format: "hue saturation% lightness%"
mycolor: '200 80% 50%', // Adjust these values
```

## Browser Support

The theme system uses CSS custom properties (CSS variables) which are supported in all modern browsers:
- Chrome/Edge: 49+
- Firefox: 31+
- Safari: 9.1+

## Performance

- Theme switching is instant with no page reload
- All colors use CSS variables, no runtime computation
- localStorage is used for persistence with minimal overhead

## Troubleshooting

### Theme not persisting
- Check browser's localStorage is enabled
- Clear browser cache and localStorage if needed
- Check browser console for errors

### Colors not updating
- Ensure ThemeProvider is wrapping your app in layout.tsx
- Verify CSS variables are loaded (check DevTools > Styles)
- Check that Tailwind CSS is properly configured

### Environment variable not working
- Ensure variable name is `NEXT_PUBLIC_THEME_COLOR` (case-sensitive)
- Restart dev server after changing .env file
- The prefix `NEXT_PUBLIC_` is required for client-side access

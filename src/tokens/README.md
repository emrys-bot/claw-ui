# Design Tokens

This document describes the design tokens used throughout the component library.

## Color Palette

### Dark Theme Background Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--bg-primary` | `#121212` | Main page background |
| `--bg-secondary` | `#1e1e1e` | Cards, containers, list items |
| `--bg-elevated` | `#2d2d2d` | Hover states, elevated surfaces |

### Text Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--text-primary` | `#ffffff` | Primary text, headings |
| `--text-secondary` | `#b3b3b3` | Secondary text, descriptions |

### Accent Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--accent-color` | `#2d5a27` | Primary buttons, links |
| `--accent-hover` | `#22441e` | Button hover states |

### Semantic Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--error-color` | `#cf6679` | Error states, delete actions |
| `--success-color` | `#4caf50` | Success states |
| `--border-color` | `#333333` | Borders, dividers |

## Typography

### Font Family
```css
--font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
  'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
  sans-serif;
--font-family-mono: source-code-pro, Menlo, Monaco, Consolas, 'Courier New',
  monospace;
```

### Font Sizes
| Token | Value | Usage |
|-------|-------|-------|
| `--font-size-xs` | 0.75rem | 12px - Small labels |
| `--font-size-sm` | 0.875rem | 14px - Body small |
| `--font-size-base` | 1rem | 16px - Body default |
| `--font-size-lg` | 1.125rem | 18px - Body large |
| `--font-size-xl` | 1.25rem | 20px - Headings h4 |
| `--font-size-2xl` | 1.5rem | 24px - Headings h3 |
| `--font-size-3xl` | 1.75rem | 28px - Headings h2 |
| `--font-size-4xl` | 2rem | 32px - Headings h1 |

### Line Heights
```css
--line-height-tight: 1.2;
--line-height-base: 1.5;
```

### Font Weights
```css
--font-weight-normal: 400;
--font-weight-medium: 500;
--font-weight-bold: 700;
```

## Spacing

### Base Unit
```css
--spacing-unit: 4px;
```

### Spacing Scale
| Token | Value | Usage |
|-------|-------|-------|
| `--spacing-xs` | 4px | 0.25rem - Inline spacing |
| `--spacing-sm` | 8px | 0.5rem - Tight spacing |
| `--spacing-md` | 16px | 1rem - Standard spacing |
| `--spacing-lg` | 20px | 1.25rem - Section spacing |
| `--spacing-xl` | 24px | 1.5rem - Large spacing |
| `--spacing-2xl` | 32px | 2rem - Extra large |

## Border Radius

```css
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 12px;
--radius-full: 9999px;
```

## Transitions

```css
--transition-fast: 0.1s ease;
--transition-base: 0.2s ease;
--transition-slow: 0.3s ease;
```

## Shadows

```css
--shadow-sm: 0 2px 4px rgba(0, 0, 0, 0.1);
--shadow-md: 0 4px 8px rgba(0, 0, 0, 0.2);
--shadow-lg: 0 8px 16px rgba(0, 0, 0, 0.3);
```

## Z-Index Scale

```css
--z-dropdown: 100;
--z-modal: 1000;
--z-tooltip: 2000;
--z-toast: 3000;
```
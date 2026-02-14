# Component Library Project Structure

```
component-library/
├── package.json              # Main library config
├── vite.config.js            # Build configuration
├── README.md                 # Full documentation
│
├── src/
│   ├── index.js              # Main export file
│   ├── styles.css            # Global styles & design tokens
│   │
│   ├── tokens/
│   │   └── README.md         # Design tokens documentation
│   │
│   ├── Button/
│   │   ├── Button.jsx        # Main button component
│   │   ├── ButtonGroup.jsx   # Button grouping
│   │   ├── IconButton.jsx    # Icon-only button
│   │   └── index.js          # exports
│   │
│   ├── Input/
│   │   ├── Input.jsx         # Text input
│   │   ├── TextArea.jsx      # Multi-line text
│   │   ├── Select.jsx        # Dropdown select
│   │   └── index.js          # exports
│   │
│   ├── Modal/
│   │   ├── Modal.jsx         # Modal dialog
│   │   ├── ModalHeader.jsx   # Modal header
│   │   ├── ModalBody.jsx     # Modal body
│   │   ├── ModalFooter.jsx   # Modal footer
│   │   └── index.js          # exports
│   │
│   ├── Card/
│   │   ├── Card.jsx          # Card container + subcomponents
│   │   └── index.js          # exports
│   │
│   ├── SelectLine/
│   │   ├── SelectLine.jsx    # Clickable list item
│   │   ├── SelectList.jsx    # List container
│   │   └── index.js          # exports
│   │
│   └── Header/
│       ├── Header.jsx        # Navigation header
│       └── index.js          # exports
│
└── docs/                     # Interactive documentation
    ├── package.json          # Docs dependencies
    ├── vite.config.js        # Dev server config
    ├── index.html            # HTML entry
    ├── main.jsx              # React entry
    ├── App.jsx               # Docs app with examples
    └── Docs.css              # Docs styles
```

## Component Categories

### Buttons
- `Button` - Primary, secondary, danger, ghost variants
- `ButtonGroup` - Horizontal/vertical button grouping
- `IconButton` - Compact icon-only buttons

### Form Inputs
- `Input` - Text, password, email, number inputs
- `TextArea` - Multi-line text input
- `Select` - Dropdown select with options

### Layout
- `Modal` - Dialog overlay with animations
- `Card` - Content container with variants
- `Header` - Navigation header

### Lists
- `SelectLine` - Clickable item with actions
- `SelectList` - List container with states

## Design System

### Colors (Dark Theme)
- `--bg-primary: #121212` - Main background
- `--bg-secondary: #1e1e1e` - Cards, containers
- `--bg-elevated: #2d2d2d` - Hover states
- `--accent-color: #2d5a27` - Primary actions
- `--text-primary: #ffffff` - Main text
- `--text-secondary: #b3b3b3` - Secondary text

### Spacing Scale
- `--spacing-xs: 4px` (0.25rem)
- `--spacing-sm: 8px` (0.5rem)
- `--spacing-md: 16px` (1rem)
- `--spacing-lg: 20px` (1.25rem)
- `--spacing-xl: 24px` (1.5rem)

### Typography
- Base font size: 16px
- Responsive: 14px tablet, 12px mobile

## Usage

```bash
# Install
npm install

# Run docs
cd docs && npm run dev

# Build library
npm run build
```

## Key Features

- React 18+ compatible
- CSS custom properties for theming
- Full TypeScript support via PropTypes
- Accessible (WAI-ARIA compliant)
- Responsive design
- Dark theme optimized
- Interactive documentation
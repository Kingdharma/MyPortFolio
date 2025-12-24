# Portfolio Project Structure

## Folder Organization

```
src/
├── components/
│   ├── robotic/          # Robotic-themed UI components
│   │   ├── HudBorder.jsx      # HUD-style bordered containers
│   │   ├── ScanLine.jsx        # Animated scan line effect
│   │   ├── CircuitPattern.jsx # Circuit board pattern background
│   │   ├── MechanicalButton.jsx # Industrial-style buttons
│   │   ├── DataPanel.jsx       # Information display panels
│   │   ├── StatusIndicator.jsx # Status lights/indicators
│   │   └── GlitchText.jsx      # Glitch effect text component
│   ├── sections/         # Portfolio section components
│   │   ├── Navigation.jsx
│   │   ├── HeroSection.jsx
│   │   ├── AboutSection.jsx
│   │   ├── TechStackSection.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── ExperienceSection.jsx
│   │   └── ContactSection.jsx
│   └── ui/               # Base UI components (shadcn-style)
│       ├── button.jsx
│       ├── card.jsx
│       ├── input.jsx
│       └── textarea.jsx
├── data/                 # Data and configuration
│   └── portfolioData.js  # All portfolio content data
├── styles/               # Theme-specific styles
│   └── robotic.css       # Robotic theme CSS animations and utilities
├── assets/               # Images and static assets
├── lib/                  # Utility functions
│   └── utils.js
├── App.jsx               # Main app component
├── Portfolio.jsx         # Portfolio page component
├── main.jsx              # Entry point
└── index.css            # Global styles
```

## Design System

### Color Palette
- **Primary**: `#00ff96` (Neon Green/Cyan)
- **Background**: `#0a0a0a` (Deep Black)
- **Surface**: `#1a1a1a` (Dark Gray)
- **Border**: `rgba(0, 255, 150, 0.3)` (Semi-transparent green)

### Typography
- **Font Family**: `Courier New`, `Monaco`, `Menlo`, monospace
- **Style**: Uppercase, tracking-wider for headings
- **Effects**: Glitch, glow, digital text shadows

### Components

#### Robotic Components
- **HudBorder**: HUD-style borders with corner decorations
- **ScanLine**: Animated scanning line effect
- **CircuitPattern**: SVG circuit board patterns
- **MechanicalButton**: Industrial-style buttons with shine effects
- **DataPanel**: Information display with HUD borders
- **StatusIndicator**: Animated status lights
- **GlitchText**: Text with glitch and glow effects

#### Section Components
Each section is modular and receives data via props, making it easy to update content.

## Features

### Robotic Theme Elements
- ✅ HUD-style borders and panels
- ✅ Circuit board patterns
- ✅ Scan line animations
- ✅ Glitch text effects
- ✅ Metallic textures
- ✅ Status indicators
- ✅ Mechanical button styles
- ✅ Grid backgrounds
- ✅ Digital/tech aesthetic

### Animations
- Scroll progress bar
- Scan line effect
- Circuit pattern pulses
- Glitch effects
- Hover interactions
- Status indicator pulses

## Usage

All portfolio data is centralized in `src/data/portfolioData.js`. Update this file to change content across the entire portfolio.

## Styling

The robotic theme is applied through:
1. `src/styles/robotic.css` - Custom CSS animations and utilities
2. `tailwind.config.js` - Tailwind theme extensions
3. `src/index.css` - Global base styles


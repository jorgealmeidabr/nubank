---
name: Nu-System Digital Interface
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0edec'
  surface-container-high: '#ebe7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#4d4354'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#7f7386'
  outline-variant: '#d0c2d7'
  surface-tint: '#8a1dd9'
  primary: '#6200a0'
  on-primary: '#ffffff'
  primary-container: '#820ad1'
  on-primary-container: '#e4c0ff'
  inverse-primary: '#e0b6ff'
  secondary: '#036e00'
  on-secondary: '#ffffff'
  secondary-container: '#70fd5a'
  on-secondary-container: '#047300'
  tertiary: '#86000c'
  on-tertiary: '#ffffff'
  tertiary-container: '#b20014'
  on-tertiary-container: '#ffbdb6'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#f2daff'
  primary-fixed-dim: '#e0b6ff'
  on-primary-fixed: '#2d004f'
  on-primary-fixed-variant: '#6b00af'
  secondary-fixed: '#77ff60'
  secondary-fixed-dim: '#56e242'
  on-secondary-fixed: '#002200'
  on-secondary-fixed-variant: '#025300'
  tertiary-fixed: '#ffdad6'
  tertiary-fixed-dim: '#ffb4ac'
  on-tertiary-fixed: '#410003'
  on-tertiary-fixed-variant: '#93000e'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  headline-xl:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 26px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 14px
  headline-xl-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 34px
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  container-margin: 20px
  stack-gap-lg: 24px
  stack-gap-md: 16px
  stack-gap-sm: 8px
  inline-gap: 12px
---

## Brand & Style
The design system is centered on financial empowerment through radical clarity. It targets a modern, mobile-first demographic that values efficiency, transparency, and a friction-free experience.

The visual style is **Minimalist and Corporate-Modern**, leaning heavily into high-contrast interfaces and generous whitespace to reduce cognitive load. Every element is intentional, stripping away decorative flourishes in favor of a "content-first" hierarchy. The primary purple serves as a beacon of action and brand identity against a pristine, structured canvas.

## Colors
The palette is dominated by the signature brand purple, used strategically for primary actions and brand presence. 

- **Primary:** Used for buttons, active states, and key brand moments.
- **Success/Warning:** High-saturation signals for immediate feedback on transactions or alerts.
- **Surface Strategy:** The UI primarily uses a pure white background to maximize contrast. A "very light grey" (#F5F5F5) is reserved for grouping elements or separating large sections within a scrollable feed.
- **Contrast:** Headings must maintain a near-black value for peak readability, while secondary text uses a medium grey to establish a clear information hierarchy.

## Typography
This design system utilizes **Hanken Grotesk** to achieve the "Graphite" aesthetic—a clean, high-performance sans-serif that remains legible at small sizes. 

The type scale is optimized for mobile glanceability. We use tight letter-spacing on larger headings to maintain a modern, "compact" feel. Weights are strictly limited to Regular (400), Medium (500), and Semi-Bold (600) to ensure the interface feels lightweight but authoritative.

## Layout & Spacing
The system follows a **4px baseline grid** for precise vertical rhythm. 

- **Grid:** A 4-column fluid grid for mobile with 20px side margins and 16px gutters.
- **Sectioning:** Vertical spacing between major product sections (Cards) should be 24px.
- **Internal Padding:** Cards and containers use a standard 20px internal padding to ensure content doesn't feel cramped against the edges.
- **White Space:** Use white space aggressively to separate distinct financial products (Credit Card vs. Account) rather than relying on heavy dividers.

## Elevation & Depth
In alignment with the minimalist philosophy, depth is conveyed through **Tonal Layers** and subtle, almost imperceptible shadows.

- **Primary Surface:** Pure white (#FFFFFF) for the main background.
- **Secondary Surface:** Very light grey (#F5F5F5) for non-interactive background areas or subtle grouping.
- **Shadows:** Use a single, soft elevation level for cards. 
  - *Shadow Token:* 0px 4px 12px rgba(0, 0, 0, 0.05).
- **Dividers:** When necessary, use 1px hair-lines in #EEEEEE. Avoid thick borders; let the layout speak through alignment.

## Shapes
The shape language is **Rounded**, conveying friendliness and modern accessibility. 

- **Standard Elements:** Buttons and input fields use a 0.5rem (8px) radius.
- **Product Cards:** Use `rounded-xl` (1.5rem / 24px) to create a distinct, physical presence for main dashboard modules.
- **Icons:** Set within circular or highly rounded containers to soften the technical nature of financial data.

## Components
- **Buttons:** 
  - *Primary:* Solid purple (#820AD1) with white text. Fully rounded (pill) or 8px radius based on context.
  - *Secondary:* Ghost style with purple text and no border, used for less urgent actions.
- **Product Cards:** The core of the dashboard. White background, 24px corner radius, and 20px padding. Content includes a header (Label + Icon), a primary value (Headline), and a sub-action/description.
- **Chips:** Small, low-contrast capsules (#F5F5F5 background) with 12px labels for filtering transactions or showing status.
- **Input Fields:** Minimalist design with a 1px border that turns purple on focus. Labels sit above the field in `label-sm`.
- **Icons:** Use thin-stroke (1.5pt) linear icons. Icons should be monochromatic (Secondary Text color) unless they represent a specific active brand category.
- **Lists:** Clean rows with 16px vertical padding. Transaction amounts are Semi-Bold; dates and categories are in Secondary Text.
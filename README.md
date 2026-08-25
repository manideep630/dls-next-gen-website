# DLS Next Gen

A professional educational platform built with Next.js, TypeScript, and Tailwind CSS.

## Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Fonts**: Inter (body), Playfair Display (headings)

## Quick Start

```bash
# Install dependencies
npm install

# Run the development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles, design tokens, Tailwind layers
│   ├── layout.tsx           # Root layout with SEO metadata, Header/Footer
│   └── page.tsx             # Home page (basic preview)
├── components/
│   ├── public/
│   │   ├── Logo.tsx         # Brand logo component
│   │   ├── Header.tsx       # Reusable public header (nav + mobile menu)
│   │   └── Footer.tsx       # Reusable public footer
│   └── ui/
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Badge.tsx
│       ├── Input.tsx
│       ├── Select.tsx
│       ├── Textarea.tsx
│       ├── Modal.tsx
│       ├── SectionTitle.tsx
│       ├── Container.tsx
│       ├── Table.tsx
│       ├── Loading.tsx
│       ├── EmptyState.tsx
│       └── ErrorState.tsx
├── lib/
│   └── utils.ts             # Shared utilities
├── types/
│   └── index.ts             # Shared TypeScript types
├── public/
│   └── logo.jpeg            # Official DLS Next Gen logo
├── tailwind.config.ts       # Design tokens + theme
└── package.json
```

## Design System

### Brand Colors
- **Navy** (Primary / Backgrounds / Text)
- **Gold** (Accents / CTAs / Highlights)
- **White** (Primary background)
- **Gray** (Muted / Borders)
- **Success / Warning / Error** semantic colors

### Typography
- **Playfair Display** — H1–H4 (display/headings)
- **Inter** — Body, buttons, navigation, UI

### Responsive Breakpoints
Tailwind defaults: `sm`, `md`, `lg`, `xl`, `2xl`. All layouts tested across mobile, tablet, laptop, and desktop.

## Accessibility

- Semantic HTML
- Visible focus-visible rings (gold theme)
- Skip-to-content link
- ARIA labels on controls, dialogs, and icon-only buttons
- Color-contrast friendly navy/gold/white palette

## Logo

Official logo at: `/public/logo.jpeg`

**Do not** alter, recolor, or redesign the logo.

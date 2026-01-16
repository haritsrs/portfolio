# AI Agent Instructions for Portfolio Codebase

## Project Overview
This is a **Next.js 15 portfolio website** built with TypeScript, React 19, Tailwind CSS, and Lucide React icons. The project uses the App Router pattern with a single client-side component handling all functionality.

## Architecture & Structure

### Key Technologies
- **Framework**: Next.js 15.1.6 with Turbopack (dev) and App Router
- **Styling**: Tailwind CSS 3.4.1 with custom CSS variables for theming
- **UI Components**: Lucide React 0.562.0 for icons (Github, Linkedin, Mail, ExternalLink, Moon, Sun, Code, Award, Briefcase, User)
- **Runtime**: React 19 with TypeScript 5 (strict mode enabled)
- **Build Tool**: pnpm (hoisted node_modules)

### Directory Layout
```
src/app/
├── layout.tsx          # Root layout with font definitions (Geist fonts from Google)
├── page.tsx            # Single client component ("use client") - main portfolio logic
├── globals.css         # Tailwind + CSS variable theming
└── favicon.ico
```

### Path Aliases
- `@/*` → `./src/*` (configured in tsconfig.json)

## Core Component Patterns

### Main Portfolio Component (page.tsx)
**Pattern**: Client-side state management with tabbed filtering

**Key State**:
- `isDarkMode`: Boolean toggle for theme switching
- `activeTab`: String ('all', 'web', 'mobile') for project filtering

**Data Structures**:
```typescript
// Projects array with category-based filtering
projects = [{ title, description, category, technologies[], videoPlaceholder }]

// Skills with progress levels
skills = [{ name, level: 0-100 }]
```

**UI Interactions**:
- Dark mode toggle updates `document.documentElement.classList` and CSS variables
- Tab filtering uses `projects.filter()` based on category
- All state changes are local to the component (no external state management)

## Development Workflow

### Commands
- `pnpm dev` - Start Next.js dev server with Turbopack (fastest builds)
- `pnpm build` - Production build
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint with Next.js TypeScript config

### Package Management
- Uses **pnpm** (locked via pnpm-lock.yaml)
- Dependencies are minimal and intentional
- lucide-react is already installed (verify with `pnpm list lucide-react`)

## Project-Specific Conventions

### Styling Approach
1. **Tailwind Classes** are primary - use utility classes for layout/spacing
2. **CSS Variables** define theme colors (--background, --foreground)
3. **Dark Mode**: Managed via `dark` class on `<html>` element, CSS media queries provide fallback
4. **Custom Fonts**: Geist Sans (default) and Geist Mono loaded via Next.js font optimization

### TypeScript Configuration
- **Strict Mode**: Enabled - all implicit `any` types must be explicit
- **JSX Preservation**: Kept as JSX (not transpiled to React.createElement)
- **ESLint**: Uses `next/core-web-vitals` + `next/typescript` configs

### Naming Conventions
- Components use PascalCase (e.g., `Portfolio`)
- React hooks follow standard naming (e.g., `useState`, `toggleDarkMode`)
- CSS classes follow Tailwind conventions

## Common Tasks & Patterns

### Adding Features
1. **New Projects/Skills**: Modify the `projects` or `skills` arrays in page.tsx
2. **New Icons**: Import from lucide-react (already configured)
3. **New Sections**: Add to the JSX in page.tsx (client component, so state management is local)

### Styling Changes
1. Edit Tailwind classes directly in JSX
2. For theme-wide changes, modify CSS variables in `globals.css`
3. Test in both light and dark modes (toggle dark mode in UI)

### Build & Deployment
- Next.js handles static optimization automatically
- Metadata is set in layout.tsx (title, description)
- No custom server config needed (defaults in next.config.ts)

## Critical Integration Points

### Font Loading
- Fonts loaded via `next/font/google` in layout.tsx
- Both Geist Sans and Geist Mono are configured
- Fonts are applied via CSS variables to `<body>`

### Theme System
- **CSS Variables** (--background, --foreground) switch based on media query + user preference
- Dark mode class toggle updates the visual theme
- Ensure new colors follow this pattern instead of hardcoding colors

## Debugging & Validation

### TypeScript Issues
- Run `pnpm lint` to check for type errors
- Check tsconfig.json if imports fail (path aliases are configured)

### Styling Issues
- Check `tailwind.config.ts` for content patterns
- Verify CSS variables are applied to parent elements (body/html)
- Use browser DevTools to inspect computed styles

### Build Issues
- Clear `.next` folder if build cache is stale
- Verify pnpm dependencies: `pnpm list`
- Check Next.js version compatibility in package.json

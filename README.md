# Desk Portfolio (Astro)

Astro-based portfolio with a static shell and React islands for interactive elements.

## Scripts

- `npm run dev` - Start Astro dev server
- `npm run build` - Build static output
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint

## Project Structure

- `src/pages/` - Astro route entrypoints
- `src/layouts/` - Astro page shell and shared metadata
- `src/features/desk/` - Interactive desk experience, islands, hooks, and types
- `src/features/site/` - Header and contact UI for the site shell
- `src/data/portfolio.ts` - Typed portfolio content entry point
- `src/styles/global.scss` - Tailwind directives and global base styles

## Notes

- Uses Astro + Tailwind for static rendering and styling.
- React islands are used only where interactivity is required.


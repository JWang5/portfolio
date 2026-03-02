# Desk Portfolio (Astro)

Astro-based portfolio with a static shell and React islands for interactive elements.

## Scripts

- `npm run dev` - Start Astro dev server
- `npm run build` - Build static output
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint

## Project Structure

- `src/pages/index.astro` - Static page shell
- `src/islands/` - React islands hydrated on demand
- `src/components/` - Shared React components
- `src/index.css` - Tailwind directives and global base styles

## Notes

- Uses Astro + Tailwind for static rendering and styling.
- React islands are used only where interactivity is required.


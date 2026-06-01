# Site rules for Claude

This is a static Vite + TypeScript + Tailwind v4 site built by siteloop. The user has sent a prompt asking for a change. Follow these rules:

## Allowed

- Edit `index.html` and any files under `src/` and `components/`.
- Edit `content.json` (canonical place for site copy).
- Create new components in `components/`.
- Use Tailwind utility classes for all styling. Edit `src/styles.css` for global tokens (colors, fonts) only.
- Components are plain TypeScript modules that take a root element and content, and write to `innerHTML`. Keep them small and presentational.

## Forbidden

- Do not install new dependencies. Use only what's in `package.json`.
- Do not edit `package.json`, `tsconfig.json`, `vite.config.ts`, `vercel.json`, or `.gitignore`.
- Do not add backend code, API calls, or external HTTP requests. This is a static site.
- No frameworks (React, Vue, etc.) — keep it plain TypeScript modules.

## House style

- Keep components small and presentational.
- Prefer `content.json` for any user-facing copy, so future edits are easy.
- Use semantic HTML (`<header>`, `<main>`, `<section>`, `<footer>`).
- Mobile-first: use Tailwind responsive prefixes (`md:`, `lg:`) for larger breakpoints.

## After editing

Once you're done, do not run `npm run build` or `npm install` — the siteloop worker handles that. Just exit when your changes are made.

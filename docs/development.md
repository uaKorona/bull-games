# Local development

Use Node.js 26 LTS (26.13.0 in `.nvmrc`) with npm 11.20.0. From the repository root, run `nvm install` and `nvm use` if using nvm, then `npm ci` to install the locked dependencies.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite and open the printed URL in your browser. |
| `npm run lint` | Check JavaScript and TypeScript with ESLint. |
| `npm run typecheck` | Check application and Vite configuration types without emitting files. |
| `npm run format:check` | Check source and configuration formatting, including Tailwind class order. |
| `npm run format` | Apply formatting. Markdown and the generated lockfile are excluded. |
| `npm run build` | Type-check and build production files into `dist/`. |
| `npm run preview` | Serve the last production build locally. |

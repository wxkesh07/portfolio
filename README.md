# Mukesh Kumar’s portfolio

[Live portfolio](https://wxkesh.pages.dev/)

A React and Vite port of the [Framer portfolio](https://wxkesh.framer.website/). Includes the original homepage component, Paper and Ink themes, responsive sections, a standalone privacy page, and a custom 404. The résumé PDF is served with the portfolio.

## Local development

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
npm run build
```

For Cloudflare Pages, use `npm run build` as the build command and `dist` as the output directory. This project targets the root of its hosting domain.

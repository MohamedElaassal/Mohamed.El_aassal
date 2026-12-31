# Mohamed El Aassal · Portfolio

[elaassal.me](https://elaassal.me/) presents selected software and DevOps projects, professional experience and community events in English and French.

## Local development

Use Node.js 22.12 or later and npm.

```sh
npm ci
npm run dev
```

The Vue 3 application uses TypeScript, Pinia, Vue Router and Tailwind CSS. Edit project descriptions and gallery paths in `src/data/projects.ts`, translations in `src/stores/language.ts` and CV links in `src/data/cv.ts`.

## Publishing on GitHub Pages

```sh
npm run lint
npm run build
npm run preview
```

The build checks types and regenerates `docs/`. Commit the source and rebuilt output together. Pages serves `master` from `/docs`. The custom domain and deep-link fallback are maintained in `public/CNAME` and `public/404.html`.

Everything under `public/` ships with the site. Check screenshots, PDF text and metadata before publishing. The contact form opens a draft in the visitor’s email app. No server or API credentials are required.

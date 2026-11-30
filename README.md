# Research Notes

Astro website for research on language models, reasoning, behavior and AI alignment.

## Local development

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The site is configured for `https://v-s-97.github.io/research-notes/`. Its source, images and aggregated chart data are contained in this directory.

## GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys on pushes to `main` and can also be started manually. In the repository settings, select **Pages → Build and deployment → Source → GitHub Actions**.

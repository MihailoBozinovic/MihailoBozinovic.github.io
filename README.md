# Mihailo Božinović — portfolio

Personal portfolio: Full-Stack development, AI systems and automation. Serbian at `/`, English at `/en/`.

Built with [Astro](https://astro.build) and GSAP. Projects live in `src/content/projects/{sr,en}/` as Markdown; a project with a body gets its own case-study page.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

Pushing to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`.

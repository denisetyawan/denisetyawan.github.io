# Denis Setiawan Portfolio

Personal portfolio built with Next.js and exported as a static site for GitHub Pages.

## Local Development

```bash
npm ci
npm run dev
```

Open `http://127.0.0.1:3000` or the port shown in the terminal.

## Static Build

```bash
npm run build
```

The static site is generated in `out/`. This folder is intentionally ignored by Git because GitHub Actions builds and deploys it automatically.

## Deployment

This repository includes `.github/workflows/deploy.yml`.

On every push to `main`, GitHub Actions will:

1. Install dependencies with `npm ci`
2. Build the static export with `npm run build`
3. Upload `out/` to GitHub Pages
4. Deploy to `https://denisetyawan.github.io`

In GitHub repository settings, set **Pages > Build and deployment > Source** to **GitHub Actions**.

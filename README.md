# The Living Observatory

Static-first Next.js App Router foundation for The Living Observatory. This baseline intentionally contains no portfolio content, project cards, media assets, 3D, audio, AI, accounts, CMS, or live data.

## Requirements

- Node.js `24.14.0` (recorded in `.node-version`)
- npm `11.9.0`
- Google Chrome

Use npm only. `package-lock.json` is the committed lockfile; do not introduce another package manager or lockfile.

## Install and run

```sh
npm ci
npm run dev
```

Open `http://localhost:3000/en`, `http://localhost:3000/zh`, or `http://localhost:3000/en/index`. Each route is deliberately an empty document shell at this stage.

## Quality commands

```sh
npm run lint
npm run format:check
npm test
npm run test:e2e
npm run build
```

`npm run test:e2e` builds and serves the static `out/` artifact automatically on a local port, then uses installed Google Chrome.

## Static deployment

```sh
npm run build
```

The application is configured for static export. Deploy the contents of `out/` to a static hosting provider; `next start` does not serve static export output.

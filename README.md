# Kolpa Engine website

Static Astro site for Kolpa Engine by FireWave Interactive.

## Commands

```sh
pnpm install
pnpm dev
pnpm check
pnpm build
pnpm preview
```

Requires Node 22.23.4 or newer. The build output is written to `dist/`.

## Structure

- `src/pages` contains the routes.
- `src/components` contains shared page sections and client scripts.
- `src/layouts` contains the document shell, metadata, and CSP hash for JSON-LD.
- `src/styles` contains design tokens, layout primitives, and component styles.
- `src/assets` contains source images and fonts processed at build time.
- `public` contains files served as-is, including video and the brand logo.

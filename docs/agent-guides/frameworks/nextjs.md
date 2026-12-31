# Next.js

The website uses Next.js `16.5.3` with the App Router. Prefer the patterns already used in `packages/website` and verify APIs against the installed Next.js version; avoid relying on examples written for older Next.js releases.

## App Router structure

- Routes, layouts, loading/error boundaries, and metadata live under `packages/website/src/app`.
- Locale pages are under `src/app/[locale]`. Social overlays use the parallel/intercepting route slot `src/app/[locale]/@socialModals`.
- The outer `src/app/layout.tsx` owns the document `<html>` and `<body>`, global metadata, and site-wide integrations. The locale layout validates the locale and provides locale- and UI-specific context.
- Use route files (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, route slots) for routing concerns instead of duplicating route behavior in UI components.

## Server and client components

- Components are Server Components by default. Add `"use client"` only when the component needs client hooks, browser APIs, event handlers, or client-side state.
- Keep data fetching and server-only work in server-side page/query/action modules; pass the minimum required data into client components.
- In this Next.js version, route `params` and other request APIs may be asynchronous. Follow local types and `await` the values rather than copying synchronous examples from older versions.
- Use `generateMetadata` for route metadata and `generateStaticParams` when a route should be statically generated for known values. Follow neighboring routes for error handling and canonical URL construction.
- For browser-only libraries, follow the existing `next/dynamic` pattern with `{ ssr: false }` rather than accessing browser globals during server rendering.

## Configuration and validation

- `next.config.mjs` composes the `next-intl` plugin with repository-owned redirects, rewrites, and headers. Update the existing configuration modules instead of replacing unrelated settings.
- The application uses Turbopack rules for SVG and YAML imports; preserve those rules when changing asset handling.
- Validate changes with the smallest relevant package script (`npm run lint --workspace @bashkim-com/website`, `npm test --workspace @bashkim-com/website`, or the website build when routing/rendering is affected).
- Consult the Next.js documentation installed with the package for version-specific APIs and conventions.

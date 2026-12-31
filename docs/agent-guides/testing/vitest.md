# Vitest

Vitest tests are colocated with source files as `*.spec.ts` or `*.spec.tsx`. Configurations include `src/**/*.spec.{ts,tsx}` and enable coverage. Run a package suite with `npm test --workspace <workspace-name>`.

## Website

`packages/website/vitest.config.ts` uses jsdom, React, the `@` alias for `src`, and a `next/navigation` test alias. `packages/website/vitest.setup.ts` installs Testing Library's jest-dom matchers. Use React Testing Library for component and provider behavior, and mock network or framework boundaries instead of rendering the full application when a unit-level assertion is sufficient.

## Socials

`packages/socials/vitest.config.ts` runs the data and parser tests in the default Node environment. Its setup starts an MSW server with the package handlers, resets handlers after each test, and closes the server after the suite. Analytics is mocked, and a Zod schema matcher is available.

Prefer deterministic fixtures and test the public behavior of parsers, queries, and schemas. Existing tests use fixture-backed functions and schema validation. When a test needs a different network response, add an MSW handler for that test and rely on the shared cleanup.

## Design System

`packages/design-system/vitest.config.ts` uses jsdom, React, and SVGR. The setup installs jest-dom matchers. Use Testing Library to assert rendered output or user-observable component behavior, and provide required contexts/props as the component expects. Use factories for generated Prismic data when available.

Stories are required for Design System React components; Vitest remains appropriate for behavior that needs an automated assertion.

## General guidance

- Keep tests near the implementation they cover.
- Assert externally observable output and behavior, not private implementation details.
- Use deterministic input. For randomized content, use the repository's Faker dependency and assert against the generated value.
- Cover meaningful success, failure, and edge cases without duplicating every Storybook variant in tests.
- Use the existing package setup and helpers before introducing new mocks or test infrastructure.
